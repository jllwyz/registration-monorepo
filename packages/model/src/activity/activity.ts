// packages/model/src/activity/activity.ts
import { type Static, Type } from 'typebox';
import { fileMetaSchema } from '../files/files.js';

// 新建活动协议
export const activitySchema = Type.Object({
  name: Type.String(),
  location: Type.String(),
  content: Type.String(),
  poster: Type.Optional(fileMetaSchema),
  enrollmentStartTime: Type.String(),
  enrollmentEndTime: Type.String(),
  maxParticipants: Type.Number(),
});

export type ActivitySchema = Static<typeof activitySchema>;
