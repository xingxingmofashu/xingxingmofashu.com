# xingxingmofashu.com

星星魔法术的个人主页。一个简单的 Vite + React + TypeScript 单页，使用 `@xingxingmofashu/ui`，没有路由和数据层。

## 本地开发

```bash
pnpm install
pnpm dev
```

## 构建与部署

```bash
pnpm build   # tsc --noEmit && cf build
pnpm deploy  # cf deploy
```

构建产物在 `.cloudflare/output/v1/`，Cloudflare Worker 名为 `xingxingmofashu`。
