import buildServer from './server.js';
import config from '../config.js';

const server = buildServer(config);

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
