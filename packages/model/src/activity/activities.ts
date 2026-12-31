// packages/model/src/activity/activities.ts
import { type Static, Type } from 'typebox';
import { activitySchema } from './activity.js';

// TODO. 这是什么意思
const activityShowSchema = Type.Intersect([
  activitySchema,
  Type.Object({
    participantsCount: Type.Number(),
    id: Type.Number(),
    status: Type.Union([
      Type.Literal('PREPARE'),
      Type.Literal('ONLINE'),
      Type.Literal('DONE'),
      Type.Literal('CANCELLED'),
    ]),
  }),
]);

export const activitiesSchema = Type.Object({
  activities: Type.Array(activityShowSchema),
  userPublishActivities: Type.Array(activityShowSchema),
  userJoinActivities: Type.Array(activityShowSchema),
});

export type ActivitiesSchema = Static<typeof activitiesSchema>;
export type ActivityShowSchema = Static<typeof activityShowSchema>;
