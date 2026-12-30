// packages/model/src/user/token.ts
import { type Static, Type } from 'typebox';

export const tokenSchema = Type.Object({
  token: Type.String(),
});

export type TokenSchema = Static<typeof tokenSchema>;
