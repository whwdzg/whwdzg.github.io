/** Metadata derived from a Bilibili archive entry. */
import type { Video } from '../data/videos';

/** Whether the description identifies the upload as a repost from another creator/platform. */
export function isRepostVideo(video: Pick<Video, 'status' | 'description' | 'note'>): boolean {
  if (video.status === 'collection') return false;
  const text = `${video.description} ${video.note ?? ''}`;
  return /(转载|搬运|转自|YouTube|youtu\.be|原始上传|原作者|UP主[:：])/i.test(text);
}

/** Whether the Bilibili video has a collaboration staff list. */
export function isCollabVideo(video: Pick<Video, 'staff'>): boolean {
  return Boolean(video.staff?.length);
}
