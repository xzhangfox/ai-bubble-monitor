// Chinese copy for what the daily data file writes in English only (see
// scripts/fetch-ai-bubble-data.mjs): indicator names, framework tags and the
// short raw readings. Keyed by indicator id; anything not listed here keeps
// the English text, so a new indicator still shows up.

export const INDICATOR_NAMES_ZH: Record<string, string> = {
  momentum: 'AI 篮子动量',
  trendExtension: '偏离 200 日均线',
  concentration: '龙头集中度（对比小盘股）',
  complacency: '波动率自满（VIX）',
  creditAppetite: '信用风险偏好（高收益债 vs 国债）',
  monetaryStimulus: '货币环境（10 年期美债）',
  volumeSurge: '投机性放量',
  forwardPurchases: '超前采购：大厂资本开支占收入',
}

const FRAMEWORKS_ZH: Record<string, string> = {
  Dalio: '达里欧',
  Minsky: '明斯基',
  Shiller: '席勒',
  'market breadth': '市场广度',
}

export function frameworkZh(framework: string) {
  return framework
    .split('/')
    .map((part) => FRAMEWORKS_ZH[part.trim()] ?? part.trim())
    .join(' / ')
}

// The readings are short templates ("-12.6% (1yr)", "1.26x normal volume");
// only the words change, the numbers stay exactly as published.
const RAW_ZH: [RegExp, string][] = [
  [/\(1yr\)/, '（一年）'],
  [/above 200D MA/, '高于 200 日均线'],
  [/below 200D MA/, '低于 200 日均线'],
  [/pts vs Russell 2000/, '点（对罗素 2000）'],
  [/pts \(HYG vs IEF, 3mo\)/, '点（HYG 对 IEF · 3 月）'],
  [/normal volume/, '倍常态成交量'],
  [/(\d)x 倍/, '$1 倍'],
  [/of revenue \(TTM capex\)/, '资本开支占收入'],
  [/^n\/a$/, '暂无'],
]

// Snapshots written before the fix read "-14.8% above 200D MA" for a price
// below its average; say it the right way round.
export function rawFixed(raw: string) {
  return raw.replace(/^-(\d[\d.]*)% above 200D MA$/, '$1% below 200D MA')
}

export function rawZh(raw: string) {
  let out = rawFixed(raw)
  for (const [pattern, replacement] of RAW_ZH) out = out.replace(pattern, replacement)
  return out
}
