// faas/s3/src/service/write-request-stream.ts
import { join, storeDir } from './deps.ts';
import { getLatestVersion } from './get-latest-version.ts';

/*
打开给定的文件并以流的形式写入其内容
第一次写入时,会创建文件夹和文件
*/
export async function writeRequestStream(relativePath: string, req: Request) {
  const fileBaseDir = join(storeDir, relativePath);
  console.log(fileBaseDir);

  const version = await getLatestVersion(relativePath);
  console.log('version', version);

  if (version === 0) {
    // 版本号为0,则为第一次写入,创建文件夹
    await Deno.mkdir(fileBaseDir, { recursive: true });
  }
  const newVersion = version + 1;
  // 写入文件的路径
  const filePath = `${fileBaseDir}/${newVersion}`;
  const destFile = await Deno.open(filePath, {
    create: true,
    write: true,
    truncate: true,
  });

  if (req.body) {
    // pipeTo 结束时会自动关闭 destFile.writable,底层文件随之关闭,不能再手动 close
    await req.body.pipeTo(destFile.writable);
  } else {
    destFile.close();
  }
  await Deno.writeTextFile(`${fileBaseDir}/meta.json`, JSON.stringify({ version: newVersion }));

  const fileData = await Deno.stat(filePath);
  return {
    size: fileData.size,
    version: newVersion,
  };
}
