# Best-Effort Delivery

[![CI](https://github.com/HuaTalk/best-effort-delivery-skill/actions/workflows/test.yml/badge.svg)](https://github.com/HuaTalk/best-effort-delivery-skill/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![English](https://img.shields.io/badge/lang-English-blue.svg)](README.md)

**持续推进，但不把不确定性变成隐蔽风险。**

Best-Effort Delivery 是一个面向宽泛或模糊任务的 Agent Skill。适用于用户希望 Agent 自主推进、不想被反复追问的场景：有证据支撑的工作会立即完成，真正需要裁决的问题会集中到一份交互式 HTML 待确认文档。

## 快速开始

安装 Skill：

```bash
npx skills add HuaTalk/best-effort-delivery-skill
```

然后要求 Agent 自主推进：

```text
使用 best-effort delivery。不要问我；完成所有能确定的工作，把不确定的决策集中起来供我审阅。
```

Agent 会直接修改高置信的真值文件并验证结果。只有存在低置信决策时，才会返回一个临时 HTML 文件路径。

## 工作方式

Skill 将任务拆成可独立判断的最小单元，并把每个单元放入且仅放入一个档位：

| 档位 | 结果 | 标准 |
|---|---|---|
| 高置信 | 直接写入真值文件 | 有仓库证据支撑，且容易验证和回滚 |
| 低置信 | 加入交互式待确认文档 | 需要业务裁决、存在多个合理解释，或错误代价高且难以撤销 |

待确认文档会把每个未决项变成具体单选题。推荐选项默认选中，每题都附带证据，并可一次导出全部选择为 JSON，供下一轮幂等执行。

尽最大努力改变的是交互方式，不是 Agent 的权限。破坏性操作、外部消息、发布等高影响动作，仍需遵循宿主 Agent 原有的审批规则。

## 安装

### Agent Skills

适用于 Codex、Cursor、Windsurf、Gemini CLI、GitHub Copilot、Cline 及其他兼容 Agent Skills 的工具：

```bash
npx skills add HuaTalk/best-effort-delivery-skill
```

### npm

适用于使用 `skills-npm` 的环境：

```bash
npm install -D @huatalk/best-effort-delivery-skill
npx skills-npm setup
```

该渠道会在首个 npm tag 发布后可用。在此之前，请通过 Agent Skills 直接从 GitHub 安装。

### Claude Code

将仓库注册为插件市场：

```text
/plugin marketplace add https://github.com/HuaTalk/best-effort-delivery-skill.git
```

在另一个提示中安装插件：

```text
/plugin install best-effort-delivery@best-effort-delivery
```

安装后重启 Claude Code。原生命令是 `/best-effort-delivery:best-effort-delivery`；无同名冲突时也可使用较短的 `/best-effort-delivery`。

## 基本工作流

1. **拆解** - 把目标拆成可独立判断的最小单元。
2. **收集证据** - 阅读本地契约、代码、文档、测试和用户提供的材料。
3. **落地高置信工作** - 在真值文件中完整实现并验证。
4. **归集不确定项** - 将真正需要裁决的问题放进一份临时交互式 HTML 文档，不在仓库里留下 TODO。
5. **一次审阅** - 接受默认项或选择替代方案，再导出一个 JSON 载荷。
6. **幂等续跑** - 确认证据仍有效后，只应用新裁决的事项。

典型任务形态见[完整示例](docs/zh/examples.md)。

## 交互式审阅契约

每个待确认决策都包含：

- 两到四个具体方案，以及一个“其它”自填项。
- 默认选中的安全推荐方案。
- 文件/章节目标和简短证据摘录。
- 已决策数与总数。
- 包含 `id`、`target`、`choice`、`choiceLabel` 和 `other` 的 JSON 导出。
- 使用单一序列化数据源和安全文本 API 渲染，避免仓库摘录变成可执行 HTML，也避免页面选项与导出值发生偏差。

文档写入操作系统临时目录，而不是仓库。它是临时交接介质，不是项目文档。

## 触发 Skill

Skill 面向明确的无人值守交付意图：

```text
尽最大努力，不要问我。
自主推进，把不确定的决策留到最后一起确认。
我离开期间完成所有能完成的工作。
Best effort; do not ask me.
```

对于问一个问题就能立即明确的小任务，它并非默认选择；它也不会覆盖安全和授权边界。

## 设计原则

- **推进与克制并存** - 有证据的工作直接交付，不确定性则显式呈现，而不是暗中猜测。
- **一次审阅** - 集中决策，保护用户的注意力。
- **具体选项** - 审阅项描述可直接执行的结果，不使用“调整”“改写”等空泛动作。
- **证据随决策呈现** - 用户无需搜索仓库即可理解选择。
- **不留下猜测残渣** - 真值文件不接受占位、半成品分支或表达不确定性的 TODO。
- **幂等续跑** - 恢复执行只消费新的决策载荷，不重复已完成工作。

完整说明见[设计理念](docs/zh/design-philosophy.md)。跨 Agent 可移植性、平台集成与渐进加载的维护说明分别见 [agent portability](docs/en/agent-portability.md)、[platform integration](docs/en/platform-native.md) 和 [progressive loading](docs/en/skill-progressive-loading.md)。

## 校验与限制

仓库 CI 会检查版本一致性、Skill frontmatter、本地引用、HTML 审阅契约、插件 JSON，以及英文文档的语言边界。

置信度仍是基于现有证据的判断。Skill 能减少中断并让不确定性可审阅，但无法补充缺失的业务授权，也不能保证仓库的所有约束都有文档记录。重要变更仍需运行目标项目原有的测试并接受审查。

内置 HTML 模板完全自包含并支持响应式布局。Agent 展示前必须通过结构化 JSON 数据块替换占位符，应用文档规定的 Unicode 转义，并验证任务相关证据。

## 更新

Agent Skills：

```bash
npx skills add HuaTalk/best-effort-delivery-skill
```

Claude Code：

```text
/plugin update best-effort-delivery@best-effort-delivery
```

发布详情见[变更日志](CHANGELOG.md)。

## 能力边界

Skill 只规定 Agent 在已授权任务中如何处理不确定性。它不会授予删除数据、强制推送、发布包、联系他人、修改生产系统或执行其他通常需要明确批准动作的权限。

低置信事项应当能表达为可审阅的决策。真正的死结极少出现；报告死结前应先尝试更细粒度的拆解。

## 参与贡献

行为变更必须保持二档契约、审阅产物 schema 和幂等恢复规则。请遵循 [CONTRIBUTING.md](CONTRIBUTING.md)，同步更新两种语言的 README，并运行：

```bash
npm test
```

## 许可证

[MIT](LICENSE)
