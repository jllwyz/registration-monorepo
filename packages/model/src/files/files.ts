// packages/model/src/files/files.ts
import { type Static, Type } from 'typebox';

export const fileMetaSchema = Type.Object({
  url: Type.String(),
  name: Type.String(),
  type: Type.Union([
    Type.Literal('IMAGE'),
    Type.Literal('VIDEO'),
    Type.Literal('AUDIO'),
    Type.Literal('DOCUMENT'),
    Type.Literal('OTHER'),
  ]),
  attributeType: Type.Union([
    Type.Literal('POSTER'),
    Type.Literal('AVATAR'),
    Type.Literal('ATTACHMENT'),
    Type.Literal('COVER'),
    Type.Literal('OTHER'),
  ]),
});
export type FileMetaSchema = Static<typeof fileMetaSchema>;
