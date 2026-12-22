/**
 * 外部数据同步状态 / External sync status.
 * 由 scripts/sync-status.mjs 与每天 GitHub Actions 生成。
 */
export interface SyncSource {
  label: string;
  at: string;
  count: number;
  status: 'ok' | 'error';
  stale?: boolean;
  lastAttempt?: string;
  error?: string;
}

export const SYNC_STATUS = {
  "updatedAt": "2026-12-22T01:33:46.846Z",
  "sources": {
    "github": {
      "label": "GitHub",
      "at": "2026-12-22T01:23:05.506Z",
      "count": 9,
      "status": "ok",
      "lastAttempt": "2026-12-22T01:23:05.506Z",
      "stale": false,
      "error": ""
    },
    "modrinth": {
      "label": "Modrinth",
      "at": "2026-12-22T01:22:48.775Z",
      "count": 6,
      "status": "ok",
      "lastAttempt": "2026-12-22T01:22:48.775Z",
      "stale": false,
      "error": ""
    },
    "mcmod": {
      "label": "MC百科",
      "at": "2026-12-22T01:23:04.402Z",
      "count": 3,
      "status": "ok",
      "lastAttempt": "2026-12-22T01:23:04.402Z",
      "stale": false,
      "error": ""
    },
    "bilibili": {
      "label": "哔哩哔哩",
      "at": "2026-12-22T01:33:46.846Z",
      "count": 426,
      "status": "ok",
      "lastAttempt": "2026-12-22T01:33:46.846Z",
      "stale": false,
      "error": ""
    }
  }
} as const;

export const SYNC_SOURCES = Object.entries(SYNC_STATUS.sources) as Array<
  [keyof typeof SYNC_STATUS.sources, SyncSource]
>;
