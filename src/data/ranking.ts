export interface TierDefinition {
  tier: 'S' | 'A' | 'B';
  title: string;
  badgeText: string;
  description: string;
  criteria: string[];
}

export const TIER_DEFINITIONS: TierDefinition[] = [
  {
    tier: 'S',
    title: 'S 级：重点推荐',
    badgeText: '唯一重点推荐',
    description: '仅授予公开套餐结构清晰、具备低门槛月付验证路径且列为本站核心推荐的品牌。',
    criteria: [
      '明确公开核心月付体验价格与年付折算口径',
      '支持主流 Clash / Mihomo / Shadowrocket / Sing-box 客户端',
      '在排行榜与品牌档案中完整披露待核验项与约束条件',
    ],
  },
  {
    tier: 'A',
    title: 'A 级：推荐观察',
    badgeText: '推荐观察',
    description: '入口可正常访问、生态定位清晰，但部分套餐价格或节点总数需登录后进一步核验的品牌。',
    criteria: [
      '官方注册/控制台入口可稳定访问',
      '兼容主流多平台代理客户端',
      '缺省参数统一标为“暂无公开资料”，不作估计填补',
    ],
  },
  {
    tier: 'B',
    title: 'B 级：资料观察',
    badgeText: '资料观察',
    description: '已建立独立品牌档案与官方入口，当前公开透明资料较少，建议用户按核验清单谨慎对比。',
    criteria: [
      '已收录官方入口与基础定位',
      '尚未获取免登录公开价格表、倍率或退款条款',
      '适合作为横向备选与长期变更追踪样本',
    ],
  },
];

export const RANKING_META = {
  lastUpdated: '2026-12-19',
  methodology:
    '梯子测站排行榜不采用虚假测速或主观打分，而是依据“价格透明度、核验完整度、客户端兼容性、公开可追溯记录”四个客观维度整理。未公开的节点数量与价格统一显示为“暂无公开资料”。',
};
