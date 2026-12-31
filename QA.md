# QA

## 问题

为什么我在 @faas/mail/ 目录下通过deno add 了几个node 包，依赖信息会记录在这个文件 @pnpm-lock.yaml ,只需要回答原因，不要修改代码。

## 现象

```sh
 $ git diff pnpm-lock.yaml

 diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
 index fb96074..31ff0ec 100644
 --- a/pnpm-lock.yaml
 +++ b/pnpm-lock.yaml
 @@ -297,6 +297,19 @@ importers:
          specifier: ^7.10.1
          version: 7.10.1(@types/node@26.6.12)(@types/react@19.3.4)(magicast@0.5.5)(react-dom@19.3.1(react@19.3.1))(react@19.3.1)(typescript@6.0.3)

 +  faas/mail:
 +    dependencies:
 +      lodash-es:
 +        specifier: ^4.18.1
 +        version: 4.18.1
 +      nodemailer:
 +        specifier: ^11.4.1
 +        version: 11.4.1
 +    devDependencies:
 +      '@types/lodash-es':
 +        specifier: ^4.17.12
 +        version: 4.17.12
 +
    faas/registry: {}

    faas/s3: {}
```

## 原因

`deno add` 只是把 npm 包写进 `faas/mail/package.json` 的 `dependencies`（Deno 对 npm: 依赖的兼容方式就是落到 `package.json`）。而 `fapm-lock.yaml` 里的新条目是**之后 pnpm 侧的动作**产生的：

1. **`faas/mail` 是 pnpm workspace 成员**：根目录 `pnpm-workspace.yaml` 把 `faas/**` 列进了 `packages`，所以 `faas/mail` 会被 pnpm 视为一个 workspace 包（lockfile 的 `importers:` 段就是按 workspace 成员逐个记录的，`faas/mail` 正好出现在 `faas/registry`、`faas/s3` 旁边）。

2. **pnpm-lock 记录的是"每个 importer 的依赖解析结果"**：只要你在这个 monorepo 里跑过任何一次 `pnpm install`（或 `pnpm add`、`pnpm i --lockfile-only`，也包括某些会触发 install 的脚本），pnpm 就会扫描所有 workspace 包的 `package.json`。它发现 `faas/mail` 声明了 `lodash-es`、`nodemailer`、`@types/lodash-es`，就把这些解析结果写进 `importers: faas/mail:` 段，并在 `packages:` / `snapshots:` 段补齐对应的包条目 —— 这正是你 diff 里看到的三段新增内容。

3. **Deno 自己的记录在别处**：`faas/mail/deno.lock` 才是 Deno 的锁文件，`deno add` 更新的是它和 `deno.json`/`package.json`。pnpm-lock 的变动与 Deno 无关，纯粹是因为你的包管理器（pnpm）下次扫描 workspace 时"顺手"把新声明的依赖纳入了自己的锁文件。

简言之：**`deno add` 写入 `package.json` → `faas/mail` 是 pnpm workspace 成员 → 下次 pnpm install 扫描到新依赖 → 写进 `pnpm-lock.yaml`**。如果不想让 pnpm 管这个包，可以把 `faas/mail` 从 `pnpm-workspace.yaml` 的 `faas/**` 里排除（如加 `'! faas/mail'`）。
