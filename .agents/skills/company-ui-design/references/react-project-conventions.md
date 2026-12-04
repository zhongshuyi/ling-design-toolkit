# 推荐技术栈与 React 项目规范

本仓库主要用于界面与业务流程设计。工程代码用于让产品、UI 和开发共同体验原型、评审业务规则并继续修改。数据与服务行为默认使用 Mock，核心交付是清楚、完整且可操作的设计。

本文面向采用 React 的 Web 项目，包括官网、活动页、产品界面、业务系统和移动端 Web 原型。原生移动端或其他技术方案采用其对应的工程约定。

## 1. 推荐技术栈

新建 Web 原型优先考虑以下组合，按实际需求选择：

| 用途 | 推荐选择 | 约定 |
| --- | --- | --- |
| 开发与构建 | Vite | 采用官方模板与所选版本的配置方式 |
| 包管理 | pnpm | 一个项目使用一个包管理器，提交对应锁文件 |
| 界面开发 | React | 使用函数组件与 Hooks，按页面和职责组织 |
| 类型 | TypeScript | 新 React 项目推荐使用，保留模板的严格检查 |
| 基础交互组件 | shadcn/ui | 按需添加组件，保留可修改的组件源码 |
| 样式 | Tailwind CSS | 配合设计变量与必要的普通 CSS 实现项目视觉 |
| 图标查找 | Icônes | 默认从 Lucide 集合挑选 |
| React 图标组件 | lucide-react | 静态具名导入 Lucide 图标 |
| 数据与服务行为 | 本地 Mock | 使用虚构数据和本地交互状态模拟主要流程 |

这是推荐组合，技术选择可以调整。用户明确指定的方案、现有项目的技术栈和当前交付需求优先；单页演示也可采用更直接的实现。选择其他方案时，在项目 README 写明实际技术栈和运行方法即可。

官网、活动页与业务界面共用工程习惯，各自的视觉方向、布局密度和交互方式依据设计目标决定。shadcn/ui 提供基础交互组件，页面构图与品牌表达按当前项目设计。

## 2. 仓库与项目边界

- 公司仓库根目录同时提供共用 Skills 和一个可直接运行的 React 原型模板，默认在根工程继续设计；需要多个独立原型时，再使用 `projects/<项目名>/`。用户明确指定的项目路径优先。
- 一个独立运行的原型项目有自己的 `package.json`、依赖、锁文件和运行说明。在该项目目录执行安装、开发与构建命令。
- 同一产品的页面和相关流程优先在同一项目内迭代。真正需要多个独立应用或共享包时，再根据实际依赖组织工作区。
- 项目 README 写清楚用户、主要页面、评审范围和启动步骤；产品事实与业务流程记在 `PRODUCT.md`，设计规则记在 `DESIGN.md`，交接内容记在 `HANDOFF.md`。
- 本地参考输入放仓库根目录 `reference/`，该目录整体被 Git 忽略。工程代码和构建不引用其中的路径；正式使用的素材移入当前工程的 `src/assets/` 或 `public/`，来源与已确认结论记录在项目文档。Skill 内的 `references/` 是共用规范，正常提交。

React 项目的推荐结构如下，按内容需要创建文件和目录：

```text
<当前项目根目录>/
├── README.md                  # 项目入口、运行方式、评审范围
├── PRODUCT.md                 # 用户、业务流程、规则与待确认项
├── DESIGN.md                  # 视觉、组件与交互规则
├── HANDOFF.md                 # 页面状态、字段、模拟行为与验证结果
├── package.json
├── pnpm-lock.yaml             # 使用 pnpm 时提交
├── index.html
├── vite.config.ts
├── tsconfig.json              # 及所选模板实际生成的 TypeScript 配置
├── components.json            # 使用 shadcn/ui 时维护
├── public/                    # 需要固定访问路径的静态资源
└── src/
    ├── main.tsx               # React 入口与全局样式引入
    ├── App.tsx                # 应用组装、顶层页面或路由
    ├── index.css              # Tailwind 入口、设计变量、全局基础样式
    ├── pages/                 # 页面；单页专用组件可就近放置
    │   └── home-page.tsx
    ├── layouts/               # 实际复用的页面框架
    ├── components/
    │   ├── ui/                # shadcn/ui 基础组件
    │   └── site-header.tsx    # 项目内复用的展示或业务组件
    ├── mocks/                 # 集中维护的演示数据及必要的模拟操作
    │   └── products.ts
    ├── hooks/                 # 实际复用的自定义 Hook
    ├── lib/                   # 通用小工具，如 shadcn/ui 使用的 cn
    │   └── utils.ts
    └── assets/                # 由源码引用的图片、字体等素材
```

