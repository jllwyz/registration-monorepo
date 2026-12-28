import { extname } from './deps.ts';

const CONTENT_TYPE_RAW = 'application/octet-stream';
const EXTENSION_TO_CONTENT_TYPE: Record<string, string> = {
  '.csv': 'text/csv',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xml': 'application/xml',
  '.zip': 'application/zip',
};

// 根据获取的文件扩展名获取content-type值。
export function getContentType(relativePath: string): string {
  return EXTENSION_TO_CONTENT_TYPE[extname(relativePath)] ?? CONTENT_TYPE_RAW;
}
