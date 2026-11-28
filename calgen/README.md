# calgen

小学数学计算题生成器。技术栈：Next.js 16（App Router，静态导出）+ React 19 + MUI 9，测试使用 Vitest。

## 开发

```bash
npm install
npm start
```

开发服务器运行在 http://localhost:3000/calc/ （与线上 `/calc` 路径一致）。

## 构建

```bash
npm run build
npm run preview
```

`npm run build` 静态导出到 `out/`，按 `/calc/` 基础路径部署；部署时把 `out/` 挂载到 `/calc/` 即可。
`npm run preview` 在 http://localhost:4173/calc/ 预览导出结果（需先构建）。

## 测试与检查

```bash
npm test        # Vitest + Testing Library
npm run lint    # ESLint
```
