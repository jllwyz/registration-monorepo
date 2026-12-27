// @monorepo/types 全局类型收束入口
// 消费方式:其他包 tsconfig 的 compilerOptions.types 数组加入 "@monorepo/types",
// 或在代码里 import "@monorepo/types" 副作用引入(module augmentation 场景)

export type Expect<T extends true> = T;

// 示例写法:向全局作用域扩展声明(按需删除/添加)
// declare global {
//   interface Window {
//     myFlag: boolean;
//   }
// }
