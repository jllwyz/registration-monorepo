# 09-env:用 env-schema 收敛环境变量配置

在 `08-jwt` 的基础上,把硬编码的 `secret: 'mysecret'` 等配置抽到 `.env`,用 `env-schema` + TypeBox 做**带类型的环境变量校验**,让配置在**启动时**就完成 schema 校验、缺项即 fail-fast。

## 改造要点

| 变化 | 说明 |
|---|---|
| 新增 `config.ts` | 用 `Type.Object` 声明 `JWT_SECRET` / `LOG_LEVEL` / `PRETTY_PRINT`,经 `envSchema<Config>()` 校验后导出 |
| `server.ts` 接收 `Config` | `buildServer(config)`,JWT `secret` 从 `config.JWT_SECRET` 读取;`LOG_LEVEL` / `PRETTY_PRINT` 控制日志 |
| `main.ts` 注入配置 | `buildServer(config)` — 配置在**构造 server 前**加载 |
| `.env` | 由 `.gitignore` 排除,本地维护(见下) |

## 配置项

| 变量 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `JWT_SECRET` | `string` | — (必填) | JWT 签名密钥 |
| `LOG_LEVEL` | `string` | `info` | pino 日志级别 |
| `PRETTY_PRINT` | `boolean` | `true` | 是否启用 `pino-pretty` 美化 |

## `.env` 示例

在 `baas/fastify-learning/src/09-env/` 下新建 `.env`(已被 `.gitignore` 忽略):

```env
JWT_SECRET=mysecret
LOG_LEVEL=info
PRETTY_PRINT=true
```

## 运行与测试

```sh
# 启动服务
pnpm --filter @baas/fastify-learning start:09

# 跑测试
pnpm --filter @baas/fastify-learning test:09
```

## 关键实现

```ts
// config.ts
const schema = Type.Object(
  {
    JWT_SECRET: Type.String(),
    LOG_LEVEL: Type.String({ default: 'info' }),
    PRETTY_PRINT: Type.Boolean({ default: true }),
  },
  { additionalProperties: false }, // envSchema 用 AJV,TypeBox 冗余属性需关掉
);

export default envSchema<Config>({
  schema,
  dotenv: { path: new URL('.env', import.meta.url).pathname },
});
```

```ts
// server.ts
function buildServer(config: Config) {
  const pino = config.PRETTY_PRINT
    ? { transport: { target: 'pino-pretty', options: { translateTime: 'HH:MM:ss Z', ignore: 'pid,hostname' } } }
    : {};
  const opts = { ...config, logger: { level: config.LOG_LEVEL, ...pino } };
  const server = fastify(opts);
  server.register(jwt, { secret: opts.JWT_SECRET });
  // ...
}
```

## 踩坑提示

- **TypeBox 冗余属性**:`Type.Object` 会带 `kind` / `required` 等元信息,AJV 会当作额外属性报错。用 `{ additionalProperties: false }`(或 `Type.Strict()`)关闭。
- **`.env` 不入库**:`.gitignore` 已排除 `.env` / `.env.*`(`!.env.example` 例外),敏感值不要写进 git。
- **配置必须前置**:`config.ts` 在 `import` 时就执行校验,缺失 `JWT_SECRET` 会直接抛错,不会等到请求进来。

## 与 08-jwt 的对照

| 08-jwt | 09-env |
|---|---|
| `secret: 'mysecret'` 硬编码 | `secret: opts.JWT_SECRET` 从 env 读取 |
| logger 配置写死 | `LOG_LEVEL` / `PRETTY_PRINT` 可配置 |
| `buildServer()` 无参 | `buildServer(config)` 显式传入 |
| 测试无需加载配置 | `user.test.ts` 里 `import config from '../config.js'` 后注入 |