上例说明职责。单页可以从入口、页面组件和 Mock 文件开始，复用或复杂度出现后再增加对应目录。保留脚手架入口文件的名称和配置，不为符合目录图而生成空文件。

### 已提供的根目录模板

模板直接位于工具箱根目录，包含 `src/pages/`、`src/components/ui/`、`src/mocks/`、`src/lib/`、`tests/`、Vite/TypeScript/shadcn 配置、`package.json` 与 `pnpm-lock.yaml`。`App.tsx` 组装入口与页面，`home-page.tsx` 展示搜索、状态更新和演示状态切换，Mock 数据与操作集中在 `mocks/demo-items.ts`。目录随实际功能扩展，`layouts/`、`hooks/` 和素材目录在需要时创建。

环境要求为 Node.js 22.18+，推荐使用当前受支持的 LTS；`packageManager` 固定实际验证的 pnpm 11.17.0。在根目录执行 `pnpm install --frozen-lockfile`、`pnpm dev` 即可启动。模板是后续设计的起点，示例内容与中性样式可按业务和品牌替换。已有目标项目直接在原工程迭代，不复制模板覆盖文件。

新建独立 React 原型时，可将根工程的应用配置、`src/`、`public/`、`tests/` 和锁文件复制到新的项目目录，调整 `package.json` 的 `name` 并更新项目说明。在空目标目录操作；保留隐藏配置 `.oxlintrc.json`，按子项目位置调整忽略规则。`node_modules`、`dist`、`.git`、`.agents` 与其他项目不作为应用模板复制。安装后执行项目提供的检查。

## 3. React 组件与命名

- 使用函数组件；组件与类型采用 PascalCase，普通函数和变量采用 camelCase，自定义 Hook 以 `use` 开头。
- 新增页面和组件文件采用 kebab-case，如 `home-page.tsx`、`product-card.tsx`；`App.tsx`、`main.tsx` 等入口沿用模板名称。已有项目保持其命名方式。
- `App.tsx` 负责组装。页面负责流程与状态，基础组件负责通用交互，业务或展示组件负责清楚的一项职责。
- 只服务于某个页面的组件放在页面附近；多个页面实际复用后，再放入共享的 `components/`。按职责拆分，避免将所有页面和 Mock 堆在入口文件中。
- 使用 TypeScript 时，为 Props、Mock 实体和事件参数按实际含义标注类型，类型就近维护；外部输入需要校验，不用类型断言掩盖无效数据。
- 列表使用稳定的实体 ID 作为 `key`；实体 ID 随数据创建，不在每次渲染时重新生成。
- 导入路径优先遵循已有配置。采用 `@/` 时，使 Vite、TypeScript 与 `components.json` 中的别名一致，统一指向 `src/`。

