# 界面工具与浏览器验收

页面的视觉和交互先沿用项目已确认的规范。一个任务选定一个界面主流程，再按场景补充技能。新的库和测试工具装在实际使用的项目，依赖、锁文件和运行说明一并维护。

## 设计、组件和交互

| 场景 | 工具与选用条件 |
| --- | --- |
| 视觉方向、设计查询、界面评审 | 按公司入口选 Taste Skill 或 Impeccable；需要查询配色、字体、布局和可访问性时用 UI UX Pro Max。 |
| 微交互细节 | 用 [emil-design-eng](../../emil-design-eng/SKILL.md) 处理按压、悬停、弹层和手势细节。新增 Web 动效读 [animate](../../animate/SKILL.md)，专门评审动效时按用户请求使用 [review-animations](../../review-animations/SKILL.md)。 |
| 参考具体交互案例 | 用户点名 Lucian 或当前设计需要参考具体交互方案时，读取 [lucian-uxui](../../lucian-uxui/SKILL.md)。按需搜索并获取选中的案例，沿用项目的框架、组件与设计变量。采用代码时保留上游许可声明，记录案例编号和来源，并检查相关键盘与移动端行为。 |
| 团队用画布协作、制作与交接原型 | 优先用团队已有设计工具。采用 Penpot 时，使用团队实例或按官方指南单独部署，并在 HANDOFF 记录设计文件、版本和查看方式。 [Penpot 部署指南](https://help.penpot.dev/technical-guide/getting-started/) |
| React 组件、样式和图标 | 复用项目现有组件。根工程采用 shadcn/ui、Radix UI、Tailwind CSS 和 Lucide；组件、样式扫描和图标细则见 [React 项目规范](react-project-conventions.md)。 |
| 状态过渡和手势动效 | 普通进入、退出和按压优先用 CSS。布局过渡、可中断手势或编排确有需要时用项目已有的动效库，或选 Motion。动效说明状态或空间变化，并验证高频操作、手势打断和 `prefers-reduced-motion`。 [Motion React 文档](https://motion.dev/docs/react-installation) |
| 活动页或展示页的特效 | 已确认方向需要特效时，从 Magic UI registry 按组件引入；查看生成源码、样式和依赖，验证移动端和减少动态效果设置。 [Magic UI 安装指南](https://magicui.design/docs/installation) |
| 弹窗、菜单与浮层定位 | 优先复用 shadcn/Radix 的对应组件，沿用其焦点与键盘行为。确需虚拟锚点、碰撞处理或独立的自定义定位时，再直接采用 Floating UI。 [Floating UI React 文档](https://floating-ui.com/docs/react) |
| 暂时性的非阻塞反馈 | 优先复用现有的状态反馈。需要全局轻提示时可用 Sonner，并检查通知的可访问性。字段错误、需要处理的失败、必须确认的操作信息留在相关界面中。 [Sonner 文档](https://sonner.emilkowal.ski/) |
| 拖拽排序与移动 | 需要拖拽交互时可用 dnd kit。提供键盘操作或等效的移动按钮，验证取消、焦点恢复、位置提示、触控和稳定 ID。 [dnd kit 文档](https://dndkit.com/) |
| React 数据图表 | 需要通用交互图表时可用 Recharts。说明数据单位与含义，提供可读的摘要或表格，检查空数据和窄屏。 [Recharts 文档](https://recharts.github.io/en-US/) |

## 组件验收与整页验收

- **Storybook** 适合反复独立评审共享组件。项目有这类需求时，在该项目按官方指南初始化，使用当前框架和全局主题，给真实组件写默认、加载、空、错误、禁用及边界数据中适用的 stories。整页导航和业务联动仍在运行中的原型验证。 [Storybook 安装指南](https://storybook.js.org/docs/get-started/install) |
- **Playwright** 用于真实浏览器中的关键流程、键盘操作和截图。根工程已提供 Playwright CLI 和 JS API。其他项目需要把浏览器回归纳入自动化时，将使用的 Playwright 或 Playwright Test 加为该项目的开发依赖，并记录测试与浏览器安装命令。 [Playwright 文档](https://playwright.dev/docs/library) |
- **Taste Skill 浏览器检查** 用于对应页面类型的布局、截图和视觉检查。关键流程仍要实际操作并断言结果，写明已覆盖的尺寸和异常状态。

在已安装 Playwright 的工程目录运行。将示例中的地址、等待条件和截图文件名换成当前原型的实际值。

```powershell
pnpm exec playwright install chromium
pnpm exec playwright screenshot --browser chromium --viewport-size "390,844" --wait-for-selector "main h1" --timeout 10000 http://127.0.0.1:4173/ test-results/mobile.png
```

浏览器走查按项目选择桌面、平板或手机尺寸，操作相关的成功、异常和取消路径，检查焦点、键盘、控制台及布局溢出。需要重复验证时优先使用角色和可访问名称定位，等待实际状态出现。在 HANDOFF 记录浏览器、尺寸、步骤、结果和截图或报告位置。
