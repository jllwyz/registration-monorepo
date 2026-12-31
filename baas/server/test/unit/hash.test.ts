import crypto from 'node:crypto';
import { describe, expect, it } from 'vitest';
import * as hash from '../../src/service/user/private/hash.js';

describe('hashPassword', () => {
  it('返回 32 位十六进制 salt 与 128 位十六进制 hash', () => {
    const { hash: passwordHash, salt } = hash.hashPassword('password123');

    expect(salt).toMatch(/^[0-9a-f]{32}$/);
    expect(passwordHash).toMatch(/^[0-9a-f]{128}$/);
  });

  it('相同密码多次哈希生成不同的 salt 与 hash', () => {
    const first = hash.hashPassword('same-password');
    const second = hash.hashPassword('same-password');

    expect(first.salt).not.toBe(second.salt);
    expect(first.hash).not.toBe(second.hash);
  });
});

describe('verifyPassword', () => {
  it('成功:正确密码校验通过', () => {
    const { hash: passwordHash, salt } = hash.hashPassword('正确密码');

    expect(hash.verifyPassword({
      candidatePassword: '正确密码',
      salt,
      hash: passwordHash,
    })).toBe(true);
  });

  it('失败:密码错误', () => {
    const { hash: passwordHash, salt } = hash.hashPassword('正确密码');

    expect(hash.verifyPassword({
      candidatePassword: '错误密码',
      salt,
      hash: passwordHash,
    })).toBe(false);
  });

  it('失败:salt 不匹配', () => {
    const { hash: passwordHash, salt } = hash.hashPassword('password123');
    const other = hash.hashPassword('password123');

    expect(hash.verifyPassword({
      candidatePassword: 'password123',
      salt: other.salt,
      hash: passwordHash,
    })).toBe(false);
  });

  it('失败:hash 被篡改', () => {
    const { hash: passwordHash, salt } = hash.hashPassword('password123');
    const tampered = (passwordHash.startsWith('0') ? '1' : '0') + passwordHash.slice(1);

    expect(hash.verifyPassword({
      candidatePassword: 'password123',
      salt,
      hash: tampered,
    })).toBe(false);
  });

  it('使用 PBKDF2-SHA512(1000 次迭代,64 字节)生成确定性哈希', () => {
    const salt = 'a'.repeat(32);
    const expected = crypto
      .pbkdf2Sync('password123', salt, 1000, 64, 'sha512')
      .toString('hex');

    expect(hash.verifyPassword({
      candidatePassword: 'password123',
      salt,
      hash: expected,
    })).toBe(true);
  });

  it('支持空密码', () => {
    const { hash: passwordHash, salt } = hash.hashPassword('');

    expect(hash.verifyPassword({
      candidatePassword: '',
      salt,
      hash: passwordHash,
    })).toBe(true);
    expect(hash.verifyPassword({
      candidatePassword: ' ',
      salt,
      hash: passwordHash,
    })).toBe(false);
  });
});
