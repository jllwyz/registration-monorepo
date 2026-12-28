import { getLogger, setup, RotatingFileHandler } from '@std/log';
import { join } from '@std/path';
import { logDir } from '../../store.constants.ts';

if ((await Deno.permissions.query({ name: 'write', path: logDir })).state !== 'granted') {
  console.error('错误：没有写权限', logDir);
  Deno.exit(1);
}

if ((await Deno.permissions.query({ name: 'read', path: logDir })).state !== 'granted') {
  console.error('错误：没有读权限', logDir);
  Deno.exit(1);
}

/**
 setup函数用于设置日志配置，
 首先使用RotatingFileHandler，该处理程序继承自fileHandler文件处理程序，并且在日志文件达到10000字节时轮询日志文件，
 最多保留10个日志文件。如果日志级别大于DEBUG，则立即刷新日志。
 */
await setup({
  handlers: {
    fileHandler: new RotatingFileHandler('DEBUG', {
      filename: join(logDir, 's3.log'),
      maxBytes: 10000,
      maxBackupCount: 10,
      formatter: (logRecord) =>
        JSON.stringify({
          loggerName: logRecord.loggerName,
          datetime: logRecord.datetime.toLocaleString(),
          level: logRecord.levelName,
          msg: logRecord.msg,
        }),
    }),
  },
  loggers: {
    default: {
      level: 'DEBUG',
      handlers: ['fileHandler'],
    },
  },
});

export const log = getLogger();
