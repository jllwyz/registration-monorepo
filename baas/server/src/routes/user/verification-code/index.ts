// baas/server/src/routes/user/verification-code/index.ts
import type { FastifyPluginAsync } from 'fastify';
import { UserModel } from '@monorepo/model';
import { UserService } from '../../..//service/index.js';

const user: FastifyPluginAsync = async (fastify) => {
  fastify.post<{
    Body: UserModel.SendVerificationCodeSchema; // TS类型
  }>(
    '/user/verification-code',
    {
      schema: {
        body: UserModel.sendVerificationCodeSchema, // 运行时schema
      },
    },
    async (req, rep) => {
      try {
        await UserService.sendVerificationCode(req.body);
      } catch (e) {
        rep.log.error(e);
        if (e instanceof Error) {
          rep.status(500).send({ message: e.message });
          return;
        }
        rep.status(500).send({ message: '未知错误' });
      }
    },
  );
};

export default user;
