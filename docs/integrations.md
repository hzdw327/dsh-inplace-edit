# Cross-tool integrations

The portable rule is:

```text
Modify an existing file in place by default. Create a new file only when the user explicitly requests a new artifact, copy, export, or backup. Verify the original path and the saved result.
```

## DSH

Install the repository as a DSH plugin. The provider registers the `inplace-edit` skill automatically.

```bash
npm install https://github.com/hzdw327/dsh-inplace-edit.git
```

## Codex

Copy or reference `skill/SKILL.md` from your project `AGENTS.md` or Skill directory. Keep the rule scoped to file-editing tasks and preserve the verification steps.

## Claude Code

Reference `skill/SKILL.md` from `CLAUDE.md`, or paste the portable rule into the project instructions.

## Cursor

Add the portable rule to a project rule file. Use it for requests that modify an existing file, and retain the explicit-new-file exception.

## Generic agents

Load `skill/SKILL.md` as a system or project instruction before file-editing tasks. The host tool still needs a reliable way to write and reread the original file.

## Scope and limits

This package does not provide operating-system file monitoring. A program that ignores the loaded Skill can still create files. For complex or locked files, the agent should stop before writing and explain the limitation.
