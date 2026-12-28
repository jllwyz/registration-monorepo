import { join, storeDir } from './deps.ts';
import { getLatestVersion } from './get-latest-version.ts';

export async function getFileStream(relativePath: string) {
  const version = await getLatestVersion(relativePath);
  if (version === 0) {
    throw new Deno.errors.NotFound(`${relativePath} 还未创建`);
  }

  const fileDir = join(storeDir, relativePath);
  const latestFilePath = join(fileDir, `${version}`);
  const fileData = await Deno.stat(latestFilePath);

  if (!fileData.isFile) {
    throw new Deno.errors.BadResource(`${relativePath} 不是一个文件`);
  }

  const file = await Deno.open(latestFilePath);
  // 直接使用原生 ReadableStream，不再需要 readableStreamFromReader
  const fileStream = file.readable;

  return {
    size: fileData.size,
    fileStream,
  };
}
