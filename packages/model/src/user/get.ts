// packages/model/src/user/get.ts
import { type Static, Type } from 'typebox';

export const getSchema = Type.Object({ accountName: Type.String(), email: Type.String() });
export type GetSchema = Static<typeof getSchema>;
