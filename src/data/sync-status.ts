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
  "updatedAt": "2026-12-27T22:58:48.114Z",
  "sources": {
    "github": {
      "label": "GitHub",
      "at": "2026-12-27T22:52:06.755Z",
      "count": 9,
      "status": "ok",
      "lastAttempt": "2026-12-27T22:52:06.755Z",
      "stale": false,
      "error": ""
    },
    "modrinth": {
      "label": "Modrinth",
      "at": "2026-12-27T13:54:16.333Z",
      "count": 6,
      "status": "error",
      "lastAttempt": "2026-12-27T22:51:48.673Z",
      "stale": true,
      "error": "--fail"
    },
    "mcmod": {
      "label": "MC百科",
      "at": "2026-12-27T22:52:05.383Z",
      "count": 3,
      "status": "ok",
      "lastAttempt": "2026-12-27T22:52:05.383Z",
      "stale": false,
      "error": ""
    },
    "bilibili": {
      "label": "哔哩哔哩",
      "at": "2026-12-27T22:58:48.114Z",
      "count": 439,
      "status": "ok",
      "lastAttempt": "2026-12-27T22:58:48.114Z",
      "stale": false,
      "error": ""
    }
  }
} as const;

export const SYNC_SOURCES = Object.entries(SYNC_STATUS.sources) as Array<
  [keyof typeof SYNC_STATUS.sources, SyncSource]
>;
