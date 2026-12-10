/** 追番 / 追剧排序选项。 */
export type BiliSortMode = 'pinyin' | 'source' | 'biliScore' | 'bgmScore';
export type BiliSortDirection = 'asc' | 'desc';

export const BILI_SORT_OPTIONS: Array<{ id: BiliSortMode; label: string }> = [
  { id: 'pinyin', label: '拼音' },
  { id: 'source', label: 'B 站顺序' },
  { id: 'biliScore', label: 'B 站评分' },
  { id: 'bgmScore', label: 'Bangumi 评分' },
];

const titleCollator = new Intl.Collator('zh-Hans-CN-u-co-pinyin', { numeric: true, sensitivity: 'base' });

export function compareBiliTitle(a: string, b: string): number {
  return titleCollator.compare(a, b);
}

export function compareNullableScore(a: number | null, b: number | null, direction: BiliSortDirection): number {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  return direction === 'asc' ? a - b : b - a;
}
