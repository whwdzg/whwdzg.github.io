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
  "updatedAt": "2026-12-19T22:18:02.592Z",
  "sources": {
    "github": {
      "label": "GitHub",
      "at": "2026-12-19T22:06:06.332Z",
      "count": 9,
      "status": "ok",
      "lastAttempt": "2026-12-19T22:06:06.332Z",
      "stale": false,
      "error": ""
    },
    "modrinth": {
      "label": "Modrinth",
      "at": "2026-12-19T22:05:51.233Z",
      "count": 6,
      "status": "ok",
      "lastAttempt": "2026-12-19T22:05:51.233Z",
      "stale": false,
      "error": ""
    },
    "mcmod": {
      "label": "MC百科",
      "at": "2026-12-19T22:06:05.206Z",
      "count": 3,
      "status": "ok",
      "lastAttempt": "2026-12-19T22:06:05.206Z",
      "stale": false,
      "error": ""
    },
    "bilibili": {
      "label": "哔哩哔哩",
      "at": "2026-12-19T22:18:02.592Z",
      "count": 426,
      "status": "ok",
      "lastAttempt": "2026-12-19T22:18:02.592Z",
      "stale": false,
      "error": ""
    }
  }
} as const;

export const SYNC_SOURCES = Object.entries(SYNC_STATUS.sources) as Array<
  [keyof typeof SYNC_STATUS.sources, SyncSource]
>;
