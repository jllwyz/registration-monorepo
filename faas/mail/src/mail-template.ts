// faas/mail/src/mail-template.ts
import { template, intersect } from '../deps.ts';

/**
 * MailTemplate类的构造函数接收三个参数：templateContent、argsDict和subject，分别为邮件模板、填入参数和邮件主题。
 * TODO. 学习一下这个泛型写法
 类泛型 T extends Record<string, string>

    T 表示邮件模板的参数字典，约束为「键是 string、值也必须是 string 的对象」。
    约束只作用于 argsDict 和 render(args)，保证模板插值的数据都是字符串。
    一个容易踩的细节：type Args = { code: string } 满足该约束，但 interface Args { code: string } 不满足（interface 没有隐式索引签名），
    会报 does not satisfy the constraint 'Record<string, string>'
 */
export class MailTemplate<T extends Record<string, string>> {
  constructor(
    private templateContent: string,
    private argsDict: T,
    private subject: string,
  ) {}

  public render(args: T) {
    return {
      html: template(this.templateContent, {})(args),
      subject: this.subject,
    };
  }

  public isArgsValid(args: string[]): boolean {
    const argsDictKeys = Object.keys(this.argsDict);
    const common = intersect(argsDictKeys, args);
    return common.length === argsDictKeys.length;
  }
}
