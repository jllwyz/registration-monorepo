// baas/fastify-learning/src/03-scope/main.ts
import { fastify } from 'fastify';

/*
使用 TypeScript 的声明合并功能，可以把装饰器方法添加的属性增加到 Fastify 实例上
*/
declare module 'fastify' {
  interface FastifyInstance {
    configuration: { db: string; port: number };
  }
}

// 初始化 Fastify 实例，开发环境通常开启日志美观格式
const app = fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
});

// 使用 Fastify 装饰器语法，给根作用域增加 configuration 变量
app.decorate('configuration', {
  db: 'mysql-db',
  port: 3306,
});

console.log('在根作用域访问根作用域装饰的参数', app.configuration);
// { db: 'mysql-db', port: 3306 }

/*
使用 Fastify 的插件注册方法注册插件 plugin1，
该方法创建了一个新的 Fastify 环境，在插件中做的操作默认不会影响当前环境，以及比当前环境更高的父级环境
*/
await app.register(import('./plugin1.js'));
/*
因为封装的规则，plugin1 直接装饰的参数只有 plugin1 及 plugin1 的子级环境可以访问
*/
console.log('在根作用域访问插件 1 装饰的参数', app.myPlugin1Prop);
// undefined

// 注册插件 plugin2
await app.register(import('./plugin2.js'));
// 注册插件 plugin3（使用 fastify-plugin，打破封装）
await app.register(import('./plugin3.js'));
/*
插件 3 因为使用了 fastify-plugin，装饰的参数可以让同级/父级环境访问
*/
console.log('在根作用域访问插件 3 装饰的参数', app.myPlugin3Prop);
// { name: 'plugin3' }

// 注册插件 plugin4
await app.register(import('./plugin4.js'));

/*
注意这个例子需要在浏览器访问该 URL 才可以触发
*/
app.get('/', (_req, res) => {
  // 因为封装的规则，根作用域的子级环境也无法访问插件 1 装饰的参数
  console.log('在路由 / 的 get 方法中访问插件 1 装饰的参数', app.myPlugin1Prop);
  // undefined

  /*
  因为使用了 fastify-plugin，所以根作用域的子作用域可以访问插件 3 装饰的参数
  */
  console.log('在路由 / 的 get 方法中访问插件 3 装饰的参数', app.myPlugin3Prop);
  // { name: 'plugin3' }

  // 返回一个空对象 JSON 作为返回值
  res.send({});
});

// 初始化 HTTP 服务器，并且设置端口为 3000
app.listen(
  {
    port: 3000,
  },
  (err, address) => {
    if (err) throw err;
    app.log.info(`服务运行在：${address}`);
  },
);
