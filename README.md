# 物流定价系统

面向跨境电商卖家的物流成本与定价管理系统。输入产品尺寸、重量、采购成本和物流方案，系统自动过滤不合规渠道，按价格或时效选出最优方案，并反推出可解释的售价。

> 本项目曾上线运营，现作为代码存档和可复用脚手架公开。原线上实例已停止。

## 在线演示

https://hbgangcn1.github.io/ozon-pricing/

这是纯前端静态演示：使用浏览器内 mock 数据和演示登录，不连接 FastAPI、PostgreSQL、支付或微信接口。它用于快速查看界面与核心定价流程，不代表完整后端能力。

本地构建演示：

```bash
cd frontend
npm install
npm run build:demo
```

构建产物在 `frontend/dist/`，包含 `index.html`、`404.html` 和 `/ozon-pricing/` 前缀的静态资源。部署细节见 [docs/deploy-pages.md](docs/deploy-pages.md)。

## 功能

- 产品与物流方案管理
- 多渠道成本计算：实重、体积重、计泡、尺寸限制、圆柱限制
- 智能定价：按目标利润率、佣金、广告费、汇率反推售价
- 价格优先 / 速度优先两套选优逻辑
- Excel 批量导入与 CSV 导出
- 用户、订阅、统计、操作日志
- JWT 认证、请求限流、会话安全

## 技术栈

| 层 | 技术 |
| --- | --- |
| 后端 | FastAPI、SQLAlchemy 2.0 async、PostgreSQL、Alembic |
| 前端 | React 18、Vite、Tailwind CSS、shadcn/ui、Zustand |
| 测试 | pytest、Vitest、Playwright |
| 部署 | systemd + nginx，见 [deploy/README.md](deploy/README.md) |

## 本地启动

### 环境要求

- Python 3.11+
- Node.js 20+
- PostgreSQL 14+

### 1. 安装依赖

Windows：

```bat
python -m venv .venv
.venv\Scripts\pip install -r requirements.txt
cd frontend
npm install
cd ..
```

Linux / macOS：

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cd frontend && npm install && cd ..
```

### 2. 配置数据库

创建数据库：

```bash
createdb -U postgres logistics
```

如果 `createdb` 不在 PATH，使用 PostgreSQL 安装目录下的 `bin`，或执行：

```bash
psql -U postgres -c "CREATE DATABASE logistics;"
```

复制环境变量模板：

```bat
copy env.template .env
```

Linux / macOS：

```bash
cp env.template .env
```

编辑 `.env`，至少设置以下字段：

```env
DB_TYPE=postgresql
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=logistics
POSTGRES_USER=postgres
POSTGRES_PASSWORD=你的数据库密码
JWT_SECRET_KEY=至少32位随机字符串
SESSION_HMAC_SECRET=至少32位随机字符串
ALLOWED_ORIGINS=http://localhost:3001
```

生成随机密钥：

```bash
python -c "import secrets; print(secrets.token_urlsafe(64))"
```

当前后端只支持 PostgreSQL。`env.template` 里的 sqlite 选项是历史遗留，不要使用。

### 3. 初始化表结构

全新数据库：

```bat
.venv\Scripts\python.exe scripts\bootstrap_db.py
```

Linux / macOS：

```bash
.venv/bin/python scripts/bootstrap_db.py
```

已有数据库只跑迁移：

```bat
.venv\Scripts\alembic.exe upgrade head
```

Linux / macOS：

```bash
.venv/bin/alembic upgrade head
```

### 4. 启动

Windows：

```bat
start_dev.bat
```

也可以使用 PowerShell：

```powershell
.\start_dev.ps1
```

关闭 `start_dev` 打开的两个窗口即可停止服务。

Linux / macOS，开两个终端：

```bash
.venv/bin/python -m uvicorn api.main:app --reload --host 0.0.0.0 --port 8003
```

```bash
cd frontend
npm run dev
```

启动后访问：

- 前端：http://localhost:3001
- 后端：http://localhost:8003
- API 文档：http://localhost:8003/docs
- 健康检查：http://localhost:8003/health

快速验证：

```bash
curl http://localhost:8003/health
curl http://localhost:8003/api/exchange/rates
```

`/health` 返回 `db_ok: true` 说明数据库连接正常。没有 Redis 时 `redis_ok` 为 false，不影响核心功能。

### 5. 创建账号

打开 http://localhost:3001/register 注册。密码至少 13 位，包含大写字母、小写字母、数字和特殊字符。

需要管理员权限时，把已注册账号提升为 admin：

```bash
psql -U postgres -d logistics -c "UPDATE users SET role='admin' WHERE username='你的用户名';"
```

重新登录后生效。

## 测试

### 后端

安装测试依赖：

```bat
.venv\Scripts\pip install -r requirements_test.txt
```

测试需要一个可用的 PostgreSQL 数据库，并在 `.env` 中设置 `POSTGRES_PASSWORD`。pytest 会为每个 worker 建独立 schema，数据库用户需要有 CREATE 权限。

运行：

```bat
.venv\Scripts\python -m pytest tests/ --tb=short
```

### 前端

```bash
cd frontend
npm run test
```

### E2E

```bash
cd frontend
npm run test:e2e
```

E2E 需要后端运行在 8003 端口，并准备测试账号。

## 项目结构

```text
.
├── api/                 FastAPI 路由与请求模型
├── models/              SQLAlchemy ORM 模型
├── db/                  数据访问层
├── pricing/             定价与物流成本计算
├── xlsx_import/         Excel 导入解析
├── security/            JWT 与安全工具
├── services/            业务服务
├── alembic/             数据库迁移
├── scripts/             初始化与运维脚本
├── frontend/            React 前端
├── tests/               后端测试
├── deploy/              systemd + nginx 部署脚手架
├── database.py          数据库连接
├── db_config.py         数据库配置
└── requirements.txt     Python 依赖
```

## 部署

后端和 nginx：见 [deploy/README.md](deploy/README.md)。全新数据库先执行 `scripts/bootstrap_db.py`，再运行 `deploy/deploy.sh`。`deploy.sh` 默认执行 `alembic upgrade head`，假定数据库已有基础 schema。

静态演示：见 [docs/deploy-pages.md](docs/deploy-pages.md)。

## 常见问题

### 端口被占用

`start_dev.bat` 会清理 8003 和 3001 端口。也可以手动结束占用进程。

### 数据库连接失败

确认 PostgreSQL 正在运行，`.env` 中的 `POSTGRES_*` 正确，数据库已创建。

### 迁移失败：relation "logistics" does not exist

空数据库不能直接跑 `alembic upgrade head`。先执行：

```bat
.venv\Scripts\python.exe scripts\bootstrap_db.py
```

### Node 版本过低

前端要求 Node.js 20 或更高。

### 首次启动没有账号

打开 `/register` 注册，或按上面的 SQL 把账号提升为 admin。

## 环境版本

- Python 3.11+
- Node.js 20+
- PostgreSQL 14+
