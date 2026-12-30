// baas/fastify-learning/src/03-scope/plugin1.ts
import { type FastifyPluginAsync } from 'fastify';

/*
使用 TypeScript 的声明合并功能，可以把插件添加的属性增加到 Fastify 实例上
但是当前插件装饰的参数实际只有该插件和插件的子级环境可以访问到这个参数，其他地方因为这个类型标注，TypeScript 认为所有的 Fastify 实例都有该装饰参数，但是实际是没有的
*/
declare module 'fastify' {
  interface FastifyInstance {
    myPlugin1Prop: { name: string };
  }
}

/*
使用 Fastify 提供的 FastifyPluginAsync 标注 Async 风格的插件，限于篇幅，本书仅使用和介绍 Async 风格的插件，Fastify 还支持回调风格的插件，相关信息请阅读 Fastify 官网
插件有两个参数，第一个参数是封装当前环境的 Fastify 实例，第二个参数是注册者传入的参数
在一个插件里可以做任何 Fastify 提供的操作，包括注册路由、注册工具，进行嵌套插件注册等
*/
const myPlugin1: FastifyPluginAsync = async function (fastify, _opt) {
  console.log('在插件 1 访问应用根作用域装饰的参数', fastify.configuration);
  // { db: 'mysql-db', port: 3306 }

  fastify.decorate('myPlugin1Prop', {
    name: 'plugin1',
  });

  console.log('在插件 1 访问插件 1 装饰的参数', fastify.myPlugin1Prop);
  // { name: 'plugin1' }
};

export default myPlugin1;
