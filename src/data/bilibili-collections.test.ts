import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BILIBILI_COLLECTIONS, collectionForBvid } from './bilibili-collections';

describe('bilibili collection snapshot', () => {
  it('contains all synced UGC seasons', () => {
    expect(BILIBILI_COLLECTIONS).toHaveLength(6);
    expect(BILIBILI_COLLECTIONS.map((collection) => collection.title)).toEqual([
      'Minecraft 官方短视频',
      'Hypixel 官方短视频',
      '来福日常 - 全程录播',
      'Hypixel日常 - 全程录播',
      'Minecraft 官方视频',
      'Hypixel 官方视频',
    ]);
    for (const collection of BILIBILI_COLLECTIONS) {
      expect(collection.count).toBe(
        collection.sections.reduce((sum, section) => sum + section.episodes.length, 0),
      );
    }
  });

  it('has all episodes with covers, titles and dates', () => {
    const episodes = BILIBILI_COLLECTIONS.flatMap((collection) =>
      collection.sections.flatMap((section) => section.episodes),
    );
    expect(episodes).toHaveLength(BILIBILI_COLLECTIONS.reduce((sum, collection) => sum + collection.count, 0));
    for (const episode of episodes) {
      expect(episode.title.length).toBeGreaterThan(0);
      expect(episode.bvid).toMatch(/^BV[0-9A-Za-z]+$/);
      expect(episode.url).toContain(episode.bvid);
      expect(episode.cover).toMatch(/^\/media\/bilibili\/collections\/\d+\/.+\.webp$/);
      if (episode.date) expect(episode.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (episode.cover) expect(existsSync(`public${episode.cover}`)).toBe(true);
    }
  });

  it('maps the archive collection card to its season', () => {
    expect(collectionForBvid('BV1tWvKe5E8p')?.seasonId).toBe(3513313);
    expect(collectionForBvid('BV1SD4ZeMEjM')?.seasonId).toBe(3832038);
    expect(collectionForBvid('BV1mG4p62E17')?.seasonId).toBe(9521756);
    expect(collectionForBvid('BV1LW13zxEWy')?.seasonId).toBe(9679773);
    expect(collectionForBvid('BV1Gm25z8Eco')?.seasonId).toBe(9910967);
    expect(collectionForBvid('BV1Qm25z8EZR')?.seasonId).toBe(9910975);
    expect(collectionForBvid('BV000')).toBeUndefined();
  });
});
