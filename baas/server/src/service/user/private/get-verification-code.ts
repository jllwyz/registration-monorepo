import { randomInt } from 'node:crypto';

export function getVerificationCode() {
  return Array.from({ length: 6 }, () => randomInt(0, 10)).join('');
}
