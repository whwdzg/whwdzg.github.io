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
  "updatedAt": "2026-12-06T01:05:32.688Z",
  "sources": {
    "github": {
      "label": "GitHub",
      "at": "2026-12-06T00:58:05.247Z",
      "count": 9,
      "status": "ok",
      "lastAttempt": "2026-12-06T00:58:05.247Z",
      "stale": false,
      "error": ""
    },
    "modrinth": {
      "label": "Modrinth",
      "at": "2026-12-06T00:57:46.037Z",
      "count": 6,
      "status": "ok",
      "lastAttempt": "2026-12-06T00:57:46.037Z",
      "stale": false,
      "error": ""
    },
    "mcmod": {
      "label": "MC百科",
      "at": "2026-12-06T00:58:01.734Z",
      "count": 3,
      "status": "ok",
      "lastAttempt": "2026-12-06T00:58:01.734Z",
      "stale": false,
      "error": ""
    },
    "bilibili": {
      "label": "哔哩哔哩",
      "at": "2026-12-06T01:05:32.688Z",
      "count": 407,
      "status": "ok",
      "lastAttempt": "2026-12-06T01:05:32.688Z",
      "stale": false,
      "error": ""
    }
  }
} as const;

export const SYNC_SOURCES = Object.entries(SYNC_STATUS.sources) as Array<
  [keyof typeof SYNC_STATUS.sources, SyncSource]
>;
