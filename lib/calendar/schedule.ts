import { ScheduledPost } from '../types';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function schedulePosts(posts: ScheduledPost[]): ScheduledPost[] {
  return posts.map((post, i) => ({
    ...post,
    day: DAYS[i % DAYS.length],
    time: `${9 + (i % 8)}:00`,
  }));
}
