# 缺少 param，返回 400：body should have required property 'param'

```sh
curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X POST http://localhost:3000/user -d '{}'
```

# param 是字符串，返回 400：body.param should be number

```sh
curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X POST http://localhost:3000/user -d '{"param":"abcd"}'
```

# param 是数字，校验通过，返回 { "param": 1234 }

```sh
curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X POST http://localhost:3000/user -d '{"param":1234}'
```

# 示例

```sh
hgtk@jialu-de-MacBook-Air.local registration-monorepo % curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X POST http://localhost:3000/user -d '{}'
HTTP/1.1 400 Bad Request
Content-Length: 121
Connection: keep-alive
Content-Type: application/json; charset=utf-8
Date: Wed, 30 Dec 2026 03:24:36 GMT
Keep-Alive: timeout=4
Proxy-Connection: keep-alive

{"statusCode":400,"code":"FST_ERR_VALIDATION","error":"Bad Request","message":"body must have required property 'param'"}%
hgtk@jialu-de-MacBook-Air.local registration-monorepo % curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X POST http://localhost:3000/user -d '{"param":"abcd"}'
HTTP/1.1 400 Bad Request
Content-Length: 106
Connection: keep-alive
Content-Type: application/json; charset=utf-8
Date: Wed, 30 Dec 2026 03:24:56 GMT
Keep-Alive: timeout=4
Proxy-Connection: keep-alive

{"statusCode":400,"code":"FST_ERR_VALIDATION","error":"Bad Request","message":"body/param must be number"}%
hgtk@jialu-de-MacBook-Air.local registration-monorepo % curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X POST http://localhost:3000/user -d '{"param":1234}'
HTTP/1.1 200 OK
Content-Length: 14
Connection: keep-alive
Content-Type: application/json; charset=utf-8
Date: Wed, 30 Dec 2026 03:25:11 GMT
Keep-Alive: timeout=4
Proxy-Connection: keep-alive

{"param":1234}%
hgtk@jialu-de-MacBook-Air.local registration-monorepo %
```