组件拆分与数据流参考 React 官方的 [Thinking in React](https://react.dev/learn/thinking-in-react)；别名和组件初始化参考 [shadcn/ui 的 Vite 指南](https://ui.shadcn.com/docs/installation/vite)。

## 4. 状态与交互逻辑

- 用 `useState` 管理页面输入、弹窗、当前选项和演示状态，数据流保持清楚。多个组件确实共享状态时，放到最近的共同父组件或复用现有方案。
- 从已有数据可直接计算的值，如筛选结果、选中数量和汇总，直接计算；保持一份真实来源。
- 用户点击、提交、确认等操作在对应事件处理函数中完成。Effect 用于与外部系统同步，如订阅、计时器和必要的请求，并清理订阅与计时器。
- 渲染过程保持纯净；状态更新使用新的对象或数组，避免直接修改 Props 和原状态。
- 为异步演示区分加载、成功和失败，为操作结果提供明确反馈。防止重复提交，需要时保留失败后的输入。
- 单页不需要为了切换一个 Tab 引入路由；需要独立地址、分享入口和浏览器前进后退时，再使用项目已有或选定的路由方案。
- 状态库、请求库、表单库、动画库和性能缓存按当前交互需要选择，优先使用项目已有能力。

关于派生数据、事件处理与 Effect 的边界，参考 [React 官方说明](https://react.dev/learn/you-might-not-need-an-effect)。

## 5. shadcn/ui 与样式

- 先检查项目已有组件，再按需添加 shadcn/ui 组件。使用官方 CLI 与所选组件版本的 API，保留 `components.json`。
- `components/ui/` 放基础组件。业务组合与页面样式放在页面或项目组件中；改动公共基础组件前检查其使用位置。
- 优先通过组件已有的变体、组合方式和设计变量调整。确实属于项目共同规范的变化，再修改基础组件并验证相关页面。
- Tailwind 用于布局、间距、响应式和状态样式；复杂品牌图形、特殊排版或动画可配合普通 CSS。共享颜色、字体、圆角等集中维护为项目设计变量。
- 每个页面延续项目已有的语义颜色与交互约定。局部 CSS 限定作用范围，避免影响其他页面的同类元素。
- Tailwind 类名使用源码中完整可识别的字符串。根据状态切换时使用完整类名映射；动态数值或颜色可通过 CSS 变量表达。
- Tailwind 的安装和配置以所选主版本为准，沿用该版本的 Vite 集成方式；已有项目调整配置时先确认现有版本。
- 根模板用 `source(none)` 配合 `@source` 将扫描限定为当前 `src/` 与 `index.html`，避免将 Skills 示例和其他原型的类名打入当前样式；新源码目录按实际需要登记。

集成方式参考 [Tailwind 的 Vite 指南](https://tailwindcss.com/docs/installation/using-vite)；类名识别方式参考 [源码检测说明](https://tailwindcss.com/docs/detecting-classes-in-source-files)。

### 图标约定：Icônes + Lucide

- [Icônes](https://icones.js.org/) 是图标查找入口，默认在 [Lucide 集合](https://icones.js.org/collection/lucide) 按语义挑选图标；项目内优先保持同一套图形语言。
- React 模板通过 `lucide-react` 渲染本地 SVG。使用 `import { Search, ArrowRight } from 'lucide-react'` 这样的静态具名导入；核对所安装版本的实际导出名称。无需把 Icônes 网站或整个 Iconify 集合作为运行依赖。
- `components.json` 的 `iconLibrary` 使用 `lucide`。新组件沿用默认图标集；其他栈采用对应的 Lucide 包或本地 SVG，保持已有项目一致性。确有其他集合需求时记录用途与来源许可。
- 常规图标优先使用 16、20、24px 与 2px 线宽，随字体、触控目标和现有规范调整；采用 `currentColor` 跟随语义颜色。
- 装饰图标设置 `aria-hidden="true"`；仅图标按钮必须有可访问名称，不能仅靠图形或颜色表达操作与状态。正文中的按钮优先保留清楚的中文文案。
- 图标按实际使用导入；已有组件直接复用，避免动态导入整库、重复安装图标方案或用 Emoji 代替操作图标。

React API 参考 [Lucide 官方指南](https://lucide.dev/guide/react/getting-started)。

## 6. 业务流程与 Mock

- 原型应表达完整的核心路径：进入条件、用户操作、字段校验、状态变化、操作结果、返回或取消，以及相关异常。
- 默认用本地虚构数据和组件状态演示。列表、详情、编辑、筛选和汇总使用同一份数据来源，修改结果在当前演示范围内保持一致。
- 演示数据集中放入 `src/mocks/`，包含稳定 ID、真实业务语义的字段和能影响界面的边界样例。采用 TypeScript 时，与界面一起约束 Mock 类型。
- 加载、请求失败、无结果、无权限等通过本地演示状态、必要的模拟延迟或明确的切换入口复现。仅在确实需要请求级行为时增加模拟机制。
- 需要跨页面保存时使用合适的共享状态；需要刷新保留时可用本地存储，并说明重置方式。默认不搭建服务端或数据库。
- 登录、角色、上传、支付、通知等可用模拟流程表达。项目说明与交接文档写清模拟边界，面向产品用户的文案保持自然。
- 业务规则按已确认事实实现。尚未决定的审批条件、计算公式、权限范围等，提供设计建议并标记待确认。

Mock 原型不要求接真实接口、真实客户数据或生产服务。后续明确提出真实接入需求时，再设计对应的接口与服务端实现。

## 7. 依赖、版本与运行命令

- 新增依赖前检查 `package.json` 与现有代码，复用已有组件和工具。只安装本轮交付实际使用的依赖。
- 动效、浮层、反馈、拖拽、图表及浏览器验收的工具选型见 [界面工具与浏览器验收](ui-toolchain.md)。
- 采用 pnpm 的项目提交 `pnpm-lock.yaml`，在 `package.json` 的 `packageManager` 记录实际使用的 pnpm 精确版本。已有其他包管理器的项目沿用其配置与锁文件。
- Node.js 版本满足项目所选 Vite 与工具的要求，在项目 README 或 `engines` 中写明；依赖版本按实际初始化结果和锁文件记录。
- 新 React + Vite 项目提供 `dev`、`build`、`preview`、`lint` 脚本；使用 TypeScript 时提供 `typecheck`，按实际 tsconfig 组织检查。有测试时提供相应测试脚本。

采用上述组合的项目，约定以下日常命令；对应脚本需要实际存在：

| 命令 | 用途 |
| --- | --- |
| `pnpm install` | 在项目目录安装依赖 |
| `pnpm dev` | 启动交互原型 |
| `pnpm lint` | 检查代码规则 |
| `pnpm typecheck` | 检查 TypeScript 类型，采用 TypeScript 时提供 |
| `pnpm test` | 模板使用 Node 自带测试器检查 Mock 搜索、更新与重置 |
| `pnpm build` | 生成可交付的构建产物 |
| `pnpm preview` | 本地查看构建后的效果 |

优先复用已有根目录模板。确需从零创建独立工程时，可参考 Vite 的 `react-ts` 官方模板。Tailwind 和 shadcn/ui 的初始化按官方指南完成，再验证实际配置与命令。

参考 [Vite 官方指南](https://vite.dev/guide/) 和 [pnpm 的 packageManager 说明](https://pnpm.io/package_json#packagemanager)。仅修改仓库说明或 Skills 时，按改动执行相关验证即可。

## 8. 原型交付检查

1. 从项目 README 的步骤安装、启动，核心页面和主要操作可访问。
2. 实际走通本次业务流程，并验证相关 Mock 状态、校验、操作反馈与数据一致性。
3. 按目标尺寸检查真实渲染，包括中文、长文本、滚动、遮挡、触控和键盘操作。保留语义标签、表单标签、可见焦点和减少动态效果支持。
4. 执行项目实际提供且与变更相关的 lint、类型检查和构建；新增复杂规则或交互用一个有意义的小测试或可复现自检覆盖。
5. 用构建后的预览检查关键页面和资源，更新 `HANDOFF.md` 中的验证记录、模拟范围与待确认项。

交付以本次实际完成和检查的内容为准。未执行的检查写明原因，原型模拟能力与正式生产能力在交接时说明清楚。
