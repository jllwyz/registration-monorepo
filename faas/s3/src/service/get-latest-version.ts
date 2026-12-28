import { join, storeDir } from './deps.ts';
import { FileMeta } from './types.ts';

export async function getLatestVersion(relativePath: string): Promise<number> {
  const fileDir = join(storeDir, relativePath);
  const fileMetaPath = `${fileDir}/meta.json`;

  try {
    // meta.json 存在
    await Deno.stat(fileMetaPath);
    const meta: FileMeta = JSON.parse(await Deno.readTextFile(`${fileDir}/meta.json`));
    return meta.version;
  } catch (e) {
    if (e instanceof Deno.errors.NotFound) {
      // meta.json 不存在
      return 0;
    }
    // 其他错误
    throw e;
  }
}
