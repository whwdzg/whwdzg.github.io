import { describe, expect, it } from 'vitest';
import { isCollabVideo, isRepostVideo } from './video';

describe('isRepostVideo', () => {
  it('detects YouTube / 转载 descriptions', () => {
    expect(isRepostVideo({ status: 'public', description: '本视频转载自YouTube，UP主：Minecraft' })).toBe(true);
    expect(isRepostVideo({ status: 'live', description: 'https://youtu.be/example' })).toBe(true);
  });

  it('detects collaboration staff lists', () => {
    expect(isCollabVideo({ staff: [{ mid: 1, name: 'A', role: 'UP主', avatar: '' }] })).toBe(true);
    expect(isCollabVideo({ staff: [] })).toBe(false);
  });

  it('does not mark collections or original notes', () => {
    expect(isRepostVideo({ status: 'collection', description: '转载的官方短视频' })).toBe(false);
    expect(isRepostVideo({ status: 'public', description: '原创直播回放' })).toBe(false);
  });
});
