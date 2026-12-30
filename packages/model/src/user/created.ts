// packages/model/src/user/created.ts
import { type Static, Type } from 'typebox';

export const createdSchema = Type.Object({
  email: Type.String({ format: 'email' }),
  accountName: Type.String({
    minLength: 6,
    maxLength: 18,
    pattern: '^[a-zA-Z0-9_]+$',
  }),
  password: Type.String({
    minLength: 8,
    maxLength: 18,
  }),
  verificationCode: Type.String({
    minLength: 6,
    maxLength: 6,
    pattern: '^[0-9]+$',
  }),
});
type T = typeof createdSchema;
// 这行是把运行时的 JSON Schema 对象转换成静态的 TypeScript 类型——TypeBox 的核心用法之一。
export type CreatedSchema = Static<typeof createdSchema>;
console.log(createdSchema);
