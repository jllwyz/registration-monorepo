// baas/fastify-learning/src/03-scope/plugin3.ts
import { type FastifyPluginAsync } from 'fastify';
// eslint-disable-next-line import/no-named-default
import { default as fp } from 'fastify-plugin';

// 使用 TypeScript 的声明合并功能，可以把插件添加的属性增加到 Fastify 实例上
declare module 'fastify' {
  interface FastifyInstance {
    myPlugin3Prop: { name: string };
  }
}

const myPlugin3: FastifyPluginAsync = async function (fastify, _opt) {
  console.log('在插件 3 访问应用根作用域装饰的参数', fastify.configuration);
  // { db: 'mysql-db', port: 3306 }

  fastify.decorate('myPlugin3Prop', {
    name: 'plugin3',
  });

  console.log('在插件 3 访问插件 3 装饰的参数', fastify.myPlugin3Prop);
  // { name: 'plugin3' }
};

/*
使用 fastify-plugin 模块可以把当前插件装饰的参数提升到父作用域
*/
export default fp(myPlugin3, {
  // 注意这里是故意写为 3.x 来查看 fp 的限制能力， 可以改成5.x试试
  fastify: '5.x',
  name: 'my-plugin-3',
});
