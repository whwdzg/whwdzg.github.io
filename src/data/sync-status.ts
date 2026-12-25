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
  "updatedAt": "2026-12-25T23:36:11.207Z",
  "sources": {
    "github": {
      "label": "GitHub",
      "at": "2026-12-25T23:26:09.964Z",
      "count": 9,
      "status": "ok",
      "lastAttempt": "2026-12-25T23:26:09.964Z",
      "stale": false,
      "error": ""
    },
    "modrinth": {
      "label": "Modrinth",
      "at": "2026-12-25T23:25:54.856Z",
      "count": 6,
      "status": "ok",
      "lastAttempt": "2026-12-25T23:25:54.856Z",
      "stale": false,
      "error": ""
    },
    "mcmod": {
      "label": "MC百科",
      "at": "2026-12-25T23:26:08.834Z",
      "count": 3,
      "status": "ok",
      "lastAttempt": "2026-12-25T23:26:08.834Z",
      "stale": false,
      "error": ""
    },
    "bilibili": {
      "label": "哔哩哔哩",
      "at": "2026-12-25T23:36:11.207Z",
      "count": 431,
      "status": "ok",
      "lastAttempt": "2026-12-25T23:36:11.207Z",
      "stale": false,
      "error": ""
    }
  }
} as const;

export const SYNC_SOURCES = Object.entries(SYNC_STATUS.sources) as Array<
  [keyof typeof SYNC_STATUS.sources, SyncSource]
>;
