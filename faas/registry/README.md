
# Deno + oak
使用Deno的oak框架开发一个基于localStorage的服务注册中心，作为所有对外提供服务的出口。

## 目录结构
```
registry
├── cfg.json                // 放置注册中心配置，如分配端口范围等
├── deps.ts                 // 放置注册中心项目的 Deno 的依赖
├── package.json            // 管理运行命令
├── server.ts               // 注册中心项目的启动入口
└── src
    ├── healthcheck
    │   ├── controller
    │   │   └── get.ts      // 负责处理 GET 请求的 controller
    │   ├── mod.ts          // 健康检查接口的对外导出声明文件
    │   └── service
    │       └── health-status.ts // 返回服务的健康状态和版本信息
    ├── router.ts           // 进行 oak 路由注册的文件
    ├── utils.ts            // 工具文件
    └── version.ts          // 记录服务启动时间和版本信息
```

