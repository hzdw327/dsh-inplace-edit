/**
 * dsh-inplace-edit skill provider.
 *
 * Serves the bundled skill instructions through the DSH skills service.
 */
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const SKILL_NAME = 'inplace-edit'
const PROVIDER_NAME = 'inplace-edit'
const SKILL_FILE = new URL('./skill/SKILL.md', import.meta.url)
const RESOURCE_BASE = {
  kind: 'directory',
  path: fileURLToPath(new URL('./skill/', import.meta.url)),
}
const INVOCATION = { modelInvocable: true, userInvocable: true }
const FALLBACK_DESCRIPTION =
  '在用户指定的现有文件上直接修改并保存，避免未经要求生成重复副本。用于编辑、修正、更新和局部修改已有文件的任务。'

function frontmatterField(text, key) {
  const match = new RegExp('^' + key + ':\\\\s*(.+)
  return match ? match[1].trim() : undefined
}

const candidate = {
  name: SKILL_NAME,
  description: FALLBACK_DESCRIPTION,
  invocation: INVOCATION,
  provider: PROVIDER_NAME,
  source: 'bundled',
  resourceBase: RESOURCE_BASE,
  rank: 700,
  locator: SKILL_FILE,
}

const provider = {
  name: PROVIDER_NAME,
  async list() {
    return [candidate]
  },
  async get() {
    const content = await readFile(SKILL_FILE, 'utf8')
    return {
      name: candidate.name,
      description: frontmatterField(content, 'description') ?? candidate.description,
      invocation: INVOCATION,
      provider: PROVIDER_NAME,
      source: 'bundled',
      resourceBase: RESOURCE_BASE,
      content,
    }
  },
}

export const name = 'inplace-edit-skill'
export const inject = ['skills']

export function apply(ctx) {
  ctx.skills.registerProvider(() => provider)
}
, 'm').exec(text)
  return match ? match[1].trim() : undefined
}

const candidate = {
  name: SKILL_NAME,
  description: FALLBACK_DESCRIPTION,
  invocation: INVOCATION,
  provider: PROVIDER_NAME,
  source: 'bundled',
  resourceBase: RESOURCE_BASE,
  rank: 700,
  locator: SKILL_FILE,
}

const provider = {
  name: PROVIDER_NAME,
  async list() {
    return [candidate]
  },
  async get() {
    const content = await readFile(SKILL_FILE, 'utf8')
    return {
      name: candidate.name,
      description: frontmatterField(content, 'description') ?? candidate.description,
      invocation: INVOCATION,
      provider: PROVIDER_NAME,
      source: 'bundled',
      resourceBase: RESOURCE_BASE,
      content,
    }
  },
}

export const name = 'inplace-edit-skill'
export const inject = ['skills']

export function apply(ctx) {
  ctx.skills.registerProvider(() => provider)
}

