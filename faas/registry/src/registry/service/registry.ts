import { registryDictDB, portListDB } from '../model/mod.ts';
interface RegistryOptions {
  // 注册的路径，每个路径只能注册一次
  path: string[];
  filePath: string;
}

export function registry({ path, filePath }: RegistryOptions) {
  // 获取当前注册表信息
  const registryDict = registryDictDB.get();
  // 文件路径作为key用于获取注册信息
  const res = registryDict[filePath];

  if (res) {
    // 若已经注册了，调用刷新地址方法将path更新。
    registryDictDB.refreshPath(filePath, path);
    return res.port;
  }
  // 第一次注册
  // 获取一个端口号。
  try {
    const port = portListDB.getPort();
    // 创建target URL。
    const targetUrl = `http://localhost:${port}`;
    // 调用第一次注册的方法
    registryDictDB.setRegistry({
      path,
      filePath,
      targetUrl,
      port,
    });
  } catch (error) {
    console.log(error);
  }
}
