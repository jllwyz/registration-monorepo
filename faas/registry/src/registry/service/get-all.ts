import { registryDictDB } from '../model/mod.ts';

export function getAll() {
  const registryDict = registryDictDB.get();

  // 把 pathDict z转换成 [{path, filePath, port}] 形式
  return Object.values(registryDict).map(({ filePath, path, port, targetUrl }) => ({
    filePath,
    path,
    port,
    targetUrl,
  }));
}
