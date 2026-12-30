import buildServer from './server.js';

const server = buildServer();

const start = async function () {
  try {
    await server.listen({
      port: 3000,
    });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
