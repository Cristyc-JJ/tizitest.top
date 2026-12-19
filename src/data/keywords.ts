export interface KeywordMapping {
  url: string;
  pageTitle: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: '导航/榜单' | '商业选购' | '对比决策' | '科普百科' | '教程操作' | '排障支持' | '品牌评测';
}

export const KEYWORD_MAP: KeywordMapping[] = [
  {
    url: '/',
    pageTitle: '梯子测站 TiziTest - 梯子推荐榜与 VPN 资料核验平台',
    primaryKeyword: '梯子推荐',
    secondaryKeywords: ['梯子测站', '梯子 VPN 推荐', 'VPN 梯子推荐'],
    intent: '导航/榜单',
  },
  {
    url: '/ranking/',
    pageTitle: '2026—2027 梯子推荐排行榜',
    primaryKeyword: '梯子推荐榜',
    secondaryKeywords: ['梯子排行榜', 'VPN 梯子排行榜'],
    intent: '导航/榜单',
  },
  {
    url: '/ranking/2026/',
    pageTitle: '2026 梯子推荐榜与年度品牌资料总结',
    primaryKeyword: '2026 梯子推荐',
    secondaryKeywords: ['2026 梯子排行榜', '2026 梯子年度总结'],
    intent: '商业选购',
  },
  {
    url: '/ranking/2027/',
    pageTitle: '2027 梯子推荐前瞻与选购指南',
    primaryKeyword: '2027 梯子推荐',
    secondaryKeywords: ['2027 梯子前瞻', '2027 梯子选购'],
    intent: '商业选购',
  },
  {
    url: '/plans/',
    pageTitle: '梯子套餐价格对比与边缘节点方案核验',
    primaryKeyword: '梯子套餐',
    secondaryKeywords: ['便宜梯子推荐', '性价比梯子', '月付与年付对比'],
    intent: '对比决策',
  },
  {
    url: '/clients/',
    pageTitle: '梯子客户端下载与官方文档中心',
    primaryKeyword: '梯子客户端',
    secondaryKeywords: ['Clash Verge Rev 下载', 'Shadowrocket 教程', '代理内核'],
    intent: '教程操作',
  },
  {
    url: '/ai/',
    pageTitle: 'AI 工具导航与海外网络连接指南',
    primaryKeyword: 'AI 工具梯子指南',
    secondaryKeywords: ['ChatGPT 网络要求', 'Claude 节点选择', 'Gemini 访问指南'],
    intent: '科普百科',
  },
  {
    url: '/wiki/',
    pageTitle: '梯子节点与线路技术百科',
    primaryKeyword: '梯子线路',
    secondaryKeywords: ['梯子节点', '流量倍率', 'IEPL 与中转区别'],
    intent: '科普百科',
  },
  {
    url: '/faq/',
    pageTitle: '梯子常见问题库与连接故障排查',
    primaryKeyword: '梯子常见问题',
    secondaryKeywords: ['梯子连不上怎么办', '订阅导入失败'],
    intent: '排障支持',
  },
  {
    url: '/report/',
    pageTitle: '2026—2027 年度测评报告与品牌资料核验体系',
    primaryKeyword: '梯子测评报告',
    secondaryKeywords: ['品牌资料核验', '梯子评测方法论'],
    intent: '导航/榜单',
  },
  {
    url: '/guides/how-to-choose-tizi/',
    pageTitle: '好用的梯子应该怎么选',
    primaryKeyword: '好用梯子',
    secondaryKeywords: ['梯子怎么选', '新手买梯子避坑'],
    intent: '商业选购',
  },
  {
    url: '/guides/stable-tizi-guide/',
    pageTitle: '稳定梯子选购指南',
    primaryKeyword: '稳定梯子',
    secondaryKeywords: ['高速梯子', '晚高峰稳定节点'],
    intent: '商业选购',
  },
  {
    url: '/guides/cheap-tizi-comparison/',
    pageTitle: '便宜梯子套餐对比',
    primaryKeyword: '便宜梯子',
    secondaryKeywords: ['低价梯子对比', '高性价比梯子套餐'],
    intent: '对比决策',
  },
];
