import { brightRed } from '@std/fmt/colors';

export function printError(msg: string) {
  console.log(`${brightRed('错误：')} ${msg}`);
}
