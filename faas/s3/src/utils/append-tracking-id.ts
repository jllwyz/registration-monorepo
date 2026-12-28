/**
 appendTrackingId 函数的作用是在响应的HTTP头中添加一个名为 x-tracking-id 的自定义属性。
 在路由进入时，对于所有的controller生成一个随机的id，这样可以根据这个id来区分不同的日志，
 最后在路由回传时，把这个id放在HTTP头中，如果有错误发生，可以根据id进行HTTP请求分析。
 */
export function appendTrackingId(rep: Response, id: string) {
  if (!rep) {
    return;
  }
  rep.headers.set('x-tracking-id', id);
}
