import { randomUUID } from 'crypto';
import { PostPlan } from '../types';

export function generatePlan(
  queries: string[],
  subreddits: string[],
  postsPerWeek: number
): PostPlan[] {
  const plans: PostPlan[] = [];

  for (let i = 0; i < postsPerWeek; i++) {
    plans.push({
      id: randomUUID(),
      topic: queries[i % queries.length],
      subreddit: subreddits[i % subreddits.length],
      intent: i % 2 === 0 ? 'question' : 'advice',
    });
  }

  return plans;
}
