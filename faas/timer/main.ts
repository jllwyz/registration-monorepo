import { handlerMaker } from './src/req-handler.ts';
import { register } from 'http://localhost:7001/register@0.1.0/mod.ts';
import { boot } from './src/boot.ts';

const path = '/v1/timer/register';
const filePath = new URL(import.meta.url).pathname;

await boot();
const port = await register([path], filePath);
console.log('port = ', port);
Deno.serve({ port }, handlerMaker('POST', path));

console.log(`http://localhost:${port}${path}`);
// console.log(`http://localhost:7001${path}`);
