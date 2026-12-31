我来读一下这个文件，看看参加活动的完整逻辑和并发竞争处理。
我再看下依赖的辅助函数和数据库模型，确认并发控制的具体细节。
先给一张并发竞争的时序图，再逐段拆开讲。

## 一句话概括

参加活动用 **「事务外预检 + 事务内带版本号条件的 CAS 更新」** 来竞争名额：谁先拿到数据库行锁把 `participantsCount` 从 `N` 改成 `N+1`，谁就抢到名额；其余并发请求的条件匹配不到行，直接抛出「发生冲突，请重试」。

## 1. 前置校验（事务外，第 12–45 行）

1. `getUserId(accountName)` 把登录账号解析成 `userId`；`getActivity(activityId)` 读取活动行。
2. 依次检查：
   - 状态必须是 `ONLINE`（`checkActivityStatus`）；
   - 不能参加自己发起的活动（`publisherId === userId`）；
   - `enrollmentEndTime < now` → 报名已结束；`enrollmentStartTime > now` → 报名未开始；
   - `participantsCount >= maxParticipants` → 活动人数已满；
   - `usersOnActivities.findFirst({ activityId, userId })` 已存在 → 已经参加过了（数据库层还有 `@@unique([userId, activityId])` 兜底）。
3. 记下读到的 `participantsCountCurrent = N`，算出 `participantsCountNew = N + 1`，然后进入事务。

注意 `Activity.participantsCount` 是一个**冗余计数字段**（`schema.prisma:89`），真正的报名关系是 `UsersOnActivities` 表。

## 2. 竞争的核心（第 47–67 行）

```ts
await prisma.$transaction(async (tx) => {
  const res = await tx.activity.updateMany({
    where: { id: input.activityId, participantsCount: participantsCountCurrent },
    data: { participantsCount: participantsCountNew },
  });
  if (res.count === 0) throw new Error('发生冲突，请重试');
  await tx.usersOnActivities.create({ data: { activityId, userId } });
});
```

这条 `updateMany` 等价于带条件的原子更新：

```sql
UPDATE Activity
SET participantsCount = N + 1
WHERE id = ? AND participantsCount = N
```

这就是 **CAS（Compare-And-Swap）/ 乐观锁**：

- MySQL InnoDB 对同一活动行加**行级排他锁**，多个请求被串行化；
- 第一个拿到锁的请求把 `count` 从 `N` 改成 `N+1` 并提交；
- 后面请求再执行同样的 UPDATE 时，WHERE 里的 `participantsCount = N` 已经不成立，返回 `count = 0`，抛异常回滚，不会写入报名记录；
- 只有 CAS 成功，才在同一个事务里 `usersOnActivities.create` 插入报名关系，保证「计数 +1」和「生成报名记录」原子一致。

## 3. 多人同时参加时的实际表现

假设 `maxParticipants = 100`、当前 `count = 98`，10 个人同时报名：

- 这 10 个请求大概率都读到 `N = 98`，都算出 `N+1 = 99`；
- 事务里 **只有 1 个** CAS 能成功，其余 9 个全部拿到 `res.count === 0`，报「发生冲突，请重试」；
- 也就是说：**并不是「剩 2 个名额就能同时成功 2 人」**，同一快照下最多 1 人成功，其他人必须重新发起请求、读到最新的 `count = 99` 才有机会再抢一次。

胜出顺序没有业务队列或 FIFO，完全取决于**谁先抢到数据库行锁**，本质是「先到先得 + 失败重试」。

## 4. 两道防线保证了什么

| 风险             | 防护手段                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 名额超卖         | CAS 条件 + 事务外 `count < maxParticipants` 校验；`count` 目前只增不减，所以单调递增保证不会越过上限                                        |
| 同一用户重复报名 | `@@unique([userId, activityId])` 唯一索引兜底；并发双请求即使都过了事务外查重，第二个也会在 `create` 时报错并回滚事务，连带撤销 count 的 +1 |

## 5. 值得注意的几个局限

- **没有自动重试**：竞争者拿到的是 `Error('发生冲突，请重试')`，而 `routes/activity/join/index.ts:21-27` 把所有 Error 统一包成 `500 InternalServerError`。高并发抢名额时，客户端需要做有限次数的重试（带退避）才能把冲突转化为「抢到」或「活动人数已满」。
- **所有校验都在事务外**：活动状态、报名起止时间、人数、查重都是基于事务开始前的快照，存在 TOCTOU 窗口（例如校验通过后活动被 `cancel` 或报名刚好截止，仍可能写入成功）。
- **CAS 条件里没有上限判断**：目前靠「前置校验 + count 只增不减」保证不超卖；如果以后加「退出活动」把 `participantsCount` 减回去，就应在 UPDATE 的 WHERE 里同时加上 `participantsCount < maxParticipants`，否则旧快照可能把已减回去的计数重复加一次。
- **连接池较小**：`src/utils/prisma.ts:11` 的 `connectionLimit: 5`，配合交互式事务，瞬时高并发下还可能出现等待连接或事务超时。
