import { registryDictDB, portListDB } from '../model/mod.ts';

export function deleteApi(filePath: string) {
  if (!registryDictDB.ifFilePathExist(filePath)) {
    // 这里改成反引号 `` 才能变量插值
    throw new Deno.errors.NotFound(`路径 ${filePath} 没有被注册`);
  }
  const releasePort = registryDictDB.deleteFilePath(filePath);
  if (releasePort) {
    portListDB.restorePort(releasePort);
  }
}
