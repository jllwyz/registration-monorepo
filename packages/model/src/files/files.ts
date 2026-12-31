// packages/model/src/files/files.ts
import { type Static, Type } from 'typebox';

export const fileMetaSchema = Type.Object({
  url: Type.String(),
  name: Type.String(),
  type: Type.Union([Type.Literal('IMAGE')]),
  attributeType: Type.Union([Type.Literal('POSTER')]),
});
export type FileMetaSchema = Static<typeof fileMetaSchema>;
