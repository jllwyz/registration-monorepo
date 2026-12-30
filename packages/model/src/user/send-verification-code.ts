// packages/model/src/user/send-verification-code.ts
import { type Static, Type } from 'typebox';

export const sendVerificationCodeSchema = Type.Object({
  email: Type.String({ format: 'email' }),
});

export type SendVerificationCodeSchema = Static<typeof sendVerificationCodeSchema>;
