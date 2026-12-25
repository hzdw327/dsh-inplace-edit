import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { apply } from '../index.js'

function makeContext() {
  let registered
  return { skills: { registerProvider(factory) { registered = factory() } }, get provider() { return registered } }
}

test('apply registers the inplace-edit provider', async () => {
  const ctx = makeContext()
  apply(ctx)
  assert.equal(ctx.provider.name, 'inplace-edit')
  assert.deepEqual((await ctx.provider.list()).map((item) => item.name), ['inplace-edit'])
})

test('get returns metadata and skill content', async () => {
  const ctx = makeContext()
  apply(ctx)
  const item = await ctx.provider.get('inplace-edit')
  assert.equal(item.name, 'inplace-edit')
  assert.match(item.description, /现有文件/)
  assert.match(item.content, /新建、导出、另存、复制、备份/)
  assert.match(item.content, /不要因为修改了几处内容就生成/)
  assert.match(item.content, /保存路径与原目标文件完全相同/)
  const skill = await readFile(new URL('../skill/SKILL.md', import.meta.url), 'utf8')
  assert.equal(item.content, skill)
})
