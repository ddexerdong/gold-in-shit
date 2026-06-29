import type { MagazineColumn } from '../types'

export const columns: MagazineColumn[] = [
  {
    id: 'A',
    title: '本期淘金',
    description: '每期只深挖一个和普通大学生真正有关的问题，拒绝正确的废话。',
    mark: 'FEATURE',
  },
  {
    id: 'B',
    title: '屎坑观察',
    description: '围观校园荒诞现场：形式主义、群聊文学和那些没人敢说的怪现象。',
    mark: 'WATCH',
  },
  {
    id: 'C',
    title: '捡漏地图',
    description: '低成本资源、冷门渠道和信息差坐标。能省钱，也可能帮你赚到钱。',
    mark: 'MAP',
  },
  {
    id: 'D',
    title: '失败样本',
    description: '认真复盘那些没做成的事。失败不值钱，能被复制的教训才值钱。',
    mark: 'FAILED',
  },
  {
    id: 'E',
    title: '校园怪人档案',
    description: '记录野生天才、边缘人物和拒绝按标准答案活着的同学。',
    mark: 'PEOPLE',
  },
  {
    id: 'F',
    title: '垃圾桶金句',
    description: '从树洞、食堂、宿舍和深夜群聊里，捡回一句值得留下的话。',
    mark: 'WORDS',
  },
]
