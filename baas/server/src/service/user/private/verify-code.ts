import { prisma } from '../../../utils/prisma.js';

export async function verifyCode(email: string, verificationCode: string): Promise<void> {
  // TODO 通过数据库查询验证码存在性, 先写死存在且有效期有28年
  const emailVerification = {
    verificationCode: verificationCode,
    expires: new Date('2028-01-01'),
  };
  // const emailVerification = await prisma.emailVerification.findUnique({
  //   where: {
  //     email,
  //   },
  // });

  if (!emailVerification) {
    throw new Error('验证码不存在');
  }

  if (emailVerification.verificationCode !== verificationCode) {
    throw new Error('验证码错误');
  }

  if (new Date() > new Date(emailVerification.expires)) {
    throw new Error('验证码已过期');
  }
}
