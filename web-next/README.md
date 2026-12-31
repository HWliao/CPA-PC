# CPA-PC 管理前端

源码基线：[CLI Proxy API Management Center v1.29.9](https://github.com/router-for-me/Cli-Proxy-API-Management-Center/tree/98adea3111c90721ad458d7c9b547376e2829b9e)。`src/cpaPc/` 存放监控、凭证粘贴、翻译及路由保存前的 CPA-PC 配置检查。旧前端源文件保留在根目录的 `web/`。

## 同步上游

1. 更新本机官方仓库，选定新标签。从上一个基线对照官方增删改，先确认要采纳的功能。
2. 更新 `src/` 中的官方文件，保留 `src/cpaPc/`。重新接上 `MainRoutes`、`MainLayout`、`VaultHeader`/`AuthFilesPage` 和 `i18n/index.ts`；检查支持监控选择器样式的 `Select.triggerClassName`、管理地址兼容和混合路由写入时的配置迁移检查。
3. 更新 npm 锁文件并运行 `npm ci`、`npm run verify`。用现有配置和 SQLite 的副本检查登录、路由写入、历史监控和凭证粘贴，再从仓库根目录运行 `npm run build:web`。

`npm run build` 仅生成 `dist/index.html`，便于在独立实例验证。根目录 `npm run build:web` 将构建结果发布为 `static/management.html`。
