// faas 注册中心入口(脚手架)
// 规划路由:
//   POST   /registry/:service      注册实例
//   GET    /registry/:service      查询实例列表
//   DELETE /registry/:service/:id  注销实例
//   GET    /health                 健康检查

const SERVICE_NAME = 'faas-registry';

Deno.serve({ port: 8000 }, (req) => {
  const { pathname } = new URL(req.url);

  if (pathname === '/health') {
    return Response.json({ status: 'ok', service: SERVICE_NAME });
  }

  return Response.json({ service: SERVICE_NAME, message: 'faas registry' });
});
