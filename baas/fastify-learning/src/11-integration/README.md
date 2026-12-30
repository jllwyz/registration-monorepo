# 10-pluggable-jwt:把 JWT 鉴权抽成可插拔的 Fastify 插件

在 `09-env` 的基础上,把 JWT 鉴权从 `server.ts` 中抽离为**独立的可插拔插件** `plugins/my-authenticate.ts`,用 `fastify-plugin` 打破封装边界,暴露全局 `fastify.authenticate` 装饰器。

## 改造要点

| 变化 | 说明 |
|---|---|
| 新增 `plugins/my-authenticate.ts` | 用 `fp()` 包装,内部注册 `@fastify/jwt`、`decorate('authenticate')`、`preHandler` 注入 `req.jwt` |
| `server.ts` 不再直接注册 `jwt` | 改为 `server.register(import('./plugins/my-authenticate.js'), { JWT_SECRET })` |
| 类型声明扩展 | `declare module 'fastify'` 为 `FastifyInstance` 增加 `authenticate`,为 `FastifyRequest` 增加 `jwt` |
| 新增测试 | `authenticate.test.ts`(mock `req.jwtVerify` 验证两分支) + `startup.test.ts`(`server.ready()` 后 `server.jwt` 存在) |

## 插件设计

### 对外暴露
```ts
interface AuthenticateOptions {
  JWT_SECRET: string;
}

type Authenticate = (req: FastifyRequest, res: FastifyReply) => Promise<void>;
```

### 内部行为
- `fastify.register(fastifyJwt, { secret: opts.JWT_SECRET, sign: { expiresIn: '10m' } })` — token 有效期 **10 分钟**
- `fastify.decorate('authenticate', ...)` — 路由可用 `preHandler: fastify.authenticate` 做鉴权
- `fastify.addHook('preHandler', ...)` — 把 `fastify.jwt` 注入到 `req.jwt`

### 为什么用 `fastify-plugin`
`fastify.register` 默认会创建**新的封装作用域**,内部的 `decorate` 只在该作用域可见。`fp()` 跳出封装,让 `authenticate` 装饰器在 `server` 顶层可见。

## 运行与测试

```sh
pnpm --filter @baas/fastify-learning start:10   # 启动服务
pnpm --filter @baas/fastify-learning test:10    # 跑测试
```

## 测试覆盖

| 文件 | 用例 |
|---|---|
| `test/startup.test.ts` | `server.ready()` 后 `server.jwt` 已定义(插件注册成功) |
| `test/authenticate.test.ts` | mock `req.jwtVerify`:<br>· 失败 → `reply.send(error)`<br>· 成功 → 不调用 `send` |

> 注:`authenticate.test.ts` 中 `buildServer` 必须是 `async`,因为 `register(import(...))` 是异步插件注册,需要 `await` 让插件生效后才能调用 `server.authenticate`。

## 关键实现

```ts
// plugins/my-authenticate.ts
const authenticate: FastifyPluginAsync<AuthenticateOptions> = async (fastify, opts) => {
  fastify.register(fastifyJwt, {
    secret: opts.JWT_SECRET,
    sign: { expiresIn: '10m' },
  });

  const authenticate = async (req, res) => {
    try {
      await req.jwtVerify();
    } catch (err) {
      res.send(err);
    }
  };

  fastify.decorate('authenticate', authenticate);
  fastify.addHook('preHandler', (req, rep, done) => {
    req.jwt = fastify.jwt;
    done();
  });
};

export default fp(authenticate, { fastify: '5.x', name: 'my-authenticate' });
```

```ts
// server.ts — 注册插件
server.register(import('./plugins/my-authenticate.js'), { JWT_SECRET: opts.JWT_SECRET });
```

## 踩坑提示

- **`fp()` 必须有**:没有 `fastify-plugin`,`fastify.authenticate` 在 `server` 顶层访问不到(封装作用域隔离)。
- **`declare module 'fastify'`** 是 TypeScript 的模块增强,为 `FastifyInstance` / `FastifyRequest` 补类型;若删掉,`server.authenticate` / `req.jwt` 会报类型错误。
- **插件注册是异步的**:`register(import(...))` 后需 `await server.ready()` 或让外层函数 `async` 才能使用装饰器。
- **`authenticate` 的错误处理**:`res.send(err)` 会把错误交给 Fastify 的默认错误处理器,返回对应状态码(如 401)。

## 与 09-env 的对照

| 09-env | 10-pluggable-jwt |
|---|---|
| `server.ts` 直接 `register(jwt, ...)` | 抽到 `plugins/my-authenticate.ts`,`fp()` 包装 |
| `secret` 由 `config.JWT_SECRET` 直传 | 通过插件 `opts.JWT_SECRET` 传入 |
| 无 `authenticate` 装饰器 | `fastify.authenticate` 全局可用 |
| token 无过期时间 | `sign: { expiresIn: '10m' }` |
| 无启动/鉴权测试 | `startup.test.ts` + `authenticate.test.ts` |
