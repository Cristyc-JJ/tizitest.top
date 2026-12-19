export interface PlanRecord {
  id: string;
  brandSlug: string;
  brandName: string;
  planName: string;
  billingCycle: '月付' | '年付' | '不限时';
  displayPrice: string;
  annualizedNote?: string;
  traffic: string;
  couponStatus: string;
  validityNote: string;
  verificationStatus: '已核验' | '年付折算';
  sourceUrl: string;
}

export const PLANS: PlanRecord[] = [
  {
    id: 'edgenova-annual-45g',
    brandSlug: 'edgenova',
    brandName: '边缘节点 EdgeNova',
    planName: '45GB/月 年付用券优惠套餐（最低吸睛档）',
    billingCycle: '年付',
    displayPrice: '用券折算约 5.9 元 / 月',
    annualizedNote: '注意：5.9 元/月为 45GB/月年付使用优惠券后的月均折算单价，非单月月付价格。',
    traffic: '45 GB / 月（全线 IPLC 1x 倍率）',
    couponStatus: '年付用券立减（以官方结算页优惠券生效金额为准）',
    validityNote: '全站最低单价门槛，适合日常 AI 与办公轻量用户长期使用',
    verificationStatus: '年付折算',
    sourceUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
  },
  {
    id: 'edgenova-trial-monthly',
    brandSlug: 'edgenova',
    brandName: '边缘节点 EdgeNova',
    planName: '限时体验月付',
    billingCycle: '月付',
    displayPrice: '15 元 / 月',
    traffic: '全线 IPLC 1x 倍率 · 不限设备数',
    couponStatus: '限时体验特价，支持直接按月购买试错',
    validityNote: '新用户低门槛月付验证全线 IPLC 晚高峰与客户端兼容性',
    verificationStatus: '已核验',
    sourceUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
  },
  {
    id: 'edgenova-standard-120g',
    brandSlug: 'edgenova',
    brandName: '边缘节点 EdgeNova',
    planName: '极界·标准套餐',
    billingCycle: '月付',
    displayPrice: '¥22 / 月（8折码 xk808 约 ¥17.6/月）',
    traffic: '120 GB / 月（1x 倍率）',
    couponStatus: '8 折优惠码 xk808',
    validityNote: '全线 IPLC 专线，200+ 节点，不限同时在线设备数',
    verificationStatus: '已核验',
    sourceUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
  },
  {
    id: 'edgenova-forever-200g',
    brandSlug: 'edgenova',
    brandName: '边缘节点 EdgeNova',
    planName: '不限时流量套餐',
    billingCycle: '不限时',
    displayPrice: '¥168 / 200GB',
    traffic: '200 GB 一次性（不按月重置）',
    couponStatus: '支持按量长期备用，用完为止',
    validityNote: '适合低频备用或跨月不固定流量消耗人群',
    verificationStatus: '已核验',
    sourceUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
  },
];
