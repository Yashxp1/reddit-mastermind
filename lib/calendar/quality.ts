import { GeneratedPost } from '../types';

export function scorePost(post: GeneratedPost): number {
  let score = 9;

  if (post.replies.length === 0) score -= 2;
  if (post.content.length > 900) score -= 1;
  if (/buy|signup|try/i.test(post.content)) score -= 2;

  return Math.max(6, score);
}
