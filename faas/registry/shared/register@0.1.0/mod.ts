import { Status } from '@oak/oak';
// import cfg from '../../cfg.json' with { type: 'json' };

export async function register(path: string[], filePath: string): Promise<number> {
  const res = await fetch(`http://localhost:7001/v1/registry`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      path,
      filePath,
    }),
  });

  if (res.status !== Status.OK) {
    throw new Error('注册失败');
  }
  const { port } = await res.json();
  return port;
}
