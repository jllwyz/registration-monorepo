# 错误 schema

```sh
hgtk@jialu-de-MacBook-Air.local registration-monorepo % curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X POST http://localhost:3000/login -d '{"username":1234}'
HTTP/1.1 400 Bad Request
Content-Length: 124
Connection: keep-alive
Content-Type: application/json; charset=utf-8
Date: Wed, 30 Dec 2026 03:44:40 GMT
Keep-Alive: timeout=4
Proxy-Connection: keep-alive

{"statusCode":400,"code":"FST_ERR_VALIDATION","error":"Bad Request","message":"body must have required property 'password'"}%
```

# 正确 schema

```sh
 hgtk@jialu-de-MacBook-Air.local registration-monorepo % curl -i -H "Accept: application/json" -H "Content-Type: application/json" -X POST http://localhost:3000/login -d '{"username":1234, "password": 123456}'
HTTP/1.1 200 OK
Content-Length: 39
Connection: keep-alive
Content-Type: application/json; charset=utf-8
Date: Wed, 30 Dec 2026 03:44:48 GMT
Keep-Alive: timeout=4
Proxy-Connection: keep-alive

{"username":"1234","password":"123456"}%
```

# 响应错误Schema

```sh
hgtk@jialu-de-MacBook-Air.local registration-monorepo % curl -i  http://localhost:3000/users
HTTP/1.1 500 Internal Server Error
Content-Length: 88
Connection: keep-alive
Content-Type: application/json; charset=utf-8
Date: Wed, 30 Dec 2026 03:46:23 GMT
Keep-Alive: timeout=4
Proxy-Connection: keep-alive

{"statusCode":500,"error":"Internal Server Error","message":"\"username\" is required!"}%
hgtk@jialu-de-MacBook-Air.local registration-monorepo %
```

# 正确响应schema

```sh
hgtk@jialu-de-MacBook-Air.local registration-monorepo % curl -i  http://localhost:3000/users
HTTP/1.1 200 OK
Content-Length: 51
Connection: keep-alive
Content-Type: application/json; charset=utf-8
Date: Wed, 30 Dec 2026 03:48:04 GMT
Keep-Alive: timeout=4
Proxy-Connection: keep-alive

[{"username":"test user"},{"username":"test user"}]%
hgtk@jialu-de-MacBook-Air.local registration-monorepo %
```
