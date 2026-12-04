export type DemoStatus = 'draft' | 'review' | 'done'

export interface DemoItem {
  id: string
  title: string
  surface: string
  description: string
  status: DemoStatus
}

export function createDemoItems(): DemoItem[] {
  return [
    { id: 'demo-website', title: '品牌官网', surface: 'Web', description: '介绍品牌与服务，清楚传达下一步行动。', status: 'draft' },
    { id: 'demo-event', title: '活动报名', surface: '移动 Web', description: '从了解活动到提交报名，串起完整体验。', status: 'review' },
    { id: 'demo-booking', title: '服务预约', surface: '移动端', description: '选择服务、确认时间，查看预约结果。', status: 'done' },
  ]
}

export function filterDemoItems(items: DemoItem[], query: string): DemoItem[] {
  const keyword = query.trim().toLocaleLowerCase()
  return items.filter((item) => `${item.title} ${item.surface} ${item.description}`.toLocaleLowerCase().includes(keyword))
}

export function completeDemoItem(items: DemoItem[], id: string): DemoItem[] {
  return items.map((item) => item.id === id ? { ...item, status: 'done' } : item)
}
