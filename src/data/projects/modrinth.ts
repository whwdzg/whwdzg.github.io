/* 由 scripts/sync-modrinth.mjs 生成，请勿手动编辑。 */
export interface ModrinthVersionFile {
  filename: string;
  url: string;
  size: number;
  primary: boolean;
  loaders: string[];
  versionNumber: string;
}

export interface ModrinthVersionGroup {
  version: string;
  name: string;
  datePublished: string;
  versionType: string;
  gameVersions: string[];
  loaders: string[];
  changelog: string;
  downloads: number;
  files: ModrinthVersionFile[];
}

export interface ModrinthProjectSnapshot {
  slug: string;
  localSlug: string;
  path: string;
  icon: string;
  title: string;
  description: string;
  downloads: number;
  followers: number;
  latestVersion: string;
  latestVersionName: string;
  latestVersionDate: string;
  contentVersion: string;
  variant: string;
  supportedGameVersions: string[];
  supportsAll: boolean;
  variants: Array<{ version: string; variant: string; gameVersions: string[]; date: string }>;
  versions: ModrinthVersionGroup[];
  gameVersions: string[];
  loaders: string[];
  categories: string[];
  updated: string;
  published: string;
  license: string;
  sourceUrl: string;
  issuesUrl: string;
  modrinthUrl: string;
}

export const MODRINTH_SYNCED_AT = "2026-12-27T13:54:15.903Z";

export const MODRINTH_TOTALS = {
  "downloads": 189212,
  "followers": 113
} as const;

