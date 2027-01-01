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
  "updatedAt": "2027-01-01T00:38:39.735Z",
  "sources": {
    "github": {
      "label": "GitHub",
      "at": "2027-01-01T00:31:48.002Z",
      "count": 9,
      "status": "ok",
      "lastAttempt": "2027-01-01T00:31:48.002Z",
      "stale": false,
      "error": ""
    },
    "modrinth": {
      "label": "Modrinth",
      "at": "2026-12-27T13:54:16.333Z",
      "count": 6,
      "status": "error",
      "lastAttempt": "2027-01-01T00:31:27.870Z",
      "stale": true,
      "error": "--fail"
    },
    "mcmod": {
      "label": "MC百科",
      "at": "2027-01-01T00:31:46.479Z",
      "count": 3,
      "status": "ok",
      "lastAttempt": "2027-01-01T00:31:46.479Z",
      "stale": false,
      "error": ""
    },
    "bilibili": {
      "label": "哔哩哔哩",
      "at": "2027-01-01T00:38:39.735Z",
      "count": 439,
      "status": "ok",
      "lastAttempt": "2027-01-01T00:38:39.735Z",
      "stale": false,
      "error": ""
    }
  }
} as const;

export const SYNC_SOURCES = Object.entries(SYNC_STATUS.sources) as Array<
  [keyof typeof SYNC_STATUS.sources, SyncSource]
>;
