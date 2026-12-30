import { fastify } from 'fastify';

const start = async function () {
  const server = fastify();
  server.get('/', async () => {
    return { hello: 'world' };
  });

  try {
    await server.listen({
      port: 3000,
    });
  } catch (error) {
    server.log.error(error);
    process.exit(1);
  }
};
start();
