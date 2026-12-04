import { useState } from 'react'
import { Check, CircleAlert, Inbox, RotateCcw, Search } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { Skeleton } from '@/components/ui/skeleton'
import { completeDemoItem, createDemoItems, filterDemoItems, type DemoStatus } from '@/mocks/demo-items'

const statusLabels: Record<DemoStatus, string> = { draft: '待开始', review: '评审中', done: '已完成' }

export function HomePage() {
  const [items, setItems] = useState(createDemoItems)
  const [query, setQuery] = useState('')
  const [scenario, setScenario] = useState('normal')
  const [feedback, setFeedback] = useState('')
  const visibleItems = scenario === 'empty' ? [] : filterDemoItems(items, query)
  const completedCount = items.filter((item) => item.status === 'done').length

  function reset() {
    setItems(createDemoItems())
    setQuery('')
    setScenario('normal')
    setFeedback('演示已重置。')
  }

  return (
    <>
      <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium text-muted-foreground">Ling · 起始模板</p>
          <h1 className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">让想法变成可体验的界面。</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">从用户任务出发，把业务流程、页面状态和交互反馈连起来。下面的虚构示例可以搜索、操作和切换状态。</p>
        </div>
        <Button variant="outline" className="h-11 self-start px-4 sm:self-auto" onClick={reset}>
          <RotateCcw aria-hidden="true" />重置演示
        </Button>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        <section aria-labelledby="examples-heading" className="min-w-0 rounded-xl border">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-5 sm:px-6">
            <h2 id="examples-heading" className="font-semibold">设计示例</h2>
            <span className="text-sm text-muted-foreground">已完成 {completedCount} / {items.length}</span>
          </div>
          <div className="border-b px-5 py-4 sm:px-6">
            <label htmlFor="search" className="sr-only">搜索设计示例</label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-3.5 left-3 size-4 text-muted-foreground" aria-hidden="true" />
              <Input id="search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索名称、终端或描述" className="h-11 pl-10" />
            </div>
          </div>
          <div aria-live="polite" aria-busy={scenario === 'loading'}>
            {scenario === 'loading' ? (
              <div className="space-y-5 p-6" role="status">
                <span className="sr-only">正在加载示例</span>
                <Skeleton className="h-5 w-2/3 motion-reduce:animate-none" />
                <Skeleton className="h-5 w-1/2 motion-reduce:animate-none" />
                <Skeleton className="h-5 w-3/4 motion-reduce:animate-none" />
              </div>
            ) : scenario === 'error' ? (
              <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
                <CircleAlert className="size-6 text-destructive" aria-hidden="true" />
                <h3 className="font-medium">暂时无法加载</h3>
                <p className="text-sm text-muted-foreground">请重试，之前的操作和搜索内容会保留。</p>
                <Button variant="outline" className="h-11" onClick={() => setScenario('normal')}>重新加载</Button>
              </div>
            ) : visibleItems.length === 0 ? (
              <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
                <Inbox className="size-6 text-muted-foreground" aria-hidden="true" />
                <h3 className="font-medium">{query.trim() && scenario !== 'empty' ? '没有匹配的示例' : '暂无设计示例'}</h3>
                <p className="text-sm text-muted-foreground">{scenario === 'empty' ? '可在演示工具中切回正常状态。' : '换个关键词，或清空搜索内容。'}</p>
              </div>
            ) : (
              <ul className="divide-y">
                {visibleItems.map((item) => (
                  <li key={item.id} className="flex flex-col justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-6">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-medium">{item.title}</h3>
                        <Badge variant={item.status === 'done' ? 'secondary' : 'outline'}>{statusLabels[item.status]}</Badge>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                      <p className="mt-2 text-xs text-muted-foreground">{item.surface}</p>
                    </div>
                    <Button variant="outline" className="h-11 self-start sm:self-auto" disabled={item.status === 'done'} aria-label={`${item.title}：${item.status === 'done' ? '已完成' : '标记完成'}`} onClick={() => {
                      setItems((current) => completeDemoItem(current, item.id))
                      setFeedback(`已将「${item.title}」标记为完成。`)
                    }}>
                      <Check aria-hidden="true" />{item.status === 'done' ? '已完成' : '标记完成'}
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <aside aria-labelledby="review-heading" className="space-y-5 rounded-xl bg-muted/50 p-6">
          <div>
            <h2 id="review-heading" className="font-medium">原型演示工具</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">供评审时复现页面状态，后续项目可按需保留。</p>
          </div>
          <div>
            <label htmlFor="scenario" className="mb-2 block text-sm font-medium">页面状态</label>
            <NativeSelect id="scenario" value={scenario} className="w-full [&_select]:h-11" onChange={(event) => setScenario(event.target.value)}>
              <NativeSelectOption value="normal">正常数据</NativeSelectOption>
              <NativeSelectOption value="loading">加载中</NativeSelectOption>
              <NativeSelectOption value="empty">空数据</NativeSelectOption>
              <NativeSelectOption value="error">加载失败</NativeSelectOption>
            </NativeSelect>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">示例使用本地 Mock。标记完成会同步更新列表与数量；刷新或重置后恢复初始数据。</p>
          <a href="https://icones.js.org/collection/lucide" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4">在 Icônes 查找 Lucide 图标<span className="sr-only">（新窗口）</span></a>
        </aside>
      </div>
      <p role="status" className="mt-5 min-h-6 text-sm text-muted-foreground">{feedback}</p>
    </>
  )
}
