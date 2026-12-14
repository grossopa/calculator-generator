# AGENTS.md

小学数学练习生成器（计算题 + 应用题），纯前端静态站点。本文档给在本仓库工作的编码代理使用。

## 仓库结构

- 仓库根目录只有说明文件和 `calgen/` 应用目录；所有源码、测试和 npm 命令都在 `calgen/` 下执行。
- 技术栈版本（与 `calgen/package.json`、`calgen/README.md` 保持一致）：Next.js 16.4.6（App Router，静态导出）、React 19.3.1、MUI 9.6.0、Vitest 5.1.2、ESLint 9.39.5，Node 24。升级依赖时同步更新 `calgen/README.md` 和本节的版本号。
- 语言是 JavaScript/JSX（无 TypeScript），ESM，路径别名 `@/` 指向 `calgen/`。

目录要点：

- `calgen/app/`：路由入口。`page.jsx`（计算题）、`word-problems/page.jsx`（应用题）、`layout.jsx`、`globals.css`（含 A4 `@page` 与 `.noprint` 打印规则）。
- `calgen/components/`：`CalculatorApp.jsx`（单页/多页模式切换与单页状态）、`HeaderView.jsx`（参数表单）、`QuickBarView.jsx`（快捷题型侧栏）、`QuestionTitleView.jsx` / `QuestionView.jsx`、`MultiPageView.jsx`（多页打印）、`WordProblemApp.jsx`（应用题）。组件样式的同目录 CSS 按需在组件或 layout 中引入。
- `calgen/lib/calc/`：`generateQuestions.js`（题目生成入口、去重、质量过滤、比大小）、`quickExercises.js`（快捷题型预设，稳定 key 为 `组下标-按钮下标`，如 `4-1`）、`gradeExercises.js`（年级 1–6 → 题型 label 池）、`state.js`（单页设置 reducer 与 URL 查询参数同步）。
- `calgen/lib/generators/`、`calgen/lib/models/`：公式树、数字型题、余数除法等底层生成器。
- `calgen/lib/wordProblems/`：`catalog.js`（对外的年级/知识点查询与组题）、`grade1.js`–`grade6.js`（每年级 160 个模板、7–9 个知识点，共 960 个模板）、`helpers.js` / `operations.js`。
- `calgen/tests/`：Vitest + Testing Library（jsdom），`setup.js` 自动 cleanup。

## 常用命令（均在 calgen/ 下）

```bash
npm start            # 开发服务器 http://localhost:3000/calc/
npm test             # Vitest 全量测试
npm run lint         # ESLint
npm run build        # 静态导出到 out/
npm run preview      # 预览 out/：http://localhost:4173/calc/
```

## 产品规则（修改生成器/打印时必须保持）

- 不显示答案，也不生成答案页；这是用户明确拒绝的功能。
- 需要未知数题型时通过“填空位置”（`blank`）实现，不要新增独立题型。
- 去重是软去重：尽量生成不重复题目，凑不满数量时允许用合法重复题补齐（`generateQuestions.js`、`wordProblems/catalog.js` 中的 `MAX_UNIQUE_MISSES`）。
- 质量底线：乘法两个因数都 ≥ 2；整除排除除数和商为 1；余数除法只排除除数 1（允许除数 2 和余数 0）；加减法刻意保留 0 和 1。逻辑在 `isTooSimpleFormula`。
- 比大小使用独立 `compare` 模式，把两个完整算式用 `○` 连接。
- 多页打印（`MultiPageView.jsx`）：
  - 先选年级（默认二年级），再从该年级题型池中选择；题型下拉始终按当前年级过滤。
  - 单页最多 50 题（已验证的一页 A4 上限），每种题型最多 20 页，随机生成最多 20 页。
  - 切换年级时保留仍属于新年级的题型，其余重映射为该年级默认题型，并清空已生成结果。
  - 随机生成每页一种题型，页型不重复直到该年级题型池用完（洗牌且避免与上一页相同）。
  - 页面上“添加题型 / 生成多页”位于“自定义题型”标题行右侧；每页打印强制分页（`break-after: page`）。
  - 新增可打印题型必须实测其配置题量能放进一页 A4。
- 应用题：结果只允许整数或最多两位小数且非负，题干含“？”，单页最多 10 题；每个知识点须能生成 10 道不重复题。
- 界面文案和 `aria-label` 使用中文；打印时控件通过 `.noprint` 隐藏。

## 验证要求

- 代码改动后至少运行 `npm test`、`npm run lint`、`npm run build`。
- `tests/wordProblems.test.js` 里全模板抽样测试（960 模板 × 80 次）耗时较长，单独设置了 30s 超时，不要移除。
- 涉及 UI、打印或多页布局的改动，除单测外还应构建后用 `npm run preview` + 无头 Chrome（CDP `Page.printToPDF` / 截图）核对页数与版面；`tests/app.test.jsx` 覆盖单页、多页自定义、随机多页、年级切换重映射。
- 汇报完成时给出可复现证据（测试/构建输出、页面或 PDF 实测结果），不要只凭静态代码断言。

## 部署

- 线上地址：https://grossopa.github.io/calc/ （应用题在 `/calc/word-problems/`），由独立仓库 `../grossopa.github.io`（GitHub Pages）托管。
- 仅在用户明确要求部署时执行：构建 → 将 `calgen/out/` 同步到 `../grossopa.github.io/calc/`（如 `rsync -a --delete calgen/out/ ../grossopa.github.io/calc/`）→ 在部署仓库提交并推送。
- 部署仓库的 HTTPS 推送会因凭据失败；不要改 remote 配置，使用 `git push git@github.com:grossopa/grossopa.github.io.git main`。
- 推送后等待 Pages 更新并核对线上新构建；CDN 资源首次加载可能较慢，可先在浏览器顺序预热资源再验证功能。
