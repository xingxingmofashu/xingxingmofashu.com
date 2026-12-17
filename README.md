# xingxingmofashu.com

星星魔法术的个人主页。一个简单的 Vite + React 单页，使用 `@xingxingmofashu/ui` 的 `Card` 和 `Button`，没有路由和数据层。

## 本地开发

```bash
pnpm install
pnpm dev
```

## 构建与部署

```bash
pnpm build
```

构建输出在 `dist/`。推送到 `main` 后，`.github/workflows/deploy.yml` 会自动构建并发布到 GitHub Pages，站点地址为 <https://xingxingmofashu.com>。
