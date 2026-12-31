// packages/model/src/user/login.ts
import { type Static, Type } from 'typebox';

export const loginSchema = Type.Object({
  accountName: Type.String(),
  password: Type.String(),
});

export type LoginSchema = Static<typeof loginSchema>;
