// baas/fastify-learning/src/06-json-schema-type-tool/routes/login.ts
import { type FastifyPluginAsync, type FastifyRequest } from 'fastify';
import { type Static, Type } from 'typebox';
import errors from 'http-errors';

const loginSchema = Type.Object({
  username: Type.String(),
  password: Type.String(),
});

// Static函数将loginSchema类型转换为静态类型LoginSchema
type LoginSchema = Static<typeof loginSchema>;

const login: FastifyPluginAsync = async (fastify) => {
  fastify.post(
    '/login',
    { schema: { body: loginSchema } },
    async (req: FastifyRequest<{ Body: LoginSchema }>) => {
      const { username, password } = req.body;
      if (username != password) {
        throw new errors.Unauthorized();
      }
      return { token: fastify.jwt.sign({ username }) };
    },
  );
};

export default login;
