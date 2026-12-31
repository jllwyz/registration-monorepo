// packages/model/src/activity/join-activity.ts
import { type Static, Type } from 'typebox';

export const joinActivitySchema = Type.Object({
  activityId: Type.Number(),
});

export type JoinActivitySchema = Static<typeof joinActivitySchema>;
