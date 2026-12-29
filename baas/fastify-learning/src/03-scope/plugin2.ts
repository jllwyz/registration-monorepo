// baas/fastify-learning/src/03-scope/plugin2.ts
import { type FastifyPluginAsync } from 'fastify';

const myPlugin2: FastifyPluginAsync = async (fastify, _opt) => {
  // 主应用使用装饰器挂载，所有的子环境都可以访问
  console.log('在插件 2 访问应用根作用域装饰的参数', fastify.configuration);
  // { db: 'mysql-db', port: 3306 }

  // 因为封装的作用域规则，插件 2 无法访问插件 1 装饰器装饰的参数
  console.log('在插件 2 访问插件 1 装饰的参数', fastify.myPlugin1Prop);
  // undefined

  // 此时插件 3 没有注册，插件 2 无法访问插件 3 装饰器装饰的参数
  console.log('在插件 2 访问插件 3 装饰的参数', fastify.myPlugin3Prop);
  // undefined
};

export default myPlugin2;
