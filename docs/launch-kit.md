# Launch kit

这份素材用于发布到 GitHub Discussions、Reddit、Discord、微信群或技术社区。请根据社区规则调整，不要批量骚扰式发布。

## Short pitch

AI changed one cell and created three new files? `dsh-inplace-edit` gives agents a simple default: edit existing files in place, save to the original path, then reread and verify. New files are created only when the user asks for a new artifact, export, copy, or backup.

## 中文短文案

很多 AI 文件工作流的痛点不是不会改，而是改一点就多出一个“最终版”“修改版”和时间戳副本。

`dsh-inplace-edit` 是一个通用 Skill，给文件型 AI 加上明确的保存纪律：已有文件默认原地修改，保存后回读核验，只有用户明确要求时才新建副本。

GitHub：https://github.com/hzdw327/dsh-inplace-edit

## English short post

AI edited one cell and created three “final” files? `dsh-inplace-edit` adds a simple workflow rule for file-editing agents: modify existing files in place by default, save to the original path, and reread to verify. Create a new file only when the user explicitly asks for one.

GitHub: https://github.com/hzdw327/dsh-inplace-edit

## Suggested tags

`ai-agents` `agent-skills` `coding-agents` `file-editing` `developer-tools` `productivity` `open-source` `dsh`

## Distribution checklist

1. Keep the README link and the 30-second demo together.
2. Show a before/after path comparison in screenshots or text.
3. Explain the boundary that this is an agent instruction layer, not OS-level file interception.
4. Invite issues for new host integrations and real-world failure cases.
5. Avoid claiming automatic support for a host that has not loaded `skill/SKILL.md`.

## Good first issues for contributors

- Add an integration example for another coding agent.
- Add a fixture showing safe edits for a supported file type.
- Improve post-save verification guidance for a host tool.
- Translate the README while preserving the explicit-new-file exception.
