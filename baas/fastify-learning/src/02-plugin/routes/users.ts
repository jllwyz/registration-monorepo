// baas/fastify-learning/src/02-plugin/routes/users.ts
import type { FastifyPluginAsync } from 'fastify';

const usersPlugin: FastifyPluginAsync = async (fastify) => {
  fastify.get('/users', async () => {
    return [{ id: 1, name: 'test user' }];
  });
};

export default usersPlugin;
