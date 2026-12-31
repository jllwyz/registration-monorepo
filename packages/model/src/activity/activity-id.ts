// packages/model/src/activity/activity-id.ts
import { type Static, Type } from 'typebox';

// 活动 id 的协议，用户的信息由 token 解析得到
export const activityIdSchema = Type.Object({
  activityId: Type.Number(),
});

export type ActivityIdSchema = Static<typeof activityIdSchema>;
