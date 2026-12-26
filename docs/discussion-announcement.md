## AI 改一个单元格，却生成三个“最终版”文件？

很多文件型 AI 工作流都有同一个问题：用户只想修改已有文件的一小部分，结果目录里多出了 `final`、`updated`、时间戳副本，真正应该继续使用哪一份反而变得不清楚。

[dsh-inplace-edit](https://github.com/hzdw327/dsh-inplace-edit) 是一个通用的 AI Skill，用来建立更清晰的文件保存纪律：

- 修改已有文件时默认保存回原路径
- 只有用户明确要求新建、导出、另存、复制或备份时才创建新文件
- 保存前确认目标和范围
- 保存后重新读取并核验结果
- 不在用户目录留下未经要求的重复成品

## 30 秒开始

```bash
npm install https://github.com/hzdw327/dsh-inplace-edit.git
```

也可以直接把 [skill/SKILL.md](https://github.com/hzdw327/dsh-inplace-edit/blob/main/skill/SKILL.md) 放进你的 Agent Skill 或项目规则目录。

然后给 Agent 一条指令：

```text
Open report.xlsx, change B4 to "Reviewed", preserve the existing formatting, save back to the same file, and report the changed cell and verification result.
```

完整 README 和演示在这里：

- [项目主页](https://github.com/hzdw327/dsh-inplace-edit)
- [跨工具接入说明](https://github.com/hzdw327/dsh-inplace-edit/blob/main/docs/integrations.md)
- [30 秒演示](https://github.com/hzdw327/dsh-inplace-edit/blob/main/docs/demo.md)

## 适合谁

它适合使用 Codex、Claude Code、Cursor、DSH 或其他 Agent 处理 Excel、Word、Markdown、配置文件和代码文件的人。

## 诚实边界

这是 Agent 指令层，不是操作系统级文件监控。完全不加载或不遵守 Skill 的程序仍然可能创建新文件。宏、外部链接、保护区域和协同编辑文件也需要宿主工具具备可靠的原地保存能力。

## 欢迎反馈

如果你在其他 Agent 或文件类型中发现了更好的接入方式，欢迎提交 Issue 或在 Discussions 中分享。最有价值的反馈包括宿主工具、文件类型、原始指令、实际保存路径和核验结果。

如果这个问题也困扰你，欢迎试用、点 Star，并告诉我它在哪种工作流里最有用。

---

## English

`dsh-inplace-edit` is a portable Skill for file-editing agents. It defaults to editing existing files in place, saves to the original path, and rereads the result to verify it. New files are created only when the user explicitly asks for a new artifact, export, copy, or backup.

Install with `npm install https://github.com/hzdw327/dsh-inplace-edit.git` or load [skill/SKILL.md](https://github.com/hzdw327/dsh-inplace-edit/blob/main/skill/SKILL.md) into your agent rules.

Feedback and real-world integration reports are welcome.
