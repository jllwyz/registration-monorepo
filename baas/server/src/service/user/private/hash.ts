import crypto from 'node:crypto';

export function hashPassword(password: string): {
  hash: string;
  salt: string;
} {
  // 创建一个唯一的盐数据
  const salt = crypto.randomBytes(16).toString('hex');

  // 使用 1000 次迭代生成哈希值
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');

  return { hash, salt };
}

export function verifyPassword({
  candidatePassword,
  salt,
  hash,
}: {
  candidatePassword: string;
  salt: string;
  hash: string;
}): boolean {
  const candidateHash = crypto
    .pbkdf2Sync(candidatePassword, salt, 1000, 64, 'sha512')
    .toString('hex');

  // 如果哈希和生成的哈希一致，说明密码正确
  return candidateHash === hash;
}
