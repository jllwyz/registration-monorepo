// baas/fastify-learning/src/10-pluggable-jwt/plugins/my-authenticate.ts
import { type FastifyPluginAsync, type FastifyReply, type FastifyRequest } from 'fastify';
import { default as fp } from 'fastify-plugin';
import { type JWT, default as fastifyJwt } from '@fastify/jwt';

// 声明对外暴露的选项协议
interface AuthenticateOptions {
  JWT_SECRET: string;
}

export type Authenticate = (req: FastifyRequest, res: FastifyReply) => Promise<void>;

// 使用 declare 关键字增加 Fastify 的全局变量
declare module 'fastify' {
  interface FastifyRequest {
    jwt: JWT;
  }
  interface FastifyInstance {
    authenticate: Authenticate;
  }
}

// TODO. 之前为什么遗漏了这里？
declare module '@fastify/jwt' {
  interface FastifyJWT {
    user: { accountName: string };
  }
}

// 设置 token 过期时间为 10min
const authenticate: FastifyPluginAsync<AuthenticateOptions> = async (fastify, opts) => {
  fastify.register(fastifyJwt, {
    secret: opts.JWT_SECRET,
    sign: {
      expiresIn: '10m',
    },
  });

  const authenticate = async (req: FastifyRequest, res: FastifyReply) => {
    try {
      await req.jwtVerify();
    } catch (err) {
      res.send(err);
    }
  };

  fastify.decorate('authenticate', authenticate);
  fastify.addHook('preHandler', (req, rep, done) => {
    console.log('preHandler...', fastify.jwt);
    req.jwt = fastify.jwt;
    done();
  });
};

export default fp(authenticate, {
  fastify: '5.x',
  name: 'my-authenticate',
});
