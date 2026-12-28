import { handlerMaker } from './req-handler.ts';
import { register } from 'http://localhost:7001/register@0.1.0/mod.ts';
console.log(register);
const filePath = new URL(import.meta.url).pathname;
const port = await register(['/users/search'], filePath);
Deno.serve({ port }, handlerMaker('POST', '/users/search'));
