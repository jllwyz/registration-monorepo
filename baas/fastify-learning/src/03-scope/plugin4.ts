// baas/fastify-learning/src/03-scope/plugin4.ts
import { type FastifyPluginAsync } from 'fastify';

const myPlugin4: FastifyPluginAsync = async (fastify, _opt) => {
  console.log('在插件 4 访问应用根作用域装饰的参数', fastify.configuration);
  // { db: 'mysql-db', port: 3306 }

  // 因为封装的作用域规则，插件 4 无法访问插件 1 装饰器装饰的参数
  console.log('在插件 4 访问插件 1 装饰的参数', fastify.myPlugin1Prop);
  // undefined

  // 因为插件 3 使用了 fastify-plugin，插件 4 可以访问插件 3 装饰器装饰的参数
  console.log('在插件 4 访问插件 3 装饰的参数', fastify.myPlugin3Prop);
  // { name: 'plugin3' }
};

export default myPlugin4;
