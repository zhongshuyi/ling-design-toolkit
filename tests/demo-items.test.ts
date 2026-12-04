import assert from 'node:assert/strict'
import test from 'node:test'
import { completeDemoItem, createDemoItems, filterDemoItems } from '../src/mocks/demo-items.ts'

test('重新创建演示数据会恢复初始状态', () => {
  const first = createDemoItems()
  assert.equal(first.length, 3)
  assert.equal(new Set(first.map((item) => item.id)).size, 3)
  first[0].status = 'done'
  assert.equal(createDemoItems()[0].status, 'draft')
})

test('搜索忽略空白和英文大小写，未命中时返回空列表', () => {
  const items = createDemoItems()
  assert.equal(filterDemoItems(items, '  web  ').length, 2)
  assert.deepEqual(filterDemoItems(items, '没有这条数据'), [])
  assert.deepEqual(filterDemoItems(items, '   '), items)
})

test('完成操作只更新目标实体，原始数据和其他条目保持不变', () => {
  const items = createDemoItems()
  const updated = completeDemoItem(items, items[0].id)
  assert.equal(updated[0].status, 'done')
  assert.equal(items[0].status, 'draft')
  assert.deepEqual(updated.slice(1), items.slice(1))
  assert.deepEqual(completeDemoItem(updated, items[0].id), updated)
  assert.deepEqual(completeDemoItem(items, 'unknown-id'), items)
})
