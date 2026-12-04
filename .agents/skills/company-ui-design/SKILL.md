---
name: company-ui-design
description: "Use when a company project needs UI or business-flow design, a mock interactive prototype, design iteration, or review and handoff across websites, campaigns, product and mobile Web screens, and internal tools. Not for backend-only work or maintaining the skill library."
---

# 公司界面与业务设计

将业务目标、用户流程和界面设计落实为可评审的 Mock 原型，并交付产品与开发都能继续使用的源码和说明。官网、活动页、移动端 Web、产品界面与内部系统按各自目标设计。

## 进入任务

- 定位当前项目，先读已有 README、PRODUCT、DESIGN、HANDOFF，以及用户提供的界面、规则与素材。复用已确认信息，集中询问真正影响核心流程的缺口；可以推进的部分标记假设后继续。
- 项目参考输入统一放在仓库根目录的 `reference/`，可包含截图、竞品页面、需求资料、品牌素材与设计稿。按当前任务读取相关内容，记录参考路径或来源；参考建议与已确认规则分开。目录按需创建，整体被 Git 忽略，本地文件不会随克隆同步；将团队需要共享的已确认结论写入 PRODUCT、DESIGN 或 HANDOFF。实际用于页面的素材放入 `src/assets/` 或 `public/` 并记录来源，原型运行不依赖 `reference/`。Skill 自身的 `references/` 仍随仓库维护。
- 公司仓库根目录已有可运行的 React 模板，默认复用根工程；多个独立原型再按需放入 `projects/<项目名>/`。用户指定的路径与已有项目优先，避免重复初始化或覆盖其他设计。本 Skill 的参考文件按自身目录解析，专项 Skill 从相邻目录读取；工具使用绝对路径，工作目录保持在目标项目。
- 先判断任务范围。完整原型任务继续到实现、验证和交接；仅要求业务方案、视觉探索或评审时，完成对应阶段。局部文案、样式或组件修改复用原有流程与规则，直接进入相关阶段。
- 项目默认使用虚构 Mock 数据和模拟服务行为。Vite、pnpm、React、shadcn/ui、Tailwind CSS 是推荐组合，可按项目需要调整；已有技术栈和用户明确选择优先。

## 1. 业务设计

新增或调整用户流程、业务规则时，读取 [业务设计与评审约定](references/business-design.md)，按实际复杂度形成用户目标、流程、规则和验收条件。

| 当前需要 | 使用的专项 Skill | 输出去向 |
| --- | --- | --- |
| 理清跨阶段、跨页面或跨终端的体验 | [customer-journey-map](../customer-journey-map/SKILL.md) | PRODUCT 的用户旅程；区分用户证据与设计假设 |
| 明确角色、操作、范围与验收条件 | [user-stories](../user-stories/SKILL.md) | PRODUCT 的用户故事和业务规则 |
| 检查主路径、边界和异常分支 | [test-scenarios](../test-scenarios/SKILL.md) | HANDOFF 的评审场景与验证记录 |

按当前缺口选用，不要求每个任务运行全部技能。专项输出合并进项目已有文档，保持一处维护。设计依据是“角色—操作—前置条件—状态变化—异常—页面反馈”；相关对象、状态和角色权限按需要展开。业务规则未确定时提出建议并标记待确认，不能写成正式事实。

## 2. 界面设计

用户点名设计 Skill 时采用其选择；否则按任务选一个界面主流程并简述理由：

| 任务 | 界面主流程 |
| --- | --- |
| 用户要求对比多个视觉方向，或以方向探索和演示为交付 | [huashu-design](../huashu-design/SKILL.md) |
| 官网、活动页或产品新界面的整体视觉方向与实现 | [design-taste-frontend](../design-taste-frontend/SKILL.md) |
| 已有界面的交互规划、持续迭代、评审与完善 | [impeccable](../impeccable/SKILL.md) |

只有任务包含多方向探索时才将其作为前置工作；未要求的三方向评审不作为完成原型的前置门槛。延续已确认的品牌与产品规则，避免重复初始化或重新发散。

Taste Skill 先区分宣传页面与可操作的应用界面，分别使用其页面或应用流程与检查；同一产品的官网和 App 片段共享已确认的视觉规则。官网关注表达与关键行动，移动端关注触控与任务连续性，业务界面关注信息扫描、操作与异常状态。

需要补充具体能力时，再读取 [frontend-design](../frontend-design/SKILL.md)、[interaction-design](../interaction-design/SKILL.md) 或 [ui-ux-pro-max](../ui-ux-pro-max/SKILL.md)。只采用符合当前项目的建议，复用已有组件与工具。

涉及微交互、动效、选用交互组件库或准备浏览器验收时，读取 [界面工具与浏览器验收](references/ui-toolchain.md)。其中列出 Emil 动效技能的入口，以及组件库和验证工具的选用条件。

## 3. 工程实现与 Mock

选择 React 后，实现前读取 [推荐技术栈与 React 项目规范](references/react-project-conventions.md)。公司仓库根目录的模板已配置 Vite、pnpm、React、TypeScript、shadcn/ui、Tailwind CSS 与 Mock 示例，先检查并复用现有入口、依赖和别名。其他技术方案沿用自身约定，在项目 README 写明实际运行方法。

图标通过 [Icônes 的 Lucide 集合](https://icones.js.org/collection/lucide) 查找，默认使用 Lucide。React 使用 `lucide-react` 静态具名导入，shadcn 的 `iconLibrary` 保持 `lucide`；其他技术栈采用对应集成方式。图标尺寸、线宽和可访问性按上述规范的图标小节执行。

- 核心跳转、表单、筛选、弹窗和操作反馈实际可用，尚未实现的行为明确说明。
- Mock 集中维护稳定 ID 与数据来源，列表、详情、编辑和汇总保持一致。共享状态、模拟延迟和本地存储按需求使用，说明刷新和重置行为。
- 用相关的加载、空数据、错误、权限和业务状态覆盖流程；在说明或独立演示工具区提供复现方式。
- 保留输入、错误反馈与取消路径，按业务需要提供破坏性操作的确认或撤销；支持中文长文本、目标尺寸、键盘、焦点和减少动态效果偏好。
- 默认不接真实接口、数据库、账号体系、支付或生产服务。模拟能力在交接中说明，面向产品用户的文案保持自然。
- 外部图片、字体和素材记录来源与许可；虚构数据和通用素材不能作为真实业务或客户证据。

## 4. 验证与交接

按用户故事和验收条件使用 `test-scenarios` 形成可复现的走查场景，再实际验证本次原型。沿用已有场景，补充本次改变的规则、边界和异常。

- 按项目 README 启动，实际走通主要流程和相关分支；检查状态联动、Mock 一致性、权限模拟与输入保留。
- 看过目标尺寸下的真实渲染，检查溢出、遮挡、触控和键盘操作；执行相关构建、类型检查或测试。有复杂规则时保留一个有意义的小测试或可复现自检。
- 完成所选界面 Skill 的相关视觉检查。工具不可用或没有实际运行时，记录限制，不声称检查通过。
- 更新 README（入口、依赖与启动）、PRODUCT（流程、规则与待确认项）、DESIGN（已确认视觉与交互）、HANDOFF（场景、Mock 边界、修改摘要与实测结果）。内容按任务需要维护，通过链接复用已有事实。

交付源码和必要素材，截图作为补充。最终回复给出原型入口或运行方式、改动要点、实际验证结果，以及未完成或待确认项。
