import { handlerMaker } from './src/req-handler.ts';
import { register } from 'http://localhost:7001/register@0.1.0/mod.ts';

export const endpointPath = '/v1/mail/send';
export const handler = handlerMaker('POST', endpointPath);

const filePath = new URL(import.meta.url).pathname;

const port = await register([endpointPath], filePath);
console.log('port = ', port);
Deno.serve({ port }, handler);

console.log(`http://localhost:${port}${endpointPath}`);
// console.log(`http://localhost:7001${path}`);
