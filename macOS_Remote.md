# macOS 作为远程开发机（Windows + VS Code Remote-SSH）

> 环境：macOS 12.7.6（Monterey）｜用户 `jialuzhang`｜局域网 IP `192.168.5.218`
> 项目：pnpm + TypeScript / Vue monorepo

## 目标架构

```
Windows（VS Code 客户端）──SSH──▶ Mac（远程开发机，跑代码/终端/Node/pnpm）
```

---

## 阶段一：Mac 开启 SSH 服务（远程登录）

```bash
sudo systemsetup -setremotelogin on
```

或：**系统设置 → 通用 → 共享 → 打开"远程登录"**（允许 `jialuzhang` 用户）

验证是否开启：

```bash
sudo systemsetup -getremotelogin   # 应输出 Remote Login: On
```

## 阶段二：SSH 密钥免密登录（已完成 ✅）

Windows 端生成密钥（PowerShell）：

```powershell
ssh-keygen -t ed25519
```

将公钥追加到 Mac 的 `~/.ssh/authorized_keys`（本机已完成）：

```bash
mkdir -p ~/.ssh && chmod 700 ~/.ssh
echo '<ssh-ed25519 公钥内容>' >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

从 Windows 测试连接：

```powershell
ssh jialuzhang@192.168.5.218
```

## 阶段三：网络连通（三选一）

| 场景 | 方案 | 说明 |
|---|---|---|
| 同一局域网 | 直连 `192.168.5.218` | 最简单，无需配置 |
| 跨网络/公网 | **Tailscale**（推荐） | 两台机器各装 Tailscale，虚拟 IP 互联，免公网 IP/端口映射 |
| 有公网 IP | 路由器端口转发 22 端口 | 需配合动态 DNS + 强密钥，安全性要求高 |

注意：macOS 防火墙若开启，需允许 `sshd` 传入连接。

## 阶段四：Mac 端开发环境准备

```bash
# 1. Xcode 命令行工具（编译原生模块必需）
xcode-select --install

# 2. Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 3. Node（建议 nvm / fnm 管理版本）+ pnpm
brew install nvm pnpm   # 或: corepack enable
```

**防休眠**（远程开发时 Mac 不能睡眠）：

- 系统设置 → 电池/节能器 → 防止电脑自动进入睡眠
- 或允许网络唤醒：`sudo pmset -a womp 1`

## 阶段五：Windows 端 VS Code 配置

1. 安装 **VS Code**
2. 安装扩展：**Remote - SSH**（`ms-vscode-remote.remote-ssh`）
3. `Ctrl+Shift+P` → **Remote-SSH: Open SSH Configuration File**，添加：

   ```
   Host mac-dev
       HostName 192.168.5.218      # 或 Tailscale IP
       User jialuzhang
       IdentityFile C:\Users\<你>\.ssh\id_ed25519
   ```

4. `Ctrl+Shift+P` → **Remote-SSH: Connect to Host...** → 选 `mac-dev`
5. 连接后打开文件夹：`/Users/jialuzhang/MyCode/registration-monorepo`
6. 首次连接 VS Code 会自动在 Mac 上安装 VS Code Server

## 阶段六：优化体验（可选）

- **Git 凭据**：Mac 侧配置 `~/.git-credentials` 或 `gh auth login`
- **端口转发**：VS Code 自动检测 dev server（如 `pnpm dev` 的 5173 端口），Windows 浏览器可直接访问 `localhost:5173`
- **备选方案**：`code tunnel`（VS Code 官方隧道，无需 SSH/公网，适合无管理员权限场景）

---

## 执行清单

- [x] Windows 生成 SSH 密钥，公钥追加到 Mac `~/.ssh/authorized_keys`
- [x] Mac 开启远程登录（SSH）
- [X] 确认两台机器网络互通（`ping 192.168.5.218` / Tailscale）
- [x] Windows VS Code Remote-SSH 连接测试
- [x] Mac 安装 Xcode CLT / Node / pnpm
- [x] 设置防休眠
