/** B 站评论快照 / Snapshot comments styled like the guestbook and MCMOD cards. */
import { useEffect, useState } from 'react';
import { CommentRegular, OpenRegular } from '@fluentui/react-icons';
import { formatDate, formatViews } from '../../lib/format';
import type { BilibiliCommentEmoji, BilibiliCommentImage, BilibiliCommentReply } from '../../data/bilibili-comments';

interface CommentLike {
  id: string;
  author: string;
  avatar: string;
  text: string;
  likes: number;
  replyCount?: number;
  date: string;
  emojis?: BilibiliCommentEmoji[];
  images?: BilibiliCommentImage[];
  replies?: BilibiliCommentReply[];
}

function RichText({ text, emojis }: { text: string; emojis?: BilibiliCommentEmoji[] }) {
  const map = new Map((emojis ?? []).map((emoji) => [emoji.token, emoji]));
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <p>
      {parts.map((part, index) => {
        const emoji = map.get(part);
        return emoji
          ? <img key={index} className="bili-comment-emoji" src={emoji.url} alt={emoji.token} title={emoji.token} loading="lazy" referrerPolicy="no-referrer" />
          : <span key={index}>{part}</span>;
      })}
    </p>
  );
}

function CommentImages({ images }: { images?: BilibiliCommentImage[] }) {
  if (!images?.length) return null;
  return (
    <div className="bili-comment-images">
      {images.map((image) => (
        <a key={image.url} href={image.url} target="_blank" rel="noopener noreferrer" className={image.animated ? 'is-animated' : ''}>
          <img src={image.url} alt="" loading="lazy" referrerPolicy="no-referrer" data-lightbox="on" />
          {image.animated && <span>GIF</span>}
        </a>
      ))}
    </div>
  );
}

function ReplyItem({ reply }: { reply: BilibiliCommentReply }) {
  return (
    <article className="bili-reply-card">
      <img className="bili-reply-card__avatar" src={reply.avatar} alt="" width={26} height={26} loading="lazy" referrerPolicy="no-referrer" />
      <div className="bili-reply-card__body">
        <div className="bili-reply-card__meta">
          <strong>{reply.author}</strong>
          {reply.date && <span>{formatDate(reply.date)}</span>}
          {reply.likes > 0 && <span>{formatViews(reply.likes)} 赞</span>}
        </div>
        <div className="bili-reply-card__text"><RichText text={reply.text} emojis={reply.emojis} /></div>
        <CommentImages images={reply.images} />
      </div>
    </article>
  );
}

function ReplyList({ replies, totalReplies, sourceUrl }: { replies: BilibiliCommentReply[]; totalReplies: number; sourceUrl?: string }) {
  const [visible, setVisible] = useState(10);
  useEffect(() => setVisible(10), [replies]);
  const shown = replies.slice(0, visible);
  return (
    <>
      <div className="bili-reply-list">
        {shown.map((reply) => <ReplyItem key={reply.id} reply={reply} />)}
      </div>
      {visible < replies.length && (
        <button type="button" className="bili-comment-replies__more" onClick={() => setVisible((value) => value + 10)}>
          再显示 {Math.min(10, replies.length - visible)} 条楼中楼
        </button>
      )}
      {totalReplies > replies.length && sourceUrl && (
        <a className="bili-comment-replies__more" href={sourceUrl} target="_blank" rel="noopener noreferrer">
          还有 {totalReplies - replies.length} 条回复，去 B 站查看 <OpenRegular aria-hidden />
        </a>
      )}
    </>
  );
}

export function BilibiliComments({ comments, sourceUrl, count }: { comments: CommentLike[]; sourceUrl?: string; count?: number }) {
  const [visibleCount, setVisibleCount] = useState(100);
  useEffect(() => setVisibleCount(100), [comments]);
  const visibleComments = comments.slice(0, visibleCount);
  return (
    <section className="bili-comments">
      <div className="bili-comments__head">
        <div className="bili-comments__title">
          <p className="eyebrow">BILIBILI · COMMENTS</p>
          <h3><CommentRegular aria-hidden /> 评论</h3>
        </div>
        <div className="bili-comments__head-actions">
          <span className="bili-comments__count">
            {comments.length ? `${comments.length} 条 · 共 ${formatViews(count ?? comments.length)}` : '暂无评论快照'}
          </span>
          {sourceUrl && (
            <a className="bili-comments__source" href={sourceUrl} target="_blank" rel="noopener noreferrer">
              打开 B 站评论区 <OpenRegular aria-hidden />
            </a>
          )}
        </div>
      </div>

      {comments.length ? (
        <>
        <div className="bili-comment-list">
          {visibleComments.map((comment) => {
            const replies = comment.replies ?? [];
            const totalReplies = comment.replyCount ?? replies.length;
            return (
              <article className="bili-comment-card" key={comment.id}>
                <img className="bili-comment-card__avatar" src={comment.avatar} alt={`${comment.author} 的头像`} width={36} height={36} loading="lazy" referrerPolicy="no-referrer" />
                <div className="bili-comment-card__body">
                  <div className="bili-comment-card__meta">
                    <strong>{comment.author}</strong>
                    {comment.date && <span>{formatDate(comment.date)}</span>}
                    <span className="bili-comment-card__tag">B 站</span>
                  </div>
                  <div className="bili-comment-card__text"><RichText text={comment.text} emojis={comment.emojis} /></div>
                  <CommentImages images={comment.images} />

                  <div className="bili-comment-card__footer">
                    {comment.likes > 0 && <span>赞 {formatViews(comment.likes)}</span>}
                    {totalReplies > 0 && <span>回复 {formatViews(totalReplies)}</span>}
                    {sourceUrl && <a href={sourceUrl} target="_blank" rel="noopener noreferrer">查看原评论 <OpenRegular aria-hidden /></a>}
                  </div>

                  {replies.length > 0 && (
                    <details className="bili-comment-replies">
                      <summary><CommentRegular aria-hidden /> 楼中楼 · 已载入 {replies.length}/{totalReplies}</summary>
                      <ReplyList replies={replies} totalReplies={totalReplies} sourceUrl={sourceUrl} />
                    </details>
                  )}
                  {!replies.length && totalReplies > 0 && sourceUrl && (
                    <a className="bili-comment-replies__more" href={sourceUrl} target="_blank" rel="noopener noreferrer">
                      {totalReplies} 条回复，去 B 站查看 <OpenRegular aria-hidden />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        {visibleCount < comments.length && (
          <button type="button" className="bili-comments__more" onClick={() => setVisibleCount((value) => value + 100)}>
            继续显示评论（剩余 {comments.length - visibleCount} 条）
          </button>
        )}
        </>
      ) : (
        <p className="bili-comments__empty"><CommentRegular aria-hidden /> 该条目暂无本地评论快照，可以前往 B 站查看完整评论区。</p>
      )}
    </section>
  );
}