export const MODRINTH_PROJECTS: ModrinthProjectSnapshot[] = [
  {
    "slug": "better-crafting-recipes",
    "localSlug": "better-crafting-recipes",
    "path": "/projects/better-crafting-recipes/",
    "icon": "/media/projects/better-crafting-recipes.webp",
    "title": "Better Crafting Recipes ( whwdzg's Recipe)",
    "description": "Formerly named whwdzg's Recipe\nAdd some recipes to Minecraft",
    "downloads": 13328,
    "followers": 5,
    "latestVersion": "1.9.3.6",
    "latestVersionName": "1.9.3.6",
    "latestVersionDate": "2026-11-16T14:22:28.979033Z",
    "contentVersion": "1.9.3",
    "variant": "6",
    "supportedGameVersions": [
      "26.3",
      "26.2",
      "26.1.2",
      "26.1.1",
      "26.1",
      "1.21.11",
      "1.21.10",
      "1.21.9",
      "1.21.5",
      "1.21.6",
      "1.21.7",
      "1.21.8",
      "1.21.4",
      "1.21.3",
      "1.21.2",
      "1.21.1",
      "1.21",
      "1.14.4",
      "1.14",
      "1.14.1",
      "1.14.2",
      "1.14.3",
      "1.15",
      "1.20.4",
      "1.20.3",
      "1.20.2",
      "1.20.1",
      "1.20",
      "1.19.4",
      "1.19.3",
      "1.19.2",
      "1.19.1",
      "1.19",
      "1.18.2",
      "1.18.1",
      "1.18",
      "1.17.1",
      "1.17",
      "1.16.5",
      "1.16.4",
      "1.16.3",
      "1.16.2",
      "1.16.1",
      "1.16",
      "1.15.2",
      "1.15.1",
      "1.13.2",
      "1.13.1",
      "1.13"
    ],
    "supportsAll": true,
    "variants": [
      {
        "version": "1.9.3.6",
        "variant": "6",
        "gameVersions": [
          "26.3"
        ],
        "date": "2026-11-16T14:22:11.751984Z"
      },
      {
        "version": "1.9.3.5",
        "variant": "5",
        "gameVersions": [
          "26.2",
          "26.1.2",
          "26.1.1",
          "26.1"
        ],
        "date": "2026-11-16T14:21:23.516786Z"
      },
      {
        "version": "1.9.3.4",
        "variant": "4",
        "gameVersions": [
          "1.21.11",
          "1.21.10",
          "1.21.9"
        ],
        "date": "2026-11-16T14:20:30.688991Z"
      },
      {
        "version": "1.9.3.3",
        "variant": "3",
        "gameVersions": [
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8"
        ],
        "date": "2026-11-16T14:19:35.645930Z"
      },
      {
        "version": "1.9.3.2",
        "variant": "2",
        "gameVersions": [
          "1.21.4",
          "1.21.3",
          "1.21.2"
        ],
        "date": "2026-11-16T14:18:38.327974Z"
      },
      {
        "version": "1.9.3.1",
        "variant": "1",
        "gameVersions": [
          "1.21.1",
          "1.21"
        ],
        "date": "2026-11-16T14:16:58.598986Z"
      },
      {
        "version": "1.9.3.0",
        "variant": "0",
        "gameVersions": [
          "1.14.4",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.15",
          "1.20.4",
          "1.20.3",
          "1.20.2",
          "1.20.1",
          "1.20",
          "1.19.4",
          "1.19.3",
          "1.19.2",
          "1.19.1",
          "1.19",
          "1.18.2",
          "1.18.1",
          "1.18",
          "1.17.1",
          "1.17",
          "1.16.5",
          "1.16.4",
          "1.16.3",
          "1.16.2",
          "1.16.1",
          "1.16",
          "1.15.2",
          "1.15.1",
          "1.13.2",
          "1.13.1",
          "1.13"
        ],
        "date": "2026-11-16T14:14:05.080643Z"
      }
    ],
    "versions": [
      {
        "version": "1.9.3.6",
        "name": "1.9.3.6",
        "datePublished": "2026-11-16T14:22:28.979033Z",
        "versionType": "beta",
        "gameVersions": [
          "26.3"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 增加石质工具新增石矛合成\n- 增加各类铜块（铜块、切制铜块、錾制铜块）（4种氧化阶段）分解为铜锭\n- 鞍合成配方对齐原版\n- 适配 1.13 ~ 26.3",
        "downloads": 231,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.3.6.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/RY3UZWH3/better-crafting-recipes-1.9.3.6.jar",
            "size": 1606920,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.6+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.3.6-26.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/D27Ooxnd/better-crafting-recipes-1.9.3.6-26.3.zip",
            "size": 1267864,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.6"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/D27Ooxnd/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.6"
          }
        ]
      },
      {
        "version": "1.9.3.5",
        "name": "1.9.3.5",
        "datePublished": "2026-11-16T14:21:39.979780Z",
        "versionType": "beta",
        "gameVersions": [
          "26.2",
          "26.1.2",
          "26.1.1",
          "26.1"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 增加石质工具新增石矛合成\n- 增加各类铜块（铜块、切制铜块、錾制铜块）（4种氧化阶段）分解为铜锭\n- 鞍合成配方对齐原版\n- 适配 1.13 ~ 26.3",
        "downloads": 73,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.3.5.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/NWDynINy/better-crafting-recipes-1.9.3.5.jar",
            "size": 1606029,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.5+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.3.5-26.1-26.2.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/UYD3E1Y3/better-crafting-recipes-1.9.3.5-26.1-26.2.zip",
            "size": 1267689,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.5"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/UYD3E1Y3/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.5"
          }
        ]
      },
      {
        "version": "1.9.3.4",
        "name": "1.9.3.4",
        "datePublished": "2026-11-16T14:20:46.235797Z",
        "versionType": "beta",
        "gameVersions": [
          "1.21.11",
          "1.21.10",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 增加石质工具新增石矛合成\n- 增加各类铜块（铜块、切制铜块、錾制铜块）（4种氧化阶段）分解为铜锭\n- 鞍合成配方对齐原版\n- 适配 1.13 ~ 26.3",
        "downloads": 60,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.3.4.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/JG9eU3yh/better-crafting-recipes-1.9.3.4.jar",
            "size": 1604238,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.4+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.3.4-1.21.9-1.21.11.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/6KsjtstH/better-crafting-recipes-1.9.3.4-1.21.9-1.21.11.zip",
            "size": 1266679,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.4"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/6KsjtstH/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.4"
          }
        ]
      },
      {
        "version": "1.9.3.3",
        "name": "1.9.3.3",
        "datePublished": "2026-11-16T14:19:50.826644Z",
        "versionType": "beta",
        "gameVersions": [
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 增加石质工具新增石矛合成\n- 增加各类铜块（铜块、切制铜块、錾制铜块）（4种氧化阶段）分解为铜锭\n- 鞍合成配方对齐原版\n- 适配 1.13 ~ 26.3",
        "downloads": 54,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.3.3.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/jCBmCx55/better-crafting-recipes-1.9.3.3.jar",
            "size": 1603327,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.3+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.3.3-1.21.5-1.21.8.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/I6cpihVG/better-crafting-recipes-1.9.3.3-1.21.5-1.21.8.zip",
            "size": 1266019,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.3"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/I6cpihVG/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.3"
          }
        ]
      },
      {
        "version": "1.9.3.2",
        "name": "1.9.3.2",
        "datePublished": "2026-11-16T14:18:55.597775Z",
        "versionType": "beta",
        "gameVersions": [
          "1.21.4",
          "1.21.3",
          "1.21.2"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 增加石质工具新增石矛合成\n- 增加各类铜块（铜块、切制铜块、錾制铜块）（4种氧化阶段）分解为铜锭\n- 鞍合成配方对齐原版\n- 适配 1.13 ~ 26.3",
        "downloads": 45,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.3.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/N01anhnr/better-crafting-recipes-1.9.3.2.jar",
            "size": 1602515,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.2+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.3.2-1.21.2-1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/4vP7vhFz/better-crafting-recipes-1.9.3.2-1.21.2-1.21.4.zip",
            "size": 1265418,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.2"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/4vP7vhFz/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.2"
          }
        ]
      },
      {
        "version": "1.9.3.1",
        "name": "1.9.3.1",
        "datePublished": "2026-11-16T14:18:01.010831Z",
        "versionType": "beta",
        "gameVersions": [
          "1.21.1",
          "1.21"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 增加石质工具新增石矛合成\n- 增加各类铜块（铜块、切制铜块、錾制铜块）（4种氧化阶段）分解为铜锭\n- 鞍合成配方对齐原版\n- 适配 1.13 ~ 26.3",
        "downloads": 100,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.3.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/7GzCdaql/better-crafting-recipes-1.9.3.1.jar",
            "size": 1603754,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.1+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.3.1-1.21-1.21.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/wHX2LTwH/better-crafting-recipes-1.9.3.1-1.21-1.21.1.zip",
            "size": 1264495,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.1"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/wHX2LTwH/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.1"
          }
        ]
      },
      {
        "version": "1.9.3.0",
        "name": "1.9.3.0",
        "datePublished": "2026-11-16T14:16:00.446144Z",
        "versionType": "beta",
        "gameVersions": [
          "1.14.4",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.15",
          "1.20.4",
          "1.20.3",
          "1.20.2",
          "1.20.1",
          "1.20",
          "1.19.4",
          "1.19.3",
          "1.19.2",
          "1.19.1",
          "1.19",
          "1.18.2",
          "1.18.1",
          "1.18",
          "1.17.1",
          "1.17",
          "1.16.5",
          "1.16.4",
          "1.16.3",
          "1.16.2",
          "1.16.1",
          "1.16",
          "1.15.2",
          "1.15.1",
          "1.13.2",
          "1.13.1",
          "1.13"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 增加石质工具新增石矛合成\n- 增加各类铜块（铜块、切制铜块、錾制铜块）（4种氧化阶段）分解为铜锭\n- 鞍合成配方对齐原版\n- 适配 1.13 ~ 26.3",
        "downloads": 130,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.3.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/K2XriPU1/better-crafting-recipes-1.9.3.0.jar",
            "size": 1604338,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.0+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.3.0-1.13-1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/ToFymoLN/better-crafting-recipes-1.9.3.0-1.13-1.20.4.zip",
            "size": 1264518,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.0"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/ToFymoLN/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.0"
          }
        ]
      },
      {
        "version": "1.9.2.3",
        "name": "1.9.2.3",
        "datePublished": "2026-02-10T13:05:56.317457Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.10",
          "1.21.11",
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**修复骷髅头颅可以烧制成骷髅头颅来刷经验的问题**",
        "downloads": 1965,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.2.3.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/OakS83gK/better-crafting-recipes-1.9.2.3.jar",
            "size": 1397537,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.2.3+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.2.3-1.21.5~1.21.11.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/d05sjQvD/better-crafting-recipes-1.9.2.3-1.21.5~1.21.11.zip",
            "size": 1096691,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.3"
          },
          {
            "filename": "better-crafting-recipes-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/d05sjQvD/better-crafting-recipes-i18n.zip",
            "size": 72168,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.3"
          }
        ]
      },
      {
        "version": "1.9.2.2",
        "name": "1.9.2.2",
        "datePublished": "2026-02-10T13:05:53.105080Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**修复骷髅头颅可以烧制成骷髅头颅来刷经验的问题**",
        "downloads": 157,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.2.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/G2pzMQ7O/better-crafting-recipes-1.9.2.2.jar",
            "size": 1396848,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.2.2+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.2.2-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/rYE0b3wT/better-crafting-recipes-1.9.2.2-1.21.2~1.21.4.zip",
            "size": 1096620,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.2"
          },
          {
            "filename": "better-crafting-recipes-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/rYE0b3wT/better-crafting-recipes-i18n.zip",
            "size": 72168,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.2"
          }
        ]
      },
      {
        "version": "1.9.2.1",
        "name": "1.9.2.1",
        "datePublished": "2026-02-10T13:05:49.289764Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**修复骷髅头颅可以烧制成骷髅头颅来刷经验的问题**",
        "downloads": 1297,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.2.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/892RacNJ/better-crafting-recipes-1.9.2.1.jar",
            "size": 1398989,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.2.1+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.2.1-1.21~1.21.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/cL0UuBAJ/better-crafting-recipes-1.9.2.1-1.21~1.21.1.zip",
            "size": 1096311,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.1"
          },
          {
            "filename": "better-crafting-recipes-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/cL0UuBAJ/better-crafting-recipes-i18n.zip",
            "size": 72168,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.1"
          }
        ]
      },
      {
        "version": "1.9.2.0",
        "name": "1.9.2.0",
        "datePublished": "2026-02-10T13:05:18.673100Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**修复骷髅头颅可以烧制成骷髅头颅来刷经验的问题**",
        "downloads": 1892,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.2.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/xoiG4Lje/better-crafting-recipes-1.9.2.0.jar",
            "size": 1404166,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.2.0+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.2.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/PDprIFn1/better-crafting-recipes-1.9.2.0-1.13~1.20.4.zip",
            "size": 1096873,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.0"
          },
          {
            "filename": "better-crafting-recipes-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/PDprIFn1/better-crafting-recipes-i18n.zip",
            "size": 72168,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.0"
          }
        ]
      },
      {
        "version": "1.9.1.4",
        "name": "1.9.1.4",
        "datePublished": "2025-11-14T08:33:46.501896Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.10",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **Fix the chainmail armor in 1.21.9+**",
        "downloads": 255,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.1.4.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/8Yu2qkXv/better-crafting-recipes-1.9.1.4.jar",
            "size": 375519,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.1.4+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.1.4-1.21.9~1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/1szYaMym/better-crafting-recipes-1.9.1.4-1.21.9~1.21.10.zip",
            "size": 144045,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.4"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/1szYaMym/better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "size": 82870,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.4"
          }
        ]
      },
      {
        "version": "1.9.1.3",
        "name": "1.9.1.3",
        "datePublished": "2025-10-06T09:25:39.538532Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "1.21&1.21.1 support",
        "downloads": 635,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.1.3.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/VS5daqbw/better-crafting-recipes-1.9.1.3.jar",
            "size": 1609267,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.1.3+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.1.3-1.21~1.21.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/5CrwWq6f/better-crafting-recipes-1.9.1.3-1.21~1.21.1.zip",
            "size": 1326644,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.3"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/5CrwWq6f/better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "size": 82870,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.3"
          }
        ]
      },
      {
        "version": "1.9.1.2",
        "name": "1.9.1.2",
        "datePublished": "2025-10-04T13:50:38.611946Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.10",
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**技术性更改**\n- 适配1.21.9+的新`pack.mcmeta`格式\n\n**Technical Update**\n- Adapt to new `pack.mcmeta` in 1.21.9+",
        "downloads": 399,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.1.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/ZefqHEh6/better-crafting-recipes-1.9.1.2.jar",
            "size": 375459,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.1.2+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.1.2-1.21.5~1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/u4AFr71o/better-crafting-recipes-1.9.1.2-1.21.5~1.21.10.zip",
            "size": 143991,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.2"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/u4AFr71o/better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "size": 82870,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.2"
          }
        ]
      },
      {
        "version": "1.9.1.1",
        "name": "1.9.1.1",
        "datePublished": "2025-10-04T13:48:59.406255Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**技术性更改**\n- 适配1.21.9+的新`pack.mcmeta`格式\n\n**Technical Update**\n- Adapt to new `pack.mcmeta` in 1.21.9+",
        "downloads": 140,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.1.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Nw08d7DX/better-crafting-recipes-1.9.1.1.jar",
            "size": 375419,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.1.1+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.1.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/HixRI4rP/better-crafting-recipes-1.9.1.1-1.21.2~1.21.4.zip",
            "size": 143986,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.1"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/HixRI4rP/better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "size": 82870,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.1"
          }
        ]
      },
      {
        "version": "1.9.1.0",
        "name": "1.9.1.0",
        "datePublished": "2025-10-04T13:47:54.310877Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**技术性更改**\n- 适配1.21.9+的新`pack.mcmeta`格式\n\n**Technical Update**\n- Adapt to new `pack.mcmeta` in 1.21.9+",
        "downloads": 601,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.1.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/I5BrILom/better-crafting-recipes-1.9.1.0.jar",
            "size": 382154,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.1.0+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.1.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/QGwvrNad/better-crafting-recipes-1.9.1.0-1.13~1.20.4.zip",
            "size": 144670,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.0"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/QGwvrNad/better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "size": 82870,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.0"
          }
        ]
      },
      {
        "version": "1.9.0.2",
        "name": "1.9.0.2",
        "datePublished": "2025-09-13T08:57:08.877217Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **Rename pack from \"whwdzg's Recipe\" to \"Better Crafting Recipe\"**",
        "downloads": 143,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.0.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/a4DAEtDS/better-crafting-recipes-1.9.0.2.jar",
            "size": 300422,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.0.2+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.0.2-1.21.5~1.21.8.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/d50qX2KN/better-crafting-recipes-1.9.0.2-1.21.5~1.21.8.zip",
            "size": 143943,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.0.2"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/d50qX2KN/better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "size": 23755,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.0.2"
          }
        ]
      },
      {
        "version": "1.9.0.1",
        "name": "1.9.0.1",
        "datePublished": "2025-09-13T08:56:18.983441Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **Rename pack from \"whwdzg's Recipe\" to \"Better Crafting Recipe\"**",
        "downloads": 78,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.0.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/J7dnOcwA/better-crafting-recipes-1.9.0.1.jar",
            "size": 300431,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.0.1+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.0.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/frdLDAOU/better-crafting-recipes-1.9.0.1-1.21.2~1.21.4.zip",
            "size": 143958,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.0.1"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/frdLDAOU/better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "size": 23755,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.0.1"
          }
        ]
      },
      {
        "version": "1.9.0.0",
        "name": "1.9.0.0",
        "datePublished": "2025-09-13T08:55:22.428346Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **Rename pack from \"whwdzg's Recipe\" to \"Better Crafting Recipe\"**",
        "downloads": 126,
        "files": [
          {
            "filename": "better-crafting-recipes-1.9.0.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/fCXqaKmf/better-crafting-recipes-1.9.0.0.jar",
            "size": 307167,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.0.0+mod"
          },
          {
            "filename": "better-crafting-recipes-1.9.0.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/uYGb8yxp/better-crafting-recipes-1.9.0.0-1.13~1.20.4.zip",
            "size": 144643,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.0.0"
          },
          {
            "filename": "better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/uYGb8yxp/better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "size": 23755,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.0.0"
          }
        ]
      },
      {
        "version": "1.8.9.2",
        "name": "1.8.9.2",
        "datePublished": "2025-07-02T07:20:11.774322Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **多语言支持（需安装附带资源包）：简体中文、English(United State)**\n- **Multiple language supported(required addtional resourse pack):简体中文、English(United State)**",
        "downloads": 164,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.9.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/YNPqDxzk/whwdzg-s-recipe-1.8.9.2.jar",
            "size": 350622,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.9.2+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.9.2-1.21.5~1.21.7.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/QU7EUGhF/whwdzg-s_recipe-1.8.9.2-1.21.5~1.21.7.zip",
            "size": 135175,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.9.2"
          },
          {
            "filename": "whwdzg-s_recipe-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/QU7EUGhF/whwdzg-s_recipe-i18n.zip",
            "size": 74179,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.9.2"
          }
        ]
      },
      {
        "version": "1.8.9.1",
        "name": "1.8.9.1",
        "datePublished": "2025-07-02T07:19:18.028380Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **多语言支持（需安装附带资源包）：简体中文、English(United State)**\n- **Multiple language supported(required addtional resourse pack):简体中文、English(United State)**",
        "downloads": 82,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.9.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/6CkkoLBA/whwdzg-s-recipe-1.8.9.1.jar",
            "size": 350659,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.9.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.9.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/uPmEThNI/whwdzg-s_recipe-1.8.9.1-1.21.2~1.21.4.zip",
            "size": 135194,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.9.1"
          },
          {
            "filename": "whwdzg-s_recipe-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/uPmEThNI/whwdzg-s_recipe-i18n.zip",
            "size": 74179,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.9.1"
          }
        ]
      },
      {
        "version": "1.8.9.0",
        "name": "1.8.9.0",
        "datePublished": "2025-07-02T07:18:04.301289Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **多语言支持（需安装附带资源包）：简体中文、English(United State)**\n- **Multiple language supported(required addtional resourse pack):简体中文、English(United State)**",
        "downloads": 194,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.9.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/gyrIHR1K/whwdzg-s-recipe-1.8.9.0.jar",
            "size": 357244,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.9.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.9.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/6rJodQUX/whwdzg-s_recipe-1.8.9.0-1.13~1.20.4.zip",
            "size": 135877,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.9.0"
          },
          {
            "filename": "whwdzg-s_recipe-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/6rJodQUX/whwdzg-s_recipe-i18n.zip",
            "size": 74179,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.9.0"
          }
        ]
      },
      {
        "version": "1.8.8.2",
        "name": "1.8.8.2",
        "datePublished": "2025-07-02T01:24:34.217387Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.5",
          "1.21.6",
          "1.21.7"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**现在进度不会在聊天框中显示了，避免被刷屏**",
        "downloads": 61,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.8.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/XyyQaG9i/whwdzg-s-recipe-1.8.8.2.jar",
            "size": 2362756,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.8.2+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.8.2-1.21.5~1.21.7.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/hT9HKB52/whwdzg-s_recipe-1.8.8.2-1.21.5~1.21.7.zip",
            "size": 2161694,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.8.2"
          }
        ]
      },
      {
        "version": "1.8.8.1",
        "name": "1.8.8.1",
        "datePublished": "2025-07-02T01:23:35.051080Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**现在进度不会在聊天框中显示了，避免被刷屏**",
        "downloads": 45,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.8.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/9o7CPhnn/whwdzg-s-recipe-1.8.8.1.jar",
            "size": 275239,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.8.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.8.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/lnyWr4si/whwdzg-s_recipe-1.8.8.1-1.21.2~1.21.4.zip",
            "size": 135194,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.8.1"
          }
        ]
      },
      {
        "version": "1.8.8.0",
        "name": "1.8.8.0",
        "datePublished": "2025-07-02T01:22:07.713815Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**现在进度不会在聊天框中显示了，避免被刷屏**",
        "downloads": 43,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.8.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/fuELR2p8/whwdzg-s-recipe-1.8.8.0.jar",
            "size": 281824,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.8.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.8.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Lbm8tvLF/whwdzg-s_recipe-1.8.8.0-1.13~1.20.4.zip",
            "size": 135877,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.8.0"
          }
        ]
      },
      {
        "version": "1.8.7.2",
        "name": "1.8.7.2",
        "datePublished": "2025-06-14T11:28:39.110165Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.5"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方**\n1. 将鞍的配方与官方同步更改为3皮革和1铁锭",
        "downloads": 51,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.7.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/lA78TDB9/whwdzg-s-recipe-1.8.7.2.jar",
            "size": 275163,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.7.2+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.7.2-1.21.5.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/1hF1z8OF/whwdzg-s_recipe-1.8.7.2-1.21.5.zip",
            "size": 135205,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.7.2"
          }
        ]
      },
      {
        "version": "1.8.7.1",
        "name": "1.8.7.1",
        "datePublished": "2025-06-14T11:28:04.737909Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方**\n1. 将鞍的配方与官方同步更改为3皮革和1铁锭",
        "downloads": 66,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.7.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/i08FQH8b/whwdzg-s-recipe-1.8.7.1.jar",
            "size": 275200,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.7.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.7.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/u6fmTIMa/whwdzg-s_recipe-1.8.7.1-1.21.2~1.21.4.zip",
            "size": 135224,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.7.1"
          }
        ]
      },
      {
        "version": "1.8.7.0",
        "name": "1.8.7.0",
        "datePublished": "2025-06-14T11:27:17.971644Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方**\n1. 将鞍的配方与官方同步更改为3皮革和1铁锭",
        "downloads": 74,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.7.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/3pnLPbiB/whwdzg-s-recipe-1.8.7.0.jar",
            "size": 281785,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.7.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.7.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/UEWmRrmt/whwdzg-s_recipe-1.8.7.0-1.13~1.20.4.zip",
            "size": 135901,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.7.0"
          }
        ]
      },
      {
        "version": "1.8.6.2",
        "name": "1.8.6.2",
        "datePublished": "2025-04-20T06:14:33.246827Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.5"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方**\n1. 新增：```冰```/```岩浆块```/```雪块```+```桶```=>```水桶```/```熔岩桶```/```细雪桶```\n- **进度**\n1. 新增：```块用桶装```，通过使用以上配方解锁",
        "downloads": 57,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.6.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/LRy2dv63/whwdzg-s-recipe-1.8.6.2.jar",
            "size": 2262985,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.6.2+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.6.2-1.21.5.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/BSwX8n7W/whwdzg-s_recipe-1.8.6.2-1.21.5.zip",
            "size": 2061900,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.6.2"
          }
        ]
      },
      {
        "version": "1.8.6.1",
        "name": "1.8.6.1",
        "datePublished": "2025-04-20T06:14:01.928775Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方**\n1. 新增：```冰```/```岩浆块```/```雪块```+```桶```=>```水桶```/```熔岩桶```/```细雪桶```\n- **进度**\n1. 新增：```块用桶装```，通过使用以上配方解锁",
        "downloads": 76,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.6.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/aYR9UO4e/whwdzg-s-recipe-1.8.6.1.jar",
            "size": 2262837,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.6.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.6.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/FqEf9xbT/whwdzg-s_recipe-1.8.6.1-1.21.2~1.21.4.zip",
            "size": 2061896,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.6.1"
          }
        ]
      },
      {
        "version": "1.8.6.0",
        "name": "1.8.6.0",
        "datePublished": "2025-04-20T06:13:16.971711Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方**\n1. 新增：```冰```/```岩浆块```/```雪块```+```桶```=>```水桶```/```熔岩桶```/```细雪桶```\n- **进度**\n1. 新增：```块用桶装```，通过使用以上配方解锁",
        "downloads": 167,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.6.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/cXax4zdn/whwdzg-s-recipe-1.8.6.0.jar",
            "size": 2269608,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.6.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.6.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/orSZZzO4/whwdzg-s_recipe-1.8.6.0-1.13~1.20.4.zip",
            "size": 2063178,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.6.0"
          }
        ]
      },
      {
        "version": "1.8.5.2",
        "name": "1.8.5.2",
        "datePublished": "2025-04-20T04:18:37.273296Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.5"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **进度修改**\n  1. 根进度现在不会出现在聊天框并弹出右上角提示了\n- **代码修改**\n  1. 适配1.21.5（1.21-1.21.4可能在未来停止维护）",
        "downloads": 53,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.5.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/3TbPnoNG/whwdzg-s-recipe-1.8.5.2.jar",
            "size": 2223141,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.5.2+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.5.2-1.21.5.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/azJuhj7p/whwdzg-s_recipe-1.8.5.2-1.21.5.zip",
            "size": 2028042,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.5.2"
          }
        ]
      },
      {
        "version": "1.8.5.1",
        "name": "1.8.5.1",
        "datePublished": "2025-04-20T04:18:03.572415Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **进度修改**\n  1. 根进度现在不会出现在聊天框并弹出右上角提示了\n- **代码修改**\n  1. 适配1.21.5（1.21-1.21.4可能在未来停止维护）",
        "downloads": 51,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.5.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/9GIElVx3/whwdzg-s-recipe-1.8.5.1.jar",
            "size": 2223333,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.5.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.5.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/QB4D8SGa/whwdzg-s_recipe-1.8.5.1-1.21.2~1.21.4.zip",
            "size": 2028068,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.5.1"
          }
        ]
      },
      {
        "version": "1.8.5.0",
        "name": "1.8.5.0",
        "datePublished": "2025-04-20T04:15:51.749531Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **进度修改**\n  1. 根进度现在不会出现在聊天框并弹出右上角提示了\n- **代码修改**\n  1. 适配1.21.5（1.21-1.21.4可能在未来停止维护）",
        "downloads": 49,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.5.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/7ZuM2NEM/whwdzg-s-recipe-1.8.5.0.jar",
            "size": 2230423,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.5.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.5.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/xSAPoP28/whwdzg-s_recipe-1.8.5.0-1.13~1.20.4.zip",
            "size": 2028421,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.5.0"
          }
        ]
      },
      {
        "version": "1.8.4.1",
        "name": "1.8.4.1",
        "datePublished": "2025-03-09T07:23:09.262249Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方**\n1. 新增：切石机：1砂土 => 1泥土\n-  **进度**\n1. 新增：“搅拌均匀”通过使用切石机将砂土切为泥土获得。",
        "downloads": 115,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.4.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/NbUlTYPe/whwdzg-s-recipe-1.8.4.1.jar",
            "size": 269163,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.4.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.4.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/RmOg2lRY/whwdzg-s_recipe-1.8.4.1.zip",
            "size": 132204,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.4.1"
          }
        ]
      },
      {
        "version": "1.8.4.0",
        "name": "1.8.4.0",
        "datePublished": "2025-03-09T07:21:49.373777Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方**\n1. 新增：切石机：1砂土 => 1泥土\n-  **进度**\n1. 新增：“搅拌均匀”通过使用切石机将砂土切为泥土获得。",
        "downloads": 184,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.4.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/dNHUQme7/whwdzg-s-recipe-1.8.4.0.jar",
            "size": 275720,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.4.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.4.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/LhF7xlFk/whwdzg-s_recipe-1.8.4.0.zip",
            "size": 132865,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.4.0"
          }
        ]
      },
      {
        "version": "1.8.3.1",
        "name": "1.8.3.1",
        "datePublished": "2025-03-01T02:59:28.120870Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **数据结构**\n1. 新增```skeleton_skull_smelt```物品标签，包含```僵尸的头、凋零骷髅头颅、猪灵的头、苦力怕的头```\n- **配方**\n1. 更改：熔炼头颅至骷髅头颅的配方的原材料现在将调用```skeleton_skull_smelt```物品标签",
        "downloads": 76,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.3.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/cJFMQm3t/whwdzg-s-recipe-1.8.3.1.jar",
            "size": 267217,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.3.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.3.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/PFXLUNiK/whwdzg-s_recipe-1.8.3.1.zip",
            "size": 130955,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.3.1"
          }
        ]
      },
      {
        "version": "1.8.3.0",
        "name": "1.8.3.0",
        "datePublished": "2025-03-01T02:58:48.705035Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **数据结构**\n1. 新增```skeleton_skull_smelt```物品标签，包含```僵尸的头、凋零骷髅头颅、猪灵的头、苦力怕的头```\n- **配方**\n1. 更改：熔炼头颅至骷髅头颅的配方的原材料现在将调用```skeleton_skull_smelt```物品标签",
        "downloads": 95,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.3.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/ccvh2xrr/whwdzg-s-recipe-1.8.3.0.jar",
            "size": 273779,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.3.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.3.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/8b4EvyZd/whwdzg-s_recipe-1.8.3.0.zip",
            "size": 131617,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.3.0"
          }
        ]
      },
      {
        "version": "1.8.2.1",
        "name": "1.8.2.1",
        "datePublished": "2025-03-01T02:09:33.072719Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **数据结构**\n1. 新增```sugar_resouce_1```和```sugar_resouce_3```物品标签，分别包含```苹果、西瓜片、甜浆果、发光浆果、甜菜汤、甘蔗```和```蜂蜜瓶、蛋糕、南瓜派```\n- **配方**\n1. 更改：糖的合成配方的原材料现在将调用```sugar_resouce_1```和```sugar_resouce_3```物品标签，分别对应合成1个或3个糖\n-  **进度**\n1. 更改：果糖提取现在通过使用```sugar_resouce_1```和```sugar_resouce_3```物品标签合成糖来解锁，并更改了描述性文字",
        "downloads": 47,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.2.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/kbE4LONQ/whwdzg-s-recipe-1.8.2.1.jar",
            "size": 2160377,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.2.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.2.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/EivDdWyk/whwdzg-s_recipe-1.8.2.1.zip",
            "size": 1969519,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.2.1"
          }
        ]
      },
      {
        "version": "1.8.2.0",
        "name": "1.8.2.0",
        "datePublished": "2025-03-01T02:08:56.684365Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **数据结构**\n1. 新增```sugar_resouce_1```和```sugar_resouce_3```物品标签，分别包含```苹果、西瓜片、甜浆果、发光浆果、甜菜汤、甘蔗```和```蜂蜜瓶、蛋糕、南瓜派```\n- **配方**\n1. 更改：糖的合成配方的原材料现在将调用```sugar_resouce_1```和```sugar_resouce_3```物品标签，分别对应合成1个或3个糖\n-  **进度**\n1. 更改：果糖提取现在通过使用```sugar_resouce_1```和```sugar_resouce_3```物品标签合成糖来解锁，并更改了描述性文字",
        "downloads": 35,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.2.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/wKXksy8I/whwdzg-s-recipe-1.8.2.0.jar",
            "size": 2171792,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.2.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.2.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/laHSwCTq/whwdzg-s_recipe-1.8.2.0.zip",
            "size": 1971768,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.2.0"
          }
        ]
      },
      {
        "version": "1.8.1.0(fix)",
        "name": "1.8.1.0(fix)",
        "datePublished": "2025-01-21T05:53:59.908837Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "(由于bug，1.8.1.0重新上传了修复版本，1.8.1.1不受影响)\n- **数据结构**\n1. 新增```stone-resource```和```stone-resource-crafting```物品标签，分别包含```深板岩、深板岩圆石、石头、圆石、安山岩、闪长岩、花岗岩、方解石、凝灰岩、玄武岩、黑石、下界岩、末地石```和```深板岩圆石、、圆石、安山岩、闪长岩、花岗岩、方解石、凝灰岩、玄武岩、黑石、下界岩、末地石```\n- **配方**\n1. 更改：切石机沙砾配方的原材料现在将调用```stone-resource```物品标签\n2. 更改：合成石镐，石斧，石锄，石锹，石剑的原材料将调用```stone-resource-crafting```\n3. 新增：现在可以使用```stone-resource-crafting```中的材料合成```熔炉、投掷器、发射器、侦测器、活塞、酿造台```\n-  **进度**\n1. 新增：“石质工作方块扩展，通过使用```stone-resource-crafting```中的材料合成```熔炉、投掷器、发射器、侦测器、活塞、酿造台```解锁",
        "downloads": 206,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.1.0(fix).jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/zPQOdKCL/whwdzg-s-recipe-1.8.1.0%28fix%29.jar",
            "size": 2083004,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.1.0(fix)+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.1.0(fix)-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/wKsEknl5/whwdzg-s_recipe-1.8.1.0%28fix%29-1.13~1.20.4.zip",
            "size": 1883753,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.1.0(fix)"
          }
        ]
      },
      {
        "version": "1.8.1.1",
        "name": "1.8.1.1",
        "datePublished": "2025-01-21T04:03:16.589976Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **数据结构**\n1. 新增```stone-resource```和```stone-resource-crafting```物品标签，分别包含```深板岩、深板岩圆石、石头、圆石、安山岩、闪长岩、花岗岩、方解石、凝灰岩、玄武岩、黑石、下界岩、末地石```和```深板岩圆石、、圆石、安山岩、闪长岩、花岗岩、方解石、凝灰岩、玄武岩、黑石、下界岩、末地石``` #53\n- **配方**\n1. 更改：切石机沙砾配方的原材料现在将调用```stone-resource```物品标签\n2. 更改：合成石镐，石斧，石锄，石锹，石剑的原材料将调用```stone-resource-crafting```\n3. 新增：现在可以使用```stone-resource-crafting```中的材料合成```熔炉、投掷器、发射器、侦测器、活塞、酿造台```\n-  **进度**\n1. 新增：“石质工作方块扩展，通过使用```stone-resource-crafting```中的材料合成```熔炉、投掷器、发射器、侦测器、活塞、酿造台```解锁",
        "downloads": 158,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.1.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/BHBjoimy/whwdzg-s-recipe-1.8.1.1.jar",
            "size": 275079,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.1.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.1.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/kAB3u9g5/whwdzg-s_recipe-1.8.1.1-1.21.2~1.21.4.zip",
            "size": 135086,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.1.1"
          }
        ]
      },
      {
        "version": "1.8.0.1",
        "name": "1.8.0.1",
        "datePublished": "2025-01-20T10:13:40.670649Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**这个版本主要增加了各种废石的合成，可使其替代圆石进行工具合成，下个版本将增加石质工作方块合成**\n- **配方**\n1. 合成```石镐、石斧、石锄、石锹、石剑```\n时，可使用```安山岩、闪长岩、花岗岩、方解石、凝灰岩、玄武岩、下界岩、末地石```进行合成。\n- **进度**\n1. 增加“石质工具拓展”进度，在使用```安山岩、闪长岩、花岗岩、方解石、凝灰岩、玄武岩、下界岩、末地石```合成石质工具时获得。\n2. “皮革工艺”进度现已移至“废物利用”进度后",
        "downloads": 48,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.0.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/iQtYXWwR/whwdzg-s-recipe-1.8.0.1.jar",
            "size": 335645,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.0.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.0.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/9IKtpipN/whwdzg-s_recipe-1.8.0.1-1.21.2~1.21.4.zip",
            "size": 163889,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.0.1"
          }
        ]
      },
      {
        "version": "1.8.0.0",
        "name": "1.8.0.0",
        "datePublished": "2025-01-20T10:13:09.929178Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**这个版本主要增加了各种废石的合成，可使其替代圆石进行工具合成，下个版本将增加石质工作方块合成**\n- **配方**\n1. 合成```石镐、石斧、石锄、石锹、石剑```\n时，可使用```安山岩、闪长岩、花岗岩、方解石、凝灰岩、玄武岩、下界岩、末地石```进行合成。\n- **进度**\n1. 增加“石质工具拓展”进度，在使用```安山岩、闪长岩、花岗岩、方解石、凝灰岩、玄武岩、下界岩、末地石```合成石质工具时获得。\n2. “皮革工艺”进度现已移至“废物利用”进度后",
        "downloads": 51,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.8.0.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/G2qf1m7s/whwdzg-s-recipe-1.8.0.0.jar",
            "size": 338773,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.0.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.8.0.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/fBuO6EwR/whwdzg-s_recipe-1.8.0.0-1.13~1.20.4.zip",
            "size": 164521,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.0.0"
          }
        ]
      },
      {
        "version": "1.7.4.1",
        "name": "1.7.4.1",
        "datePublished": "2025-01-17T05:01:49.126035Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方：**\n1. 新增：1末地石=>1沙砾（切石机）\n2. 新增：1下界岩=>1沙砾（切石机）\n3. 新增：9木炭=>1煤炭块\n4. 更改：4青金石+1玻璃瓶合成的附魔之瓶的数量现在增加至16个\n- **进度**\n1. 更改：现在将末地石或下界岩使用切石机合成沙砾也可以解锁“研磨成砾”进度\n2. 新增：通过使用木炭合成煤炭块，可解锁“压缩能源”进度",
        "downloads": 49,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.7.4.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/GiceBInv/whwdzg-s-recipe-1.7.4.1.jar",
            "size": 262569,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.4.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.7.4.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/o3wudD43/whwdzg-s_recipe-1.7.4.1-1.21.2~1.21.4.zip",
            "size": 130045,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.7.4.1"
          }
        ]
      },
      {
        "version": "1.7.4.0",
        "name": "1.7.4.0",
        "datePublished": "2025-01-17T05:01:15.088420Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方：**\n1. 新增：1末地石=>1沙砾（切石机）\n2. 新增：1下界岩=>1沙砾（切石机）\n3. 新增：9木炭=>1煤炭块\n4. 更改：4青金石+1玻璃瓶合成的附魔之瓶的数量现在增加至16个\n- **进度**\n1. 更改：现在将末地石或下界岩使用切石机合成沙砾也可以解锁“研磨成砾”进度\n2. 新增：通过使用木炭合成煤炭块，可解锁“压缩能源”进度",
        "downloads": 64,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.7.4.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Ml4rzGQ1/whwdzg-s-recipe-1.7.4.0.jar",
            "size": 264831,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.4.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.7.4.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/GabhB9p6/whwdzg-s_recipe-1.7.4.0-1.13~1.20.4.zip",
            "size": 130326,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.7.4.0"
          }
        ]
      },
      {
        "version": "1.7.3.1",
        "name": "1.7.3.1",
        "datePublished": "2025-01-16T12:02:12.984946Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方：**\n1. 更改：1幽匿块=>4回响碎片\n2. 新增：4回响碎片=>1幽匿块\n3. 新增：2幽匿块+2回响碎片=>2幽匿感测体\n4. 新增：2幽匿块+2骨头=>2幽匿尖啸体\n5. 新增：2幽匿块=>3幽匿脉络\n6. 新增：1幽匿块+1骨块=>2幽匿催发体\n7. 新增：2骨头+1深板岩=>1强化深板岩\n- **进度：**\n1. 更改：现在合成回响碎片和合成幽匿块均可获得“幽匿碎片”，并更改了“幽匿碎片”的描述\n2. 新增：通过合成幽匿感测体或幽匿尖啸体或幽匿脉络或幽匿催发体可获得“幽匿衍生”进度\n3. 新增：通过合成强化深板岩获得“坚固强化”进度",
        "downloads": 38,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.7.3.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/zS1kjIeR/whwdzg-s-recipe-1.7.3.1.jar",
            "size": 1655747,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.3.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.7.3.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/2Lz26S7z/whwdzg-s_recipe-1.7.3.1-1.21.2~1.21.4.zip",
            "size": 1472491,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.7.3.1"
          }
        ]
      },
      {
        "version": "1.7.3.0",
        "name": "1.7.3.0",
        "datePublished": "2025-01-16T12:01:04.863547Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **配方：**\n1. 更改：1幽匿块=>4回响碎片\n2. 新增：4回响碎片=>1幽匿块\n3. 新增：2幽匿块+2回响碎片=>2幽匿感测体\n4. 新增：2幽匿块+2骨头=>2幽匿尖啸体\n5. 新增：2幽匿块=>3幽匿脉络\n6. 新增：1幽匿块+1骨块=>2幽匿催发体\n7. 新增：2骨头+1深板岩=>1强化深板岩\n- **进度：**\n1. 更改：现在合成回响碎片和合成幽匿块均可获得“幽匿碎片”，并更改了“幽匿碎片”的描述\n2. 新增：通过合成幽匿感测体或幽匿尖啸体或幽匿脉络或幽匿催发体可获得“幽匿衍生”进度\n3. 新增：通过合成强化深板岩获得“坚固强化”进度",
        "downloads": 43,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.7.3.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/jXYJ4ZNW/whwdzg-s-recipe-1.7.3.0.jar",
            "size": 259337,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.3.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.7.3.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/p3ym3QJE/whwdzg-s_recipe-1.7.3.0-1.13~1.20.4.zip",
            "size": 127594,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.7.3.0"
          }
        ]
      },
      {
        "version": "1.7.2.1",
        "name": "1.7.2.1",
        "datePublished": "2025-01-15T09:30:56.238622Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**从这个版本开始直接拿中文写更新日志了！**\n- 更改：\n1. 配方：将幽匿块合成的回响碎片个数增加至2个。\n- 新增：\n1. 进度：增加石化橡木台阶的对应进度“远古遗物”",
        "downloads": 51,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.7.2.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/F08KFibA/whwdzg-s-recipe-1.7.2.1.jar",
            "size": 1590198,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.2.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.7.2.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/692jjjkx/whwdzg-s_recipe-1.7.2.1-1.21~1.21.4.zip",
            "size": 1413805,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.7.2.1"
          }
        ]
      },
      {
        "version": "1.7.2.0",
        "name": "1.7.2.0",
        "datePublished": "2025-01-15T09:30:09.379057Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**从这个版本开始直接拿中文写更新日志了！**\n- 更改：\n1. 配方：将幽匿块合成的回响碎片个数增加至2个。\n- 新增：\n1. 进度：增加石化橡木台阶的对应进度“远古遗物”",
        "downloads": 56,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.7.2.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Gz1gE3wP/whwdzg-s-recipe-1.7.2.0.jar",
            "size": 1591734,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.2.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.7.2.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/9pSRO8tw/whwdzg-s_recipe-1.7.2.0-1.13~1.20.4.zip",
            "size": 1414455,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.7.2.0"
          }
        ]
      },
      {
        "version": "1.7.1.1",
        "name": "1.7.1.1",
        "datePublished": "2025-01-11T01:51:50.658184Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "1. Remove tick to fix the warning problem\n2. Hide the skull recycle advancement due to the bugs",
        "downloads": 73,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.7.1.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/JB7irEFK/whwdzg-s-recipe-1.7.1.1.jar",
            "size": 245006,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.1.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.7.1.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/gY7DwrqJ/whwdzg-s_recipe-1.7.1.1-1.21.2~1.21.4.zip",
            "size": 120904,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.7.1.1"
          }
        ]
      },
      {
        "version": "1.7.1.0",
        "name": "1.7.1.0",
        "datePublished": "2025-01-11T01:51:21.327851Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "1. Remove tick to fix the warning problem\n2. Hide the skull recycle advancement due to the bugs",
        "downloads": 71,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.7.1.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/K3oGrTja/whwdzg-s-recipe-1.7.1.0.jar",
            "size": 247058,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.1.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.7.1.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/tbp2tSgy/whwdzg-s_recipe-1.7.1.0-1.13~1.20.4.zip",
            "size": 121123,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.7.1.0"
          }
        ]
      },
      {
        "version": "1.7.0.0",
        "name": "1.7.0.0",
        "datePublished": "2025-01-03T15:51:26.326133Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**Now whwdzg's recipe will support 1.21.2+ & 1.13-1.20.4**\n\n1. Bring New Advancements to 1.13-1.20.4\n2. Fix the bugs in getting recipes of 1.13-1.20.4\n\n**Difference between 1.7.0.1**\nThe root icon of the advancement has been replaces to chest to make sure the compatibility",
        "downloads": 82,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.7.0.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Cb6btGux/whwdzg-s-recipe-1.7.0.0.jar",
            "size": 1536800,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.0.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.7.0.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/BapcAD2o/whwdzg-s_recipe-1.7.0.0.zip",
            "size": 1365144,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.7.0.0"
          }
        ]
      },
      {
        "version": "1.7.0.1",
        "name": "1.7.0.1",
        "datePublished": "2024-12-28T13:24:45.317378Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**Since this version whwdzg's recipe will not support minecraft versions below 1.21.2**\n\n- Now compatible with Minecraft 1.21.2+ #51",
        "downloads": 89,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.7.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/HqQqbiWQ/whwdzg-s-recipe-1.7.0.jar",
            "size": 1427285,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.0.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.7.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/gaXNJDcM/whwdzg-s_recipe-1.7.0.zip",
            "size": 1256282,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.7.0.1"
          }
        ]
      },
      {
        "version": "1.6.1",
        "name": "1.6.1",
        "datePublished": "2024-11-17T02:16:51.036230Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **Rewrite the advancement of the recipe totally**",
        "downloads": 664,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.6.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/gNxqVuhV/whwdzg-s-recipe-1.6.1.jar",
            "size": 1374304,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.6.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.6.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/b8vTAbYu/whwdzg-s_recipe-1.6.1.zip",
            "size": 1199860,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.6.1"
          }
        ]
      },
      {
        "version": "1.4.5.1",
        "name": "1.4.5.1",
        "datePublished": "2024-11-10T04:58:27.358337Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt"
        ],
        "changelog": "- **Added**\n\n1. amethyst block + 4 amethyst shard= 1 budding amethyst (shaped craft)\n2. 2 sculk = 1 echo shard (shapeless craft)\n3. 1 glass + 4 glowstone dust = light (shaped craft)\n\n- **Changes**\n\n4.Goat will now drop goat horn, mutton and white wool\n5.Turtle will now drop scute",
        "downloads": 83,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.4.5.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/X1s2esDE/whwdzg-s-recipe-1.4.5.jar",
            "size": 512233,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.4.5.1+mod"
          }
        ]
      },
      {
        "version": "1.6.0",
        "name": "1.6.0",
        "datePublished": "2024-11-09T04:16:24.736480Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "1. **Add advancement system**(currently only support simplified Chinese),include 32 advancements\n2. **Rewrite part of the code**",
        "downloads": 62,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.6.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/xx0tlHCj/whwdzg-s-recipe-1.6.0.jar",
            "size": 1340121,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.6.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.6.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/1OoLDOpA/whwdzg-s_recipe-1.6.0.zip",
            "size": 1161900,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.6.0"
          }
        ]
      },
      {
        "version": "1.5.1.1",
        "name": "1.5.1.1",
        "datePublished": "2024-11-02T07:40:36.800980Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt"
        ],
        "changelog": "**Since this version, whwdzg's recipe will not include the code about mob drop, please check those features in Reasonable Mob Drop**\n\n- **Changes**\n1. Remove the mob drop item part.\n2. Change the icon of the pack",
        "downloads": 38,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.5.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/tSgum8ON/whwdzg-s-recipe-1.5.1.jar",
            "size": 626134,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.5.1.1+mod"
          }
        ]
      },
      {
        "version": "1.5.1",
        "name": "1.5.1",
        "datePublished": "2024-07-03T09:07:40.385638Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "**Since this version, whwdzg's recipe will not include the code about mob drop, please check those features in Reasonable Mob Drop**\n\n- **Changes**\n1. Remove the mob drop item part.\n2. Change the icon of the pack",
        "downloads": 161,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.5.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/gsZD2FEE/whwdzg-s-recipe-1.5.1.jar",
            "size": 625443,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.5.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.5.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/19wFgOws/whwdzg-s_recipe-1.5.1.zip",
            "size": 487017,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.5.1"
          }
        ]
      },
      {
        "version": "1.5.0",
        "name": "1.5.0",
        "datePublished": "2024-06-30T14:17:37.825030Z",
        "versionType": "release",
        "gameVersions": [
          "1.21"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "**Since this version, whwdzg's recipe will no longer support Minecraft versions below 1.21**\n\n- **Data Changes**\n\n1. change the grammar of the whole data pack to fit 1.21 #43 \n\n- **Changes**\n\n1. villager / wandering trader will now drop 1-3 emerald\n2. piglin will now drop 1-3 gold ingot\n3. piglin brute will now drop 1-3 netherite ingot\n4. ender dragon will now drop elytra and dragon head\n5. armadillo will now drop 1-3 armadillo scute\n\n- **Fix bugs**\n\n1. now the recipe will give to players when they have the require materials #3",
        "downloads": 74,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.5.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/SAAvMiiO/whwdzg-s-recipe-1.5.0.jar",
            "size": 633872,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.5.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.5.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/rQueKJoU/whwdzg-s_recipe-1.5.0.zip",
            "size": 485056,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.5.0"
          }
        ]
      },
      {
        "version": "1.5.0-rc2",
        "name": "1.5.0-rc2",
        "datePublished": "2024-06-30T11:12:30.043264Z",
        "versionType": "beta",
        "gameVersions": [
          "1.21"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "In this version, I finished the compatibility fix for 1.21.\n\nIn next version I'll working on some new changes.",
        "downloads": 64,
        "files": [
          {
            "filename": "whwdzg-s-recipe-1.5.0-rc2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/maZZcups/whwdzg-s-recipe-1.5.0-rc2.jar",
            "size": 583594,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.5.0-rc2+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.5.0-rc2.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/8Y2N24Jn/whwdzg-s_recipe-1.5.0-rc2.zip",
            "size": 452137,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.5.0-rc2"
          }
        ]
      },
      {
        "version": "1.5.0-rc1",
        "name": "1.5.0-rc1",
        "datePublished": "2024-06-30T07:11:22.900499Z",
        "versionType": "alpha",
        "gameVersions": [
          "1.21"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "**After v1.5.0, whwdzg's recipe will not support Minecraft versions below 1.21**\n\nThis version does not include any content changes, only compatibility test for 1.21\n\n（recipes, functions are now compatible with 1.21, I'm still working on the loot tables）",
        "downloads": 72,
        "files": [
          {
            "filename": "whwdzgs-recipe-1.5.0-rc1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/wW2HVE2s/whwdzgs-recipe-1.5.0-rc1.jar",
            "size": 576100,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.5.0-rc1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.5.0-rc1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/lHHrk48g/whwdzg-s_recipe-1.5.0-rc1.zip",
            "size": 446909,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.5.0-rc1"
          }
        ]
      },
      {
        "version": "1.4.5",
        "name": "1.4.5",
        "datePublished": "2024-06-17T07:12:07.356080Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **Added**\n\n1. amethyst block + 4 amethyst shard= 1 budding amethyst (shaped craft)\n2. 2 sculk = 1 echo shard (shapeless craft)\n3. 1 glass + 4 glowstone dust = light (shaped craft)\n\n- **Changes**\n\n4.Goat will now drop goat horn, mutton and white wool\n5.Turtle will now drop scute",
        "downloads": 130,
        "files": [
          {
            "filename": "whwdzgs-recipe-1.4.5.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Tr1Wf675/whwdzgs-recipe-1.4.5.jar",
            "size": 511534,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.5+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.4.5.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/O3H6ZUkl/whwdzg-s_recipe-1.4.5.zip",
            "size": 379963,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.4.5"
          }
        ]
      },
      {
        "version": "1.4.4",
        "name": "1.4.4",
        "datePublished": "2024-06-07T11:06:38.790224Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **Added**\n\n1. dripstone block = 4 pointed dripstone (shapeless craft)\n2. mud = clay (furnace)\n\n- **Changes**\n\n3. 8 dirt + water bucket = 8 mud (shapeless craft)",
        "downloads": 97,
        "files": [
          {
            "filename": "whwdzgs-recipe-1.4.4.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/XT1TFNID/whwdzgs-recipe-1.4.4.jar",
            "size": 434174,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.4+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.4.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/hbxxPwUx/whwdzg-s_recipe-1.4.4.zip",
            "size": 312159,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.4.4"
          }
        ]
      },
      {
        "version": "1.4.3",
        "name": "1.4.3",
        "datePublished": "2024-05-18T07:46:43.097275Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "Many new useful recipes!\n\n- **Craft Table(Shapeless)**\n\n1. slime ball + string =cobweb\n2. skeleton skull = 8 bone\n\n- **Craft Table(Shaped)**\n\n1. 4 lapis lazuli + glass bottle = experience bottle\n2. 3 gold ingot + enchanted golden apple + 2 experience bottle = totem of undying\n3. diamond + 4 prismarine crystals + 4 prismarine shard = heart of the sea\n4. 3 diamond + heart of the sea = trident \n\n- **Furniture**\n\n1. zombie head = skeleton skull\n2. wither skeleton head =skeleton skull\n3. piglin head = skeleton skull\n4. creeper head = skeleton skull\n\n- **Stone cutter**\n\n1. terracotta = red sand\n2. gravel = red sand\n3. wood(oak/birch/acacia/cherry/crimson/dark oak/jungle/mangrove/spruce/warped) = stripped wood\n4. log(oak/birch/bamboo/acacia/cherry/crimson/dark oak/jungle/mangrove/spruce/warped) = stripped log\n5. glass(16 colors) = glass pane",
        "downloads": 83,
        "files": [
          {
            "filename": "whwdzgs-recipe-1.4.3.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/o8XuBQFi/whwdzgs-recipe-1.4.3.jar",
            "size": 769304,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.3+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.4.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/50dnUZ5j/whwdzg-s_recipe-1.4.3.zip",
            "size": 674776,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.4.3"
          }
        ]
      },
      {
        "version": "1.4.2",
        "name": "1.4.2",
        "datePublished": "2024-05-05T04:01:31.323305Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "added different heads(except ender dragon and player)",
        "downloads": 74,
        "files": [
          {
            "filename": "whwdzgs-recipe-1.4.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/uh7J2Ajw/whwdzgs-recipe-1.4.2.jar",
            "size": 479692,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.2+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.4.2.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/C8Uhs8Ij/whwdzg-s_recipe-1.4.2.zip",
            "size": 403588,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.4.2"
          }
        ]
      },
      {
        "version": "1.4.1",
        "name": "1.4.1",
        "datePublished": "2024-05-04T05:06:50.154248Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "add sugar to the gunpower recipe\n\nadd rabbit hide recipe\n\nchange the horse armor recipe",
        "downloads": 78,
        "files": [
          {
            "filename": "whwdzgs-recipe-1.4.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/5s1AnuME/whwdzgs-recipe-1.4.1.jar",
            "size": 453593,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.1+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.4.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/XbzXwnkD/whwdzg-s_recipe-1.4.1.zip",
            "size": 381361,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.4.1"
          }
        ]
      },
      {
        "version": "1.4.0",
        "name": "1.4.0",
        "datePublished": "2024-04-20T12:09:36.496304Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "Tons of recipes!\n\nNow you can get all whwdzg's recipe by using:\n\n/function whw_recipe:recipe\n\n\nChanges:\n\n1.move the magma cream, glowstone dust, clay ball, quartz recipe from stonecutter to craft table\n\n2.now the clay recipe can be shapeless\n\n\nAdd:\n\ncraft table(shapeless):\n\n1.nether wart block=9nether wart\n\n2.white wool=4string\n\n3.apple=3sugar\n\n4.pumpkin/melon=2sugar\n\n5.sweet berries/glow berries=sugar\n\n6.beetroor soup=2sugar\n\n7.flint+garvel+coal/charcoal=3gunpowder\n\ncraft table(shaped)\n\n8.5leather+2iron ingot+string=saddle\n\n9.6leather+saddel=leather horse armor\n\n10.6iron ingot+saddel=iron horse armor\n\n11.6gold ingot+saddle=golden horse armor\n\n12.6diamond+saddle=diamond horse armor\n\n13.5chain=chainmail helmet\n\n14.8chain=chainmail chestplate\n\n15.7chain=chainmail leggings\n\n16.4chain=chainmail boots\n\nstonecutter:\n\n17.basalt/blackstone/diorite/andesite/granite/calcite/tuff=gravel",
        "downloads": 79,
        "files": [
          {
            "filename": "whwdzgs-recipe-1.4.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/TndkkPmc/whwdzgs-recipe-1.4.0.jar",
            "size": 398105,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.4.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/GdbVco4E/whwdzg-s_recipe-1.4.0.zip",
            "size": 330096,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.4.0"
          }
        ]
      },
      {
        "version": "1.3.0",
        "name": "1.3.0",
        "datePublished": "2024-04-14T06:27:45.981452Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "rename the data files, add icon",
        "downloads": 66,
        "files": [
          {
            "filename": "whwdzgs-recipe-1.3.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/grBzk3L1/whwdzgs-recipe-1.3.0.jar",
            "size": 218453,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.3.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.3.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/sfX3yflN/whwdzg-s_recipe-1.3.0.zip",
            "size": 165055,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.3.0"
          }
        ]
      },
      {
        "version": "1.2.0",
        "name": "1.2.0",
        "datePublished": "2024-04-04T03:02:42.094491Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "added more recipes\n\nstonecutter:\n\n1.magma_block=4magma_cream\n\n2.amethyst_block=4amethyst_shard\n\n3.nether_bricks=4nether_brick\n\n4.bricks=4brick\n\n5.quartz_block=4quartz\n\n6.glowstone=4glowstone_dust\n\n7.deepslate=cobbled_deepslate\n\n8.deepslate=gravel\n\n9.cobbled_deepslate=gravel\n\n10.cobblestone=gravel",
        "downloads": 83,
        "files": [
          {
            "filename": "whwdzgs-recipe-1.2.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/cmuWb6VM/whwdzgs-recipe-1.2.0.jar",
            "size": 180445,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.2.0+mod"
          },
          {
            "filename": "whwdzg-s_recipe-1.2.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/GLREO4Aj/whwdzg-s_recipe-1.2.0.zip",
            "size": 133074,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.0"
          }
        ]
      },
      {
        "version": "1.1.0",
        "name": "1.1.0",
        "datePublished": "2024-03-29T12:20:02.516272Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "Add more recepies\nIncuding:\n\ncraft table:\n\n1. 8dirt+water bucket=8clay\n\nstone cutter:\n\n2.  glass=3 glass pane\n  \n3.  stone=cobblestone\n  \n4.  clay=4 clay ball",
        "downloads": 101,
        "files": [
          {
            "filename": "whwdzgs-recipe-1.1.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/NsRq7deU/whwdzgs-recipe-1.1.0.jar",
            "size": 140806,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.1.0+mod"
          },
          {
            "filename": "whwdzg-s_recepies-1.1.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Mczwf5Dx/whwdzg-s_recepies-1.1.0.zip",
            "size": 97398,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.1.0"
          }
        ]
      },
      {
        "version": "1.0.0",
        "name": "1.0.0",
        "datePublished": "2024-03-24T03:45:32.293342Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "datapack"
        ],
        "changelog": "Including some receipes\n- 8Gold Bolcks+1apple=Enchanted Golden Apples(Craft Table)\n- Rotten Flesh=leather(furnature)\n- stone=gravel(stone cutting)\n- gravel=sand(stone cutting)\n- gravel=flint(stone cutting)",
        "downloads": 63,
        "files": [
          {
            "filename": "whdwzg'sRecipe.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/5irf3zeo/whdwzg%27sRecipe.zip",
            "size": 4720,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0"
          },
          {
            "filename": "whwdzg-s_recepies-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/5irf3zeo/whwdzg-s_recepies-1.0.0.zip",
            "size": 4720,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0"
          }
        ]
      }
    ],
    "gameVersions": [
      "1.13",
      "1.13.1",
      "1.13.2",
      "1.14",
      "1.14.1",
      "1.14.2",
      "1.14.3",
      "1.14.4",
      "1.15",
      "1.15.1",
      "1.15.2",
      "1.16",
      "1.16.1",
      "1.16.2",
      "1.16.3",
      "1.16.4",
      "1.16.5",
      "1.17",
      "1.17.1",
      "1.18",
      "1.18.1",
      "1.18.2",
      "1.19",
      "1.19.1",
      "1.19.2",
      "1.19.3",
      "1.19.4",
      "1.20",
      "1.20.1",
      "1.20.2",
      "1.20.3",
      "1.20.4",
      "1.21",
      "1.21.1",
      "1.21.10",
      "1.21.11",
      "1.21.2",
      "1.21.3",
      "1.21.4",
      "1.21.5",
      "1.21.6",
      "1.21.7",
      "1.21.8",
      "1.21.9",
      "26.1",
      "26.1.1",
      "26.1.2",
      "26.2",
      "26.3"
    ],
    "loaders": [
      "datapack",
      "fabric",
      "forge",
      "neoforge",
      "quilt"
    ],
    "categories": [
      "game-mechanics"
    ],
    "updated": "2026-11-16T14:22:28.979033Z",
    "published": "2024-03-24T03:40:33.546188Z",
    "license": "GPL-3.0-only",
    "sourceUrl": "https://github.com/whwdzg/better-crafting-recipes",
    "issuesUrl": "https://github.com/whwdzg/better-crafting-recipes/issues",
    "modrinthUrl": "https://modrinth.com/datapack/better-crafting-recipes"
  },
  {
    "slug": "better-enchantment",
    "localSlug": "better-enchantments",
    "path": "/projects/better-enchantments/",
    "icon": "/media/projects/better-enchantments.webp",
    "title": "Better Enchantments",
    "description": "pack provide better vanilla enchantment effects to minecraft",
    "downloads": 2694,
    "followers": 3,
    "latestVersion": "1.0.1.3",
    "latestVersionName": "1.0.1.3",
    "latestVersionDate": "2026-11-16T14:29:51.891420Z",
    "contentVersion": "1.0.1",
    "variant": "3",
    "supportedGameVersions": [
      "26.3",
      "1.21.11",
      "26.1",
      "26.1.1",
      "26.1.2",
      "26.2",
      "1.21.9",
      "1.21.10",
      "1.21.5",
      "1.21.6",
      "1.21.7",
      "1.21.8"
    ],
    "supportsAll": true,
    "variants": [
      {
        "version": "1.0.1.3",
        "variant": "3",
        "gameVersions": [
          "26.3"
        ],
        "date": "2026-11-16T13:57:04.612991Z"
      },
      {
        "version": "1.0.1.2",
        "variant": "2",
        "gameVersions": [
          "1.21.11",
          "26.1",
          "26.1.1",
          "26.1.2",
          "26.2"
        ],
        "date": "2026-11-16T13:56:04.979377Z"
      },
      {
        "version": "1.0.1.1",
        "variant": "1",
        "gameVersions": [
          "1.21.9",
          "1.21.10"
        ],
        "date": "2026-11-16T13:55:04.530330Z"
      },
      {
        "version": "1.0.1.0",
        "variant": "0",
        "gameVersions": [
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8"
        ],
        "date": "2026-11-16T13:53:23.384656Z"
      }
    ],
    "versions": [
      {
        "version": "1.0.1.3",
        "name": "1.0.1.3",
        "datePublished": "2026-11-16T14:29:51.891420Z",
        "versionType": "beta",
        "gameVersions": [
          "26.3"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 马铠、狼铠适用修改\n- 适配 1.21.5 ~ 26.3",
        "downloads": 205,
        "files": [
          {
            "filename": "better-enchantment-1.0.1.3.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/cgy2cP1k/better-enchantment-1.0.1.3.jar",
            "size": 216701,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.1.3+mod"
          },
          {
            "filename": "better-enchantments-1.0.1.3-26.3.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/hQYLRvv6/better-enchantments-1.0.1.3-26.3.zip",
            "size": 108889,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.3"
          },
          {
            "filename": "better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/hQYLRvv6/better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "size": 79876,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.3"
          }
        ]
      },
      {
        "version": "1.0.1.2",
        "name": "1.0.1.2",
        "datePublished": "2026-11-16T14:29:37.823564Z",
        "versionType": "beta",
        "gameVersions": [
          "1.21.11",
          "26.1",
          "26.1.1",
          "26.1.2",
          "26.2"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 马铠、狼铠适用修改\n- 适配 1.21.5 ~ 26.3",
        "downloads": 95,
        "files": [
          {
            "filename": "better-enchantment-1.0.1.2.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/pdD1x6Vf/better-enchantment-1.0.1.2.jar",
            "size": 216539,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.1.2+mod"
          },
          {
            "filename": "better-enchantments-1.0.1.2-1.21.11-26.2.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/qnVGP1oI/better-enchantments-1.0.1.2-1.21.11-26.2.zip",
            "size": 108887,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.2"
          },
          {
            "filename": "better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/qnVGP1oI/better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "size": 79876,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.2"
          }
        ]
      },
      {
        "version": "1.0.1.1",
        "name": "1.0.1.1",
        "datePublished": "2026-11-16T14:29:29.457830Z",
        "versionType": "beta",
        "gameVersions": [
          "1.21.9",
          "1.21.10"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 马铠、狼铠适用修改\n- 适配 1.21.5 ~ 26.3",
        "downloads": 59,
        "files": [
          {
            "filename": "better-enchantment-1.0.1.1.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/x7GRXj6l/better-enchantment-1.0.1.1.jar",
            "size": 216332,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.1.1+mod"
          },
          {
            "filename": "better-enchantments-1.0.1.1-1.21.9-1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/JFSWVBAk/better-enchantments-1.0.1.1-1.21.9-1.21.10.zip",
            "size": 108873,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.1"
          },
          {
            "filename": "better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/JFSWVBAk/better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "size": 79876,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.1"
          }
        ]
      },
      {
        "version": "1.0.1.0",
        "name": "1.0.1.0",
        "datePublished": "2026-11-16T14:29:19.768459Z",
        "versionType": "beta",
        "gameVersions": [
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 马铠、狼铠适用修改\n- 适配 1.21.5 ~ 26.3",
        "downloads": 57,
        "files": [
          {
            "filename": "better-enchantment-1.0.1.0.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/ZB0poOdr/better-enchantment-1.0.1.0.jar",
            "size": 216085,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.1.0+mod"
          },
          {
            "filename": "better-enchantments-1.0.1.0-1.21.5-1.21.8.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/UV3lyJRk/better-enchantments-1.0.1.0-1.21.5-1.21.8.zip",
            "size": 108837,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.0"
          },
          {
            "filename": "better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/UV3lyJRk/better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "size": 79876,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.0"
          }
        ]
      },
      {
        "version": "1.0.0.1",
        "name": "1.0.0.1",
        "datePublished": "2025-10-12T12:21:03.841676Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.10",
          "1.21.11",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- 狼铠、马铠可以在铁砧中附魔盔甲相关附魔、耐久\n- 斧、三叉戟可以附魔锋利等附魔\n\n- wolf armor, horse armor can be enchanted the enchantments related to armor and unbreaking\n- axe, trident can be enchanted sharpness",
        "downloads": 1862,
        "files": [
          {
            "filename": "better-enchantment-1.0.0.1.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/GCg9aKoT/better-enchantment-1.0.0.1.jar",
            "size": 93213,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.0.1+mod"
          },
          {
            "filename": "better-enchantments-1.0.0.1-1.21.9~1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/JImuDrgY/better-enchantments-1.0.0.1-1.21.9~1.21.10.zip",
            "size": 39156,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0.1"
          },
          {
            "filename": "better-enchantments-i18n-1.0.0-for-better-enchantments-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/JImuDrgY/better-enchantments-i18n-1.0.0-for-better-enchantments-1.0.0.zip",
            "size": 28173,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0.1"
          }
        ]
      },
      {
        "version": "1.0.0.0",
        "name": "1.0.0.0",
        "datePublished": "2025-10-12T12:19:30.952279Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- 狼铠、马铠可以在铁砧中附魔盔甲相关附魔、耐久\n- 斧、三叉戟可以附魔锋利等附魔\n\n- wolf armor, horse armor can be enchanted the enchantments related to armor and unbreaking\n- axe, trident can be enchanted sharpness",
        "downloads": 406,
        "files": [
          {
            "filename": "better-enchantment-1.0.0.0.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/WHGmNP8U/better-enchantment-1.0.0.0.jar",
            "size": 210197,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.0.0+mod"
          },
          {
            "filename": "better-enchantments-1.0.0.0-1.21.5~1.21.8.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/MMyxlTeC/better-enchantments-1.0.0.0-1.21.5~1.21.8.zip",
            "size": 140426,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0.0"
          },
          {
            "filename": "better-enchantments-i18n-1.0.0-for-better-enchantments-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/MMyxlTeC/better-enchantments-i18n-1.0.0-for-better-enchantments-1.0.0.zip",
            "size": 28173,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0.0"
          }
        ]
      }
    ],
    "gameVersions": [
      "1.21.10",
      "1.21.11",
      "1.21.5",
      "1.21.6",
      "1.21.7",
      "1.21.8",
      "1.21.9",
      "26.1",
      "26.1.1",
      "26.1.2",
      "26.2",
      "26.3"
    ],
    "loaders": [
      "datapack",
      "fabric",
      "forge",
      "neoforge",
      "quilt"
    ],
    "categories": [
      "game-mechanics"
    ],
    "updated": "2026-11-16T14:29:51.891420Z",
    "published": "2025-10-12T12:11:47.624930Z",
    "license": "GPL-3.0-only",
    "sourceUrl": "https://github.com/whwdzg/better-enchantments",
    "issuesUrl": "https://github.com/whwdzg/better-enchantments/issues",
    "modrinthUrl": "https://modrinth.com/datapack/better-enchantment"
  },
  {
    "slug": "better-mob-drop",
    "localSlug": "better-mob-drop",
    "path": "/projects/better-mob-drop/",
    "icon": "/media/projects/better-mob-drop.webp",
    "title": "Better Mob Drop",
    "description": "A Minecraft mod/data pack which provide more reasonable mob drop",
    "downloads": 95790,
    "followers": 31,
    "latestVersion": "1.2.6.4",
    "latestVersionName": "1.2.6.4",
    "latestVersionDate": "2026-11-16T14:42:17.999872Z",
    "contentVersion": "1.2.6",
    "variant": "4",
    "supportedGameVersions": [
      "26.3",
      "26.2",
      "26.1",
      "1.21.11",
      "1.21.10",
      "1.21.9",
      "1.21.8",
      "1.21.7",
      "1.21.6",
      "1.21.5",
      "26.1.1",
      "26.1.2",
      "1.21",
      "1.21.1",
      "1.21.2",
      "1.21.3",
      "1.21.4",
      "1.14",
      "1.20.4",
      "1.20.3",
      "1.20.2",
      "1.20.1",
      "1.20",
      "1.19.4",
      "1.19.3",
      "1.19.2",
      "1.19.1",
      "1.19",
      "1.18.2",
      "1.18.1",
      "1.18",
      "1.17.1",
      "1.17",
      "1.16.5",
      "1.16.4",
      "1.16.3",
      "1.16.2",
      "1.16.1",
      "1.16",
      "1.15.2",
      "1.15.1",
      "1.15",
      "1.14.4",
      "1.14.3",
      "1.14.2",
      "1.14.1",
      "1.13.2",
      "1.13.1",
      "1.13"
    ],
    "supportsAll": true,
    "variants": [
      {
        "version": "1.2.6.4",
        "variant": "4",
        "gameVersions": [
          "26.3"
        ],
        "date": "2026-11-16T14:42:02.459251Z"
      },
      {
        "version": "1.2.6.3",
        "variant": "3",
        "gameVersions": [
          "26.2"
        ],
        "date": "2026-11-16T14:41:13.579081Z"
      },
      {
        "version": "1.2.6.2",
        "variant": "2",
        "gameVersions": [
          "26.1",
          "1.21.11",
          "1.21.10",
          "1.21.9",
          "1.21.8",
          "1.21.7",
          "1.21.6",
          "1.21.5",
          "26.1.1",
          "26.1.2"
        ],
        "date": "2026-11-16T14:40:34.288660Z"
      },
      {
        "version": "1.2.6.1",
        "variant": "1",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "date": "2026-11-16T14:39:32.583923Z"
      },
      {
        "version": "1.2.6.0",
        "variant": "0",
        "gameVersions": [
          "1.14",
          "1.20.4",
          "1.20.3",
          "1.20.2",
          "1.20.1",
          "1.20",
          "1.19.4",
          "1.19.3",
          "1.19.2",
          "1.19.1",
          "1.19",
          "1.18.2",
          "1.18.1",
          "1.18",
          "1.17.1",
          "1.17",
          "1.16.5",
          "1.16.4",
          "1.16.3",
          "1.16.2",
          "1.16.1",
          "1.16",
          "1.15.2",
          "1.15.1",
          "1.15",
          "1.14.4",
          "1.14.3",
          "1.14.2",
          "1.14.1",
          "1.13.2",
          "1.13.1",
          "1.13"
        ],
        "date": "2026-11-16T14:38:33.272089Z"
      }
    ],
    "versions": [
      {
        "version": "1.2.6.4",
        "name": "1.2.6.4",
        "datePublished": "2026-11-16T14:42:17.999872Z",
        "versionType": "beta",
        "gameVersions": [
          "26.3"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 适配 1.13 ~ 26.3",
        "downloads": 595,
        "files": [
          {
            "filename": "better-mob-drop-1.2.6.4.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/30e6BmNG/better-mob-drop-1.2.6.4.jar",
            "size": 363777,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.6.4+mod"
          },
          {
            "filename": "better-mob-drop-1.2.6.4-26.3.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/zYYtlUTd/better-mob-drop-1.2.6.4-26.3.zip",
            "size": 195029,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.4"
          },
          {
            "filename": "better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/zYYtlUTd/better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "size": 66035,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.4"
          }
        ]
      },
      {
        "version": "1.2.6.3",
        "name": "1.2.6.3",
        "datePublished": "2026-11-16T14:41:28.118490Z",
        "versionType": "beta",
        "gameVersions": [
          "26.2"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 适配 1.13 ~ 26.3",
        "downloads": 143,
        "files": [
          {
            "filename": "better-mob-drop-1.2.6.3.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/kxHj7l84/better-mob-drop-1.2.6.3.jar",
            "size": 361909,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.6.3+mod"
          },
          {
            "filename": "better-mob-drop-1.2.6.3-26.2.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/YwrNbdMM/better-mob-drop-1.2.6.3-26.2.zip",
            "size": 193763,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.3"
          },
          {
            "filename": "better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/YwrNbdMM/better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "size": 66035,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.3"
          }
        ]
      },
      {
        "version": "1.2.6.2",
        "name": "1.2.6.2",
        "datePublished": "2026-11-16T14:40:46.740672Z",
        "versionType": "beta",
        "gameVersions": [
          "26.1",
          "1.21.11",
          "1.21.10",
          "1.21.9",
          "1.21.8",
          "1.21.7",
          "1.21.6",
          "1.21.5",
          "26.1.1",
          "26.1.2"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 适配 1.13 ~ 26.3",
        "downloads": 215,
        "files": [
          {
            "filename": "better-mob-drop-1.2.6.2.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/9SFEDnGd/better-mob-drop-1.2.6.2.jar",
            "size": 359160,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.6.2+mod"
          },
          {
            "filename": "better-mob-drop-1.2.6.2-1.21.5-26.1.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/nJIs34L9/better-mob-drop-1.2.6.2-1.21.5-26.1.zip",
            "size": 192569,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.2"
          },
          {
            "filename": "better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/nJIs34L9/better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "size": 66035,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.2"
          }
        ]
      },
      {
        "version": "1.2.6.1",
        "name": "1.2.6.1",
        "datePublished": "2026-11-16T14:39:40.078627Z",
        "versionType": "beta",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 适配 1.13 ~ 26.3",
        "downloads": 212,
        "files": [
          {
            "filename": "better-mob-drop-1.2.6.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/UDts1oNh/better-mob-drop-1.2.6.1.jar",
            "size": 357508,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.6.1+mod"
          },
          {
            "filename": "better-mob-drop-1.2.6.1-1.21-1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/ZAk78yya/better-mob-drop-1.2.6.1-1.21-1.21.4.zip",
            "size": 191386,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.1"
          },
          {
            "filename": "better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/ZAk78yya/better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "size": 66035,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.1"
          }
        ]
      },
      {
        "version": "1.2.6.0",
        "name": "1.2.6.0",
        "datePublished": "2026-11-16T14:38:41.426959Z",
        "versionType": "beta",
        "gameVersions": [
          "1.14",
          "1.20.4",
          "1.20.3",
          "1.20.2",
          "1.20.1",
          "1.20",
          "1.19.4",
          "1.19.3",
          "1.19.2",
          "1.19.1",
          "1.19",
          "1.18.2",
          "1.18.1",
          "1.18",
          "1.17.1",
          "1.17",
          "1.16.5",
          "1.16.4",
          "1.16.3",
          "1.16.2",
          "1.16.1",
          "1.16",
          "1.15.2",
          "1.15.1",
          "1.15",
          "1.14.4",
          "1.14.3",
          "1.14.2",
          "1.14.1",
          "1.13.2",
          "1.13.1",
          "1.13"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**更新：**\n- 适配 1.13 ~ 26.3",
        "downloads": 175,
        "files": [
          {
            "filename": "better-mob-drop-1.2.6.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/qBbOtdvH/better-mob-drop-1.2.6.0.jar",
            "size": 341612,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.6.0+mod"
          },
          {
            "filename": "better-mob-drop-1.2.6.0-1.13-1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/9Af3wzvD/better-mob-drop-1.2.6.0-1.13-1.20.4.zip",
            "size": 186591,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.0"
          },
          {
            "filename": "better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/9Af3wzvD/better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "size": 66035,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.0"
          }
        ]
      },
      {
        "version": "1.2.5.2",
        "name": "1.2.5.2",
        "datePublished": "2025-10-06T12:16:05.733243Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.10",
          "1.21.11",
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**修复进度 Fix Advancements**",
        "downloads": 6391,
        "files": [
          {
            "filename": "better-mob-drop-1.2.5.2.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/zD3Nvwcl/better-mob-drop-1.2.5.2.jar",
            "size": 401270,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.5.2+mod"
          },
          {
            "filename": "better-mob-drop-1.2.5.2-1.21.5~1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/s2E49LOC/better-mob-drop-1.2.5.2-1.21.5~1.21.10.zip",
            "size": 257914,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.5.2"
          },
          {
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/s2E49LOC/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "size": 21355,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.5.2"
          }
        ]
      },
      {
        "version": "1.2.5.1",
        "name": "1.2.5.1",
        "datePublished": "2025-10-06T12:15:26.318967Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**修复进度 Fix Advancements**",
        "downloads": 68479,
        "files": [
          {
            "filename": "better-mob-drop-1.2.5.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/zsoE28TF/better-mob-drop-1.2.5.1.jar",
            "size": 158499,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.5.1+mod"
          },
          {
            "filename": "better-mob-drop-1.2.5.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/mWXdVA7Y/better-mob-drop-1.2.5.1-1.21~1.21.4.zip",
            "size": 52957,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.5.1"
          },
          {
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/mWXdVA7Y/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "size": 21355,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.5.1"
          }
        ]
      },
      {
        "version": "1.2.5.0",
        "name": "1.2.5.0",
        "datePublished": "2025-10-06T12:14:31.654745Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**修复进度 Fix Advancements**",
        "downloads": 4891,
        "files": [
          {
            "filename": "better-mob-drop-1.2.5.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/xlxDktT9/better-mob-drop-1.2.5.0.jar",
            "size": 144636,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.5.0+mod"
          },
          {
            "filename": "better-mob-drop-1.2.5.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/TD7JceZT/better-mob-drop-1.2.5.0-1.13~1.20.4.zip",
            "size": 49382,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.5.0"
          },
          {
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/TD7JceZT/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "size": 21355,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.5.0"
          }
        ]
      },
      {
        "version": "1.2.4.2",
        "name": "1.2.4.2",
        "datePublished": "2025-10-04T13:23:10.569344Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**技术性更改**\n- 命名空间改为`better-mob-drop`\n- 适配1.21.9+的新`pack.mcmeta`格式\n\n**Technical Update**\n- Change namespace to `better-mob-drop`\n- Adapt to new `pack.mcmeta` in 1.21.9+",
        "downloads": 217,
        "files": [
          {
            "filename": "better-mob-drop-1.2.4.2.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/Hgekvl6f/better-mob-drop-1.2.4.2.jar",
            "size": 158535,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.4.2+mod"
          },
          {
            "filename": "better-mob-drop-1.2.4.2-1.21.5~1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/SAUVOMtR/better-mob-drop-1.2.4.2-1.21.5~1.21.10.zip",
            "size": 52968,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.4.2"
          },
          {
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/SAUVOMtR/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "size": 21355,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.4.2"
          }
        ]
      },
      {
        "version": "1.2.4.1",
        "name": "1.2.4.1",
        "datePublished": "2025-10-04T13:21:55.806999Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**技术性更改**\n- 命名空间改为`better-mob-drop`\n- 适配1.21.9+的新`pack.mcmeta`格式\n\n**Technical Update**\n- Change namespace to `better-mob-drop`\n- Adapt to new `pack.mcmeta` in 1.21.9+",
        "downloads": 182,
        "files": [
          {
            "filename": "better-mob-drop-1.2.4.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/zNgUQlXV/better-mob-drop-1.2.4.1.jar",
            "size": 158499,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.4.1+mod"
          },
          {
            "filename": "better-mob-drop-1.2.4.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/99Tjrmcq/better-mob-drop-1.2.4.1-1.21~1.21.4.zip",
            "size": 52957,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.4.1"
          },
          {
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/99Tjrmcq/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "size": 21355,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.4.1"
          }
        ]
      },
      {
        "version": "1.2.4.0",
        "name": "1.2.4.0",
        "datePublished": "2025-10-04T13:20:53.830273Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**技术性更改**\n- 命名空间改为`better-mob-drop`\n- 适配1.21.9+的新`pack.mcmeta`格式\n\n**Technical Update**\n- Change namespace to `better-mob-drop`\n- Adapt to new `pack.mcmeta` in 1.21.9+",
        "downloads": 154,
        "files": [
          {
            "filename": "better-mob-drop-1.2.4.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/5IynaT9J/better-mob-drop-1.2.4.0.jar",
            "size": 144636,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.4.0+mod"
          },
          {
            "filename": "better-mob-drop-1.2.4.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/x2E05pfA/better-mob-drop-1.2.4.0-1.13~1.20.4.zip",
            "size": 49382,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.4.0"
          },
          {
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/x2E05pfA/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "size": 21355,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.4.0"
          }
        ]
      },
      {
        "version": "1.2.3.2-fix",
        "name": "1.2.3.2-fix",
        "datePublished": "2025-08-08T12:00:01.979912Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **现在进度不会在聊天框中显示了，避免被刷屏**\n- **多语言支持（需安装附加资源包）：zh-cn, en-us**\n- (for English user)now fix the English display problem in  1.2.3 version",
        "downloads": 991,
        "files": [
          {
            "filename": "better_mob_drop-1.2.3.2-fix.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/FvCjik3r/better_mob_drop-1.2.3.2-fix.jar",
            "size": 217487,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.3.2-fix+mod"
          },
          {
            "filename": "better_mob_drop-1.2.3.2-1.21.5~1.21.7.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/i173DqSB/better_mob_drop-1.2.3.2-1.21.5~1.21.7.zip",
            "size": 52912,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.2-fix"
          },
          {
            "filename": "better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/i173DqSB/better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "size": 65800,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.2-fix"
          }
        ]
      },
      {
        "version": "1.2.3.1-fix",
        "name": "1.2.3.1-fix",
        "datePublished": "2025-08-08T11:59:21.912893Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **现在进度不会在聊天框中显示了，避免被刷屏**\n- **多语言支持（需安装附加资源包）：zh-cn, en-us**\n- (for English user)now fix the English display problem in  1.2.3 version",
        "downloads": 712,
        "files": [
          {
            "filename": "better_mob_drop-1.2.3.1-fix.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/SU3QWDHC/better_mob_drop-1.2.3.1-fix.jar",
            "size": 217500,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.3.1-fix+mod"
          },
          {
            "filename": "better_mob_drop-1.2.3.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/i0xor0v0/better_mob_drop-1.2.3.1-1.21~1.21.4.zip",
            "size": 52921,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.1-fix"
          },
          {
            "filename": "better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/i0xor0v0/better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "size": 65800,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.1-fix"
          }
        ]
      },
      {
        "version": "1.2.3.0-fix",
        "name": "1.2.3.0-fix",
        "datePublished": "2025-08-08T11:56:42.996443Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **现在进度不会在聊天框中显示了，避免被刷屏**\n- **多语言支持（需安装附加资源包）：zh-cn, en-us**\n- (for English user)now fix the English display problem in  1.2.3 version",
        "downloads": 885,
        "files": [
          {
            "filename": "better_mob_drop-1.2.3.0-fix.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/tBUXl990/better_mob_drop-1.2.3.0-fix.jar",
            "size": 203639,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.3.0-fix+mod"
          },
          {
            "filename": "better_mob_drop-1.2.3.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/T8ohgZTq/better_mob_drop-1.2.3.0-1.13~1.20.4.zip",
            "size": 49350,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.0-fix"
          },
          {
            "filename": "better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/T8ohgZTq/better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "size": 65800,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.0-fix"
          },
          {
            "filename": "better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/T8ohgZTq/better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "size": 65800,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.0-fix"
          },
          {
            "filename": "better_mob_drop-i18n.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/T8ohgZTq/better_mob_drop-i18n.zip",
            "size": 21313,
            "primary": false,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.0-fix"
          }
        ]
      },
      {
        "version": "1.2.3.1",
        "name": "1.2.3.1",
        "datePublished": "2025-07-03T02:51:58.481032Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt"
        ],
        "changelog": "- **现在进度不会在聊天框中显示了，避免被刷屏**\n- **多语言支持（需安装附加资源包）：zh-cn, en-us**",
        "downloads": 467,
        "files": [
          {
            "filename": "better_mob_drop-1.2.3.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/SrgWKlbu/better_mob_drop-1.2.3.1.jar",
            "size": 158431,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.3.1+mod"
          }
        ]
      },
      {
        "version": "1.2.3.0",
        "name": "1.2.3.0",
        "datePublished": "2025-07-03T02:50:10.315778Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt"
        ],
        "changelog": "- **现在进度不会在聊天框中显示了，避免被刷屏**\n- **多语言支持（需安装附加资源包）：zh-cn, en-us**",
        "downloads": 563,
        "files": [
          {
            "filename": "better_mob_drop-1.2.3.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/ACfTuVYi/better_mob_drop-1.2.3.0.jar",
            "size": 144570,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.3.0+mod"
          }
        ]
      },
      {
        "version": "1.2.2.2",
        "name": "1.2.2.2",
        "datePublished": "2025-04-20T03:29:17.128063Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.5"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **进度修改**\n  1. 根进度现在不会出现在聊天框并弹出右上角提示了\n- **代码修改**\n  1. 适配1.21.5（1.21-1.21.4可能在未来停止维护）",
        "downloads": 766,
        "files": [
          {
            "filename": "better_mob_drop-1.2.2.2.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/iJlA7t0W/better_mob_drop-1.2.2.2.jar",
            "size": 154010,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.2.2+mod"
          },
          {
            "filename": "better_mob_drop-1.2.2.2-1.21.5.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/MWmXwRDx/better_mob_drop-1.2.2.2-1.21.5.zip",
            "size": 52928,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.2.2"
          }
        ]
      },
      {
        "version": "1.2.2.1",
        "name": "1.2.2.1",
        "datePublished": "2025-04-20T03:28:49.514436Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **进度修改**\n  1. 根进度现在不会出现在聊天框并弹出右上角提示了\n- **代码修改**\n  1. 适配1.21.5（1.21-1.21.4可能在未来停止维护）",
        "downloads": 986,
        "files": [
          {
            "filename": "better_mob_drop-1.2.2.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/iDIanDOl/better_mob_drop-1.2.2.1.jar",
            "size": 472102,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.2.1+mod"
          },
          {
            "filename": "better_mob_drop-1.2.2.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/egW5F3c7/better_mob_drop-1.2.2.1-1.21~1.21.4.zip",
            "size": 337060,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.2.1"
          }
        ]
      },
      {
        "version": "1.2.2.0",
        "name": "1.2.2.0",
        "datePublished": "2025-04-20T03:28:18.893890Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **进度修改**\n  1. 根进度现在不会出现在聊天框并弹出右上角提示了\n- **代码修改**\n  1. 适配1.21.5（1.21-1.21.4可能在未来停止维护）",
        "downloads": 1104,
        "files": [
          {
            "filename": "better_mob_drop-1.2.2.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/IfwZg5q6/better_mob_drop-1.2.2.0.jar",
            "size": 140164,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.2.0+mod"
          },
          {
            "filename": "better_mob_drop-1.2.2.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/n5ZEeLp5/better_mob_drop-1.2.2.0-1.13~1.20.4.zip",
            "size": 49365,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.2.0"
          }
        ]
      },
      {
        "version": "1.2.1.1",
        "name": "1.2.1.1",
        "datePublished": "2025-03-23T04:11:00.866231Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **生物掉落物修改**\n\n1. `猪灵蛮兵`现在将不再掉落`金斧`\n\n- **生物掉落物新增**\n\n1. `悦灵`现在会掉落1-2个`紫水晶碎片`\n2. `蝙蝠`现在会掉落1个`幻翼膜`\n3. `狐狸`现在会掉落1-2个`甜浆果`\n4. `蝾螈`现在会掉落1-2个`热带鱼`\n5. `蜜蜂`现在会掉落1个`蜜脾`\n6. `青蛙`现在会掉落1个`青蛙卵`\n\n- **生物掉落进度新增**\n1. 击杀`青蛙`获得`我劝你识相`进度\n2. 击杀`悦灵`获得`你个魔鬼！`进度\n3. 击杀`蝙蝠`获得`我也不想在这里`进度\n4. 击杀`狐狸`获得`破入Windows的Firefox`进度\n5. 击杀`蝾螈`获得`繁茂洞穴里的住民`进度\n6. 击杀`蜜蜂`获得`辛勤小蜜蜂`进度",
        "downloads": 1491,
        "files": [
          {
            "filename": "better_mob_drop-1.2.1.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/RTXCqwxs/better_mob_drop-1.2.1.1.jar",
            "size": 153009,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.1.1+mod"
          },
          {
            "filename": "better_mob_drop-1.2.1.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/V7sPF4tJ/better_mob_drop-1.2.1.1-1.21~1.21.4.zip",
            "size": 52540,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.1.1"
          }
        ]
      },
      {
        "version": "1.2.1.0",
        "name": "1.2.1.0",
        "datePublished": "2025-03-23T04:10:23.962050Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **生物掉落物修改**\n\n1. `猪灵蛮兵`现在将不再掉落`金斧`\n\n- **生物掉落物新增**\n\n1. `悦灵`现在会掉落1-2个`紫水晶碎片`\n2. `蝙蝠`现在会掉落1个`幻翼膜`\n3. `狐狸`现在会掉落1-2个`甜浆果`\n4. `蝾螈`现在会掉落1-2个`热带鱼`\n5. `蜜蜂`现在会掉落1个`蜜脾`\n6. `青蛙`现在会掉落1个`青蛙卵`\n\n- **生物掉落进度新增**\n1. 击杀`青蛙`获得`我劝你识相`进度\n2. 击杀`悦灵`获得`你个魔鬼！`进度\n3. 击杀`蝙蝠`获得`我也不想在这里`进度\n4. 击杀`狐狸`获得`破入Windows的Firefox`进度\n5. 击杀`蝾螈`获得`繁茂洞穴里的住民`进度\n6. 击杀`蜜蜂`获得`辛勤小蜜蜂`进度",
        "downloads": 611,
        "files": [
          {
            "filename": "better_mob_drop-1.2.1.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/cd31ZsBp/better_mob_drop-1.2.1.0.jar",
            "size": 139802,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.1.0+mod"
          },
          {
            "filename": "better_mob_drop-1.2.1.0-1.13~1.20.4..zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/Y2emD3ri/better_mob_drop-1.2.1.0-1.13~1.20.4..zip",
            "size": 49318,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.1.0"
          }
        ]
      },
      {
        "version": "1.2.0.1",
        "name": "1.2.0.1",
        "datePublished": "2025-01-11T03:17:04.672539Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**Now compatable with 1.13-1.21.4!**\n- Add each advancements to mobs",
        "downloads": 1707,
        "files": [
          {
            "filename": "better_mob_drop-1.2.0.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/BKdlnAux/better_mob_drop-1.2.0.1.jar",
            "size": 132762,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.0.1+mod"
          },
          {
            "filename": "better_mob_drop-1.2.0.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/mCQqCt4R/better_mob_drop-1.2.0.1-1.21~1.21.4.zip",
            "size": 41762,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.0.1"
          }
        ]
      },
      {
        "version": "1.2.0.0",
        "name": "1.2.0.0",
        "datePublished": "2025-01-11T03:16:24.763083Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**Now compatable with 1.13-1.21.4!**\n- Add each advancements to mobs",
        "downloads": 1161,
        "files": [
          {
            "filename": "better_mob_drop-1.2.0.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/ies6p700/better_mob_drop-1.2.0.0.jar",
            "size": 116214,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.0.0+mod"
          },
          {
            "filename": "better_mob_drop-1.2.0.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/oW2b3ir9/better_mob_drop-1.2.0.0-1.13~1.20.4.zip",
            "size": 38088,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.0.0"
          }
        ]
      },
      {
        "version": "1.1.1",
        "name": "1.1.1",
        "datePublished": "2024-08-13T01:59:26.531272Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.3"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **Add**\n1.Piglin brute will now drop golden ingot\n- **Test**\n1.Advancement test",
        "downloads": 1676,
        "files": [
          {
            "filename": "better_mob_drop-1.1.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/KQL0rC47/better_mob_drop-1.1.1.jar",
            "size": 258891,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.1.1+mod"
          },
          {
            "filename": "better_mob_drop-1.1.1.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/Xy4NCvTl/better_mob_drop-1.1.1.zip",
            "size": 151785,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.1.1"
          }
        ]
      },
      {
        "version": "1.1.0",
        "name": "1.1.0",
        "datePublished": "2024-07-23T13:33:48.656034Z",
        "versionType": "release",
        "gameVersions": [
          "1.21"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "Rename **Reasonable Mob Drop** to **Better Mob Drop**",
        "downloads": 281,
        "files": [
          {
            "filename": "better_mob_drop-1.1.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/etnImB7b/better_mob_drop-1.1.0.jar",
            "size": 242983,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.1.0+mod"
          },
          {
            "filename": "better_mob_drop-1.1.0.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/bEYpW7eN/better_mob_drop-1.1.0.zip",
            "size": 138507,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.1.0"
          }
        ]
      },
      {
        "version": "1.0.1",
        "name": "1.0.1",
        "datePublished": "2024-07-04T05:08:42.278005Z",
        "versionType": "release",
        "gameVersions": [
          "1.21"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "- **Changes**\n\n1. Now, the mobs in **Reasonable Mob Drop** can be affect by looting enchant.\n2. turtle = (vilina) + turtle + turtle egg\n3. Dragon = (vilina) + dragon head + elytra + dragon egg\n\n- **Add**\n\n1. chicken = (vilina) + egg\n2. bogged = (vilina) + brown mushroom + red mushroom\n3. camel = leather",
        "downloads": 134,
        "files": [
          {
            "filename": "reasonable_mob_drop-1.0.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/3sPm6qWo/reasonable_mob_drop-1.0.1.jar",
            "size": 233437,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.1+mod"
          },
          {
            "filename": "reasonable_mob_drop-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/8tOaxIJq/reasonable_mob_drop-1.0.1.zip",
            "size": 131779,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1"
          }
        ]
      },
      {
        "version": "1.0.0",
        "name": "1.0.0",
        "datePublished": "2024-07-03T09:30:36.853393Z",
        "versionType": "release",
        "gameVersions": [
          "1.21"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "First independent release from whwdzg's recipe! If you want to check out the version for 1.13-1.20.6, please check out whwdzg's recipe.\n\n- **Mob Drop Change**\n1. Goat = goat horn + mutton + white wool\n2. turtle = turtle scute + (Vilina)\n3. piglin = gold ingot\n4. piglin brute = netherite ingot\n5. villager = emerald\n6. armadillo = armadillo scute\n7. ender dragon = elytra + dragon head",
        "downloads": 121,
        "files": [
          {
            "filename": "reasonable_mob_drop-1.0.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/uLHDDAGY/reasonable_mob_drop-1.0.0.jar",
            "size": 170910,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.0+mod"
          },
          {
            "filename": "reasonable_mob_drop-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/TIGNPKWe/reasonable_mob_drop-1.0.0.zip",
            "size": 90639,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0"
          }
        ]
      }
    ],
    "gameVersions": [
      "1.13",
      "1.13.1",
      "1.13.2",
      "1.14",
      "1.14.1",
      "1.14.2",
      "1.14.3",
      "1.14.4",
      "1.15",
      "1.15.1",
      "1.15.2",
      "1.16",
      "1.16.1",
      "1.16.2",
      "1.16.3",
      "1.16.4",
      "1.16.5",
      "1.17",
      "1.17.1",
      "1.18",
      "1.18.1",
      "1.18.2",
      "1.19",
      "1.19.1",
      "1.19.2",
      "1.19.3",
      "1.19.4",
      "1.20",
      "1.20.1",
      "1.20.2",
      "1.20.3",
      "1.20.4",
      "1.21",
      "1.21.1",
      "1.21.10",
      "1.21.11",
      "1.21.2",
      "1.21.3",
      "1.21.4",
      "1.21.5",
      "1.21.6",
      "1.21.7",
      "1.21.8",
      "1.21.9",
      "26.1",
      "26.1.1",
      "26.1.2",
      "26.2",
      "26.3"
    ],
    "loaders": [
      "datapack",
      "fabric",
      "forge",
      "neoforge",
      "quilt"
    ],
    "categories": [
      "mobs"
    ],
    "updated": "2026-11-16T14:42:17.999872Z",
    "published": "2024-07-03T06:43:49.987643Z",
    "license": "GPL-3.0-only",
    "sourceUrl": "https://github.com/whwdzg/better_mob_drop",
    "issuesUrl": "https://github.com/whwdzg/better_mob_drop/issues",
    "modrinthUrl": "https://modrinth.com/datapack/better-mob-drop"
  },
  {
    "slug": "only-survival-mode",
    "localSlug": "only-survival-mode",
    "path": "/projects/only-survival-mode/",
    "icon": "/media/projects/only-survival-mode.webp",
    "title": "Only Survival Mode",
    "description": "A very simple data pack that only allow survival mode",
    "downloads": 1545,
    "followers": 3,
    "latestVersion": "1.1.0",
    "latestVersionName": "Only Survival Mode 1.1.0",
    "latestVersionDate": "2026-11-15T14:27:19.798096Z",
    "contentVersion": "1.1.0",
    "variant": "",
    "supportedGameVersions": [
      "1.21",
      "1.21.1",
      "1.21.2",
      "1.21.4",
      "1.21.5",
      "1.21.11",
      "1.21.10",
      "1.21.3",
      "1.21.9",
      "1.21.8",
      "1.21.7",
      "1.21.6",
      "26.1",
      "26.1.1",
      "26.1.2",
      "26.2",
      "26.3"
    ],
    "supportsAll": false,
    "variants": [
      {
        "version": "1.1.0",
        "variant": "",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.4",
          "1.21.5",
          "1.21.11",
          "1.21.10",
          "1.21.3",
          "1.21.9",
          "1.21.8",
          "1.21.7",
          "1.21.6",
          "26.1",
          "26.1.1",
          "26.1.2",
          "26.2",
          "26.3"
        ],
        "date": "2026-11-15T14:25:49.629587Z"
      }
    ],
    "versions": [
      {
        "version": "1.1.0",
        "name": "Only Survival Mode 1.1.0",
        "datePublished": "2026-11-15T14:27:19.798096Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.4",
          "1.21.5",
          "1.21.11",
          "1.21.10",
          "1.21.3",
          "1.21.9",
          "1.21.8",
          "1.21.7",
          "1.21.6",
          "26.1",
          "26.1.1",
          "26.1.2",
          "26.2",
          "26.3"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- 更新：\n1. 新增至26.3适配\n2. 命名空间改为`only-survival-mode`",
        "downloads": 113,
        "files": [
          {
            "filename": "only-survival-mode-1.1.0.jar",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/jjRslNOh/only-survival-mode-1.1.0.jar",
            "size": 126525,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.1.0+mod"
          },
          {
            "filename": "only-survival-mode-1.1.0-1.21-26.3.zip",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/fzWYsUSe/only-survival-mode-1.1.0-1.21-26.3.zip",
            "size": 68809,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.1.0"
          }
        ]
      },
      {
        "version": "1.0.1.1",
        "name": "1.0.1.1",
        "datePublished": "2024-11-02T07:39:32.897505Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.10",
          "1.21.11",
          "1.21.2",
          "1.21.3",
          "1.21.4",
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt"
        ],
        "changelog": "**Since this version, Only Survival Mode will not support the Minecraft version below 1.21**\n\n- **Changes**\n1. Add support to Minecraft 1.21\n2. Change the icon of the pack",
        "downloads": 482,
        "files": [
          {
            "filename": "only-survival-mode-1.0.1.jar",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/6hlK7VXu/only-survival-mode-1.0.1.jar",
            "size": 136445,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.1.1+mod"
          }
        ]
      },
      {
        "version": "1.0.1",
        "name": "1.0.1",
        "datePublished": "2024-07-03T06:31:46.512535Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.2",
          "1.21.3",
          "1.21.10",
          "1.21.11",
          "1.21.4",
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "**Since this version, Only Survival Mode will not support the Minecraft version below 1.21**\n\n- **Changes**\n1. Add support to Minecraft 1.21\n2. Change the icon of the pack",
        "downloads": 300,
        "files": [
          {
            "filename": "only-survival-mode-1.0.1.jar",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/FD6QmVN2/only-survival-mode-1.0.1.jar",
            "size": 135715,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.1+mod"
          },
          {
            "filename": "Only_Survival_Mode-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/9tdJ2ebO/Only_Survival_Mode-1.0.1.zip",
            "size": 78375,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1"
          }
        ]
      },
      {
        "version": "1.0.0",
        "name": "1.0.0",
        "datePublished": "2024-05-22T13:23:02.413148Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4",
          "1.20.5",
          "1.20.6"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "NO other game mode except survival!",
        "downloads": 649,
        "files": [
          {
            "filename": "only-survival-mode-1.0.0.jar",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/kqGyvaGu/only-survival-mode-1.0.0.jar",
            "size": 111257,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.0+mod"
          },
          {
            "filename": "Only_Survival_Mode-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/pzzTXZRI/Only_Survival_Mode-1.0.0.zip",
            "size": 63449,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0"
          }
        ]
      }
    ],
    "gameVersions": [
      "1.13",
      "1.13.1",
      "1.13.2",
      "1.14",
      "1.14.1",
      "1.14.2",
      "1.14.3",
      "1.14.4",
      "1.15",
      "1.15.1",
      "1.15.2",
      "1.16",
      "1.16.1",
      "1.16.2",
      "1.16.3",
      "1.16.4",
      "1.16.5",
      "1.17",
      "1.17.1",
      "1.18",
      "1.18.1",
      "1.18.2",
      "1.19",
      "1.19.1",
      "1.19.2",
      "1.19.3",
      "1.19.4",
      "1.20",
      "1.20.1",
      "1.20.2",
      "1.20.3",
      "1.20.4",
      "1.20.5",
      "1.20.6",
      "1.21",
      "1.21.1",
      "1.21.10",
      "1.21.11",
      "1.21.2",
      "1.21.3",
      "1.21.4",
      "1.21.5",
      "1.21.6",
      "1.21.7",
      "1.21.8",
      "1.21.9",
      "26.1",
      "26.1.1",
      "26.1.2",
      "26.2",
      "26.3"
    ],
    "loaders": [
      "datapack",
      "fabric",
      "forge",
      "neoforge",
      "quilt"
    ],
    "categories": [
      "management"
    ],
    "updated": "2026-11-15T14:27:19.798096Z",
    "published": "2024-05-22T13:06:40.479454Z",
    "license": "GPL-3.0-only",
    "sourceUrl": "https://github.com/whwdzg/Only_Survival_Mode",
    "issuesUrl": "https://github.com/whwdzg/Only_Survival_Mode/issues",
    "modrinthUrl": "https://modrinth.com/datapack/only-survival-mode"
  },
  {
    "slug": "glowing_players",
    "localSlug": "glowing-players",
    "path": "/projects/glowing-players/",
    "icon": "/media/projects/glowing-players.webp",
    "title": "Glowing Players",
    "description": "A mod/data pack which will provide glowing effect to players.",
    "downloads": 75663,
    "followers": 69,
    "latestVersion": "1.1.0",
    "latestVersionName": "Glowing Players 1.1.0",
    "latestVersionDate": "2026-11-15T14:22:52.845874Z",
    "contentVersion": "1.1.0",
    "variant": "",
    "supportedGameVersions": [
      "1.21",
      "1.21.1",
      "1.21.5",
      "1.21.3",
      "1.21.4",
      "1.21.10",
      "26.1.2",
      "26.1",
      "26.1.1",
      "1.21.11",
      "1.21.9",
      "1.21.8",
      "1.21.2",
      "1.21.7",
      "1.21.6",
      "26.2",
      "26.3"
    ],
    "supportsAll": false,
    "variants": [
      {
        "version": "1.1.0",
        "variant": "",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.5",
          "1.21.3",
          "1.21.4",
          "1.21.10",
          "26.1.2",
          "26.1",
          "26.1.1",
          "1.21.11",
          "1.21.9",
          "1.21.8",
          "1.21.2",
          "1.21.7",
          "1.21.6",
          "26.2",
          "26.3"
        ],
        "date": "2026-11-15T14:22:43.768295Z"
      }
    ],
    "versions": [
      {
        "version": "1.1.0",
        "name": "Glowing Players 1.1.0",
        "datePublished": "2026-11-15T14:22:52.845874Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.5",
          "1.21.3",
          "1.21.4",
          "1.21.10",
          "26.1.2",
          "26.1",
          "26.1.1",
          "1.21.11",
          "1.21.9",
          "1.21.8",
          "1.21.2",
          "1.21.7",
          "1.21.6",
          "26.2",
          "26.3"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "- 更新：\n1. 新增至26.3适配\n2. 命名空间改为`glowing-players`",
        "downloads": 3148,
        "files": [
          {
            "filename": "glowing_players-1.1.0.jar",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/cT9kTX8G/glowing_players-1.1.0.jar",
            "size": 131676,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.1.0+mod"
          },
          {
            "filename": "glowing-players-1.1.0-1.21~26.3.zip",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/6sE441Tr/glowing-players-1.1.0-1.21~26.3.zip",
            "size": 70243,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.1.0"
          }
        ]
      },
      {
        "version": "1.0.0.1",
        "name": "1.0.0.1",
        "datePublished": "2025-07-05T06:47:04.289009Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4",
          "1.20.5",
          "1.20.6"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt"
        ],
        "changelog": "A Minecraft mod/data pack which will always give glowing effect to players.",
        "downloads": 9133,
        "files": [
          {
            "filename": "glowing_players-1.0.0.jar",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/PveLA17s/glowing_players-1.0.0.jar",
            "size": 110087,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.0.1+mod"
          }
        ]
      },
      {
        "version": "1.0.2",
        "name": "1.0.2",
        "datePublished": "2024-08-17T04:47:17.711528Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1",
          "1.21.10",
          "1.21.11",
          "1.21.2",
          "1.21.3",
          "1.21.4",
          "1.21.5",
          "1.21.6",
          "1.21.7",
          "1.21.8",
          "1.21.9"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "**Update:**\n1. Update `glow.function` to remove the potion particle effects -- Thanks **@Giganticookie**",
        "downloads": 58761,
        "files": [
          {
            "filename": "glowing_players-1.0.2.jar",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/YLlF0TGr/glowing_players-1.0.2.jar",
            "size": 149489,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.2+mod"
          },
          {
            "filename": "Glowing_Players-1.0.2.zip",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/6UyXUOgF/Glowing_Players-1.0.2.zip",
            "size": 85272,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.2"
          }
        ]
      },
      {
        "version": "1.0.1",
        "name": "1.0.1",
        "datePublished": "2024-07-03T05:37:01.754924Z",
        "versionType": "release",
        "gameVersions": [
          "1.21",
          "1.21.1"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "**Since this version, Glowing Players will not support the Minecraft version below 1.21**\n\n- **Changes**\n1. Add support to Minecraft 1.21\n2. Change the icon of the pack",
        "downloads": 1055,
        "files": [
          {
            "filename": "glowing_players-1.0.1.jar",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/F9YdGTJG/glowing_players-1.0.1.jar",
            "size": 139094,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.1+mod"
          },
          {
            "filename": "Glowing_Players-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/s0Apa576/Glowing_Players-1.0.1.zip",
            "size": 77647,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1"
          }
        ]
      },
      {
        "version": "1.0.0",
        "name": "1.0.0",
        "datePublished": "2024-06-11T12:02:47.836124Z",
        "versionType": "release",
        "gameVersions": [
          "1.13",
          "1.13.1",
          "1.13.2",
          "1.14",
          "1.14.1",
          "1.14.2",
          "1.14.3",
          "1.14.4",
          "1.15",
          "1.15.1",
          "1.15.2",
          "1.16",
          "1.16.1",
          "1.16.2",
          "1.16.3",
          "1.16.4",
          "1.16.5",
          "1.17",
          "1.17.1",
          "1.18",
          "1.18.1",
          "1.18.2",
          "1.19",
          "1.19.1",
          "1.19.2",
          "1.19.3",
          "1.19.4",
          "1.20",
          "1.20.1",
          "1.20.2",
          "1.20.3",
          "1.20.4",
          "1.20.5",
          "1.20.6"
        ],
        "loaders": [
          "fabric",
          "forge",
          "quilt",
          "datapack"
        ],
        "changelog": "A Minecraft mod/data pack which will always give glowing effect to players.",
        "downloads": 3564,
        "files": [
          {
            "filename": "glowing_players-1.0.0.jar",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/H9Q3QjFj/glowing_players-1.0.0.jar",
            "size": 109375,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.0+mod"
          },
          {
            "filename": "Glowing_Players-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/8CLlLGnk/Glowing_Players-1.0.0.zip",
            "size": 61497,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0"
          }
        ]
      }
    ],
    "gameVersions": [
      "1.13",
      "1.13.1",
      "1.13.2",
      "1.14",
      "1.14.1",
      "1.14.2",
      "1.14.3",
      "1.14.4",
      "1.15",
      "1.15.1",
      "1.15.2",
      "1.16",
      "1.16.1",
      "1.16.2",
      "1.16.3",
      "1.16.4",
      "1.16.5",
      "1.17",
      "1.17.1",
      "1.18",
      "1.18.1",
      "1.18.2",
      "1.19",
      "1.19.1",
      "1.19.2",
      "1.19.3",
      "1.19.4",
      "1.20",
      "1.20.1",
      "1.20.2",
      "1.20.3",
      "1.20.4",
      "1.20.5",
      "1.20.6",
      "1.21",
      "1.21.1",
      "1.21.10",
      "1.21.11",
      "1.21.2",
      "1.21.3",
      "1.21.4",
      "1.21.5",
      "1.21.6",
      "1.21.7",
      "1.21.8",
      "1.21.9",
      "26.1",
      "26.1.1",
      "26.1.2",
      "26.2",
      "26.3"
    ],
    "loaders": [
      "datapack",
      "fabric",
      "forge",
      "neoforge",
      "quilt"
    ],
    "categories": [
      "social"
    ],
    "updated": "2026-11-15T14:22:52.845874Z",
    "published": "2024-06-11T11:57:13.308712Z",
    "license": "GPL-3.0-only",
    "sourceUrl": "https://github.com/whwdzg/Glowing_Players",
    "issuesUrl": "https://github.com/whwdzg/Glowing_Players/issues",
    "modrinthUrl": "https://modrinth.com/datapack/glowing_players"
  },
  {
    "slug": "magical_dye",
    "localSlug": "magical-dye",
    "path": "/projects/magical-dye/",
    "icon": "/media/projects/magical-dye.webp",
    "title": "Magical Dye",
    "description": "Magical dye for dusts and mineral blocks.\nApril Fools special present",
    "downloads": 192,
    "followers": 2,
    "latestVersion": "1.0.0",
    "latestVersionName": "1.0.0",
    "latestVersionDate": "2025-03-02T09:00:39.416762Z",
    "contentVersion": "1.0.0",
    "variant": "",
    "supportedGameVersions": [
      "1.21.2",
      "1.21.3",
      "1.21.4"
    ],
    "supportsAll": true,
    "variants": [
      {
        "version": "1.0.0",
        "variant": "",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "date": "2025-03-02T09:00:13.124782Z"
      }
    ],
    "versions": [
      {
        "version": "1.0.0",
        "name": "1.0.0",
        "datePublished": "2025-03-02T09:00:39.416762Z",
        "versionType": "release",
        "gameVersions": [
          "1.21.2",
          "1.21.3",
          "1.21.4"
        ],
        "loaders": [
          "fabric",
          "forge",
          "neoforge",
          "quilt",
          "datapack"
        ],
        "changelog": "Minecraft的染料向来只是单纯装饰作用，而这个数据包/模组解决了这个问题，如今，染料魔法让染料们彻底翻身！\n\n现在，染料们可以改变粉末、矿物块的属性了！！！染料们已经开始原地打转了！\n\n愚人节特供！",
        "downloads": 192,
        "files": [
          {
            "filename": "magical_dye-1.0.0.jar",
            "url": "https://cdn.modrinth.com/data/ucfRuKlc/versions/lG50jG6a/magical_dye-1.0.0.jar",
            "size": 74746,
            "primary": true,
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.0+mod"
          },
          {
            "filename": "Magical_Dye-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/ucfRuKlc/versions/c8aalccb/Magical_Dye-1.0.0.zip",
            "size": 28903,
            "primary": true,
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0"
          }
        ]
      }
    ],
    "gameVersions": [
      "1.21.2",
      "1.21.3",
      "1.21.4"
    ],
    "loaders": [
      "datapack",
      "fabric",
      "forge",
      "neoforge",
      "quilt"
    ],
    "categories": [],
    "updated": "2025-03-02T09:00:39.416762Z",
    "published": "2025-03-02T08:28:19.340141Z",
    "license": "GPL-3.0-only",
    "sourceUrl": "https://github.com/whwdzg/Magical_Dye",
    "issuesUrl": "",
    "modrinthUrl": "https://modrinth.com/datapack/magical_dye"
  }
];

export function modrinthProject(slug: string): ModrinthProjectSnapshot | undefined {
  return MODRINTH_PROJECTS.find((project) => project.slug === slug || project.localSlug === slug);
}
