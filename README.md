# Ling 设计工具箱

面向设计、产品和开发的共用工作区。仓库集中维护公司设计 Skills、原型工程约定、评审标准和一个可直接运行的 React 起始模板。

## 从哪里开始

- 阅读 [AGENTS.md](AGENTS.md) 了解仓库协作约定。使用 [Company UI Design](.agents/skills/company-ui-design/SKILL.md) 进入设计工作流。
- 按任务查阅 [业务设计与评审](.agents/skills/company-ui-design/references/business-design.md)、[React 工程约定](.agents/skills/company-ui-design/references/react-project-conventions.md) 和 [界面工具与浏览器验收](.agents/skills/company-ui-design/references/ui-toolchain.md)。
- 在现有产品仓库延续其项目规范。需要在工具箱中管理多个独立原型时，在 `projects/<项目名>/` 创建项目目录，各自维护依赖、锁文件和运行说明。

## 运行通用模板

需要 Node.js 22.18+ 和 pnpm 11.17.0。在仓库根目录运行：

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

打开 [本地原型](http://127.0.0.1:5173/)。起始页使用虚构数据演示搜索、标记完成、正常、加载、空数据及失败状态。刷新或重置可恢复初始状态。

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm preview
```

`pnpm preview` 在 [本地 4173 端口](http://127.0.0.1:4173/) 预览构建产物。业务原型按需维护自己的 PRODUCT、DESIGN 和 HANDOFF，材料放在本地 `reference/`。

## 已安装的 Skills

| Skill | 来源 | 使用时机 |
| --- | --- | --- |
| [Company UI Design](.agents/skills/company-ui-design/SKILL.md) | 本仓库维护 | 公司设计统一入口，串联业务流程、界面、Mock、技术规范和评审交接 |
| [Taste Skill](.agents/skills/design-taste-frontend/SKILL.md) | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 官网、活动页、移动端及产品新界面的整体视觉设计；按页面或应用类型选择对应流程，并在浏览器检查 |
| [Impeccable](.agents/skills/impeccable/SKILL.md) | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 产品交互规划、界面迭代与评审，可作为本轮主流程，延续已有设计体系 |
| [花叔 Design](.agents/skills/huashu-design/SKILL.md) | [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | 需要探索多个视觉方向、制作交互原型或演示时使用 |
| [UI UX Pro Max](.agents/skills/ui-ux-pro-max/SKILL.md) | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 查询布局、配色、字体、交互与可访问性建议，辅助具体决策 |
| [Frontend Design](.agents/skills/frontend-design/SKILL.md) | [anthropics/skills](https://github.com/anthropics/skills) | 补充页面视觉、排版和组件实现，沿用当前项目已确认的设计规范 |
| [Interaction Design](.agents/skills/interaction-design/SKILL.md) | [wshobson/agents](https://github.com/wshobson/agents) | 补充加载、操作反馈、状态过渡和微交互，配套参考资料已安装 |
| [Emil Design Engineering](.agents/skills/emil-design-eng/SKILL.md)、[Animate](.agents/skills/animate/SKILL.md)、[Review Animations](.agents/skills/review-animations/SKILL.md) | [emilkowalski/skills](https://github.com/emilkowalski/skills) | 分别用于微交互细节、Web 动效实现和专项动效评审 |
| [Lucian UX/UI](.agents/skills/lucian-uxui/SKILL.md) | [Seokwoooo/lucian-uxui](https://github.com/Seokwoooo/lucian-uxui) | 点名或需要参考具体交互方案时使用，按需检索和移植选中的案例 |
| [Customer Journey Map](.agents/skills/customer-journey-map/SKILL.md) | [phuryn/pm-skills](https://github.com/phuryn/pm-skills) | 梳理跨阶段、跨页面与跨终端的用户体验，定位触点和流程缺口 |
| [User Stories](.agents/skills/user-stories/SKILL.md) | [phuryn/pm-skills](https://github.com/phuryn/pm-skills) | 明确角色任务、业务范围和可验证的验收条件 |
| [Test Scenarios](.agents/skills/test-scenarios/SKILL.md) | [phuryn/pm-skills](https://github.com/phuryn/pm-skills) | 从故事与规则形成主路径、边界和异常的评审走查场景 |

公司入口负责按任务串联：**业务目标与旅程 → 规则与用户故事 → 界面设计 → Mock 原型 → 场景验证与交接**。局部修改直接进入受影响阶段。界面阶段选一个主流程，其余 Skill 按需补充具体能力；已有事实与明确需求优先。公司规则集中维护在该 Skill 及其参考资料中。

项目的验收重点随场景确定：官网与活动页关注品牌表达、信息理解和关键行动；移动端关注触控、导航与任务连续性；业务系统关注任务效率、数据表达与异常状态。共同遵守原型、Mock、评审和开发交接约定。

使用示例：

```text
使用 $company-ui-design，本轮只梳理报名业务的角色、流程、状态和验收条件，暂不写界面。
使用 $company-ui-design，沿用这个项目的品牌和 Vue 技术栈，只调整报名成功页。
使用 $company-ui-design，为新产品完成官网与手机界面的可交互 Mock 原型和交接。
使用 $company-ui-design，对当前原型做业务分支和界面状态走查，记录实际结果。
```

## 原型的交付标准

- **方便查看**：提供页面导航和可复现的预览步骤；需要共享评审时，说明预览地址与访问条件。
- **可以体验**：核心路径的跳转、筛选、弹窗、表单校验和操作反馈实际可用；未实现的行为明确标注。
- **覆盖状态**：根据页面展示正常、加载、空数据、失败、校验错误、无权限等相关状态，并给评审者明确的切换或复现方式。
- **Mock 一致**：使用虚构且明确标注的数据；列表、详情和编辑结果前后一致；说明刷新后是否重置或在本地保留。
- **便于接手**：字段含义、必填规则、操作结果、状态变化和待确认业务规则写进 `HANDOFF.md`。
- **有验证记录**：检查主要操作、目标设备下的布局、键盘可用性与控制台错误；写明实际检查结果和未检查项。

原型中的权限、登录、支付、上传和数据保存等模拟行为，需要在交接说明中说明范围。生产环境的接入、数据安全与服务端权限校验由正式开发阶段实现和验收。

## 运行环境与维护

仓库根目录同时维护可运行模板、共用说明和 Skills。根模板由 Vite 官方 `react-ts` 脚手架和 shadcn/ui 官方 CLI 初始化，保留 `radix-nova` 组件源码、语义样式变量与实际安装的锁文件。当前官方 Vite 模板使用 Oxlint，代码检查限定应用源码、测试和 Vite 配置，避免扫描第三方 Skills。

依赖版本以 `package.json` 和锁文件为准，其他独立项目在自己的 README 中提供运行方式。基础组件、图标与字体的来源和许可声明随 `public/third-party/` 保留。模板保持 Mock 范围，实际品牌、业务和数据接入由对应任务决定。

### 界面工具现状

- **已配置**：shadcn/ui（Radix 组件源码）、Radix UI、Tailwind CSS、Lucide。Radix 已间接使用 Floating UI。
- **浏览器验证**：根工程已安装 Playwright 开发依赖。初次使用执行 `pnpm exec playwright install chromium`，启动原型后可用 CLI 截图或用 JS API 走查交互。
- **按项目需要接入**：Motion、Magic UI、Sonner、dnd kit、Recharts 和 Storybook。Penpot 使用团队已有实例或独立部署。选用条件、操作入口和验收要求见 [界面工具与浏览器验收](.agents/skills/company-ui-design/references/ui-toolchain.md)。

如果已有的 `node_modules` 链接到仓库内的 `.pnpm-store`，在当前 PowerShell 会话运行 `$env:pnpm_config_store_dir = (Resolve-Path .pnpm-store).Path` 后再执行 pnpm 命令，继续使用同一个存储目录。

源码包保留完整的依赖声明和锁文件，省略本地 `node_modules/` 与 `dist/`；这两个目录也已被 Git 忽略。接收者执行 `pnpm install --frozen-lockfile` 恢复依赖后即可运行和构建。

- **Impeccable**：提供 [Windows 启动器](.agents/skills/impeccable/scripts/impeccable.cmd)。首次使用可能下载经过上游校验的执行程序。在仓库根目录设置 `$env:IMPECCABLE_HOME = "$PWD/.impeccable"` 可将缓存放在仓库内。
- **UI UX Pro Max**：本地查询需要 Python 3，查询脚本使用标准库。安装后已将 Skill 文档中的 Claude 插件变量适配为 `<skill-root>`，实际调用时替换为该 Skill 的绝对目录。
- **花叔 Design**：基础规则和参考资料已随仓库安装；浏览器预览、素材处理或动画导出所需工具，根据实际任务使用和配置。
- **Frontend Design / Interaction Design**：规则与参考文档可直接使用；实际原型的框架和动画依赖按项目需要选择。
- **Taste Skill**：安装的是上游新版 `design-taste-frontend`，包含页面和应用界面的流程及配套脚本；需要 Node.js 22+ 和本机 Chrome、Edge 或 Chromium。查找外部素材时需要网络。`<skill>` 路径替换为该 Skill 的实际安装目录，命令在对应项目目录执行。
- **公司入口与业务专项**：使用规则与参考文档，无需额外安装运行依赖；按任务读取，输出合并进目标项目已有说明。

在仓库根目录可验证 UI UX Pro Max 查询：

```powershell
python .agents/skills/ui-ux-pro-max/scripts/search.py "error summary validation" --domain ux
```

设计项目的命令在该项目目录执行。Skill 文档中的脚本路径统一按 Skill 实际安装目录解析，不能因进入项目子目录而指向不存在的路径。

首批安装日期为 2026-10-30，后续新增日期随记录标注。更新时同步更新版本或快照记录并检查本地适配。

| Skill | 上游提交 / 安装快照 | 上游目录 | 许可证 |
| --- | --- | --- | --- |
| 花叔 Design | [`4fc7bfdbd5ec3fa2d43ce7a6433de60976a5e4b1`](https://github.com/alchaincyf/huashu-design/tree/4fc7bfdbd5ec3fa2d43ce7a6433de60976a5e4b1) | 仓库根目录 | MIT |
| Impeccable | [`02523aec3e4c4580102d996d1b6a71fbe062e03f`](https://github.com/pbakaus/impeccable/tree/02523aec3e4c4580102d996d1b6a71fbe062e03f) | `.agents/skills/impeccable` | Apache-2.0 |
| UI UX Pro Max | [`28b3b8dee8c976df4fa3e94aed4e092ad43fcb03`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/28b3b8dee8c976df4fa3e94aed4e092ad43fcb03) | `.claude/skills/ui-ux-pro-max` | MIT |
| Frontend Design | 用户级已安装快照，入口校验值见下方 | `skills/frontend-design` | Apache-2.0 |
| Interaction Design | [`0874a27b17a22e2b7c2e2bcd725768e0803cad06`](https://github.com/wshobson/agents/tree/0874a27b17a22e2b7c2e2bcd725768e0803cad06) | `plugins/ui-design/skills/interaction-design` | MIT |
| Emil Design Engineering、Animate、Review Animations | 2026-12-04 · [`f2a50de0df80919bea4a498af1c7d2b38bce5ebf`](https://github.com/emilkowalski/skills/tree/f2a50de0df80919bea4a498af1c7d2b38bce5ebf) | `skills/` 下的三个同名目录及其引用的 `choreograph`、`pick-ui-library`，各目录保留上游根许可证 | MIT |
| Lucian UX/UI | 2026-12-04 · [`36f9a57dac3bee6b74c83a362d51479c3041bde4`](https://github.com/Seokwoooo/lucian-uxui/tree/36f9a57dac3bee6b74c83a362d51479c3041bde4) | `skills/lucian-uxui`，附上游根许可证 | MIT |
| Taste Skill | [`12af471f627f866411b4bd785b19646d3672784c`](https://github.com/Leonxlnx/taste-skill/tree/12af471f627f866411b4bd785b19646d3672784c) | `skills/taste-skill` | MIT |
| Customer Journey Map | [`2a12295a7717569baa7be181b4cfebe3ca38a6bb`](https://github.com/phuryn/pm-skills/tree/2a12295a7717569baa7be181b4cfebe3ca38a6bb) | `pm-market-research/skills/customer-journey-map` | MIT |
| User Stories | [`2a12295a7717569baa7be181b4cfebe3ca38a6bb`](https://github.com/phuryn/pm-skills/tree/2a12295a7717569baa7be181b4cfebe3ca38a6bb) | `pm-execution/skills/user-stories` | MIT |
| Test Scenarios | [`2a12295a7717569baa7be181b4cfebe3ca38a6bb`](https://github.com/phuryn/pm-skills/tree/2a12295a7717569baa7be181b4cfebe3ca38a6bb) | `pm-execution/skills/test-scenarios` | MIT |

Frontend Design 和 Interaction Design 从本机用户级 `~/.agents/skills/` 副本复制，并逐文件校验。Frontend Design 的 `SKILL.md` SHA-256 为 `b81e2ff87ed8fa4d6c377ccb127a7254c9e6a77e3ae94f21e6b514f7bb2945a0`，同时保留原附的 `LICENSE.txt`。Interaction Design 的入口与三份参考文档已与上述上游提交比对一致，并补入该提交的 MIT 许可证。

各 Skill 保留上游许可证；Impeccable 同时保留上游 NOTICE。花叔 Design 安装规则、参考资料、脚本、素材与运行依赖声明，省略上游演示项目和测试样例。除 UI UX Pro Max 文档的路径适配外，不修改上游设计规则。公司的流程与交付约定维护在 `company-ui-design` 及其参考资料中，AGENTS.md 和 README 保留入口；更新上游 Skill 时保留这些公司约定。
