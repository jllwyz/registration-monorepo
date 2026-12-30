import type { FastifyPluginAsync } from 'fastify';
import { Type } from 'typebox';

const usersReqSchema = Type.Array(Type.Object({ username: Type.String() }));

const usersPlugin: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    '/users',
    {
      schema: {
        response: {
          200: usersReqSchema,
        },
      },
    },
    async (req) => {
      // req.log.info('Urer路由被访问！');
      // 在生产时，数据是从数据库或者复杂业务变换中返回的
      // 如果返回值不符合 JSON Schema，则 Fastify 不会把错误的数据返回给前端
      return [
        { id: 1, name: 'test user' },
        { id: 2, name: 'test user' },
      ];
      // return [
      //   { id: 1, username: 'test user' },
      //   { id: 2, username: 'test user' },
      // ];
    },
  );
};

export default usersPlugin;
