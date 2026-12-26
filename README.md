# dsh-inplace-edit

让 AI 修改已有文件时默认保存回原路径，减少“修改一点内容就生成一个新文件”的混乱。

![In-place Edit](docs/assets/inplace-edit-hero.png)

[![validate](https://github.com/hzdw327/dsh-inplace-edit/actions/workflows/validate.yml/badge.svg)](https://github.com/hzdw327/dsh-inplace-edit/actions/workflows/validate.yml) [![license](https://img.shields.io/github/license/hzdw327/dsh-inplace-edit)](LICENSE) [![release](https://img.shields.io/github/v/release/hzdw327/dsh-inplace-edit?display_name=tag)](https://github.com/hzdw327/dsh-inplace-edit/releases)

**一句话定位**：给文件型 AI 一个清晰的保存纪律，编辑已有文件时优先复用原路径，完成后回读核验。

## 安装

```bash
npm install https://github.com/hzdw327/dsh-inplace-edit.git
```

也可以把 `skill/SKILL.md` 复制到你的 Agent Skill 目录。

## 使用

```text
修改 report.xlsx 的 B4 为“已复核”，保留原格式，保存回同一个文件，并报告修改位置和核验结果。
```

AI 会先确认目标和范围，修改后重新读取原路径进行核验。

### 适合的场景

- AI 修改 Excel、Word、Markdown、配置文件或代码文件
- 只改一处内容，不希望产生 `final`、`updated`、时间戳副本
- 团队希望统一“先确认、原地保存、回读核验”的工作习惯

### 不适合的场景

- 用户明确需要导出、备份、另存或保留原件
- 文件被锁定，或编辑工具无法可靠地写回原路径
- 需要操作系统级别的文件创建拦截

## 规则

- 修改已有文件时默认原地保存。
- 只有用户明确要求新建、导出、另存、复制或备份时才创建新文件。
- 未经授权不在用户文件夹留下临时文件、缓存或重复成品。
- 保存后核验路径、改动和文件可读性。

## 已知边界

当前版本通过 Skill 规则指导 AI 的文件处理方式，提供修改计划和结果核验。它不会替代操作系统级文件监控，也不会拦截一个完全不受 Skill 约束的程序创建文件。复杂宏、外部链接、保护区域或协同编辑文件仍需要工具具备可靠的原地保存能力。

## 跨工具接入

见 [docs/integrations.md](docs/integrations.md)。

## 30 秒演示

见 [docs/demo.md](docs/demo.md)。

## 让更多 Agent 采用

把 [skill/SKILL.md](skill/SKILL.md) 放入项目规则或 Agent Skill 目录。完整接入方式见 [跨工具接入说明](docs/integrations.md)。

如果你在社区分享这个项目，可以直接使用 [发布素材包](docs/launch-kit.md)。

## 测试

```bash
npm test
```

## English

`dsh-inplace-edit` guides AI agents to edit an existing file in place by default, reducing duplicate outputs.

Install with `npm install https://github.com/hzdw327/dsh-inplace-edit.git`.

Example: `Open report.xlsx, change B4 to "Reviewed", preserve the existing formatting, save back to the same file, and report the changed cell and verification result.`

See [docs/integrations.md](docs/integrations.md) for DSH, Codex, Claude Code, Cursor, and generic agents.
