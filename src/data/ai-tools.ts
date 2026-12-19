export interface AIToolRecord {
  id: string;
  name: string;
  provider: string;
  officialUrl: string;
  logoPath: string;
  logoSourceUrl: string;
  summary: string;
  useCases: string[];
  accessRequirement: string;
  networkTips: string;
}

export const AI_TOOLS: AIToolRecord[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    provider: 'OpenAI',
    officialUrl: 'https://chatgpt.com/',
    logoPath: '/logos/ai/chatgpt.svg',
    logoSourceUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/openai.svg',
    summary: 'OpenAI 推出的对话式人工智能服务，涵盖深度推理、代码辅助、多模态识图与网页检索能力。',
    useCases: ['长文档分析与总结', '编程调试与代码生成', '跨语种翻译与写作'],
    accessRequirement: '需使用受支持国家/地区的干净网络出口（常见避开香港地区）',
    networkTips: '避免频繁切换不同国家的出口 IP，建议使用稳定单一地区节点并开启规则分流。',
  },
  {
    id: 'openai',
    name: 'OpenAI Platform / API',
    provider: 'OpenAI',
    officialUrl: 'https://platform.openai.com/',
    logoPath: '/logos/ai/openai.svg',
    logoSourceUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/openai.svg',
    summary: '面向开发者与企业的 OpenAI 模型接口控制台，提供模型调用、密钥管理与用量计费功能。',
    useCases: ['API 集成开发', '模型微调与评测', '自动化工作流接入'],
    accessRequirement: 'API 域名（api.openai.com）受区域合规限制，对代理 IP 纯净度有一定要求',
    networkTips: '在终端或开发工具中需确保 CLI 进程正确走代理端口（http_proxy/https_proxy）。',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    provider: 'Google',
    officialUrl: 'https://gemini.google.com/',
    logoPath: '/logos/ai/gemini.svg',
    logoSourceUrl: 'https://cdn.simpleicons.org/googlegemini/4285F4',
    summary: 'Google 旗舰多模态 AI 助手，深度联动 Google 搜索与 Workspace 生态，擅长长上下文理解。',
    useCases: ['超长上下文资料阅读', 'Google 生态协同', '多模态推理'],
    accessRequirement: '需使用受 Google Gemini 支持的地区节点（如美国、日本、新加坡、台湾等，避开香港）',
    networkTips: '若出现地区不可用提示，请检查浏览器定位缓存及分流规则中 Google AI 相关域名是否完整命中代理组。',
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    provider: 'Google',
    officialUrl: 'https://aistudio.google.com/',
    logoPath: '/logos/ai/google-ai-studio.svg',
    logoSourceUrl: 'https://cdn.simpleicons.org/google/315DDC',
    summary: 'Google 面向开发者的原型设计与 Gemini API 调试平台，支持系统提示词与结构化输出测试。',
    useCases: ['Prompt 原型验证', '获取 Gemini API Key', '长文本/视频调试'],
    accessRequirement: '与 Gemini 网页端一致，需受支持地区的网络节点与 Google 账号',
    networkTips: '确保 `aistudio.google.com` 与 `generativelanguage.googleapis.com` 走同一受支持地区出口。',
  },
  {
    id: 'claude',
    name: 'Claude',
    provider: 'Anthropic',
    officialUrl: 'https://claude.ai/',
    logoPath: '/logos/ai/claude.svg',
    logoSourceUrl: 'https://cdn.simpleicons.org/anthropic/D97757',
    summary: 'Anthropic 开发的 AI 助手，以严谨的长文本理解、前端/架构编程与自然表达能力著称。',
    useCases: ['复杂代码库重构', '技术方案审阅', '长篇严谨写作'],
    accessRequirement: '风控较为严格，不支持香港地区，且对多人共用的数据中心机房 IP 较敏感',
    networkTips: '切勿短时间内频繁切换节点地区；不保证任意梯子均可长期稳定解锁，建议优先选择美国或日本低复用节点。',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    provider: '深度求索',
    officialUrl: 'https://chat.deepseek.com/',
    logoPath: '/logos/ai/deepseek.svg',
    logoSourceUrl: 'https://cdn.simpleicons.org/deepseek/4D6BFE',
    summary: '国产开源大模型与推理服务平台，提供高性价比的推理模型与代码能力，中国大陆可直接访问。',
    useCases: ['中文长文写作', '数学与代码推理', '本地直连快速检索'],
    accessRequirement: '中国大陆通常可直接访问，建议在代理客户端规则中设置为 DIRECT（直连）',
    networkTips: '若误走海外代理反而可能增加延迟或触发异常验证，在分流规则中保持直连即可。',
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    provider: 'Perplexity AI',
    officialUrl: 'https://www.perplexity.ai/',
    logoPath: '/logos/ai/perplexity.svg',
    logoSourceUrl: 'https://cdn.simpleicons.org/perplexity/20808D',
    summary: '结合实时网页检索与引用溯源的 AI 搜索引擎，适合做资料核验、竞品调研与快速综述。',
    useCases: ['带出处的事实核查', '学术与技术调研', '实时资讯汇总'],
    accessRequirement: '需要常规海外代理网络访问，对常见海外节点兼容性较好',
    networkTips: '建议开启浏览器无痕/常规缓存清理以配合 Cloudflare 验证，避免使用高风险公共代理。',
  },
  {
    id: 'grok',
    name: 'Grok',
    provider: 'xAI',
    officialUrl: 'https://grok.com/',
    logoPath: '/logos/ai/grok.svg',
    logoSourceUrl: 'https://cdn.simpleicons.org/x/172B50',
    summary: 'xAI 推出的对话式 AI 服务，深度整合 X（原 Twitter）实时动态信息流，适合追踪海外一手资讯。',
    useCases: ['海外社交舆情追踪', '技术发布一手动态', '多角度对比提问'],
    accessRequirement: '需要稳定的海外代理网络支持，部分功能依赖 X 账号登录',
    networkTips: '将 `grok.com` 与 `x.com` 纳入同一代理策略组，避免静态资源加载异常。',
  },
];
