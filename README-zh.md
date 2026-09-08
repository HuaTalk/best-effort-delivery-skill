# Best-Effort Delivery

[![CI](https://github.com/monadrome/best-effort-delivery-skill/actions/workflows/test.yml/badge.svg)](https://github.com/monadrome/best-effort-delivery-skill/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![English](https://img.shields.io/badge/lang-English-blue.svg)](README.md)

**让 Agent 持续工作；回来时，确定的事情已经完成，只需集中审阅少量决策。**

Best-Effort Delivery 是一个面向宽泛或模糊任务的 Agent Skill。它让 Agent 在不反复追问的情况下持续推进：有充分证据的工作直接完成，真正需要你判断的事项则集中到一份本地审阅页面。

## 快速开始

推荐通过 npm 安装：

```bash
npm install -D @huatalk/best-effort-delivery-skill
npx skills-npm setup
```

然后交给 Agent 一个任务，并明确要求无人值守交付：

```text
使用 best-effort delivery，更新整个仓库的集成指南。
不要问我；完成所有能确定的工作，把需要我决定的事项集中起来，一次性供我审阅。
```

Agent 会开始处理任务，不会在每个歧义处停下来等待回复。

### 接下来会发生什么

如果仓库证据足以确定所有事项，Agent 会完成任务并报告改动，不会创建审阅页面。

如果部分选择需要你的判断，Agent 仍会先完成其余工作，然后返回类似结果：

```text
已完成高置信工作（4 项）：
- 根据 package scripts 修正了安装命令。
- 修复了 3 个失效的文档链接。
- 让产品名称与 manifest 保持一致。
- 同步更新了中英文的可验证示例。

待确认低置信决策（2 项）：
-> /tmp/best-effort-integration-guide-a1b2c3.html
```

在浏览器中打开这个 HTML 文件。每个待确认事项都包含具体选项、默认推荐方案，以及做决定所需的证据：

```text
默认安装渠道
目标：docs/getting-started.md

(*) 推荐使用 npm 安装
( ) 推荐直接从 GitHub 安装
( ) 同时展示两种方式，不设置默认项

证据：package.json 已发布 @huatalk/best-effort-delivery-skill，
但现有指南仍把 GitHub 命令放在首位。
```

完成选择后，点击 **Copy JSON**，把结果粘贴回 Agent 对话：

```text
根据以下审阅结果继续执行：
{
  "schemaVersion": 1,
  "items": [
    {
      "id": "default-installation-channel",
      "target": "docs/getting-started.md",
      "choice": "npm",
      "choiceLabel": "推荐使用 npm 安装",
      "other": null
    }
  ]
}
```

Agent 会确认相关文件和证据仍然有效，只应用这次审阅确定的事项，验证结果并完成任务，不会重复已经完成的工作。

## 适用场景

Best-Effort Delivery 适合以下情况：

- 任务涉及多个文件、模块或文档章节。
- 你希望离开期间 Agent 仍能持续推进。
- 大部分事项可以通过仓库证据确定，但仍可能有少量产品或业务判断。
- 你希望一次集中审阅，而不是连续回答澄清问题。

如果一个简单问题就能立即确定结果，通常不需要使用这个 Skill。它也不会替代破坏性操作或外部高影响动作所需的审批。

## 工作方式

首先关注用户得到的结果：能确定的事情完整交付，不能代替用户判断的事情则变得容易审阅。在内部，Skill 会把每个可独立判断的工作单元放入且仅放入一个去向：

| 术语 | 含义 | 结果 |
|---|---|---|
| 高置信 | 仓库或用户提供的证据能够确定结果，而且验证可以快速暴露错误 | 在项目的权威文件中完成并验证工作 |
| 低置信 | 缺少业务判断、存在多个合理解释，或错误选择的撤销代价较高 | 把决策放入本地审阅页面，不擅自猜测，也不在仓库留下 TODO |

当你返回导出的审阅结果后，Agent 会进行幂等续跑：先确认原有证据仍然有效，只应用新确定的事项，并保持已经完成的工作不变。

## 其他安装方式

### Agent Skills

适用于 Codex、Cursor、Windsurf、Gemini CLI、GitHub Copilot、Cline 及其他兼容 Agent Skills 的工具：

```bash
npx skills add monadrome/best-effort-delivery-skill
```

### Claude Code

将仓库注册为插件市场：

```text
/plugin marketplace add https://github.com/monadrome/best-effort-delivery-skill.git
```

在另一个提示中安装插件：

```text
/plugin install best-effort-delivery@best-effort-delivery
```

安装后重启 Claude Code。原生命令是 `/best-effort-delivery:best-effort-delivery`；无同名冲突时也可使用较短的 `/best-effort-delivery`。

## 审阅体验

只有存在未决事项时，Agent 才会创建审阅页面。这个页面会：

- 把所有待确认决策集中到一次审阅中。
- 提供具体选项和安全的默认推荐方案。
- 在每个决策旁展示相关目标和证据。
- 在固定选项不足时提供“其它”自填项。
- 导出一份可以直接粘贴到下一条 Agent 消息中的 JSON。
- 写入操作系统临时目录，而不是目标仓库。

更多任务形态见[完整示例](docs/zh/examples.md)，工作流背后的取舍见[设计理念](docs/zh/design-philosophy.md)。

## 安全与限制

尽最大努力改变的是交互方式，不是 Agent 的权限。Skill 不会授予删除数据、强制推送、发布包、联系他人、修改生产系统，或执行其他通常需要明确批准动作的权限。

置信度仍然是 Agent 基于现有证据作出的判断。Skill 能减少中断并让不确定性可审阅，但无法补充缺失的业务授权，也不能保证仓库的所有规则都有文档记录。重要变更仍需运行目标项目原有的测试并接受审查。

## 项目文档

运行时行为定义在 [`skills/best-effort-delivery/SKILL.md`](skills/best-effort-delivery/SKILL.md)。面向维护者的细节不再混入这份用户指南：

- [跨 Agent 可移植性](docs/en/agent-portability.md)
- [平台集成](docs/en/platform-native.md)
- [渐进加载](docs/en/skill-progressive-loading.md)
- [参与贡献](CONTRIBUTING.md)
- [变更日志](CHANGELOG.md)

## 更新

npm：

```bash
npm install -D @huatalk/best-effort-delivery-skill@latest
npx skills-npm setup
```

Agent Skills：

```bash
npx skills add monadrome/best-effort-delivery-skill
```

Claude Code：

```text
/plugin update best-effort-delivery@best-effort-delivery
```

## 许可证

[MIT](LICENSE)
