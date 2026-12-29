/* 由 scripts/sync-modrinth.mjs 生成，请勿手动编辑。 */
export interface ModrinthVersionFile {
  versionId: string;
  filename: string;
  url: string;
  size: number;
  primary: boolean;
  sha1: string;
  sha512: string;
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

export const MODRINTH_SYNCED_AT = "2026-12-29T02:23:36.588Z";

export const MODRINTH_TOTALS = {
  "downloads": 189609,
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
    "downloads": 13373,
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
        "downloads": 243,
        "files": [
          {
            "versionId": "RY3UZWH3",
            "filename": "better-crafting-recipes-1.9.3.6.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/RY3UZWH3/better-crafting-recipes-1.9.3.6.jar",
            "size": 1606920,
            "primary": true,
            "sha1": "407b5bc13e0a0ebc34bc6a68aeee37387c2fadd7",
            "sha512": "95cde206a93fe02f4728f2a2bc1f562c049a3fb5036fb4a9ee8bffa2c9cf64580999804ea4cc23892ff87f3afa5d3f413ca8bc05f9cf1e8f44c196f2857b86ee",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.6+mod"
          },
          {
            "versionId": "D27Ooxnd",
            "filename": "better-crafting-recipes-1.9.3.6-26.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/D27Ooxnd/better-crafting-recipes-1.9.3.6-26.3.zip",
            "size": 1267864,
            "primary": true,
            "sha1": "48302ecdb5aa8d2847f9aa30475aa03d94a620eb",
            "sha512": "9b76a8c90338716193655ea0284c006e2cc68d1ec6775b31e9ed7db7b96953913c7580e861ca539417b6b32804a6fd4c7b5012dc4343a7b01e1c9331bcddde3f",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.6"
          },
          {
            "versionId": "D27Ooxnd",
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/D27Ooxnd/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "sha1": "96d7abd5c928f07da3b3f482a75a864ef804a7ed",
            "sha512": "5e0d1fbd9ad6e76257a7d611566981fffcfd6e3fe83acaa662869b64ae370b6a116d85c0c4567fe810bae85b380409667008598feca00463804e50313f7b8e11",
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
        "downloads": 76,
        "files": [
          {
            "versionId": "NWDynINy",
            "filename": "better-crafting-recipes-1.9.3.5.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/NWDynINy/better-crafting-recipes-1.9.3.5.jar",
            "size": 1606029,
            "primary": true,
            "sha1": "5a5682466dfe2314bdf115e2b39473cbda0b7642",
            "sha512": "0c781ae437ba0656079fd8bbb07dffb0dd7e5300299e4f717070ad767e94be55174628cf519e2e4162d0b0491c7c4c0dc17314be04a71c2a14491fc219048f36",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.5+mod"
          },
          {
            "versionId": "UYD3E1Y3",
            "filename": "better-crafting-recipes-1.9.3.5-26.1-26.2.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/UYD3E1Y3/better-crafting-recipes-1.9.3.5-26.1-26.2.zip",
            "size": 1267689,
            "primary": true,
            "sha1": "8d262dbd4ed848e719d1b6cec5d58bf6b71b7bae",
            "sha512": "b24f734c1a22e9138748f3fe56f2297b97b6155172c3c901477619799cd41cc863a107a514a6eca415de3e888353801f68f6987cadc1450d1bca7f308fe0e133",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.5"
          },
          {
            "versionId": "UYD3E1Y3",
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/UYD3E1Y3/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "sha1": "96d7abd5c928f07da3b3f482a75a864ef804a7ed",
            "sha512": "5e0d1fbd9ad6e76257a7d611566981fffcfd6e3fe83acaa662869b64ae370b6a116d85c0c4567fe810bae85b380409667008598feca00463804e50313f7b8e11",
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
        "downloads": 64,
        "files": [
          {
            "versionId": "JG9eU3yh",
            "filename": "better-crafting-recipes-1.9.3.4.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/JG9eU3yh/better-crafting-recipes-1.9.3.4.jar",
            "size": 1604238,
            "primary": true,
            "sha1": "148cbb8d1fedadf641595e016f604329719220d6",
            "sha512": "e0e4936cb4aa4362239c87850c1bab8e05cc5a128c9ad4007613470e9ea60c00d1490e70bc5a28b443b5a20bf21c109cfecd066361b57691d0642b091cfbcf8e",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.4+mod"
          },
          {
            "versionId": "6KsjtstH",
            "filename": "better-crafting-recipes-1.9.3.4-1.21.9-1.21.11.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/6KsjtstH/better-crafting-recipes-1.9.3.4-1.21.9-1.21.11.zip",
            "size": 1266679,
            "primary": true,
            "sha1": "e956344a59ed79aa0647e4705aec329c8dfa61f9",
            "sha512": "f3df7ff471711c677fe31102f371dd22e9646fa90d159111de3237282fc135255a2df1b5d94677cd0b546f26258896c5c87e913986206aa23c9772f4430acff7",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.4"
          },
          {
            "versionId": "6KsjtstH",
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/6KsjtstH/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "sha1": "96d7abd5c928f07da3b3f482a75a864ef804a7ed",
            "sha512": "5e0d1fbd9ad6e76257a7d611566981fffcfd6e3fe83acaa662869b64ae370b6a116d85c0c4567fe810bae85b380409667008598feca00463804e50313f7b8e11",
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
        "downloads": 57,
        "files": [
          {
            "versionId": "jCBmCx55",
            "filename": "better-crafting-recipes-1.9.3.3.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/jCBmCx55/better-crafting-recipes-1.9.3.3.jar",
            "size": 1603327,
            "primary": true,
            "sha1": "2f70ae17add6d9dbb8ae348d71e0e66351452b8f",
            "sha512": "631631d309287c086c205b1908b694e5b43a77eef95c244be5a5f0e48a6dcf82eea965bae1d7c9201b8b7237c8af4bf33d88c09644787766118fbac8c857f6e7",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.3+mod"
          },
          {
            "versionId": "I6cpihVG",
            "filename": "better-crafting-recipes-1.9.3.3-1.21.5-1.21.8.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/I6cpihVG/better-crafting-recipes-1.9.3.3-1.21.5-1.21.8.zip",
            "size": 1266019,
            "primary": true,
            "sha1": "361644107e4f6e95462257ef79a837a1d0504a34",
            "sha512": "8ac08dc3c6d70b059ae02d296b894914d8e8a53568cd167b23e1ff621e77209a6b2ee749bcb6d50b8c8ffe2461001f62cee93bfe12e012a4ec02402d057fbab6",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.3"
          },
          {
            "versionId": "I6cpihVG",
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/I6cpihVG/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "sha1": "96d7abd5c928f07da3b3f482a75a864ef804a7ed",
            "sha512": "5e0d1fbd9ad6e76257a7d611566981fffcfd6e3fe83acaa662869b64ae370b6a116d85c0c4567fe810bae85b380409667008598feca00463804e50313f7b8e11",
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
        "downloads": 47,
        "files": [
          {
            "versionId": "N01anhnr",
            "filename": "better-crafting-recipes-1.9.3.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/N01anhnr/better-crafting-recipes-1.9.3.2.jar",
            "size": 1602515,
            "primary": true,
            "sha1": "3e09560ebd12d94aac277dcdac6d96854a091dcb",
            "sha512": "762bb7b18489859cc1b4414da15748ef9e111afed01f37d50547779756cccb37eb5791d1fd60eea9ebf41f96135c2f54724bd8c3ced398ef339bc97060692d2e",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.2+mod"
          },
          {
            "versionId": "4vP7vhFz",
            "filename": "better-crafting-recipes-1.9.3.2-1.21.2-1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/4vP7vhFz/better-crafting-recipes-1.9.3.2-1.21.2-1.21.4.zip",
            "size": 1265418,
            "primary": true,
            "sha1": "4cbcbc18aab74d2c1f2bf9292c2ec1a64f1e372c",
            "sha512": "6d85a1218642df4c08d25bef8da54edca757506e5f7686ec94b07d5a37927fadfcb8e54d98b4dc36f4541d3fd4905b306dd0ba1528a8b359bb9dc9b387d139ff",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.2"
          },
          {
            "versionId": "4vP7vhFz",
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/4vP7vhFz/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "sha1": "96d7abd5c928f07da3b3f482a75a864ef804a7ed",
            "sha512": "5e0d1fbd9ad6e76257a7d611566981fffcfd6e3fe83acaa662869b64ae370b6a116d85c0c4567fe810bae85b380409667008598feca00463804e50313f7b8e11",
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
        "downloads": 101,
        "files": [
          {
            "versionId": "7GzCdaql",
            "filename": "better-crafting-recipes-1.9.3.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/7GzCdaql/better-crafting-recipes-1.9.3.1.jar",
            "size": 1603754,
            "primary": true,
            "sha1": "961ca7141a04819b98a2100000d3f943b2271159",
            "sha512": "b289175dc5588b79aa7ef95d8209a0c92c7e36ebbb30aaef2bff71d7d323a1ab5064d378904bf58a55e0c849fcf84d7ddd0764931502d99ee13aa22abe6f0a1b",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.1+mod"
          },
          {
            "versionId": "wHX2LTwH",
            "filename": "better-crafting-recipes-1.9.3.1-1.21-1.21.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/wHX2LTwH/better-crafting-recipes-1.9.3.1-1.21-1.21.1.zip",
            "size": 1264495,
            "primary": true,
            "sha1": "ba87761921bb8c550f3ca15e86e119eeecd3d7f7",
            "sha512": "3d4eaccd952597aea008175842ddd069699314a74b852a429b225ff92c840637a0c83f59c6286cf9c991a058cd459cc99d51d184635525e6c3d781033e4041a2",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.1"
          },
          {
            "versionId": "wHX2LTwH",
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/wHX2LTwH/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "sha1": "96d7abd5c928f07da3b3f482a75a864ef804a7ed",
            "sha512": "5e0d1fbd9ad6e76257a7d611566981fffcfd6e3fe83acaa662869b64ae370b6a116d85c0c4567fe810bae85b380409667008598feca00463804e50313f7b8e11",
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
        "downloads": 136,
        "files": [
          {
            "versionId": "K2XriPU1",
            "filename": "better-crafting-recipes-1.9.3.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/K2XriPU1/better-crafting-recipes-1.9.3.0.jar",
            "size": 1604338,
            "primary": true,
            "sha1": "2360ef8b144538b6f34f3414e5bd0e8b3ab1fab2",
            "sha512": "97c96483023aeb2bf425d9f78b801c188c55cc5594f31fdb0a5b6f5a9f591fdbe41362309b94291544c94a914f1bdeb7090287b196f8ff02c34cc341958b4565",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.3.0+mod"
          },
          {
            "versionId": "ToFymoLN",
            "filename": "better-crafting-recipes-1.9.3.0-1.13-1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/ToFymoLN/better-crafting-recipes-1.9.3.0-1.13-1.20.4.zip",
            "size": 1264518,
            "primary": true,
            "sha1": "e3268d766138bb56fb095c2f2ed774ccc086935a",
            "sha512": "2600532f0112f28cc70f83ef6d89b4092b98dd7ebbb72d595024700a53d04781e68bb1d69b37a408f5d1966155f2a438d348ec3e01c574792433ff8066978f73",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.3.0"
          },
          {
            "versionId": "ToFymoLN",
            "filename": "better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/ToFymoLN/better-crafting-recipes-i18n-1.1.1-for-better-crafting-recipes-1.9.3.zip",
            "size": 74882,
            "primary": false,
            "sha1": "96d7abd5c928f07da3b3f482a75a864ef804a7ed",
            "sha512": "5e0d1fbd9ad6e76257a7d611566981fffcfd6e3fe83acaa662869b64ae370b6a116d85c0c4567fe810bae85b380409667008598feca00463804e50313f7b8e11",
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
        "downloads": 1968,
        "files": [
          {
            "versionId": "OakS83gK",
            "filename": "better-crafting-recipes-1.9.2.3.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/OakS83gK/better-crafting-recipes-1.9.2.3.jar",
            "size": 1397537,
            "primary": true,
            "sha1": "f02fb4d9d7986efb6aefeb2f73027e9f8df60afe",
            "sha512": "9ce829489e8a588fa1a1ea061e82e94d9d02797bc6024d92bb2a8566914f852bbcb3e7c52146980ff58a76d76af2da05597df0c3c3b6b76a6011985f43954d4b",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.2.3+mod"
          },
          {
            "versionId": "d05sjQvD",
            "filename": "better-crafting-recipes-1.9.2.3-1.21.5~1.21.11.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/d05sjQvD/better-crafting-recipes-1.9.2.3-1.21.5~1.21.11.zip",
            "size": 1096691,
            "primary": true,
            "sha1": "171a9f8c6d8fe8627758a8ce7b4c24ccc7b719ad",
            "sha512": "607dea761ea7af3b4bcf1f34b0d5da9053564b6dd48626e9ea340ba6cd2d5ea554fe9bbb913ba04e3b9c58ce75a786dbbb6c167243c94dfdd1c7146d4a495137",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.3"
          },
          {
            "versionId": "d05sjQvD",
            "filename": "better-crafting-recipes-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/d05sjQvD/better-crafting-recipes-i18n.zip",
            "size": 72168,
            "primary": false,
            "sha1": "66b414fdea824dc61cea8d2fe4c6f92eb49a24cd",
            "sha512": "10fa7cb11ff0211c5d405ed7a6b45985ff5bd91a6a72440c2090f495273a6e0a0ceab0b7dfb306855226736864342b9955a814654f896b313f2323363f8d5bca",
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
            "versionId": "G2pzMQ7O",
            "filename": "better-crafting-recipes-1.9.2.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/G2pzMQ7O/better-crafting-recipes-1.9.2.2.jar",
            "size": 1396848,
            "primary": true,
            "sha1": "5fa35aa5e765aac378119abe27e2997cbed2e30c",
            "sha512": "a94673a0a6722753342317f9226daee6867163ac271f0701e3d9c8cb3e38d9abeb8897dde822f3b6d8bae7bb30d58b7126974bead92b2ed20cbb54bf8a0d0fa7",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.2.2+mod"
          },
          {
            "versionId": "rYE0b3wT",
            "filename": "better-crafting-recipes-1.9.2.2-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/rYE0b3wT/better-crafting-recipes-1.9.2.2-1.21.2~1.21.4.zip",
            "size": 1096620,
            "primary": true,
            "sha1": "5cf6c64ada8f897de78d9373424a6978688c221a",
            "sha512": "cf643e76772185c6d45e82d92396bff05a1a417ffde2a26209edbd9e69b988ca05d8d8f72422e5a71a3a2f6c50e08bf3f80b251ec87ca28559baf1de61011210",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.2"
          },
          {
            "versionId": "rYE0b3wT",
            "filename": "better-crafting-recipes-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/rYE0b3wT/better-crafting-recipes-i18n.zip",
            "size": 72168,
            "primary": false,
            "sha1": "66b414fdea824dc61cea8d2fe4c6f92eb49a24cd",
            "sha512": "10fa7cb11ff0211c5d405ed7a6b45985ff5bd91a6a72440c2090f495273a6e0a0ceab0b7dfb306855226736864342b9955a814654f896b313f2323363f8d5bca",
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
        "downloads": 1305,
        "files": [
          {
            "versionId": "892RacNJ",
            "filename": "better-crafting-recipes-1.9.2.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/892RacNJ/better-crafting-recipes-1.9.2.1.jar",
            "size": 1398989,
            "primary": true,
            "sha1": "b306bcffa22f69aecc1732640933f9378e6e2000",
            "sha512": "e0f0dbdd39c5a815e855f4293f06cfa4ba0d5f28ae9c1348d8d48de26de9620ce58b79961cb71d640686c6222e2fe4200849e9dcb9e057806c3c84a0f244d66a",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.2.1+mod"
          },
          {
            "versionId": "cL0UuBAJ",
            "filename": "better-crafting-recipes-1.9.2.1-1.21~1.21.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/cL0UuBAJ/better-crafting-recipes-1.9.2.1-1.21~1.21.1.zip",
            "size": 1096311,
            "primary": true,
            "sha1": "0950eeebdb8a7c8a9f48631d12eb8cea3b8f9d10",
            "sha512": "d3d7fea76f06f2dafa075321b576b85d2a75a2f2f31267fa9c797b5bb0b36ed928c65e61025d93f091a40fbf8f873908513a542099a85b9c67f15614ab73e033",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.1"
          },
          {
            "versionId": "cL0UuBAJ",
            "filename": "better-crafting-recipes-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/cL0UuBAJ/better-crafting-recipes-i18n.zip",
            "size": 72168,
            "primary": false,
            "sha1": "66b414fdea824dc61cea8d2fe4c6f92eb49a24cd",
            "sha512": "10fa7cb11ff0211c5d405ed7a6b45985ff5bd91a6a72440c2090f495273a6e0a0ceab0b7dfb306855226736864342b9955a814654f896b313f2323363f8d5bca",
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
        "downloads": 1895,
        "files": [
          {
            "versionId": "xoiG4Lje",
            "filename": "better-crafting-recipes-1.9.2.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/xoiG4Lje/better-crafting-recipes-1.9.2.0.jar",
            "size": 1404166,
            "primary": true,
            "sha1": "59c49c1d01c4c062a4e6e384988b2fd3f6ad1af8",
            "sha512": "b6adf11fb4d94f7138d39ab1e2d5bbe0906385bd66e6d4bf1146c01846702d8aa3f66348b13a9d6c96f3ce42ccf8cc42eba3c27c4820ed864deedb685c72beee",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.2.0+mod"
          },
          {
            "versionId": "PDprIFn1",
            "filename": "better-crafting-recipes-1.9.2.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/PDprIFn1/better-crafting-recipes-1.9.2.0-1.13~1.20.4.zip",
            "size": 1096873,
            "primary": true,
            "sha1": "17c6c7067179fcbed3b61ac5f6608e4d75b18d5c",
            "sha512": "1a68f0e6391b08f2dfb5d22cd7f45d1f7fad3ca42c0e9c6e7857afa6f3053e653f813031b1b54919f51f4992bfa071d15c60225a7b1d6b975bad000734efd6fe",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.2.0"
          },
          {
            "versionId": "PDprIFn1",
            "filename": "better-crafting-recipes-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/PDprIFn1/better-crafting-recipes-i18n.zip",
            "size": 72168,
            "primary": false,
            "sha1": "66b414fdea824dc61cea8d2fe4c6f92eb49a24cd",
            "sha512": "10fa7cb11ff0211c5d405ed7a6b45985ff5bd91a6a72440c2090f495273a6e0a0ceab0b7dfb306855226736864342b9955a814654f896b313f2323363f8d5bca",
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
            "versionId": "8Yu2qkXv",
            "filename": "better-crafting-recipes-1.9.1.4.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/8Yu2qkXv/better-crafting-recipes-1.9.1.4.jar",
            "size": 375519,
            "primary": true,
            "sha1": "b876e842c7ec9fac0f57984d11f1861854b8d91b",
            "sha512": "d3c236df088de13615822289194f90a1811245d3a42f5e200e02036eb3fdd9d34c5139adc3576c82c97c1e5da514ba5ba1617a9c4b1d5336aae997769f89c045",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.1.4+mod"
          },
          {
            "versionId": "1szYaMym",
            "filename": "better-crafting-recipes-1.9.1.4-1.21.9~1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/1szYaMym/better-crafting-recipes-1.9.1.4-1.21.9~1.21.10.zip",
            "size": 144045,
            "primary": true,
            "sha1": "f4a74b91ac129a275bef2a164dc66af15d9de647",
            "sha512": "f2cd8738b6283b69d06709fb0d6308191926d6dbaed5af8cfd76f5310df061a0096fc8e3ad765fac8ecd91375658118b7f0d26c0e5c5eb304c064eea8af723eb",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.4"
          },
          {
            "versionId": "1szYaMym",
            "filename": "better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/1szYaMym/better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "size": 82870,
            "primary": false,
            "sha1": "df3bc469692a6fe84c850f0e36c3d668f2f964eb",
            "sha512": "e184780c8986eaa093420cb115a840fd744dc8a643cc7917be1e9664fed0391fe7a875f31b87af2d1240e03d82e447b6fdace8212dadcf39d607af716af0bac4",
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
            "versionId": "VS5daqbw",
            "filename": "better-crafting-recipes-1.9.1.3.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/VS5daqbw/better-crafting-recipes-1.9.1.3.jar",
            "size": 1609267,
            "primary": true,
            "sha1": "af6513325c88335ad8369d09fbe62649a91ab7c7",
            "sha512": "19808ffabc47ad1d8259cf66795af4f0b52c3826e9ec76b5096b7c92e81b85141ddcf475071fd6ed1b4ac3c45ee7fc08a6588b6555c63656723f2be9d6b460d9",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.1.3+mod"
          },
          {
            "versionId": "5CrwWq6f",
            "filename": "better-crafting-recipes-1.9.1.3-1.21~1.21.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/5CrwWq6f/better-crafting-recipes-1.9.1.3-1.21~1.21.1.zip",
            "size": 1326644,
            "primary": true,
            "sha1": "e904801b6695a6f100e2c695867e4e9b64ee4f5c",
            "sha512": "030d3de0ad1671e6b1fe1b68b7f0d36fa8291b1d15305d26d94482dce4049d4123670e3195fd1c83f338aa2d98bd1527d4177be53e61f17c160f96835af44bab",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.3"
          },
          {
            "versionId": "5CrwWq6f",
            "filename": "better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/5CrwWq6f/better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "size": 82870,
            "primary": false,
            "sha1": "df3bc469692a6fe84c850f0e36c3d668f2f964eb",
            "sha512": "e184780c8986eaa093420cb115a840fd744dc8a643cc7917be1e9664fed0391fe7a875f31b87af2d1240e03d82e447b6fdace8212dadcf39d607af716af0bac4",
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
            "versionId": "ZefqHEh6",
            "filename": "better-crafting-recipes-1.9.1.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/ZefqHEh6/better-crafting-recipes-1.9.1.2.jar",
            "size": 375459,
            "primary": true,
            "sha1": "91d5564f6e901898425d0003686e78a3c622aff6",
            "sha512": "f37472d77d6aea4a7c1876867fc9a1e894ed87e362f425ac2267c33104ca4f9adc1a0bf49f29666e42b998f344eaa33e0152207d5c733d60624c0d4be4160738",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.1.2+mod"
          },
          {
            "versionId": "u4AFr71o",
            "filename": "better-crafting-recipes-1.9.1.2-1.21.5~1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/u4AFr71o/better-crafting-recipes-1.9.1.2-1.21.5~1.21.10.zip",
            "size": 143991,
            "primary": true,
            "sha1": "2e6a9a6456b4fff653d1af53f9638bbc11e4e068",
            "sha512": "1f208bb6cb778ab1feddf5e3a9555bfadfffd0e9916a094925aebae4a524a8efc8310c0f49717df54560818eeddc451d11a7fb56e7111fea1049d3554d371c58",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.2"
          },
          {
            "versionId": "u4AFr71o",
            "filename": "better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/u4AFr71o/better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "size": 82870,
            "primary": false,
            "sha1": "df3bc469692a6fe84c850f0e36c3d668f2f964eb",
            "sha512": "e184780c8986eaa093420cb115a840fd744dc8a643cc7917be1e9664fed0391fe7a875f31b87af2d1240e03d82e447b6fdace8212dadcf39d607af716af0bac4",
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
            "versionId": "Nw08d7DX",
            "filename": "better-crafting-recipes-1.9.1.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Nw08d7DX/better-crafting-recipes-1.9.1.1.jar",
            "size": 375419,
            "primary": true,
            "sha1": "583a81c1dd5b0e2f37b95228f88d652ddfd0aa1b",
            "sha512": "a76366638210d71d4210d83cb7214929d1aa73af6d7ba218859cea2e43e13d85025a98d60bf41fca87666f06e33e157f0209c2fa67edbb2faa5e55312c0a602c",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.1.1+mod"
          },
          {
            "versionId": "HixRI4rP",
            "filename": "better-crafting-recipes-1.9.1.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/HixRI4rP/better-crafting-recipes-1.9.1.1-1.21.2~1.21.4.zip",
            "size": 143986,
            "primary": true,
            "sha1": "1a86a6ff599d15722fef0f27a3bafb69f03d2606",
            "sha512": "d32d97f0a602cbf7853cdcdf48cfa79205caf9d37ccee1f00938921a82cfa84b88d6512cac525cff5cae20a7f6724171b86fa3669b941ed32ccc073b266b1473",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.1"
          },
          {
            "versionId": "HixRI4rP",
            "filename": "better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/HixRI4rP/better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "size": 82870,
            "primary": false,
            "sha1": "df3bc469692a6fe84c850f0e36c3d668f2f964eb",
            "sha512": "e184780c8986eaa093420cb115a840fd744dc8a643cc7917be1e9664fed0391fe7a875f31b87af2d1240e03d82e447b6fdace8212dadcf39d607af716af0bac4",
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
            "versionId": "I5BrILom",
            "filename": "better-crafting-recipes-1.9.1.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/I5BrILom/better-crafting-recipes-1.9.1.0.jar",
            "size": 382154,
            "primary": true,
            "sha1": "e2bf14b77e9e137e4ef7d6299072458b9e6eb324",
            "sha512": "3229e913b416694536f6c56d53bd1cc5ce379b4cbc03738f9c31ebcc8e55cbba4b262c1a163ddc1c190d7b9f2fd803c7274ca107958890e847157b817bbbf45e",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.1.0+mod"
          },
          {
            "versionId": "QGwvrNad",
            "filename": "better-crafting-recipes-1.9.1.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/QGwvrNad/better-crafting-recipes-1.9.1.0-1.13~1.20.4.zip",
            "size": 144670,
            "primary": true,
            "sha1": "9c9aed99289a7b7abc41194fe01053fcce2d47b4",
            "sha512": "fbc9c6d8b0608a332ee44cb70cc9cc30bcf0dec81b8a5c746a118a487510e2647a45a1d2a16e1e508b7b570a8110536dc05da79ed60b3a3a8c10a64acafc6ebd",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.1.0"
          },
          {
            "versionId": "QGwvrNad",
            "filename": "better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/QGwvrNad/better-crafting-recipes-i18n-1.1.0-for-better-crafting-recipes-1.9.1.zip",
            "size": 82870,
            "primary": false,
            "sha1": "df3bc469692a6fe84c850f0e36c3d668f2f964eb",
            "sha512": "e184780c8986eaa093420cb115a840fd744dc8a643cc7917be1e9664fed0391fe7a875f31b87af2d1240e03d82e447b6fdace8212dadcf39d607af716af0bac4",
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
            "versionId": "a4DAEtDS",
            "filename": "better-crafting-recipes-1.9.0.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/a4DAEtDS/better-crafting-recipes-1.9.0.2.jar",
            "size": 300422,
            "primary": true,
            "sha1": "bdccb913cdf6eb648e0a2781f1fd6f0a85c91b4e",
            "sha512": "55506ac3f332a742a94cf025396d64c398bf0cdc31a9b8cfd8d9b53c6da47c7931a8bc9e62b31e4ea86e5c1f4993f6d0664f9821a02a4160eb3bcd27dc177e84",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.0.2+mod"
          },
          {
            "versionId": "d50qX2KN",
            "filename": "better-crafting-recipes-1.9.0.2-1.21.5~1.21.8.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/d50qX2KN/better-crafting-recipes-1.9.0.2-1.21.5~1.21.8.zip",
            "size": 143943,
            "primary": true,
            "sha1": "70edca408b8c4156f3fc501be2444b20f1740c0b",
            "sha512": "ded21e95e4def6a742d128bd8f9c20d5e8720d3202dfd12ff51dede783cdcefb05c2aa48b65bba2f44c012d20498bb296d4fb6a87eb31507a82f27930776574c",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.0.2"
          },
          {
            "versionId": "d50qX2KN",
            "filename": "better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/d50qX2KN/better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "size": 23755,
            "primary": false,
            "sha1": "0ae7be3ec566202b3e2263320cd3d21414c50af7",
            "sha512": "d8cd68da38848269af6e182605a6f230099627a3a5e652e7c09652fa30140b30e7bad36d247086087242125355a83c494163a1203d4e40882d59eae0d98ec189",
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
            "versionId": "J7dnOcwA",
            "filename": "better-crafting-recipes-1.9.0.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/J7dnOcwA/better-crafting-recipes-1.9.0.1.jar",
            "size": 300431,
            "primary": true,
            "sha1": "d81f8678040f9b41302f300caa89d3407d29b4ca",
            "sha512": "178a1b952fef01d4fe318eb817af21f253499b8e37b13662898c5222db3a1174d5120e084a561296cbf65ac1094805d168978753f4e2d4c6c5988b35f9363384",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.0.1+mod"
          },
          {
            "versionId": "frdLDAOU",
            "filename": "better-crafting-recipes-1.9.0.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/frdLDAOU/better-crafting-recipes-1.9.0.1-1.21.2~1.21.4.zip",
            "size": 143958,
            "primary": true,
            "sha1": "e0f065be6d89bb6f7ffe5e589cc963a7c6fb92e4",
            "sha512": "95a4c6e4ae55554317b95c9e03f3e66af95c3e48a2d4ee789d877115e46c580571208e16b4a8879a21693f95014ca4253126c301c7981827e10af00b9145b7ea",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.0.1"
          },
          {
            "versionId": "frdLDAOU",
            "filename": "better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/frdLDAOU/better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "size": 23755,
            "primary": false,
            "sha1": "0ae7be3ec566202b3e2263320cd3d21414c50af7",
            "sha512": "d8cd68da38848269af6e182605a6f230099627a3a5e652e7c09652fa30140b30e7bad36d247086087242125355a83c494163a1203d4e40882d59eae0d98ec189",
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
            "versionId": "fCXqaKmf",
            "filename": "better-crafting-recipes-1.9.0.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/fCXqaKmf/better-crafting-recipes-1.9.0.0.jar",
            "size": 307167,
            "primary": true,
            "sha1": "d7e2571b96e994334a787649c0b361b0db240a0b",
            "sha512": "4bc416787e0ac5d25b41b7240fb731f77c40eafe42d22f74ef4314ebc98d20914b2867a0ce80b1041cffa52e85ab78c26184f0827411b830a149363fe61965cd",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.9.0.0+mod"
          },
          {
            "versionId": "uYGb8yxp",
            "filename": "better-crafting-recipes-1.9.0.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/uYGb8yxp/better-crafting-recipes-1.9.0.0-1.13~1.20.4.zip",
            "size": 144643,
            "primary": true,
            "sha1": "cc783be8fc9bb98704c4a83f48fdd157a8294d84",
            "sha512": "4a46088aae33dc65ac3b22470a0c98bf4e7cdb1d2c0cf7373fe341f54be9f752e046d974988321f02eb7c8f8923bfc5c16ff767b23e8f1a9c06261a62c12778e",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.9.0.0"
          },
          {
            "versionId": "uYGb8yxp",
            "filename": "better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/uYGb8yxp/better-crafting-recipes-i18n-1.0.1-for-better-crafting-recipe-1.9.0.zip",
            "size": 23755,
            "primary": false,
            "sha1": "0ae7be3ec566202b3e2263320cd3d21414c50af7",
            "sha512": "d8cd68da38848269af6e182605a6f230099627a3a5e652e7c09652fa30140b30e7bad36d247086087242125355a83c494163a1203d4e40882d59eae0d98ec189",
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
            "versionId": "YNPqDxzk",
            "filename": "whwdzg-s-recipe-1.8.9.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/YNPqDxzk/whwdzg-s-recipe-1.8.9.2.jar",
            "size": 350622,
            "primary": true,
            "sha1": "6790a31e88b718c3608a9a66ef78fe5db1304dce",
            "sha512": "69669c091e601623ae9c4e881eeb3216f1e1cfb9ac459b51f29453f29befa49194b52d038b58dc627b8a02a6981ace04674c7ddf7768f1f774053c6a9357a299",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.9.2+mod"
          },
          {
            "versionId": "QU7EUGhF",
            "filename": "whwdzg-s_recipe-1.8.9.2-1.21.5~1.21.7.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/QU7EUGhF/whwdzg-s_recipe-1.8.9.2-1.21.5~1.21.7.zip",
            "size": 135175,
            "primary": true,
            "sha1": "8ad84b990b4b4730002ece7868c90e968f7dcc15",
            "sha512": "12078fca1aad887b7bf36a0ceeb17fe0c67e7a74279956c0fbd6c6f9b4eecd8be73779fde9bbff2e9efb2c2d0eff04998848b098b5ccc34beea06d6d7b747f12",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.9.2"
          },
          {
            "versionId": "QU7EUGhF",
            "filename": "whwdzg-s_recipe-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/QU7EUGhF/whwdzg-s_recipe-i18n.zip",
            "size": 74179,
            "primary": false,
            "sha1": "fd938fa2ead9c96eecdb5ea7465f19bdea289db3",
            "sha512": "1f4cb65ef0baf68ffae461ef5768694a13744c1291ba3c1d5a7edb8e666e325ce069a22f473d55cbfbe429e8e80aae42d816d35e4edf84a57bee0ab88ceabd59",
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
            "versionId": "6CkkoLBA",
            "filename": "whwdzg-s-recipe-1.8.9.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/6CkkoLBA/whwdzg-s-recipe-1.8.9.1.jar",
            "size": 350659,
            "primary": true,
            "sha1": "c8e7121f034ebecb4012f5a7af8f20823206948c",
            "sha512": "ab5ffdf0a410439feec318413f3fdd2517ba3f52038e0442323dff0cbe2c9bc1c46eab40673de2bb052e265f9323182ed6a73461003ff57718bbd6623474cd18",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.9.1+mod"
          },
          {
            "versionId": "uPmEThNI",
            "filename": "whwdzg-s_recipe-1.8.9.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/uPmEThNI/whwdzg-s_recipe-1.8.9.1-1.21.2~1.21.4.zip",
            "size": 135194,
            "primary": true,
            "sha1": "acf66e53acd2ce9cf36c1868a597ac335bbb7eab",
            "sha512": "0130a42c453d4a90fd902dde09977ae9ac01e2b36ccea167198ef254f237bea6159ea3ec199ffc8d23e79bd18af1837f15ab18bcb101bd292c1c8407a36effbe",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.9.1"
          },
          {
            "versionId": "uPmEThNI",
            "filename": "whwdzg-s_recipe-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/uPmEThNI/whwdzg-s_recipe-i18n.zip",
            "size": 74179,
            "primary": false,
            "sha1": "fd938fa2ead9c96eecdb5ea7465f19bdea289db3",
            "sha512": "1f4cb65ef0baf68ffae461ef5768694a13744c1291ba3c1d5a7edb8e666e325ce069a22f473d55cbfbe429e8e80aae42d816d35e4edf84a57bee0ab88ceabd59",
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
            "versionId": "gyrIHR1K",
            "filename": "whwdzg-s-recipe-1.8.9.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/gyrIHR1K/whwdzg-s-recipe-1.8.9.0.jar",
            "size": 357244,
            "primary": true,
            "sha1": "8fa3cdc39c2279e941c8bab9b37b050a1f198e94",
            "sha512": "8546c52aa38e7e26568ec3b95cf8a49aa02d6ea58193f0c7f37f4368ebe849e027118ca5570b55394bf402fb926130bf74995b8d5fc91cce63e3e57e61fffb3b",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.9.0+mod"
          },
          {
            "versionId": "6rJodQUX",
            "filename": "whwdzg-s_recipe-1.8.9.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/6rJodQUX/whwdzg-s_recipe-1.8.9.0-1.13~1.20.4.zip",
            "size": 135877,
            "primary": true,
            "sha1": "f11fb436fd1f9449eea5648e115ed1f48cc72a7b",
            "sha512": "4c5442748c9091d69b513bb72d9175b2507f9f80b52d0415e647fe4d201e2058df30212ed69eccf619e147d9a99694ea9fb58f05b7f8b35d7ac44f454c68966d",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.8.9.0"
          },
          {
            "versionId": "6rJodQUX",
            "filename": "whwdzg-s_recipe-i18n.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/6rJodQUX/whwdzg-s_recipe-i18n.zip",
            "size": 74179,
            "primary": false,
            "sha1": "fd938fa2ead9c96eecdb5ea7465f19bdea289db3",
            "sha512": "1f4cb65ef0baf68ffae461ef5768694a13744c1291ba3c1d5a7edb8e666e325ce069a22f473d55cbfbe429e8e80aae42d816d35e4edf84a57bee0ab88ceabd59",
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
            "versionId": "XyyQaG9i",
            "filename": "whwdzg-s-recipe-1.8.8.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/XyyQaG9i/whwdzg-s-recipe-1.8.8.2.jar",
            "size": 2362756,
            "primary": true,
            "sha1": "1507d445fdf3eb5851be8d2415109e216740755f",
            "sha512": "c0d3d02a5d38869c52d8b26cf021aad036dfd91de85f84d2be69fa77ed017b723bbeae3e7fd2576d9a7e269cb6fe14ed192baf3a05e61cdfdeac90fd68090f25",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.8.2+mod"
          },
          {
            "versionId": "hT9HKB52",
            "filename": "whwdzg-s_recipe-1.8.8.2-1.21.5~1.21.7.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/hT9HKB52/whwdzg-s_recipe-1.8.8.2-1.21.5~1.21.7.zip",
            "size": 2161694,
            "primary": true,
            "sha1": "f27bbcc220fa249f64a371021c2c207cefed1543",
            "sha512": "84cbd55ca8db29955fcb2cfc14a6380daa829767f83be028cfbc07014770cf236be7cbb31e8c376a8d377924188104ee335bea28e6987957b1bb897d2f52a051",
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
            "versionId": "9o7CPhnn",
            "filename": "whwdzg-s-recipe-1.8.8.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/9o7CPhnn/whwdzg-s-recipe-1.8.8.1.jar",
            "size": 275239,
            "primary": true,
            "sha1": "1ba56374e71a6ea3d16568941171af771766ebab",
            "sha512": "f6205e32208782ef88bc2c12980446f97a9fa5b2e172994a598df2c562a47f8055ea8c8dd396bca16bc05d427cfad96aace08cb7244b2ca613f99100ef9fe5d7",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.8.1+mod"
          },
          {
            "versionId": "lnyWr4si",
            "filename": "whwdzg-s_recipe-1.8.8.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/lnyWr4si/whwdzg-s_recipe-1.8.8.1-1.21.2~1.21.4.zip",
            "size": 135194,
            "primary": true,
            "sha1": "34667450e02531e2c32bd5e7b12eb42c1f41b38d",
            "sha512": "e82c3c71edda8d5bd3d4140f0fe073aa8950b09510e567a0c13bef71f8fc78b391775d33aa64f1480c87a13df8038323542b5c723a3b8e943758530b3cc71eb9",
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
            "versionId": "fuELR2p8",
            "filename": "whwdzg-s-recipe-1.8.8.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/fuELR2p8/whwdzg-s-recipe-1.8.8.0.jar",
            "size": 281824,
            "primary": true,
            "sha1": "780529fa0ace9cc379197a44e928672c08ecdba9",
            "sha512": "6f59835d00b69d8e589935c405d2ac0fa8a6ab21608950b244a605b95bd61e14dd931294d93eb4cade3fb29d7f8a5112be30af3a5a1461a5b4cc25956c336c16",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.8.0+mod"
          },
          {
            "versionId": "Lbm8tvLF",
            "filename": "whwdzg-s_recipe-1.8.8.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Lbm8tvLF/whwdzg-s_recipe-1.8.8.0-1.13~1.20.4.zip",
            "size": 135877,
            "primary": true,
            "sha1": "19ff7b7b5a5302da07b4be7b666c417c5d9ea82e",
            "sha512": "386e32e6f080115a0c5053e8f4f5feb19c27601cf5c51fd29e4ad7c674a9d0be87d4818ef22d83787da74d4b203f9ad8614f3d61855c0d0cbd17102b9583161a",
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
            "versionId": "lA78TDB9",
            "filename": "whwdzg-s-recipe-1.8.7.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/lA78TDB9/whwdzg-s-recipe-1.8.7.2.jar",
            "size": 275163,
            "primary": true,
            "sha1": "5430579c5ae44512c12aef763f48a05f5b5ce015",
            "sha512": "f3c6d84bdbd81cb3fb19cf10e0b0ca8fa2b1506e4dc9bcf93a9f6f99ddd1885ee137c791e9018135422d578fb0abf4634c248973c2997c178f9301778e28de09",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.7.2+mod"
          },
          {
            "versionId": "1hF1z8OF",
            "filename": "whwdzg-s_recipe-1.8.7.2-1.21.5.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/1hF1z8OF/whwdzg-s_recipe-1.8.7.2-1.21.5.zip",
            "size": 135205,
            "primary": true,
            "sha1": "3aae877739a646be2764ca221030847f162f0264",
            "sha512": "b942f44a96f02c81556a795446539b9a8ff624ddb4b918650bc32a45129fef41be40b59276694bf7816a2248e748d6009d98f3bf8d2ca95d2e80e1e18351bf9f",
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
            "versionId": "i08FQH8b",
            "filename": "whwdzg-s-recipe-1.8.7.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/i08FQH8b/whwdzg-s-recipe-1.8.7.1.jar",
            "size": 275200,
            "primary": true,
            "sha1": "c9d0e0073c3bd20a46f71e85d7bd394cbdce204d",
            "sha512": "ddd95761507a0352e9de7fee8fe37b51bb00fa2027ccde8f39f06bbb293e705164e504cbb3ba40e89a4ca9112f473da5970f53cc08bf7bb04f24d5de8b962c7f",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.7.1+mod"
          },
          {
            "versionId": "u6fmTIMa",
            "filename": "whwdzg-s_recipe-1.8.7.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/u6fmTIMa/whwdzg-s_recipe-1.8.7.1-1.21.2~1.21.4.zip",
            "size": 135224,
            "primary": true,
            "sha1": "8bb8703bf321d5f4fdaef1967d4ba4591c3e0491",
            "sha512": "c4763740403e05694947b47950dda743d1b96d3a7beb47ed61f62a423ad1cfd52f16a986a6bc3c4709ef1e16f28413e877ae79835e930d32f6528349db6470fd",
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
            "versionId": "3pnLPbiB",
            "filename": "whwdzg-s-recipe-1.8.7.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/3pnLPbiB/whwdzg-s-recipe-1.8.7.0.jar",
            "size": 281785,
            "primary": true,
            "sha1": "fd54f0570e224e31862f35a18d3a0fd63cde4a38",
            "sha512": "373c220ac1ce43e412e7a466f90c41fa78924b692e47d2a31ee1c96dcd68c0a7e88cfbd6b5353d7434b57fe4198ac7a74d740a577817f0618707fe9409fdf5c8",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.7.0+mod"
          },
          {
            "versionId": "UEWmRrmt",
            "filename": "whwdzg-s_recipe-1.8.7.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/UEWmRrmt/whwdzg-s_recipe-1.8.7.0-1.13~1.20.4.zip",
            "size": 135901,
            "primary": true,
            "sha1": "3cbf528a9682e9627b0f4f75bcaa06fc748fdbca",
            "sha512": "76c3df025a4888c2c22e2d1251d7c4c454bdf8db179a3848eaf273b8bc7283b5dab06bcb5a9856debb121b190b5a4525f98af7602bbe7d43a52781d4a389c111",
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
            "versionId": "LRy2dv63",
            "filename": "whwdzg-s-recipe-1.8.6.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/LRy2dv63/whwdzg-s-recipe-1.8.6.2.jar",
            "size": 2262985,
            "primary": true,
            "sha1": "4d821f7165aba9fe45068416646a4483fd2d4358",
            "sha512": "77895293e81aac14990c45158bfa2493b043f47adb584eaf9ba96e45f02b40b7505da169c4e3713e937bb89d29d10157aa2e00247657c3e1fd3b5a6c54c3ff48",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.6.2+mod"
          },
          {
            "versionId": "BSwX8n7W",
            "filename": "whwdzg-s_recipe-1.8.6.2-1.21.5.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/BSwX8n7W/whwdzg-s_recipe-1.8.6.2-1.21.5.zip",
            "size": 2061900,
            "primary": true,
            "sha1": "dac4bf75a89ec5b890433c32c34884732d1ada7e",
            "sha512": "61195721bca432757afaecf83114e5480b86e88d531e7bba4462879cd43c266ef98072c319c9a818f1f04a632fe7177411ee16fd3519c8f6adb8b4d532ee5c36",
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
            "versionId": "aYR9UO4e",
            "filename": "whwdzg-s-recipe-1.8.6.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/aYR9UO4e/whwdzg-s-recipe-1.8.6.1.jar",
            "size": 2262837,
            "primary": true,
            "sha1": "f4a00e2aa1d03251c2b3070a01bb02f283221ab4",
            "sha512": "f6f84458bb99e89e40244e40ffbaa5783c157e05598021a38c59dad0614636abb3a129a94b78368fcc8bc1cf5eab78397abdc98ef00cd92362bfb3cf5c77d6b6",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.6.1+mod"
          },
          {
            "versionId": "FqEf9xbT",
            "filename": "whwdzg-s_recipe-1.8.6.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/FqEf9xbT/whwdzg-s_recipe-1.8.6.1-1.21.2~1.21.4.zip",
            "size": 2061896,
            "primary": true,
            "sha1": "b2e1dd994363960f55eb8c1b11d32fef7584bbd1",
            "sha512": "8bdcd80b6900b05503378a69d154769898df7bc9dde6feebc6fe659465cddc924784516d29801d7823fbc0ec543a9a74e34e8f19fbb8e7be81eb74e5a2a63b43",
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
            "versionId": "cXax4zdn",
            "filename": "whwdzg-s-recipe-1.8.6.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/cXax4zdn/whwdzg-s-recipe-1.8.6.0.jar",
            "size": 2269608,
            "primary": true,
            "sha1": "73cdf8751914288ff63e70cfb1af8a03dd038bca",
            "sha512": "0126e7517b422ba70d3f924283b7d0076c4936837e2f9adce82dcfe9d1af9cefa7a08b55a29d98c5a70a766179fcaabf58943198627ab64c5b028fdeb4adc4ff",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.6.0+mod"
          },
          {
            "versionId": "orSZZzO4",
            "filename": "whwdzg-s_recipe-1.8.6.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/orSZZzO4/whwdzg-s_recipe-1.8.6.0-1.13~1.20.4.zip",
            "size": 2063178,
            "primary": true,
            "sha1": "3daf9a83a65df7799f653f5e6a00bf237a1d6f41",
            "sha512": "725f8759697fb6af2b524a077f640cfbc4dbefb1407bf43422b127233a7993fbf56cd34f5c3fda446c4ccbfe67a4e47617c6e5b36f961d302c99a62da4ba6c17",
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
            "versionId": "3TbPnoNG",
            "filename": "whwdzg-s-recipe-1.8.5.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/3TbPnoNG/whwdzg-s-recipe-1.8.5.2.jar",
            "size": 2223141,
            "primary": true,
            "sha1": "a6f9f1e2bc6e3c91980f102d0c3a2ecb091e5859",
            "sha512": "e9c5e7fea58d57912c668c8186dda53f1b2ad99727f0a7d262cc25c6fd5f65b6aefb675cf8565f4a3dbc849a69312d46dc5d94f3af285964d4d0d844e7048c86",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.5.2+mod"
          },
          {
            "versionId": "azJuhj7p",
            "filename": "whwdzg-s_recipe-1.8.5.2-1.21.5.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/azJuhj7p/whwdzg-s_recipe-1.8.5.2-1.21.5.zip",
            "size": 2028042,
            "primary": true,
            "sha1": "b98ace96783f1ae851695b8d776e746b9644ae6a",
            "sha512": "b7cfb4606bfa62737358ebc0c4de994a0d63c642515da833aa70391f83b22d69fbb19f2bc1ac3646fc6f45d888e08be25f4d998388b2f5949ece9d84e5a6fb10",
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
            "versionId": "9GIElVx3",
            "filename": "whwdzg-s-recipe-1.8.5.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/9GIElVx3/whwdzg-s-recipe-1.8.5.1.jar",
            "size": 2223333,
            "primary": true,
            "sha1": "bb5a658ae82352330fa19e0f74190ba28b9655d8",
            "sha512": "5044e5f6640486bb4a29ad1067a9d2ed9765e0c2676c1fb2d876bc8d0a2575a02e31864481b6bf0db142f1b1e1f7fc1f5915ea9212584700f11e9c2d8d4003ed",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.5.1+mod"
          },
          {
            "versionId": "QB4D8SGa",
            "filename": "whwdzg-s_recipe-1.8.5.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/QB4D8SGa/whwdzg-s_recipe-1.8.5.1-1.21.2~1.21.4.zip",
            "size": 2028068,
            "primary": true,
            "sha1": "25dcb0d9e0f85caf7c962802bfc49d8778e05386",
            "sha512": "5f471523911e108dd3fd6dcffc6e4ff2d1471967cd1ec691e2e7ebedbd4f83754c7faa452015609ccf4352d737528735a1776132c72e5885404e8ba903f6fc80",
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
            "versionId": "7ZuM2NEM",
            "filename": "whwdzg-s-recipe-1.8.5.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/7ZuM2NEM/whwdzg-s-recipe-1.8.5.0.jar",
            "size": 2230423,
            "primary": true,
            "sha1": "2ff3ae24796b8486ae8848758fc90e3bf3debd4b",
            "sha512": "ed4ff426c9b4f27653e5934cb4be110c5903da3d1614aa0e2bf3f2f497167b2778e8152c8ba41d028af5ebdb6a9e099cc07c0a6dd9c10436e2ce8e2175178716",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.5.0+mod"
          },
          {
            "versionId": "xSAPoP28",
            "filename": "whwdzg-s_recipe-1.8.5.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/xSAPoP28/whwdzg-s_recipe-1.8.5.0-1.13~1.20.4.zip",
            "size": 2028421,
            "primary": true,
            "sha1": "465370049c3c86066317ec8d33167ee972d30324",
            "sha512": "8dad4f5c83008773a4e5004746158c1746ebda71f0c619a6bf6a4d3499037bf9b83d281cc3f842c50ca72b9c17dbfdb7b0674de5405ecbb188fd28c569161bc6",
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
            "versionId": "NbUlTYPe",
            "filename": "whwdzg-s-recipe-1.8.4.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/NbUlTYPe/whwdzg-s-recipe-1.8.4.1.jar",
            "size": 269163,
            "primary": true,
            "sha1": "794e895701a3672127df1244c56319ffdffa917b",
            "sha512": "17f10b2583b0454ea9b2b6d71983c14b848833ea0959f71efa465e3aef8a6b42c9e4f78c3f65dfc4bca9f5ab141eab35b9f313902863633721f0cb24bb1239e8",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.4.1+mod"
          },
          {
            "versionId": "RmOg2lRY",
            "filename": "whwdzg-s_recipe-1.8.4.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/RmOg2lRY/whwdzg-s_recipe-1.8.4.1.zip",
            "size": 132204,
            "primary": true,
            "sha1": "48999843268b9b3bc98375b9929cfbd7fa8b7e3b",
            "sha512": "24eba827fe3220b4a27db647eab7c855e71379a12c9fa2aa7c1a37c5a8a4b667015ab1c5e22f9851d0de35a36adefb270ef980b104790adfb8570d0a956afbbd",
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
            "versionId": "dNHUQme7",
            "filename": "whwdzg-s-recipe-1.8.4.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/dNHUQme7/whwdzg-s-recipe-1.8.4.0.jar",
            "size": 275720,
            "primary": true,
            "sha1": "a6cc675f967d622bfeb9c1c4b9d3d2e14449e35d",
            "sha512": "53212d10c57aec5dd9e31911887911bc238dbbf45fc0d1a2d8ceb0be92455303e1299416b772517de2c8e89a5106ca36d2bcbbd672f09e7c11b71c76e352af43",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.4.0+mod"
          },
          {
            "versionId": "LhF7xlFk",
            "filename": "whwdzg-s_recipe-1.8.4.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/LhF7xlFk/whwdzg-s_recipe-1.8.4.0.zip",
            "size": 132865,
            "primary": true,
            "sha1": "163fb5db85a2539983a19e5cf0c0d6c4688b73aa",
            "sha512": "9a5f32a0f4c7fe7b4a6de86a246692ef84d21636034ad1375ad78d86e686b96a559b73e86120c593b44aa55ee85e73a180d690e864162a90bb8db9b806a05c86",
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
            "versionId": "cJFMQm3t",
            "filename": "whwdzg-s-recipe-1.8.3.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/cJFMQm3t/whwdzg-s-recipe-1.8.3.1.jar",
            "size": 267217,
            "primary": true,
            "sha1": "7915cae925a30886872eb2e767d9759e2db39c24",
            "sha512": "7a1e5a4bc4566692a8fc258812c466519a1874feee2e8746f2985027c8dd2d6121a7e013b0d4245d178f5de99612f819f033ee711e60461630b298e7cffa146f",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.3.1+mod"
          },
          {
            "versionId": "PFXLUNiK",
            "filename": "whwdzg-s_recipe-1.8.3.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/PFXLUNiK/whwdzg-s_recipe-1.8.3.1.zip",
            "size": 130955,
            "primary": true,
            "sha1": "3f06c55d3298aefa895eb11070ed6641f877e58f",
            "sha512": "6b3ac391149531e094358ead88bed4101a27f2b22a5818bca71a329fdf2d3e670030bdba84306d0da1f675df5d42d7269961fe08ef6bc5d4d2cdb032483af595",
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
            "versionId": "ccvh2xrr",
            "filename": "whwdzg-s-recipe-1.8.3.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/ccvh2xrr/whwdzg-s-recipe-1.8.3.0.jar",
            "size": 273779,
            "primary": true,
            "sha1": "09bf999eb9ecefe8fe53e7ef64b3c0dca0bd96f0",
            "sha512": "f8558cd295376a6513e344dc4d47d465e45093fea1308f65f95f8601881f4e26bb5c5c0defcfcd04a629a90b14272e1529a346070da3264cc3a6c37902888525",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.3.0+mod"
          },
          {
            "versionId": "8b4EvyZd",
            "filename": "whwdzg-s_recipe-1.8.3.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/8b4EvyZd/whwdzg-s_recipe-1.8.3.0.zip",
            "size": 131617,
            "primary": true,
            "sha1": "b84605db5a18694f0e37b8228e89db3eb0497ac7",
            "sha512": "512c52a3eae74f73f87ac9dfdc7a005624eb1e290a1043281c380336a2cdddf1555b1065289f18095ad57cc731c5f5348ddd1615bf13ab7955fb04c8c56bd0f2",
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
            "versionId": "kbE4LONQ",
            "filename": "whwdzg-s-recipe-1.8.2.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/kbE4LONQ/whwdzg-s-recipe-1.8.2.1.jar",
            "size": 2160377,
            "primary": true,
            "sha1": "74c5e7c7e793f3f3c02791e54d96cc4878519a47",
            "sha512": "49c1b3ed9514f4ea6d7a86b9053254acfe8b83e909bb72a123e0423edd3a93920e391007a0c14593214df19f16fcd9d1fef8a9f4547dc3963f7fb26da7f39153",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.2.1+mod"
          },
          {
            "versionId": "EivDdWyk",
            "filename": "whwdzg-s_recipe-1.8.2.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/EivDdWyk/whwdzg-s_recipe-1.8.2.1.zip",
            "size": 1969519,
            "primary": true,
            "sha1": "fb869dd184679a0a5dc557a1398af0fff6a48e52",
            "sha512": "111e0d2ea11d98920b54a4e6bbde363ef28d7c977d25b6af5ecc23e96afe68a9a539541a62ccaa85e791f89d00b13d1ea708674f7cd3ab122c4d878f3a552c41",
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
            "versionId": "wKXksy8I",
            "filename": "whwdzg-s-recipe-1.8.2.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/wKXksy8I/whwdzg-s-recipe-1.8.2.0.jar",
            "size": 2171792,
            "primary": true,
            "sha1": "34161fccaf436ae2d873c3e30902bc5216a7e618",
            "sha512": "b2e67b8bd0e255271b1a848569bfce458858f8b7aa818baa01d2be08fbbc0667e1bf24ef4dec0c29a93f086959b6551c7498bf9cbc5508acfdda6e0db89ba100",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.2.0+mod"
          },
          {
            "versionId": "laHSwCTq",
            "filename": "whwdzg-s_recipe-1.8.2.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/laHSwCTq/whwdzg-s_recipe-1.8.2.0.zip",
            "size": 1971768,
            "primary": true,
            "sha1": "f5d45b8ffdf61dd73561b05f18cfe9b93c09e8c5",
            "sha512": "96c574149e83f084e92cd8468428a20058b2f9073c03ae2396c32a02426093e4c16d91339eedb62b2bbc8eaef2c72c4851317ca2a2aacc8c2302c820bca2d128",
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
            "versionId": "zPQOdKCL",
            "filename": "whwdzg-s-recipe-1.8.1.0(fix).jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/zPQOdKCL/whwdzg-s-recipe-1.8.1.0%28fix%29.jar",
            "size": 2083004,
            "primary": true,
            "sha1": "a6cffb5b8a67d5f34521657cebe199559962e2a9",
            "sha512": "66486812670679b29c5a7239c6dc0c4fed21eaf59556a73aa09a6be80cb9a3d7405546fac05d81b0b7a51b318b9c45a46bd7620d4ddb1a09bc142208e982415a",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.1.0(fix)+mod"
          },
          {
            "versionId": "wKsEknl5",
            "filename": "whwdzg-s_recipe-1.8.1.0(fix)-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/wKsEknl5/whwdzg-s_recipe-1.8.1.0%28fix%29-1.13~1.20.4.zip",
            "size": 1883753,
            "primary": true,
            "sha1": "880db45870c698162745b360d8ac67236af218ec",
            "sha512": "54b3b07c7b195b7e1b0ba028e40b067f8c489b01ccc5fc59e65318096895bc504b5a037850674193c9ed90231cce8453f22c4ab3e3b787c04c3cbe54c06637f1",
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
            "versionId": "BHBjoimy",
            "filename": "whwdzg-s-recipe-1.8.1.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/BHBjoimy/whwdzg-s-recipe-1.8.1.1.jar",
            "size": 275079,
            "primary": true,
            "sha1": "d80e25fb8ee1821e3c0705bc5a7d3e968d072ebc",
            "sha512": "1fcb65160d0b21625845b615b7fa504de7b64d9af89364083f220854ace8c4f7bf0e429fc5da3ef006085313a092fa91cb5fe9271e6b26b567dde6475efdf198",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.1.1+mod"
          },
          {
            "versionId": "kAB3u9g5",
            "filename": "whwdzg-s_recipe-1.8.1.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/kAB3u9g5/whwdzg-s_recipe-1.8.1.1-1.21.2~1.21.4.zip",
            "size": 135086,
            "primary": true,
            "sha1": "9cbbf07fb252f393b2eb03771e77ad9e9e44037e",
            "sha512": "9377009f2da895c3286948b04cfea2828c87f4e981f758fd6602500579093af0fdfe7b52d5083229bf8f3eb9e3fdabe773a5b9c076439b19cdf108c3d7a303b6",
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
            "versionId": "iQtYXWwR",
            "filename": "whwdzg-s-recipe-1.8.0.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/iQtYXWwR/whwdzg-s-recipe-1.8.0.1.jar",
            "size": 335645,
            "primary": true,
            "sha1": "846d65842dec016ffd057fc0649e6cb37fcb1e07",
            "sha512": "e9116409eb9505249026515a470832769ac7b5e43711f3c6ad2283e79a1ddd284a70d9331ef146fb430da378f7ea5c95b4a603a70e189030287b0a9d4c20976c",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.0.1+mod"
          },
          {
            "versionId": "9IKtpipN",
            "filename": "whwdzg-s_recipe-1.8.0.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/9IKtpipN/whwdzg-s_recipe-1.8.0.1-1.21.2~1.21.4.zip",
            "size": 163889,
            "primary": true,
            "sha1": "26103663f6230b314b125b2d3ee059d1b8f0a652",
            "sha512": "d34d1d072a796476feb465d92c453ae3a7c34e97c70c23024fca2fdd6ccc19d86f9712cd740bd0fb46ea63d614831f092ecfee2aa39599efddca3085d6c8471c",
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
            "versionId": "G2qf1m7s",
            "filename": "whwdzg-s-recipe-1.8.0.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/G2qf1m7s/whwdzg-s-recipe-1.8.0.0.jar",
            "size": 338773,
            "primary": true,
            "sha1": "233b91470e4db5b95bd37564e549c864c3d2c031",
            "sha512": "85b80db5522ad5c6c3265821955b7500e8812ee0a88b75332000d084d77c704def6db2596c0763e95fe91210cbe82a7e59e43ac05f8e4cc677430d54f303815e",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.8.0.0+mod"
          },
          {
            "versionId": "fBuO6EwR",
            "filename": "whwdzg-s_recipe-1.8.0.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/fBuO6EwR/whwdzg-s_recipe-1.8.0.0-1.13~1.20.4.zip",
            "size": 164521,
            "primary": true,
            "sha1": "0a7d58fc84b9662ce883d146da3585623f2cc21e",
            "sha512": "60ae8a6ad0c7b851870520468011ec43f825ef98cafb14e0cf3b2da1b988c2d4b9020e67ce47a081539f22d8f79c8497ad737cbb53ba86a36dbbd7337015c677",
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
            "versionId": "GiceBInv",
            "filename": "whwdzg-s-recipe-1.7.4.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/GiceBInv/whwdzg-s-recipe-1.7.4.1.jar",
            "size": 262569,
            "primary": true,
            "sha1": "b9121b7d3fa82512a32d7fe692f26869096a846b",
            "sha512": "7a4eafedf4c8bbd6d71acf1d183699ac89c20c4c27abb4f5981ae03bc9f929ef521f359a28909b5040291e0a32147937190fc776c68d6a1a71998e4be90c40e8",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.4.1+mod"
          },
          {
            "versionId": "o3wudD43",
            "filename": "whwdzg-s_recipe-1.7.4.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/o3wudD43/whwdzg-s_recipe-1.7.4.1-1.21.2~1.21.4.zip",
            "size": 130045,
            "primary": true,
            "sha1": "a8bd444bc557c50ce25b377bd3fcdb67062d5f32",
            "sha512": "31140dba1f78eae4c2f2b638a084256cf41a0b29f0a058fc2374bd871731027777dd546bf067a1e73e097da7f4e66a82df492d678147997524dc335287abfe6e",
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
            "versionId": "Ml4rzGQ1",
            "filename": "whwdzg-s-recipe-1.7.4.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Ml4rzGQ1/whwdzg-s-recipe-1.7.4.0.jar",
            "size": 264831,
            "primary": true,
            "sha1": "63f1cd193012158c4929d2a64166a5cdba0fcc44",
            "sha512": "0343c35a35113b2593996f963ee227b56a5bc5b598acd7047600d852a2bfbf3a1a1666ff25a82392e897285bdcf618752b1784a5556122a39e97cb407b5c7c0a",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.4.0+mod"
          },
          {
            "versionId": "GabhB9p6",
            "filename": "whwdzg-s_recipe-1.7.4.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/GabhB9p6/whwdzg-s_recipe-1.7.4.0-1.13~1.20.4.zip",
            "size": 130326,
            "primary": true,
            "sha1": "12c40287d32d6a05b73ff8492bb122e111710132",
            "sha512": "daa50a6fca417abdf98c66e431f78fa7aaca4becce95aabbe16fcec42cbb9ec2bcab511e7f872add6cef0c7c215f3f88d443d39cfae7b1b2f1751df417fb1c58",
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
            "versionId": "zS1kjIeR",
            "filename": "whwdzg-s-recipe-1.7.3.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/zS1kjIeR/whwdzg-s-recipe-1.7.3.1.jar",
            "size": 1655747,
            "primary": true,
            "sha1": "058a95081ca36feeb3aaa62040bab9e5ae9b49e2",
            "sha512": "66c58d19f2d90878ff325931a9b89fac518dbbaee447fc4e3522f40b39690b164dfcc386b93ab3c3fec4dbd1015b87901366a4b3b5c56238ca892b52686c9e3a",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.3.1+mod"
          },
          {
            "versionId": "2Lz26S7z",
            "filename": "whwdzg-s_recipe-1.7.3.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/2Lz26S7z/whwdzg-s_recipe-1.7.3.1-1.21.2~1.21.4.zip",
            "size": 1472491,
            "primary": true,
            "sha1": "48df1862b80d31f7825dfc2d869261c3b6969b3b",
            "sha512": "93cde0d45e3224fcccfa2076409c626129ef9b6de4ac774a3747161d693dec9fc144a5184cc725c45753da47f4d59b87fdb302695678b380fdef4836edbe986f",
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
            "versionId": "jXYJ4ZNW",
            "filename": "whwdzg-s-recipe-1.7.3.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/jXYJ4ZNW/whwdzg-s-recipe-1.7.3.0.jar",
            "size": 259337,
            "primary": true,
            "sha1": "edbc0b672ce689fdac1f055cfe0d44d70ed130a3",
            "sha512": "14edb03ed4b916905d087cc52b48473c214858fd26957e16e7d374252a0d6bb63773bbc68f050820c31a12b3df51fd6f286857560f78c99323c64f530987c33a",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.3.0+mod"
          },
          {
            "versionId": "p3ym3QJE",
            "filename": "whwdzg-s_recipe-1.7.3.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/p3ym3QJE/whwdzg-s_recipe-1.7.3.0-1.13~1.20.4.zip",
            "size": 127594,
            "primary": true,
            "sha1": "9b57ddc19aa2003feff899255148cef1fb33702b",
            "sha512": "9a71060cce42089e104c806434bf9ad593af764c1cb45826fadcf1042a5617a49870b2353c0b4eeca230ca5bce74cf60a46afd98c35bc65ce86eea0e0f34ce9e",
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
            "versionId": "F08KFibA",
            "filename": "whwdzg-s-recipe-1.7.2.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/F08KFibA/whwdzg-s-recipe-1.7.2.1.jar",
            "size": 1590198,
            "primary": true,
            "sha1": "d56db90ba4c887fe048ca0dcb87903d6a0d6c3ef",
            "sha512": "4c53d5639b72e4be3372baff5f992f063df4d875be581c9e0061f641793977043ff36c7d79722a4d8a47f08323cd913c52173bc24a584d695740b5bc13543622",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.2.1+mod"
          },
          {
            "versionId": "692jjjkx",
            "filename": "whwdzg-s_recipe-1.7.2.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/692jjjkx/whwdzg-s_recipe-1.7.2.1-1.21~1.21.4.zip",
            "size": 1413805,
            "primary": true,
            "sha1": "c5377642d28f4c9e257f0bb27478232233c85284",
            "sha512": "4091b9cb9400c700f861a55dbfd4befbd3030b0bdb88cbbc58e19e2fb6f77767ea1bd567983854f163374f11145be9cc17c035d1aa0ecb7c3c4bd1675db7c39c",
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
            "versionId": "Gz1gE3wP",
            "filename": "whwdzg-s-recipe-1.7.2.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Gz1gE3wP/whwdzg-s-recipe-1.7.2.0.jar",
            "size": 1591734,
            "primary": true,
            "sha1": "571cd0b9467cee2151bb6c49c2554fa7c90ddb44",
            "sha512": "169b9de77a9a26acc2ad67b8d6be2915f0305c26c83e731a0ffec7c8b650d33fa587ab81207cc2344e8dd938ae10988d40639004ffb9493ba87e5bf64d04183e",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.2.0+mod"
          },
          {
            "versionId": "9pSRO8tw",
            "filename": "whwdzg-s_recipe-1.7.2.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/9pSRO8tw/whwdzg-s_recipe-1.7.2.0-1.13~1.20.4.zip",
            "size": 1414455,
            "primary": true,
            "sha1": "838552ade530712f09e91f949986b257b5ea8ad3",
            "sha512": "6daec7e75c2c930e52dfe891cc2166712a4fbfbff81209ef31b347ea76d0cbf416248aa80e42d039d51e771c6de1d6924a6095141fcbb3724f74d5371434e880",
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
            "versionId": "JB7irEFK",
            "filename": "whwdzg-s-recipe-1.7.1.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/JB7irEFK/whwdzg-s-recipe-1.7.1.1.jar",
            "size": 245006,
            "primary": true,
            "sha1": "ff81cfe0b53849277edf747093162ffae9e6b727",
            "sha512": "5dd87bb60b9498893453fd3038a4a406eec13bf0758c84d9fc5a76f194012089436429246e950365d8fedc950aa2a8c5b3894886497a1ac849c3c28228a7fa27",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.1.1+mod"
          },
          {
            "versionId": "gY7DwrqJ",
            "filename": "whwdzg-s_recipe-1.7.1.1-1.21.2~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/gY7DwrqJ/whwdzg-s_recipe-1.7.1.1-1.21.2~1.21.4.zip",
            "size": 120904,
            "primary": true,
            "sha1": "37ee56bb2ab71cfdfbd189a835ddcc9353cbd9f3",
            "sha512": "1da573ce95226b0af4808d338634fb0ca5a34bbe1a530a8b1535466ec2a93e4430007192258e160febe0df71146eb421f23ac6d5d3ff302a6432beb580ee6d2b",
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
            "versionId": "K3oGrTja",
            "filename": "whwdzg-s-recipe-1.7.1.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/K3oGrTja/whwdzg-s-recipe-1.7.1.0.jar",
            "size": 247058,
            "primary": true,
            "sha1": "83425c6770322cfa3da9407d4a80d86caa7804be",
            "sha512": "874dc4e1abde63b4fa4048f482ed0e49c53155d177bf5ca6f69d475d8d678a3e8970e45aedf3c96db1436cfbf0acecc1533c6861c4e34f4b3e59ef76027a616d",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.1.0+mod"
          },
          {
            "versionId": "tbp2tSgy",
            "filename": "whwdzg-s_recipe-1.7.1.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/tbp2tSgy/whwdzg-s_recipe-1.7.1.0-1.13~1.20.4.zip",
            "size": 121123,
            "primary": true,
            "sha1": "7bb837a43cef51a1388feec12d753ca7a4e97870",
            "sha512": "80e59a5ce1262f1d98393002da323ad46b2be5be60e42b59c3dbfe84203f62520331dec078aa95d9366cb0a4c5bcbceaf1bf016ca95a6a3f981a3857aa6b9a32",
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
            "versionId": "Cb6btGux",
            "filename": "whwdzg-s-recipe-1.7.0.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Cb6btGux/whwdzg-s-recipe-1.7.0.0.jar",
            "size": 1536800,
            "primary": true,
            "sha1": "4d5f169ea9db64711214a3b5f66cdd95723f532d",
            "sha512": "9adfe9059c286e167d5153d935135f7d892384ad387844975c43a02c8bec972a000e67b118c934d770e0da209281f53919ea50c9eed3516d8dfa60756c143cab",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.0.0+mod"
          },
          {
            "versionId": "BapcAD2o",
            "filename": "whwdzg-s_recipe-1.7.0.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/BapcAD2o/whwdzg-s_recipe-1.7.0.0.zip",
            "size": 1365144,
            "primary": true,
            "sha1": "0906c1363b83323097492e89c63b6d128758b685",
            "sha512": "bf57f9f3f85e96d2efb8f2167b66611e07bade81cab6758350c258ef924355d3061d43b3db3c723d49dcae768de0d7fa76530f43cf6c0afebeaf1cc683053bc0",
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
            "versionId": "HqQqbiWQ",
            "filename": "whwdzg-s-recipe-1.7.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/HqQqbiWQ/whwdzg-s-recipe-1.7.0.jar",
            "size": 1427285,
            "primary": true,
            "sha1": "94e55bbcc79d182271cc785b56bae4c39f683d1e",
            "sha512": "8835ca98ab83e07f51262884832e2607c505c49b85c721f7dc8d19f7832891231805a28ab594aaaadbaea5ade7bb5a7321f14834cab3590df94dac2f90c050a6",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.7.0.1+mod"
          },
          {
            "versionId": "gaXNJDcM",
            "filename": "whwdzg-s_recipe-1.7.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/gaXNJDcM/whwdzg-s_recipe-1.7.0.zip",
            "size": 1256282,
            "primary": true,
            "sha1": "f040ae7ad049e5af221e50c089a6bb48fca40663",
            "sha512": "985cca9443bbb6bb55a886ee24f8f9a327225a0b3f5181aef2909561517f9476f1f11c8806fac80ff2cd9170dd2c84b1d4af46f8fb0675574ba6e4a8f57bb652",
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
            "versionId": "gNxqVuhV",
            "filename": "whwdzg-s-recipe-1.6.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/gNxqVuhV/whwdzg-s-recipe-1.6.1.jar",
            "size": 1374304,
            "primary": true,
            "sha1": "e494ce901584e9c41ffe9944568a7b21926fb568",
            "sha512": "ed88885c0453c52d033e5f47844819b60702e0b62940de7f65c5d6d4ea3261537f4491e6c164d635314963bb1602d0f86ef0f468931e8bd744aefa88ea02f7fc",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.6.1+mod"
          },
          {
            "versionId": "b8vTAbYu",
            "filename": "whwdzg-s_recipe-1.6.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/b8vTAbYu/whwdzg-s_recipe-1.6.1.zip",
            "size": 1199860,
            "primary": true,
            "sha1": "aec4107c90e4c3b94ea09bcdaac8dd9266fc5dea",
            "sha512": "a0bab26fd6d60006cabd3f087b4e06732da6fdaa87b0866824021702628fc2695e0fa489a403a2a29d5bb48552c8c66e04de299f02d4c9d5f54ef76eae89a184",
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
            "versionId": "X1s2esDE",
            "filename": "whwdzg-s-recipe-1.4.5.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/X1s2esDE/whwdzg-s-recipe-1.4.5.jar",
            "size": 512233,
            "primary": true,
            "sha1": "38ca9252eec710ec18414d002e0433f76b7ea0bd",
            "sha512": "fec2d821c851afea8469ce52b03807f663cfdc2ed34452130bed053985873fd22803d9bb41fc712e8c18dc54487915e145733ec6ba32c522ea7543e195905d06",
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
            "versionId": "xx0tlHCj",
            "filename": "whwdzg-s-recipe-1.6.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/xx0tlHCj/whwdzg-s-recipe-1.6.0.jar",
            "size": 1340121,
            "primary": true,
            "sha1": "61368572ae1071adceec5199cedf8bd2444fd1d2",
            "sha512": "146ebf971f7245f515317bf0f76fbb60f87642aaea9c1193a19073ff98de0f82df996dc07d95e004d32670bf348ec1961ad9216ada0864b4cb8f4133dcf4da3b",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.6.0+mod"
          },
          {
            "versionId": "1OoLDOpA",
            "filename": "whwdzg-s_recipe-1.6.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/1OoLDOpA/whwdzg-s_recipe-1.6.0.zip",
            "size": 1161900,
            "primary": true,
            "sha1": "800cc6166195a9be4153ca513be02bbdeb078aab",
            "sha512": "2e043d85abf943e3e4d8d6ce935b27abb112c94e0494cd4feef09ed62c50e37f4da69cf9b8d95015e46aa7c112925e99aa2ea67f5b2012e57c4274ab5695aaa3",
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
            "versionId": "tSgum8ON",
            "filename": "whwdzg-s-recipe-1.5.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/tSgum8ON/whwdzg-s-recipe-1.5.1.jar",
            "size": 626134,
            "primary": true,
            "sha1": "03f61feb207951979555f67e123b76b1bf1c1a86",
            "sha512": "7dee6a85cab339611a546104f5f1c24214c78a5c7e8adaa06f797bdb446a3ec72e053b6f1b8dfd6e6c236f4aef5da2b0feda7319ec5cb1dad016c87f3d65327c",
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
            "versionId": "gsZD2FEE",
            "filename": "whwdzg-s-recipe-1.5.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/gsZD2FEE/whwdzg-s-recipe-1.5.1.jar",
            "size": 625443,
            "primary": true,
            "sha1": "ba8902b9efcc9ac18f7710c6a8e68ddde139ba21",
            "sha512": "1d068c4701c80fb4daf36b1341d47d758d0153150eea85dd047e5a9153eafb2949077100814b5bd6a68e6fed938b0ff4bde9a9b8dc34cb1868c27448bc6dc8e4",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.5.1+mod"
          },
          {
            "versionId": "19wFgOws",
            "filename": "whwdzg-s_recipe-1.5.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/19wFgOws/whwdzg-s_recipe-1.5.1.zip",
            "size": 487017,
            "primary": true,
            "sha1": "bc227a80755653dcfc37f86d2f640ddc008b09fb",
            "sha512": "7847086c8c74256b0c7bc57226f2b5e2fda85cde065e1f74f313115c2a281052e31c93829212a446af65054056fc576f3fa675f7c36482d22f5315bba7fb7072",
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
            "versionId": "SAAvMiiO",
            "filename": "whwdzg-s-recipe-1.5.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/SAAvMiiO/whwdzg-s-recipe-1.5.0.jar",
            "size": 633872,
            "primary": true,
            "sha1": "d58b031e6073e08b5e693938ae081f995539ca67",
            "sha512": "8f92200869c51030e2b88e99acc8315802aca9a97ef8e536e8de28ea48aafdc7642478b796720e69c42d8bf6c8f505b06d9c3973eda6ae12eb073bb321941a94",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.5.0+mod"
          },
          {
            "versionId": "rQueKJoU",
            "filename": "whwdzg-s_recipe-1.5.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/rQueKJoU/whwdzg-s_recipe-1.5.0.zip",
            "size": 485056,
            "primary": true,
            "sha1": "e98bc3973fef09d94d4f4a2ccdaa70e2daa7ea6e",
            "sha512": "c5f6fbf5fd8c3fdd2eb29b68be21bdeaf9e97a391e7d7e58425e718b101e8eb74ee79a0306b5ff05b75a5b853d9b8cd839338f2c3e50b74c81561c274d19ec32",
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
            "versionId": "maZZcups",
            "filename": "whwdzg-s-recipe-1.5.0-rc2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/maZZcups/whwdzg-s-recipe-1.5.0-rc2.jar",
            "size": 583594,
            "primary": true,
            "sha1": "d4527d42add01dd41a8af04f99552d2450b191a1",
            "sha512": "83e05eac98576113f0bf3e48fa606b9c61dbbf6d33afd85ca5ef6e320c5c9c4d25edd0e45eaba93c18156d6495a7bb22bf269670324d522c4359783d8e11faeb",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.5.0-rc2+mod"
          },
          {
            "versionId": "8Y2N24Jn",
            "filename": "whwdzg-s_recipe-1.5.0-rc2.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/8Y2N24Jn/whwdzg-s_recipe-1.5.0-rc2.zip",
            "size": 452137,
            "primary": true,
            "sha1": "5b8dcc5b4e5e6b392db2d2f62d8dc277a54ce756",
            "sha512": "6a51560b5f5546f3b7e0b0eb3b70fbd36d000debe29f41912ea0da35b1079bea2a9ddb95608fcef519d95d9a8b00375a4d43409f957a97ebcbbd513be0d0c49c",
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
            "versionId": "wW2HVE2s",
            "filename": "whwdzgs-recipe-1.5.0-rc1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/wW2HVE2s/whwdzgs-recipe-1.5.0-rc1.jar",
            "size": 576100,
            "primary": true,
            "sha1": "15410bf2b61b869e9ccf4e200aac25608cf5a7c5",
            "sha512": "f19675d731e359c74e5eedf64cf9cf3ecc77749990c255be33cfac886ec1795a299c0920867350aad65c3096946c78fd47eaad77d656499d18038e636f499e28",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.5.0-rc1+mod"
          },
          {
            "versionId": "lHHrk48g",
            "filename": "whwdzg-s_recipe-1.5.0-rc1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/lHHrk48g/whwdzg-s_recipe-1.5.0-rc1.zip",
            "size": 446909,
            "primary": true,
            "sha1": "28c2e465359b75cc66e8ddeb49236faa3cb564a7",
            "sha512": "d7fa2e31398b2f1b6d0fe06535d7e8644b13619fea36f5cb4ba332803adacdb65f2c60fddf7371194b345d8bd475da89bbcf7ec368e7da7ea5c81980aa6dc23d",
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
            "versionId": "Tr1Wf675",
            "filename": "whwdzgs-recipe-1.4.5.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Tr1Wf675/whwdzgs-recipe-1.4.5.jar",
            "size": 511534,
            "primary": true,
            "sha1": "3fe80aac6c24df096443b91a5b4acd30766be761",
            "sha512": "e786a36c468d6b236c9b503d4a1c6c6422a1cd85df9e93c9a9a1aec23b18d96aca57ac6d9a959175810c28efe400c8fb2f939a11377155ec5237cf4dc2371d56",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.5+mod"
          },
          {
            "versionId": "O3H6ZUkl",
            "filename": "whwdzg-s_recipe-1.4.5.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/O3H6ZUkl/whwdzg-s_recipe-1.4.5.zip",
            "size": 379963,
            "primary": true,
            "sha1": "42169c0c308e9a414b5e8b1bd138057cc051fcf3",
            "sha512": "908bdc5644d2ac1b3c8f640e05394747907f05f19bdfd88238249355927e1070b200c2a8d35dc7ebfd38d763bd7e3af27dac22d8e4d37b77ebfed4a17241ca09",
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
            "versionId": "XT1TFNID",
            "filename": "whwdzgs-recipe-1.4.4.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/XT1TFNID/whwdzgs-recipe-1.4.4.jar",
            "size": 434174,
            "primary": true,
            "sha1": "356e86e1a75e7805c1286066243fec71911f1e38",
            "sha512": "f611c3cce30292c0d6d00989c58b2acbf536110f653f16a71e3a4754357364dff01a94f3fd7e8e1d9beaa2759e80ff1f828e4ae196524765b02cd57cd39d3313",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.4+mod"
          },
          {
            "versionId": "hbxxPwUx",
            "filename": "whwdzg-s_recipe-1.4.4.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/hbxxPwUx/whwdzg-s_recipe-1.4.4.zip",
            "size": 312159,
            "primary": true,
            "sha1": "9b2386a20eaa9e60cf150f89a3f8f0d0420a7469",
            "sha512": "4a32189ab79b61dd650052e354db0855a87f0b026815cf927415c652001fee56bea5a7a7ea4b72d54e3211ddc6d352794c7cf6643ac4e3360b388d3cb5872f54",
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
            "versionId": "o8XuBQFi",
            "filename": "whwdzgs-recipe-1.4.3.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/o8XuBQFi/whwdzgs-recipe-1.4.3.jar",
            "size": 769304,
            "primary": true,
            "sha1": "a67c415de5583ccc689299a98a91ccda320c3d9d",
            "sha512": "3c5184c35efac7c846fc3cadd765056093454a1fb1dca4551caa967361367948c002b38678b23433401e90c4a2ea32b244ed9feced0ff2431c8accc48ac30cf5",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.3+mod"
          },
          {
            "versionId": "50dnUZ5j",
            "filename": "whwdzg-s_recipe-1.4.3.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/50dnUZ5j/whwdzg-s_recipe-1.4.3.zip",
            "size": 674776,
            "primary": true,
            "sha1": "64284ad303a221ddf6641ce1256a9fcf58d27b2e",
            "sha512": "8b728e5181e417fa1780dbd7a7ae86b6110a70221da1778ee808b334570bfdf2c2b995b36819f4b484d5b9117c3408bcd93b7a56b7a9c7514bd0bf75b901efc6",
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
            "versionId": "uh7J2Ajw",
            "filename": "whwdzgs-recipe-1.4.2.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/uh7J2Ajw/whwdzgs-recipe-1.4.2.jar",
            "size": 479692,
            "primary": true,
            "sha1": "79779bbe0188665868bfc679fd41e1024b06d555",
            "sha512": "e2da518bc85e9f625eb915db73f00732beef4359ea1792268113e12b6e9a34b0b7865c1b3661bdeab4bb5a66b228466bc6accb113f0eaba2db541d880f4ca33d",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.2+mod"
          },
          {
            "versionId": "C8Uhs8Ij",
            "filename": "whwdzg-s_recipe-1.4.2.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/C8Uhs8Ij/whwdzg-s_recipe-1.4.2.zip",
            "size": 403588,
            "primary": true,
            "sha1": "94f370108d4012399664dcd8ffb8e34967cc594f",
            "sha512": "570869793ef17d5b7ffd7dd22e64dbcd3bb02ffa8edeb49c54eceb27ad54d235f6e98579cd8fb55c042eaaac6a9fa4899e1f76731d30fac3b2352afb1ac3d2fd",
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
            "versionId": "5s1AnuME",
            "filename": "whwdzgs-recipe-1.4.1.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/5s1AnuME/whwdzgs-recipe-1.4.1.jar",
            "size": 453593,
            "primary": true,
            "sha1": "78c6a44138452eee45d42dcd10bc34121b594925",
            "sha512": "5c71162791f46b7951431249772ff9960244f095a5f135f6f3d6d8bb31613ce7e40f6868d101c2f6cb41856c28b72af96f498875120820842bf1c5e617970018",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.1+mod"
          },
          {
            "versionId": "XbzXwnkD",
            "filename": "whwdzg-s_recipe-1.4.1.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/XbzXwnkD/whwdzg-s_recipe-1.4.1.zip",
            "size": 381361,
            "primary": true,
            "sha1": "ec6b8acb3c460b7f43c3fdc8e1267970d6ee6a59",
            "sha512": "c7349fd15cdef47ebcde8b69d7c280aad6a7b5bad20164c40600ab2c95cfac0625dbc53907e0e1cd2a028c2bfe1da5b1e1d5b44332f37ca94b728746c9b69def",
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
            "versionId": "TndkkPmc",
            "filename": "whwdzgs-recipe-1.4.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/TndkkPmc/whwdzgs-recipe-1.4.0.jar",
            "size": 398105,
            "primary": true,
            "sha1": "3cc85c9bbb04a98bab5a015c59bb2b1af2d9d022",
            "sha512": "b3ec1f6fe0e46d1c4af0f5481b65ea0eb6a7cffdccc79663badef09c558718f88b4d27bdb355fc8d3ac49a2deb5a1b952e224342fe4841f3c178a07c6f91c0fb",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.4.0+mod"
          },
          {
            "versionId": "GdbVco4E",
            "filename": "whwdzg-s_recipe-1.4.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/GdbVco4E/whwdzg-s_recipe-1.4.0.zip",
            "size": 330096,
            "primary": true,
            "sha1": "7fd51ecccf49789ad62d26e57cc578b5d79087ab",
            "sha512": "eb104759afcfd5b6f1bd60da077889c04f288a111d9577768e80f4829610d66ea9c3fef34ee46b560e2766d118a30eabec4cf59f19dd2687ddef9fb6b81a32e8",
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
            "versionId": "grBzk3L1",
            "filename": "whwdzgs-recipe-1.3.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/grBzk3L1/whwdzgs-recipe-1.3.0.jar",
            "size": 218453,
            "primary": true,
            "sha1": "7216e4964deecc67294b9081e68a2fe9336970e1",
            "sha512": "035759f70a78fe57cedb65a793cc1fc44b4fe66b1c2854f6926f09761aa8c7238494b481f59170b783f5e4c6390cfa83df7ce4b983f383cfd55e5b8727520270",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.3.0+mod"
          },
          {
            "versionId": "sfX3yflN",
            "filename": "whwdzg-s_recipe-1.3.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/sfX3yflN/whwdzg-s_recipe-1.3.0.zip",
            "size": 165055,
            "primary": true,
            "sha1": "ae1685d6afbf021df3aa1a1ad3d41584be2bd27b",
            "sha512": "11800916329fb972b2ca0cde056a3eed23ff3edd24f029fa1fe284c1a3089c6b22ad991af41a9c699e8fe999a646128af1b51de8be0f4bdab29c80409af17e6b",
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
            "versionId": "cmuWb6VM",
            "filename": "whwdzgs-recipe-1.2.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/cmuWb6VM/whwdzgs-recipe-1.2.0.jar",
            "size": 180445,
            "primary": true,
            "sha1": "46d92f8b6f6a8f5bc656754d43572cd0182d29bd",
            "sha512": "7ec05a43ef7149d0924f3f52c2323a2fe341c902232a2c7d23e9c4b621e0941957a9ae21310b02d13a762b1ea2147408d12e37c8244d22dc818320bad69ea44c",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.2.0+mod"
          },
          {
            "versionId": "GLREO4Aj",
            "filename": "whwdzg-s_recipe-1.2.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/GLREO4Aj/whwdzg-s_recipe-1.2.0.zip",
            "size": 133074,
            "primary": true,
            "sha1": "1b7bd70c36b0df4202bdcdfed40eace7a929eec9",
            "sha512": "cee681eb2a895615152c34720cf48f1d61ba19ea21c05fd013ed6559395f2af7bc19be629de660988c3f7f95474c74d5fb6e22c38829d536a2f0e0cadf14739a",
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
            "versionId": "NsRq7deU",
            "filename": "whwdzgs-recipe-1.1.0.jar",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/NsRq7deU/whwdzgs-recipe-1.1.0.jar",
            "size": 140806,
            "primary": true,
            "sha1": "9e19c203a2975763760b893d29aaeab22817d797",
            "sha512": "e48f2f79290d75376b16cdd325d829bb0b356acd34ef10093a6d36628ff80f83ed6e3ce0389584d76674573a87d36b62cf9d559d1b0fc3991503c5964c8b5359",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.1.0+mod"
          },
          {
            "versionId": "Mczwf5Dx",
            "filename": "whwdzg-s_recepies-1.1.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/Mczwf5Dx/whwdzg-s_recepies-1.1.0.zip",
            "size": 97398,
            "primary": true,
            "sha1": "c9609b1798338ee2c8ab55ce18bbc400ceb9745c",
            "sha512": "8feffb5c6d2f2b1e7b45b7023a73109e754d6a4faf3efbbbb47511b9fc55a8c10a269fa7c6060a3a9817268b85844c646d60bf18124dfeab492d0054a7aa022f",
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
            "versionId": "5irf3zeo",
            "filename": "whdwzg'sRecipe.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/5irf3zeo/whdwzg%27sRecipe.zip",
            "size": 4720,
            "primary": true,
            "sha1": "cfcfd24a9149b214139831970c28884185521e10",
            "sha512": "b9393456abc35e9dbd7eaec04378512f8864ae2abd79a6e4235c3fc096b8c6aee621dba7eb83b9f6c3ad3610c1fc5fbb035842af3101d3d67e224f72186e4004",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0"
          },
          {
            "versionId": "5irf3zeo",
            "filename": "whwdzg-s_recepies-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/aCXZzFav/versions/5irf3zeo/whwdzg-s_recepies-1.0.0.zip",
            "size": 4720,
            "primary": false,
            "sha1": "cfcfd24a9149b214139831970c28884185521e10",
            "sha512": "b9393456abc35e9dbd7eaec04378512f8864ae2abd79a6e4235c3fc096b8c6aee621dba7eb83b9f6c3ad3610c1fc5fbb035842af3101d3d67e224f72186e4004",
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
    "downloads": 2716,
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
        "downloads": 211,
        "files": [
          {
            "versionId": "cgy2cP1k",
            "filename": "better-enchantment-1.0.1.3.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/cgy2cP1k/better-enchantment-1.0.1.3.jar",
            "size": 216701,
            "primary": true,
            "sha1": "4985f2b602bf16e5fb87a87bf2650b3866beb676",
            "sha512": "99fe45fc410b4ec130d1bc61c1e21d33db6a43dcca98db18efa0f57b88ad3af256998f12afea5c56b0a998c32d33fc8776962edad568db1a0f6c359156ead830",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.1.3+mod"
          },
          {
            "versionId": "hQYLRvv6",
            "filename": "better-enchantments-1.0.1.3-26.3.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/hQYLRvv6/better-enchantments-1.0.1.3-26.3.zip",
            "size": 108889,
            "primary": true,
            "sha1": "a350e0d86105c9961fa2fe425fd42e7b46a5a2a1",
            "sha512": "8f90cea75780c6a62a5615baa20199e820946984060fb780a367ed1c99a467d06d6c966584025945c31dd08e3a734f86a864a9c278b6460b8231b1180a5ef7a1",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.3"
          },
          {
            "versionId": "hQYLRvv6",
            "filename": "better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/hQYLRvv6/better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "size": 79876,
            "primary": false,
            "sha1": "e6df713127cd13e3d7501dd179192849f96033c7",
            "sha512": "e66b2dcafd8fafd0359a280cf5f59d6346e43e9737f6e0a9bf3d6d52b0d6c4b4ca60942a8e3a36669d81571efe8ff0b09eda41d5ed8379263e49ccfa50cdef9b",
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
        "downloads": 101,
        "files": [
          {
            "versionId": "pdD1x6Vf",
            "filename": "better-enchantment-1.0.1.2.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/pdD1x6Vf/better-enchantment-1.0.1.2.jar",
            "size": 216539,
            "primary": true,
            "sha1": "9f75bf541f22747b8ce09471cbb720b763102b44",
            "sha512": "86dc9f55e2addbeff3ffc224ef487928f09224c4026edf5e42db14d1790aafd7d9d6f79c3a11e762bcd65b819c7c25cd0709c6ce443b73e4cb4af75750ec685a",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.1.2+mod"
          },
          {
            "versionId": "qnVGP1oI",
            "filename": "better-enchantments-1.0.1.2-1.21.11-26.2.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/qnVGP1oI/better-enchantments-1.0.1.2-1.21.11-26.2.zip",
            "size": 108887,
            "primary": true,
            "sha1": "60748362200be738feb40bbf774c71a756caeafd",
            "sha512": "ee4d4b907f257c1220fc7a242f00e668a771b773fa4331a0467dc39e193fa3926372b1cce42803b1c2667fc359873b087c597a15873dafbcd826e9c9c32fc2b7",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.2"
          },
          {
            "versionId": "qnVGP1oI",
            "filename": "better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/qnVGP1oI/better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "size": 79876,
            "primary": false,
            "sha1": "e6df713127cd13e3d7501dd179192849f96033c7",
            "sha512": "e66b2dcafd8fafd0359a280cf5f59d6346e43e9737f6e0a9bf3d6d52b0d6c4b4ca60942a8e3a36669d81571efe8ff0b09eda41d5ed8379263e49ccfa50cdef9b",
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
        "downloads": 61,
        "files": [
          {
            "versionId": "x7GRXj6l",
            "filename": "better-enchantment-1.0.1.1.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/x7GRXj6l/better-enchantment-1.0.1.1.jar",
            "size": 216332,
            "primary": true,
            "sha1": "bc9e152b65d797c3fecf926df296313bece89da0",
            "sha512": "921147e639b367bcb713c2af0332288d3a7a5622e29ce0a096a7a8ca664a330d94345738faa63b012b84dab5e5b9c8897c5518c33dca0819e0d5cd358ed10fc1",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.1.1+mod"
          },
          {
            "versionId": "JFSWVBAk",
            "filename": "better-enchantments-1.0.1.1-1.21.9-1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/JFSWVBAk/better-enchantments-1.0.1.1-1.21.9-1.21.10.zip",
            "size": 108873,
            "primary": true,
            "sha1": "be7cc2fed99e9fee1372b4560b1606dd47d9bd5a",
            "sha512": "e5478e5e9578c5e938580e805a3f43f2a6ce8c8a6113e7fae5d2d2e8551c1b062c5ec5ba66d501a7cab0941bca9bb656c2d7596b197ddf7d474de436b2ed3dda",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.1"
          },
          {
            "versionId": "JFSWVBAk",
            "filename": "better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/JFSWVBAk/better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "size": 79876,
            "primary": false,
            "sha1": "e6df713127cd13e3d7501dd179192849f96033c7",
            "sha512": "e66b2dcafd8fafd0359a280cf5f59d6346e43e9737f6e0a9bf3d6d52b0d6c4b4ca60942a8e3a36669d81571efe8ff0b09eda41d5ed8379263e49ccfa50cdef9b",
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
        "downloads": 60,
        "files": [
          {
            "versionId": "ZB0poOdr",
            "filename": "better-enchantment-1.0.1.0.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/ZB0poOdr/better-enchantment-1.0.1.0.jar",
            "size": 216085,
            "primary": true,
            "sha1": "5c7a007ebf720042f93962b2fd19a113927cc3f9",
            "sha512": "de8c958951cc7096eb3c1dfad99bf67f380d1661c308b6bbf783520f6b9cd5569c86539bc539a78219c20602bc726276663cf13d0b85ebbc50768aeb47d5806b",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.1.0+mod"
          },
          {
            "versionId": "UV3lyJRk",
            "filename": "better-enchantments-1.0.1.0-1.21.5-1.21.8.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/UV3lyJRk/better-enchantments-1.0.1.0-1.21.5-1.21.8.zip",
            "size": 108837,
            "primary": true,
            "sha1": "3515b25ee8117cfb9ea50fa6b9b2b73fe14840bc",
            "sha512": "5048a659c7375734b6ba475e59e5c39c6ca212da79e51ac7bbc0d383858f1cbc7a31ceb5f6f6e151cb8ab22d8af33eaf8a85aedb27b6a3df0ec6a49609c331c6",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.1.0"
          },
          {
            "versionId": "UV3lyJRk",
            "filename": "better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/UV3lyJRk/better-enchantments-i18n-1.0.1-for-better-enchantments-1.0.1.zip",
            "size": 79876,
            "primary": false,
            "sha1": "e6df713127cd13e3d7501dd179192849f96033c7",
            "sha512": "e66b2dcafd8fafd0359a280cf5f59d6346e43e9737f6e0a9bf3d6d52b0d6c4b4ca60942a8e3a36669d81571efe8ff0b09eda41d5ed8379263e49ccfa50cdef9b",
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
        "downloads": 1865,
        "files": [
          {
            "versionId": "GCg9aKoT",
            "filename": "better-enchantment-1.0.0.1.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/GCg9aKoT/better-enchantment-1.0.0.1.jar",
            "size": 93213,
            "primary": true,
            "sha1": "efcb5da721baf8d9a9a73350223db5083aefa40e",
            "sha512": "32e083a173747d27ece78cd30d6c2b75349b7c2ace8755ce30b156c42bb3935d70985adb2e88139e0434e9ae28560bcdc0f5d46f40c9cfd49c467098ad4af754",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.0.1+mod"
          },
          {
            "versionId": "JImuDrgY",
            "filename": "better-enchantments-1.0.0.1-1.21.9~1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/JImuDrgY/better-enchantments-1.0.0.1-1.21.9~1.21.10.zip",
            "size": 39156,
            "primary": true,
            "sha1": "3f488f2b337a44ec957e17c337905b391a20dd1c",
            "sha512": "4fec550a68d926474868381ed6c51e2a86af5e40c44456f18b2ba9c6dcaa2973fc09a2c274e39cdf71cf0582f9feb833bbb1677414aa2173c68b14840eb228e6",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0.1"
          },
          {
            "versionId": "JImuDrgY",
            "filename": "better-enchantments-i18n-1.0.0-for-better-enchantments-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/JImuDrgY/better-enchantments-i18n-1.0.0-for-better-enchantments-1.0.0.zip",
            "size": 28173,
            "primary": false,
            "sha1": "4b5ca5c6eacbbee38fc8083f56033369eee1bb04",
            "sha512": "3a01d12a21824b757af82dc91664e662fd368d90b856789e4850e7862ec72909f183a3a21dcdebf71cd0a9d0adbbe47ad837f1c43d0c569b662b151a7523b295",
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
        "downloads": 408,
        "files": [
          {
            "versionId": "WHGmNP8U",
            "filename": "better-enchantment-1.0.0.0.jar",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/WHGmNP8U/better-enchantment-1.0.0.0.jar",
            "size": 210197,
            "primary": true,
            "sha1": "3abc5728963a1b98f571e3630450b8382c82ccca",
            "sha512": "dc2615509b40b269de54c58ef94733a6b10c436f9179c951841f0cf8b8a82b4ba23a8111cba86ba01163aa81f83a0f80500b080a2207b407db93e69a58b180e4",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.0.0+mod"
          },
          {
            "versionId": "MMyxlTeC",
            "filename": "better-enchantments-1.0.0.0-1.21.5~1.21.8.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/MMyxlTeC/better-enchantments-1.0.0.0-1.21.5~1.21.8.zip",
            "size": 140426,
            "primary": true,
            "sha1": "2b3b2bfde9c91a542673ad91052c43febb8fd162",
            "sha512": "879a978a08dd7758babea9fb2ec2fd72db2387199f0941b7459226fc918afebf86861332453e7336d9a09ce60e698afaa8f43c7499d07e464df0d040c851c580",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.0.0.0"
          },
          {
            "versionId": "MMyxlTeC",
            "filename": "better-enchantments-i18n-1.0.0-for-better-enchantments-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/BZ2KHI32/versions/MMyxlTeC/better-enchantments-i18n-1.0.0-for-better-enchantments-1.0.0.zip",
            "size": 28173,
            "primary": false,
            "sha1": "4b5ca5c6eacbbee38fc8083f56033369eee1bb04",
            "sha512": "3a01d12a21824b757af82dc91664e662fd368d90b856789e4850e7862ec72909f183a3a21dcdebf71cd0a9d0adbbe47ad837f1c43d0c569b662b151a7523b295",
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
    "downloads": 95967,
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
        "downloads": 625,
        "files": [
          {
            "versionId": "30e6BmNG",
            "filename": "better-mob-drop-1.2.6.4.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/30e6BmNG/better-mob-drop-1.2.6.4.jar",
            "size": 363777,
            "primary": true,
            "sha1": "599a38aa63fe4f3b69c94957bead0d0dc2a7714b",
            "sha512": "50a3fd6f6a0999a7fbb523533a68ccf5361146fecbf3e2d4f568355da30ac545008ad8ded6a98a4f4651a1effb279ad42e4561d48431e0c0d474fc083fcfe5ca",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.6.4+mod"
          },
          {
            "versionId": "zYYtlUTd",
            "filename": "better-mob-drop-1.2.6.4-26.3.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/zYYtlUTd/better-mob-drop-1.2.6.4-26.3.zip",
            "size": 195029,
            "primary": true,
            "sha1": "a25cbab687edb64ec094805a330aa05ece50ea75",
            "sha512": "394009ac3e48ca5a67817495fe1b1ca088ef9ada5f9e7e5f1c8186a6de1c9f9ec158940b931dac45fa20f3227c5c940e2b02a39ebf0d001b1b565e8ef6dfdaa6",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.4"
          },
          {
            "versionId": "zYYtlUTd",
            "filename": "better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/zYYtlUTd/better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "size": 66035,
            "primary": false,
            "sha1": "4736cd90baa53105d86c560fe864e84e6c547177",
            "sha512": "6b9af61a3d885aca7d10b7c248cd44cd99da575c1f1d34fed01616807ab170238844894bd0cd87413422a6c62ae54887cc193ef80813586be27a67f3ad6701c0",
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
        "downloads": 148,
        "files": [
          {
            "versionId": "kxHj7l84",
            "filename": "better-mob-drop-1.2.6.3.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/kxHj7l84/better-mob-drop-1.2.6.3.jar",
            "size": 361909,
            "primary": true,
            "sha1": "1fb52744b0ca9d3b5722e37f8b6de50d6dff906e",
            "sha512": "06618d0865daac95642e799a13220090248cbc1df5af0bd9e2d7e2961461da975ad9da00d40b9f8204ed7b113c1c47698a4ba378e1afa4e56255245bd7ac05dc",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.6.3+mod"
          },
          {
            "versionId": "YwrNbdMM",
            "filename": "better-mob-drop-1.2.6.3-26.2.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/YwrNbdMM/better-mob-drop-1.2.6.3-26.2.zip",
            "size": 193763,
            "primary": true,
            "sha1": "212459c6f35017fd9096301380625957b8a2b3da",
            "sha512": "01871d60e402c970d10c2d90fe8292674b1c3cf051ddfe3ff2844e73f6b3213cc2ca5be674a7da15cd0a15f66c51bd626afce0bca59482d75666ad969360469c",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.3"
          },
          {
            "versionId": "YwrNbdMM",
            "filename": "better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/YwrNbdMM/better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "size": 66035,
            "primary": false,
            "sha1": "4736cd90baa53105d86c560fe864e84e6c547177",
            "sha512": "6b9af61a3d885aca7d10b7c248cd44cd99da575c1f1d34fed01616807ab170238844894bd0cd87413422a6c62ae54887cc193ef80813586be27a67f3ad6701c0",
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
        "downloads": 223,
        "files": [
          {
            "versionId": "9SFEDnGd",
            "filename": "better-mob-drop-1.2.6.2.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/9SFEDnGd/better-mob-drop-1.2.6.2.jar",
            "size": 359160,
            "primary": true,
            "sha1": "33168de4781ab2618be3305a0f2fd764a889cdbd",
            "sha512": "af40d589878b640d54df52099a42f9adb390f9024f55476dedc5e48cb305e1fa529527a7c61616795c5a522d7e8b002593f1733d96a027dd7f79c38295e8e388",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.6.2+mod"
          },
          {
            "versionId": "nJIs34L9",
            "filename": "better-mob-drop-1.2.6.2-1.21.5-26.1.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/nJIs34L9/better-mob-drop-1.2.6.2-1.21.5-26.1.zip",
            "size": 192569,
            "primary": true,
            "sha1": "2b601bda34d4da01e18a10d1c44351a44fcd708f",
            "sha512": "473a8744d5e703f24e6d3471542a06c2061e4fc4f1b7d630ec124aafd6e365fe02f6e17bb751a6cba65706d5fad5561004565b6ac5107280ab487880ca6b12d5",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.2"
          },
          {
            "versionId": "nJIs34L9",
            "filename": "better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/nJIs34L9/better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "size": 66035,
            "primary": false,
            "sha1": "4736cd90baa53105d86c560fe864e84e6c547177",
            "sha512": "6b9af61a3d885aca7d10b7c248cd44cd99da575c1f1d34fed01616807ab170238844894bd0cd87413422a6c62ae54887cc193ef80813586be27a67f3ad6701c0",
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
        "downloads": 214,
        "files": [
          {
            "versionId": "UDts1oNh",
            "filename": "better-mob-drop-1.2.6.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/UDts1oNh/better-mob-drop-1.2.6.1.jar",
            "size": 357508,
            "primary": true,
            "sha1": "ffcc3ca493e35d54653a80225153abfdf553e760",
            "sha512": "bf12e9e49baabe8c46751200b047b11d37a1d9933894e8a4939f1f4407ff27a5a9176b906897196137b6ee53e2bb594fb521cad1766d1eb7a425237e3409df2c",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.6.1+mod"
          },
          {
            "versionId": "ZAk78yya",
            "filename": "better-mob-drop-1.2.6.1-1.21-1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/ZAk78yya/better-mob-drop-1.2.6.1-1.21-1.21.4.zip",
            "size": 191386,
            "primary": true,
            "sha1": "aaf7235164ad463f5abf6e6ef9fd9342152e76de",
            "sha512": "02bee7436a26d8b9a9acc776feca49c452cdbbd9d12e76b5e31ded8f359b65b24fc2e3ec8f51cc99903991d30fb60619d11f86b4fb960d47f2811656ebc591db",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.1"
          },
          {
            "versionId": "ZAk78yya",
            "filename": "better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/ZAk78yya/better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "size": 66035,
            "primary": false,
            "sha1": "4736cd90baa53105d86c560fe864e84e6c547177",
            "sha512": "6b9af61a3d885aca7d10b7c248cd44cd99da575c1f1d34fed01616807ab170238844894bd0cd87413422a6c62ae54887cc193ef80813586be27a67f3ad6701c0",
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
        "downloads": 187,
        "files": [
          {
            "versionId": "qBbOtdvH",
            "filename": "better-mob-drop-1.2.6.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/qBbOtdvH/better-mob-drop-1.2.6.0.jar",
            "size": 341612,
            "primary": true,
            "sha1": "547936406b23886679ec998c630230465e06800b",
            "sha512": "3bf51d9a9baf272f0419ea5742b501c1cba3f96b0a1e6f014988c0a3752ae4822125f0bb03e2b30f6443abf2c5c22e3cff8c48462f2060112b5605ade5ec0651",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.6.0+mod"
          },
          {
            "versionId": "9Af3wzvD",
            "filename": "better-mob-drop-1.2.6.0-1.13-1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/9Af3wzvD/better-mob-drop-1.2.6.0-1.13-1.20.4.zip",
            "size": 186591,
            "primary": true,
            "sha1": "beac83f5fb01d563487537fba4aae4662340d4a3",
            "sha512": "d166903701679aa69b3d25da5a747ba7cfda5ba1044125ac7afdb9d0c103851e2ea42ddcdaaa580dda37a05d3237b7a536bf5064967dc154c4d25fd25565bc12",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.6.0"
          },
          {
            "versionId": "9Af3wzvD",
            "filename": "better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/9Af3wzvD/better-mob-drop-i18n-1.1.1-for-better-mob-drop-1.2.6.zip",
            "size": 66035,
            "primary": false,
            "sha1": "4736cd90baa53105d86c560fe864e84e6c547177",
            "sha512": "6b9af61a3d885aca7d10b7c248cd44cd99da575c1f1d34fed01616807ab170238844894bd0cd87413422a6c62ae54887cc193ef80813586be27a67f3ad6701c0",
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
        "downloads": 6399,
        "files": [
          {
            "versionId": "zD3Nvwcl",
            "filename": "better-mob-drop-1.2.5.2.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/zD3Nvwcl/better-mob-drop-1.2.5.2.jar",
            "size": 401270,
            "primary": true,
            "sha1": "c6d20db350eb273e0d2e4d79c26f1e9a483a3e04",
            "sha512": "a11ffada8da08ca2be7594759c1264a2a9dda0489529dc173ced71802742d7d778b2565d10c810a27e1e8c635701d970517c4374a091b16d73619be57b330fa2",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.5.2+mod"
          },
          {
            "versionId": "s2E49LOC",
            "filename": "better-mob-drop-1.2.5.2-1.21.5~1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/s2E49LOC/better-mob-drop-1.2.5.2-1.21.5~1.21.10.zip",
            "size": 257914,
            "primary": true,
            "sha1": "6621b42b44aacda89c51e32030f2bf420fe523ed",
            "sha512": "ee4fd78551dbc1066ff7415d9e9e0958d52cd21e8a61edf7d26b7184b17d0e5ad49d0c1ef91bdf01b7c445708050d4d158ba8d465b448753e39d3a235ccd6638",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.5.2"
          },
          {
            "versionId": "s2E49LOC",
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/s2E49LOC/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "size": 21355,
            "primary": false,
            "sha1": "75e258c0ceb5edd4bc8266650f587b2f76b67a4a",
            "sha512": "d8c53af60b5f1c287338a356cf20b8ef9cba1fb7ebef52ca12ff37c73c74b781a5c0274d95d8a3e03284b9057a8f876a75a99529ae3279fb3ed6ab3134f1a05c",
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
        "downloads": 68571,
        "files": [
          {
            "versionId": "zsoE28TF",
            "filename": "better-mob-drop-1.2.5.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/zsoE28TF/better-mob-drop-1.2.5.1.jar",
            "size": 158499,
            "primary": true,
            "sha1": "f395932dae72d838c309d2e4338f2e5c54204476",
            "sha512": "c36faa1dd779822eb41ec9bc601664b395ec4da7bca5c85d584b5b62c6efbf18f5a0dc3d0bf3769677c51423e7f49e1b8581583bcf51b649a529e001c9e35745",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.5.1+mod"
          },
          {
            "versionId": "mWXdVA7Y",
            "filename": "better-mob-drop-1.2.5.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/mWXdVA7Y/better-mob-drop-1.2.5.1-1.21~1.21.4.zip",
            "size": 52957,
            "primary": true,
            "sha1": "0f0a52e63ac75d0ecc8127321fc5460e96abba46",
            "sha512": "193ec3c01935056653470e66fd7c09085b2c07004d52447d7b46bcc9040e68c9118683fe363d9b7be4377439d191c2cefddde02f8c7b134b9204dba5ab8a74b3",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.5.1"
          },
          {
            "versionId": "mWXdVA7Y",
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/mWXdVA7Y/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "size": 21355,
            "primary": false,
            "sha1": "75e258c0ceb5edd4bc8266650f587b2f76b67a4a",
            "sha512": "d8c53af60b5f1c287338a356cf20b8ef9cba1fb7ebef52ca12ff37c73c74b781a5c0274d95d8a3e03284b9057a8f876a75a99529ae3279fb3ed6ab3134f1a05c",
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
        "downloads": 4903,
        "files": [
          {
            "versionId": "xlxDktT9",
            "filename": "better-mob-drop-1.2.5.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/xlxDktT9/better-mob-drop-1.2.5.0.jar",
            "size": 144636,
            "primary": true,
            "sha1": "b6aea0f650607aac3d5071ce141a213dfb0b93c6",
            "sha512": "0967be502ac69aa4ed2fc0374ddebf14df576e30b224d8b3e36777c43db707fdad578473216a2287fc7cc12a2d5669ae3c05690740c6e18284fb2d622e60d8a5",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.5.0+mod"
          },
          {
            "versionId": "TD7JceZT",
            "filename": "better-mob-drop-1.2.5.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/TD7JceZT/better-mob-drop-1.2.5.0-1.13~1.20.4.zip",
            "size": 49382,
            "primary": true,
            "sha1": "372cfdc705d301e712e2544317e6c80e2344e48d",
            "sha512": "18315b1d2d6a34f6fd876c2c2db092ca9f3d8aa724e02d66becbcc298b0e45245a0e104fe568e52c7b034e3919eedb62383a8ed9c5eaad603a3d55b031c2f3ce",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.5.0"
          },
          {
            "versionId": "TD7JceZT",
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/TD7JceZT/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.5.zip",
            "size": 21355,
            "primary": false,
            "sha1": "75e258c0ceb5edd4bc8266650f587b2f76b67a4a",
            "sha512": "d8c53af60b5f1c287338a356cf20b8ef9cba1fb7ebef52ca12ff37c73c74b781a5c0274d95d8a3e03284b9057a8f876a75a99529ae3279fb3ed6ab3134f1a05c",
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
        "downloads": 218,
        "files": [
          {
            "versionId": "Hgekvl6f",
            "filename": "better-mob-drop-1.2.4.2.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/Hgekvl6f/better-mob-drop-1.2.4.2.jar",
            "size": 158535,
            "primary": true,
            "sha1": "c5d82a179c5871bf59c5191c766b44f677cf82f7",
            "sha512": "01566519bf5614a790c05ebacf4fef24dee5ccca0633487a55818c281c1c154f5dc4c3ed254fb978708c3041d49d086823aa918bb3df37e809fb202045a955cd",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.4.2+mod"
          },
          {
            "versionId": "SAUVOMtR",
            "filename": "better-mob-drop-1.2.4.2-1.21.5~1.21.10.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/SAUVOMtR/better-mob-drop-1.2.4.2-1.21.5~1.21.10.zip",
            "size": 52968,
            "primary": true,
            "sha1": "9e241c4e5521886617356868012f708cc2552cbc",
            "sha512": "e57d2196652ebe629939e4ef70e77bbf2c04171cfb59813585332b95d9a0f69ac875a8629ec28d48eaa2dde19be69ff4e9a897763870c980791b8b9ceca07a8b",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.4.2"
          },
          {
            "versionId": "SAUVOMtR",
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/SAUVOMtR/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "size": 21355,
            "primary": false,
            "sha1": "75e258c0ceb5edd4bc8266650f587b2f76b67a4a",
            "sha512": "d8c53af60b5f1c287338a356cf20b8ef9cba1fb7ebef52ca12ff37c73c74b781a5c0274d95d8a3e03284b9057a8f876a75a99529ae3279fb3ed6ab3134f1a05c",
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
        "downloads": 183,
        "files": [
          {
            "versionId": "zNgUQlXV",
            "filename": "better-mob-drop-1.2.4.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/zNgUQlXV/better-mob-drop-1.2.4.1.jar",
            "size": 158499,
            "primary": true,
            "sha1": "f4f57d3138c98899bf7f860b5d33f3778d93b416",
            "sha512": "d919fcabbb505e4bda5d1c4d4beb096e21448b83eebe7d01758cc65d31f2607a0bffa695be0c4164034d461fc2ba9116926577ae8a77c39fa8a91d52e07ebc07",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.4.1+mod"
          },
          {
            "versionId": "99Tjrmcq",
            "filename": "better-mob-drop-1.2.4.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/99Tjrmcq/better-mob-drop-1.2.4.1-1.21~1.21.4.zip",
            "size": 52957,
            "primary": true,
            "sha1": "8c1daaac46034280342eba7610d71597a5b7965a",
            "sha512": "1c90071d1e0d1e80576688f47389e16218f3944e1883b6bd0ae8348fac66780273388be570e3c5a1a8a77c2fbcc7338ff4cdbc5d4250b207deb601fa5a805630",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.4.1"
          },
          {
            "versionId": "99Tjrmcq",
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/99Tjrmcq/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "size": 21355,
            "primary": false,
            "sha1": "75e258c0ceb5edd4bc8266650f587b2f76b67a4a",
            "sha512": "d8c53af60b5f1c287338a356cf20b8ef9cba1fb7ebef52ca12ff37c73c74b781a5c0274d95d8a3e03284b9057a8f876a75a99529ae3279fb3ed6ab3134f1a05c",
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
        "downloads": 156,
        "files": [
          {
            "versionId": "5IynaT9J",
            "filename": "better-mob-drop-1.2.4.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/5IynaT9J/better-mob-drop-1.2.4.0.jar",
            "size": 144636,
            "primary": true,
            "sha1": "f2f6d43569e188ce9053ec3a53c6b6d304ca5db6",
            "sha512": "fe511f94d883a2d1b2c002af742294727aadeb3e87d48c091c2c9bc5e636e2bc87eb1180b0a07bfb15abc78f6f4378e7294e450bf16a8d1d7af79030fb2fa8f1",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.4.0+mod"
          },
          {
            "versionId": "x2E05pfA",
            "filename": "better-mob-drop-1.2.4.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/x2E05pfA/better-mob-drop-1.2.4.0-1.13~1.20.4.zip",
            "size": 49382,
            "primary": true,
            "sha1": "f8ce46daa1339fb71e04dd3a0391f8f24e2491e0",
            "sha512": "8453e42c63f84e0d44c0276b2c3a80e85dbef873939eafc54cc993b321a549b545449673d92303c887c0eb7584197955ff59d72623a41e58bc2c139653874ee1",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.4.0"
          },
          {
            "versionId": "x2E05pfA",
            "filename": "better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/x2E05pfA/better-mob-drop-i18n-1.1.0-for-better-mob-drop-1.2.4.zip",
            "size": 21355,
            "primary": false,
            "sha1": "75e258c0ceb5edd4bc8266650f587b2f76b67a4a",
            "sha512": "d8c53af60b5f1c287338a356cf20b8ef9cba1fb7ebef52ca12ff37c73c74b781a5c0274d95d8a3e03284b9057a8f876a75a99529ae3279fb3ed6ab3134f1a05c",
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
            "versionId": "FvCjik3r",
            "filename": "better_mob_drop-1.2.3.2-fix.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/FvCjik3r/better_mob_drop-1.2.3.2-fix.jar",
            "size": 217487,
            "primary": true,
            "sha1": "39887ef65a6fc3649a026f0a58446fed07a9fc00",
            "sha512": "7111987de50b2bcb5ed3e5ee9ade190005c9dcec0fce96c6c5d249aaf454b3fd5530e771154dece93a29cb6aa2e3249cc7b0b638a2c992b3bcb489b625c669e4",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.3.2-fix+mod"
          },
          {
            "versionId": "i173DqSB",
            "filename": "better_mob_drop-1.2.3.2-1.21.5~1.21.7.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/i173DqSB/better_mob_drop-1.2.3.2-1.21.5~1.21.7.zip",
            "size": 52912,
            "primary": true,
            "sha1": "5159bf5c2fbb109c51aea57964b99b397d4e2d26",
            "sha512": "4d2c0cc401611caf93e50b855495ba118b33fe36bc553c104dcbe5b22cde6375257a8cb60ab7acb6e4b58d41b3bae5a6f9d85ba65e01ee91c65017266df626d7",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.2-fix"
          },
          {
            "versionId": "i173DqSB",
            "filename": "better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/i173DqSB/better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "size": 65800,
            "primary": false,
            "sha1": "a4e7112ee8bc791295cad955ee85d3e47aeff675",
            "sha512": "fd38df59bbb78135c920319ae6657ca6811bea27fbe10e088a53198624fc53f064676ea5a211a2cd2f45c9e1ff550a47455fbf7a6f3dc5e620d161f5361650db",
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
            "versionId": "SU3QWDHC",
            "filename": "better_mob_drop-1.2.3.1-fix.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/SU3QWDHC/better_mob_drop-1.2.3.1-fix.jar",
            "size": 217500,
            "primary": true,
            "sha1": "06ddd39057fc11c3ce454bed4a005c98c4117e9d",
            "sha512": "e854d49bddd2bf1c5b42e5717d1e2b74a2e9641cd8d1d179a6edbc1d82eec83b063617d796e83dcbc81f7ce6b5ce2d68e88348624f26de05af973da712c6ffaa",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.3.1-fix+mod"
          },
          {
            "versionId": "i0xor0v0",
            "filename": "better_mob_drop-1.2.3.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/i0xor0v0/better_mob_drop-1.2.3.1-1.21~1.21.4.zip",
            "size": 52921,
            "primary": true,
            "sha1": "cd46f371e3928227d69b6b1264c348d6327332ea",
            "sha512": "cfdaea8551bff1d56a1845081658144bd45f7805a65a08a42c7e9f4c357147ec9fffbdab9a7f83b7dc5f5777b6008582f9bd422ad2d5d239d65b54378f697cae",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.1-fix"
          },
          {
            "versionId": "i0xor0v0",
            "filename": "better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/i0xor0v0/better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "size": 65800,
            "primary": false,
            "sha1": "a4e7112ee8bc791295cad955ee85d3e47aeff675",
            "sha512": "fd38df59bbb78135c920319ae6657ca6811bea27fbe10e088a53198624fc53f064676ea5a211a2cd2f45c9e1ff550a47455fbf7a6f3dc5e620d161f5361650db",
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
            "versionId": "tBUXl990",
            "filename": "better_mob_drop-1.2.3.0-fix.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/tBUXl990/better_mob_drop-1.2.3.0-fix.jar",
            "size": 203639,
            "primary": true,
            "sha1": "073642bce95a30ca0c5096680f5821ed5ba028d1",
            "sha512": "602df8a890bf766a7277332f6b810d99eb752dc013306ddf73a1a9cc7fdc78054ef54cd85b0f3d58a4cb27ab6e8c8cf012f674f393ce0bea9513bd0f77f4e24e",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.3.0-fix+mod"
          },
          {
            "versionId": "T8ohgZTq",
            "filename": "better_mob_drop-1.2.3.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/T8ohgZTq/better_mob_drop-1.2.3.0-1.13~1.20.4.zip",
            "size": 49350,
            "primary": true,
            "sha1": "5bd12ce9eb27d89af6abbc29c9091da7903805ed",
            "sha512": "e0b1bdc23b609f5e7b7bab3963fbf89288fd35cf9d8e20a6cc25f6e50adf56fb9a5a6ebe907fe094f7ac9c1899a8659b58762201eeea7c05dc090e5301b70f67",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.0-fix"
          },
          {
            "versionId": "T8ohgZTq",
            "filename": "better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/T8ohgZTq/better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "size": 65800,
            "primary": false,
            "sha1": "a4e7112ee8bc791295cad955ee85d3e47aeff675",
            "sha512": "fd38df59bbb78135c920319ae6657ca6811bea27fbe10e088a53198624fc53f064676ea5a211a2cd2f45c9e1ff550a47455fbf7a6f3dc5e620d161f5361650db",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.0-fix"
          },
          {
            "versionId": "T8ohgZTq",
            "filename": "better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/T8ohgZTq/better_mob_drop-i18n-1.0.1-for-better_mob_drop-1.2.3.zip",
            "size": 65800,
            "primary": false,
            "sha1": "a4e7112ee8bc791295cad955ee85d3e47aeff675",
            "sha512": "fd38df59bbb78135c920319ae6657ca6811bea27fbe10e088a53198624fc53f064676ea5a211a2cd2f45c9e1ff550a47455fbf7a6f3dc5e620d161f5361650db",
            "loaders": [
              "datapack"
            ],
            "versionNumber": "1.2.3.0-fix"
          },
          {
            "versionId": "T8ohgZTq",
            "filename": "better_mob_drop-i18n.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/T8ohgZTq/better_mob_drop-i18n.zip",
            "size": 21313,
            "primary": false,
            "sha1": "4b10783e46c197906fd6ac21a294a5fac8dc3090",
            "sha512": "cbae261b97147d1749fd7f0ec757b6385a44e620609c54068c1cccc00b7f6218ef1309fa4672e211106e2d7fae0f5eccd2df5b43e8ceef4435f288ffc65c8010",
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
            "versionId": "SrgWKlbu",
            "filename": "better_mob_drop-1.2.3.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/SrgWKlbu/better_mob_drop-1.2.3.1.jar",
            "size": 158431,
            "primary": true,
            "sha1": "dcca0da0b7bf422ba45db3d1e696bb9224d09e8f",
            "sha512": "68fc729a1856231f43145df66b8fa31f63a08f0f9f234d498770e195fc80acefcfcb1aa966f6f56c88f34cc7bbb053c0cbb16bde93ea2c6c5c42f20557dd28dc",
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
            "versionId": "ACfTuVYi",
            "filename": "better_mob_drop-1.2.3.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/ACfTuVYi/better_mob_drop-1.2.3.0.jar",
            "size": 144570,
            "primary": true,
            "sha1": "4fe0f4282470cace2d7f53c941713d2830ee416e",
            "sha512": "1579e92eaebf0300ec19e2ae967ecfe7b8fa00ef4d48fd105272e61e386eaaf73da4a4870081cf6aad667f4c57ffb50440d5c1747350b86b019fce420384651c",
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
            "versionId": "iJlA7t0W",
            "filename": "better_mob_drop-1.2.2.2.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/iJlA7t0W/better_mob_drop-1.2.2.2.jar",
            "size": 154010,
            "primary": true,
            "sha1": "bee7489bddfc4e2be3eeaa9f985cf4849e61d023",
            "sha512": "b970fee301318785c8d8c6490aa003b2bfc37de6212d2ea53e8c2c85e645eadc45e023ce7525616d8353d4fa40789d9d2744d6b7408a07a2ccb67aba0a5e32eb",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.2.2+mod"
          },
          {
            "versionId": "MWmXwRDx",
            "filename": "better_mob_drop-1.2.2.2-1.21.5.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/MWmXwRDx/better_mob_drop-1.2.2.2-1.21.5.zip",
            "size": 52928,
            "primary": true,
            "sha1": "a4df9c780e54fb3c53eb6009db24dc9a9f8db778",
            "sha512": "871812460e22100fa6029adf89d6824992166a37d2592de274bdce8246883bb3d19139b48e78678a8950d6263c96b145c615ce715359be104976564cec279974",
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
            "versionId": "iDIanDOl",
            "filename": "better_mob_drop-1.2.2.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/iDIanDOl/better_mob_drop-1.2.2.1.jar",
            "size": 472102,
            "primary": true,
            "sha1": "7f71f0b1b29ad02bdaa7d441762de9cd09dac3e9",
            "sha512": "378cc9baad773b25ffc7322df3dd520ec504390f5843deb3a24f7cb473ed2686016f3e3e742276fc7fa3d179d77206e4a1fa1eb4bf5195159f3d2fe9ab3698ee",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.2.1+mod"
          },
          {
            "versionId": "egW5F3c7",
            "filename": "better_mob_drop-1.2.2.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/egW5F3c7/better_mob_drop-1.2.2.1-1.21~1.21.4.zip",
            "size": 337060,
            "primary": true,
            "sha1": "1b2221746617b28b77e16c7ef5a191578c4fbd47",
            "sha512": "8cbf55de09fdea10656dad025b2e402418afd5f9cc3ad9469395864a27685c8696d993db543714d794d80aca7a6627e395aa723fa4ef142f52f9bb9f3dc35b39",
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
            "versionId": "IfwZg5q6",
            "filename": "better_mob_drop-1.2.2.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/IfwZg5q6/better_mob_drop-1.2.2.0.jar",
            "size": 140164,
            "primary": true,
            "sha1": "4a41bf8a731ee4940de0e9e5c52005de7cd386bd",
            "sha512": "517ef128df56e84c739c605a75d8fd40e5cf4ef1a8eeec3a5cf958136b2de889523aa96b814ea7ddee02356f4a29d75966569b0b27a73158fd87f9cff038ae39",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.2.0+mod"
          },
          {
            "versionId": "n5ZEeLp5",
            "filename": "better_mob_drop-1.2.2.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/n5ZEeLp5/better_mob_drop-1.2.2.0-1.13~1.20.4.zip",
            "size": 49365,
            "primary": true,
            "sha1": "83926965311884e0f6371dbdd41aa6fb940b0426",
            "sha512": "39056db22b91b8951da0c82c2911f177c6a67b8dbf40bcbbf51ac2c8d848b51bb769371ccff49ec1a7745844d5630d4ae0679222cae86f7b85e7e247214f773f",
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
            "versionId": "RTXCqwxs",
            "filename": "better_mob_drop-1.2.1.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/RTXCqwxs/better_mob_drop-1.2.1.1.jar",
            "size": 153009,
            "primary": true,
            "sha1": "985ff292fabf78ee3841fceeb8828d71e97a520a",
            "sha512": "6f33ae968093f061f0269766ce6e62f8e41432482e263a845e4758c48277217ded5e6b195a4c828633d039b32e6b6e183ac6b5e8e2cfd3196a748058e9db89e3",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.1.1+mod"
          },
          {
            "versionId": "V7sPF4tJ",
            "filename": "better_mob_drop-1.2.1.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/V7sPF4tJ/better_mob_drop-1.2.1.1-1.21~1.21.4.zip",
            "size": 52540,
            "primary": true,
            "sha1": "b2ca52970784e69b4e55b083e3186f3f9dade071",
            "sha512": "8a1a48d8215ef43f89c151c146d1136cae74f905bc203117a1f890cbd83f27eb888624e16bf5b7e7ed08ca9535f3620130658015e74700f54572e9b4c818a3bd",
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
            "versionId": "cd31ZsBp",
            "filename": "better_mob_drop-1.2.1.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/cd31ZsBp/better_mob_drop-1.2.1.0.jar",
            "size": 139802,
            "primary": true,
            "sha1": "6099c23fc476eb89bab1b71c17db3702a7551957",
            "sha512": "fc59f0e02327f24d9560e786a2fec9a8d27e12e2943be7e3119a1748569ad6eae39e87ad0489435347cfa4ea268db4a898d81d574255bd907b1e2a07db2e35a8",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.1.0+mod"
          },
          {
            "versionId": "Y2emD3ri",
            "filename": "better_mob_drop-1.2.1.0-1.13~1.20.4..zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/Y2emD3ri/better_mob_drop-1.2.1.0-1.13~1.20.4..zip",
            "size": 49318,
            "primary": true,
            "sha1": "4be712fdf04b7b2f0c986a87fd471d3a4b5ceace",
            "sha512": "164cd97efecbcf9aff34a63cf6ebd4e5a0f7cb776406be15b6c566df734d9e83a30b9337e0e57b7013e2a20d38e28f7596e852db1587526a0cc5d9a9321bbe29",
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
            "versionId": "BKdlnAux",
            "filename": "better_mob_drop-1.2.0.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/BKdlnAux/better_mob_drop-1.2.0.1.jar",
            "size": 132762,
            "primary": true,
            "sha1": "6a0d9e13a60c804589532e350ab1dcf3ea529c6b",
            "sha512": "ccd6bf5d1be26236eb7efca80b95bc527555ceaf4bb2ca21812a7ce59c6a03fb6859c6d6701fb7b423f1e9a08d1735fde6e5414e43e650a97aef91cd66c1b086",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.0.1+mod"
          },
          {
            "versionId": "mCQqCt4R",
            "filename": "better_mob_drop-1.2.0.1-1.21~1.21.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/mCQqCt4R/better_mob_drop-1.2.0.1-1.21~1.21.4.zip",
            "size": 41762,
            "primary": true,
            "sha1": "5e8e7ea5fb0266892667ed9f5a2cda53b1766c28",
            "sha512": "33cd14f3cb6cc4dacc4b247eb56b2a7c97e988f322db23ef72fe871c5d4c3ba09925a66e8967863fa6d9ae185147f0538a497954e42cc87cd6442a04495b01d9",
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
            "versionId": "ies6p700",
            "filename": "better_mob_drop-1.2.0.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/ies6p700/better_mob_drop-1.2.0.0.jar",
            "size": 116214,
            "primary": true,
            "sha1": "b09d1eb154985fca6d8450d82917db230b9a3336",
            "sha512": "d4b130fb370d81238145a9d2b066138d7a62b097743675dfd2f0e8dfbceb8fd6225293245be18134e5f60d89a5bc16e823871332915926897bb7bfd30c24d4b2",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.2.0.0+mod"
          },
          {
            "versionId": "oW2b3ir9",
            "filename": "better_mob_drop-1.2.0.0-1.13~1.20.4.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/oW2b3ir9/better_mob_drop-1.2.0.0-1.13~1.20.4.zip",
            "size": 38088,
            "primary": true,
            "sha1": "5c712f01936bbb70e8ef08d136a2bcdee4123b7a",
            "sha512": "7187a99c10f745d80286d230fb516f35a457b4379ce666b3e5da1ec2b0e76dc3d685f0224a0a27cbbea601ccf27c65724c7a5dcc6467a897b99a2e9a89552329",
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
        "downloads": 1677,
        "files": [
          {
            "versionId": "KQL0rC47",
            "filename": "better_mob_drop-1.1.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/KQL0rC47/better_mob_drop-1.1.1.jar",
            "size": 258891,
            "primary": true,
            "sha1": "c6027fadb06ca4faf5e2f5ee0d64d5fe654a7423",
            "sha512": "9f8652187bbf2cb0d2e5445ae5b5cd44878c907747a78611701b4284b4c48d68f95b326fa83d1121e2a4ad52c05b28ed37e4428fc6c67f263d50c8944d321d4f",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.1.1+mod"
          },
          {
            "versionId": "Xy4NCvTl",
            "filename": "better_mob_drop-1.1.1.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/Xy4NCvTl/better_mob_drop-1.1.1.zip",
            "size": 151785,
            "primary": true,
            "sha1": "b75b261c39b01cba1ef1923a6578666dd27df51e",
            "sha512": "8ac616eaf1084273ed94b587dfaeadeffc51447a76be7bb6dc69f834bcf3776d92a45a54980b826d88f02e385447fdf0c219731283fb40d0c760dad05c4d9f9e",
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
        "downloads": 282,
        "files": [
          {
            "versionId": "etnImB7b",
            "filename": "better_mob_drop-1.1.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/etnImB7b/better_mob_drop-1.1.0.jar",
            "size": 242983,
            "primary": true,
            "sha1": "5f02d14c3e6e0942f5154744d7c443ca7234a871",
            "sha512": "72e8ef1ea143eab59419fe8329c0b8c5c6c6a18ad54ba61095f26c6e7b91612bc49a98692c7624fabddb6f92f0088e2ca6438b6bec60ff65a13a0ba178e4019d",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.1.0+mod"
          },
          {
            "versionId": "bEYpW7eN",
            "filename": "better_mob_drop-1.1.0.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/bEYpW7eN/better_mob_drop-1.1.0.zip",
            "size": 138507,
            "primary": true,
            "sha1": "d62e987481df86c36115155243ca73688ee65c7e",
            "sha512": "2307929cb1e5f60f6899be7619f10b169117dacb5235d872924ca0fc2a929a97173753b085d8bcc0db987db8ed2d6c9f7e4ad49019196343c50cd61a028945a9",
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
        "downloads": 135,
        "files": [
          {
            "versionId": "3sPm6qWo",
            "filename": "reasonable_mob_drop-1.0.1.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/3sPm6qWo/reasonable_mob_drop-1.0.1.jar",
            "size": 233437,
            "primary": true,
            "sha1": "0591393c1480bdd86897604a0e9f33974554183b",
            "sha512": "cd09cd4b5a6e8cae9d7db52ef0d32a28db356c52bfa13b1550f9a9fd1c9ca80ed9632a9c209886d300cfef12735f0b4d1d8df46896e35a6010b8ea38dcc836cc",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.1+mod"
          },
          {
            "versionId": "8tOaxIJq",
            "filename": "reasonable_mob_drop-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/8tOaxIJq/reasonable_mob_drop-1.0.1.zip",
            "size": 131779,
            "primary": true,
            "sha1": "2823caeeb8fb910a403a5c238e7db48590b70577",
            "sha512": "b2a580220b730fd4add35dbc79b7fa3a3b33991a30bc956df46917c1049ba847a6146720136676d4adde120a76799d1d61331bf15bfdae5f8a88d0cbe321028d",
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
        "downloads": 122,
        "files": [
          {
            "versionId": "uLHDDAGY",
            "filename": "reasonable_mob_drop-1.0.0.jar",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/uLHDDAGY/reasonable_mob_drop-1.0.0.jar",
            "size": 170910,
            "primary": true,
            "sha1": "5e64b070693b50acc1f20687468f2f3bc695315d",
            "sha512": "cb442178b9886c01329cd5b5019eee7ddcf247a1c3469891bed128b3ffca6b91b70038d7359ed29f0c939b34353600b600f9e2c4135e95c201d2a4e906747483",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.0+mod"
          },
          {
            "versionId": "TIGNPKWe",
            "filename": "reasonable_mob_drop-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/DUx62rbS/versions/TIGNPKWe/reasonable_mob_drop-1.0.0.zip",
            "size": 90639,
            "primary": true,
            "sha1": "69a6dcdcf4f0f1428baf0c861dd9beecdbf64b72",
            "sha512": "5e99a29bddf3c0046f3a25fecc51f9dbe59da05d223b7c0ef37eabb2c4abe7dcbb73008d236cd53809b2bf609a8a062d4bb083cdb9a38adc82bc84d47fda1422",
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
    "downloads": 1550,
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
        "downloads": 115,
        "files": [
          {
            "versionId": "jjRslNOh",
            "filename": "only-survival-mode-1.1.0.jar",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/jjRslNOh/only-survival-mode-1.1.0.jar",
            "size": 126525,
            "primary": true,
            "sha1": "69ec8c438bd68e91b7287b0151016e5fbd757116",
            "sha512": "1f968f39f4c53ef7c732dc92334c7357c524fbc69ce4577000aa05c8bb30fa545caea683e7ad27511e4b44e023e6914d6a4bbcb7d08b126284572d4a7938cd45",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.1.0+mod"
          },
          {
            "versionId": "fzWYsUSe",
            "filename": "only-survival-mode-1.1.0-1.21-26.3.zip",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/fzWYsUSe/only-survival-mode-1.1.0-1.21-26.3.zip",
            "size": 68809,
            "primary": true,
            "sha1": "e81ceebbfca4d70657fe5d50c5aa2c5a91437ee5",
            "sha512": "2e13bc38838c147147553078f1b6dbf7825c54689d7eb9873e3962e4d73eac3424c310ef2ae8ca4bb1d7826db126538190c0fd1e9c754b12c6acde40d4976b2d",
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
            "versionId": "6hlK7VXu",
            "filename": "only-survival-mode-1.0.1.jar",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/6hlK7VXu/only-survival-mode-1.0.1.jar",
            "size": 136445,
            "primary": true,
            "sha1": "6eff88e65bcdbda27e7da9b88844f0aeaa19b5bd",
            "sha512": "3513360fa87303502440d497adb4d5722ad9b0eb732f98d9dd6e41cc8d1e6d937ae4e303ce412d3ce1da447866181ade7842f8f11eed30370370b7c5924c5d13",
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
        "downloads": 301,
        "files": [
          {
            "versionId": "FD6QmVN2",
            "filename": "only-survival-mode-1.0.1.jar",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/FD6QmVN2/only-survival-mode-1.0.1.jar",
            "size": 135715,
            "primary": true,
            "sha1": "eae1d9a5ac7f909d690bd21b8425ff29699c1619",
            "sha512": "9a506cf86d7637c576844ce873fe7fcb193e997532ff25d01ebd9f75cab80c87a9acd3cd213544b898c9605260633a42c03b61670f181d411e00a530956b14bf",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.1+mod"
          },
          {
            "versionId": "9tdJ2ebO",
            "filename": "Only_Survival_Mode-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/9tdJ2ebO/Only_Survival_Mode-1.0.1.zip",
            "size": 78375,
            "primary": true,
            "sha1": "8ccf9f0c0eff4900f379c58a7ae36dc3e815f3c6",
            "sha512": "ca304ad041e1f9f8e50b3e555665699a74ec4fa5f96a06cae2aa4cf0a088189caa7ba04fb972b84fff1251bcf27f1a5fcdda40e8d0bbee650ce825ef2235321d",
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
        "downloads": 651,
        "files": [
          {
            "versionId": "kqGyvaGu",
            "filename": "only-survival-mode-1.0.0.jar",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/kqGyvaGu/only-survival-mode-1.0.0.jar",
            "size": 111257,
            "primary": true,
            "sha1": "9de166b60387b2b60a35252288c2a87c15fc3283",
            "sha512": "c04bc3aa337f7a70b92ead3a6e86ebd1d885947148a8e5ad280c74c6accad9435eb8ea342edbaf19b28934fb23114dede3cbdac3e9acc27ec0ad5b71ffa54436",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.0+mod"
          },
          {
            "versionId": "pzzTXZRI",
            "filename": "Only_Survival_Mode-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/wIJqstTL/versions/pzzTXZRI/Only_Survival_Mode-1.0.0.zip",
            "size": 63449,
            "primary": true,
            "sha1": "1a3d0a3f320806c0e40ce8e07f9087fa5cb1946e",
            "sha512": "dd7a14347c3dac9e9088d71dd734ea78f751c7ffd0c7fd7b5e8ee913e7c882bdb4255a10a7e1342b42df9e1c26090688898b4cc93377be9f5bbef4e563fdb7c7",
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
    "downloads": 75810,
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
        "downloads": 3269,
        "files": [
          {
            "versionId": "cT9kTX8G",
            "filename": "glowing_players-1.1.0.jar",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/cT9kTX8G/glowing_players-1.1.0.jar",
            "size": 131676,
            "primary": true,
            "sha1": "b19501468d9681f3e96a337996a5dc11f204cbca",
            "sha512": "06066080aef5f85dc5e225ac1847f8c5971c5478d65dbd6a0b3f72cc1a2f379825328522b9c0e6f6fdb45f0f5ccb9ea6c05f3158e76747891cc4b1e57645a657",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.1.0+mod"
          },
          {
            "versionId": "6sE441Tr",
            "filename": "glowing-players-1.1.0-1.21~26.3.zip",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/6sE441Tr/glowing-players-1.1.0-1.21~26.3.zip",
            "size": 70243,
            "primary": true,
            "sha1": "393565fbc8ad91158e244c5ed632c503d907f9dc",
            "sha512": "07d8efc8f7bef37b601c48921b6c123907bf13c49eb932f5ad16ab41c4e340568f3ed9db63965feaa7b8ee77282dfc7eeab088c19b30e0bc720068dce8ae1224",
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
        "downloads": 9153,
        "files": [
          {
            "versionId": "PveLA17s",
            "filename": "glowing_players-1.0.0.jar",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/PveLA17s/glowing_players-1.0.0.jar",
            "size": 110087,
            "primary": true,
            "sha1": "bf953c974a55f9546e650c3be258653e2808586a",
            "sha512": "accd40fa164a21f353034914f5b4eaa0e94e7098ee5e52f07524f0e4443f6c67f04f73bb1028a97679a4dfcbd1c6e3530b1b3a50d1ed8c970c2187ba9f1acd1a",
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
        "downloads": 58768,
        "files": [
          {
            "versionId": "YLlF0TGr",
            "filename": "glowing_players-1.0.2.jar",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/YLlF0TGr/glowing_players-1.0.2.jar",
            "size": 149489,
            "primary": true,
            "sha1": "901d061300ec34b63aaa49561af0faf54b064f44",
            "sha512": "60dd1ac0f89237e105e508152d0b27c8970fde6b78148a6e01078078f5ef8b0bce5e7994875578e3a5e65a34d67d27d783b03608bff8c046f663577700a55898",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.2+mod"
          },
          {
            "versionId": "6UyXUOgF",
            "filename": "Glowing_Players-1.0.2.zip",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/6UyXUOgF/Glowing_Players-1.0.2.zip",
            "size": 85272,
            "primary": true,
            "sha1": "1eef29d37b843842a15deaa714d302bec4ddf939",
            "sha512": "40c89a03c2c47a0dde879b39c794730c6dc1f55fe37d5308480bff9a3ecc6dfb22cd91c36d5179853e8091b7b584a925aaeb2e0850257197dddec8a617a3c2f0",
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
        "downloads": 1056,
        "files": [
          {
            "versionId": "F9YdGTJG",
            "filename": "glowing_players-1.0.1.jar",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/F9YdGTJG/glowing_players-1.0.1.jar",
            "size": 139094,
            "primary": true,
            "sha1": "38de9eeb51d5f23d17d62a9e51eb66836b98c712",
            "sha512": "f56a024c2061d849b5e0ed6652c1d5e4f2b93ca78d6fb7d071c7b67c6c5d11fcf570f75c3e403df640736bb6227f7c39e2ad8381c2eb4669c956f75f7b668b42",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.1+mod"
          },
          {
            "versionId": "s0Apa576",
            "filename": "Glowing_Players-1.0.1.zip",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/s0Apa576/Glowing_Players-1.0.1.zip",
            "size": 77647,
            "primary": true,
            "sha1": "ea9a68f858ae4f781b633edd770a2053a5b2588d",
            "sha512": "d698acd99817562236c39d49c957a06e24f30c51b88e7f2ef73698b17e63f10c95b1d9628daae18ff0fd8af78199c98f669f393e8ef6edd38b4fb051458a3e57",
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
        "downloads": 3566,
        "files": [
          {
            "versionId": "H9Q3QjFj",
            "filename": "glowing_players-1.0.0.jar",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/H9Q3QjFj/glowing_players-1.0.0.jar",
            "size": 109375,
            "primary": true,
            "sha1": "c835c4e77d9df28cc5b6d685eb9a9aca1da25880",
            "sha512": "99f7bfda260bfc637764e74e7263f5686950ac91fb1065353ab349e7d10ccbd20f2ca4493cdc8ddf1c7747ece6d3df4d0bf3cffe2cd0c0e503ea03f1f0074062",
            "loaders": [
              "fabric",
              "forge",
              "quilt"
            ],
            "versionNumber": "1.0.0+mod"
          },
          {
            "versionId": "8CLlLGnk",
            "filename": "Glowing_Players-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/z5l00wq2/versions/8CLlLGnk/Glowing_Players-1.0.0.zip",
            "size": 61497,
            "primary": true,
            "sha1": "9a023b2ac31256a2c0c5eabaa5b5f8152f4fc59f",
            "sha512": "62fdbae52ca6228dbab3c74d972f0ea98ce0e9448a6c4901c8b351da5774e3fc30783b5eeb7cc8b9851d6af80930675572f6c02a0f517f3eb9b8fdadd61e6d8c",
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
    "downloads": 193,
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
        "downloads": 193,
        "files": [
          {
            "versionId": "lG50jG6a",
            "filename": "magical_dye-1.0.0.jar",
            "url": "https://cdn.modrinth.com/data/ucfRuKlc/versions/lG50jG6a/magical_dye-1.0.0.jar",
            "size": 74746,
            "primary": true,
            "sha1": "468be69f01ccd2dc7ae6abda6785c0d561cd281b",
            "sha512": "a62a9c69fdd54ae050699fe91fba7f82a9bbb6375ef57a5073dfd8f1c3dd56b985e5a0db00abda91291899513396a312a7feb793f36eeb827c840270be6d2203",
            "loaders": [
              "fabric",
              "forge",
              "neoforge",
              "quilt"
            ],
            "versionNumber": "1.0.0+mod"
          },
          {
            "versionId": "c8aalccb",
            "filename": "Magical_Dye-1.0.0.zip",
            "url": "https://cdn.modrinth.com/data/ucfRuKlc/versions/c8aalccb/Magical_Dye-1.0.0.zip",
            "size": 28903,
            "primary": true,
            "sha1": "2e760a4cac4cdac65c812c4fdfe79fba2f1cedff",
            "sha512": "ed408d61fdc971bd2c057a1f6bf4718b4ef4c8fec64215f005cf038305544f4e9a52d43b1267f856d512dd8807e585bc48bec5ce192a513476fc67e493c08f5b",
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
