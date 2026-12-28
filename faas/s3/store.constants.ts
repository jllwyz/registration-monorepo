import { dirname, join } from '@std/path';

// 当前模块的目录
const __dirname = dirname(new URL(import.meta.url).pathname);
// 文件的存储目录
export const storeDir = join(__dirname, 'store');
// 日志的存储目录
export const logDir = join(__dirname, 'log');
// console.log(__dirname, storeDir, logDir);
