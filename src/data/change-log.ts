export interface ChangeLogEntry {
  date: string;
  category: '建库' | '核验' | '资产' | '专题';
  title: string;
  detail: string;
}

export const CHANGE_LOG: ChangeLogEntry[] = [
  {
    date: '2026-12-19',
    category: '建库',
    title: '完成 12 家梯子品牌独立档案建库',
    detail: '录入边缘节点、极连云、光年梯、速界、快狸、可信云、云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速官方入口，缺失字段统一标为暂无公开资料。',
  },
  {
    date: '2026-12-19',
    category: '核验',
    title: '核验边缘节点 EdgeNova 两档核心套餐口径',
    detail: '确认限时体验月付 15 元/月及 45GB/月年付优惠折算约 5.9 元/月，明确标注折算价与待核验优惠码字段。',
  },
  {
    date: '2026-12-19',
    category: '资产',
    title: '采集 10 款客户端与 8 款 AI 工具官方 Logo',
    detail: '全部图标均从官方 GitHub 仓库、Apple iTunes API 及 Simple Icons 下载本地化并记录来源 URL。',
  },
  {
    date: '2026-12-19',
    category: '专题',
    title: '发布 2026 年度梯子总结与 2027 选购前瞻双榜单',
    detail: '建立 /ranking/、/ranking/2026/ 与 /ranking/2027/ 独立页面，严格区分已核验信息与前瞻判断。',
  },
];
