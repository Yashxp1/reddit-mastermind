import { RedditPost } from '@/lib/types';
import PostCard from './postCard';

export default function CalendarView({ posts }: { posts?: RedditPost[] }) {
  if (!posts || posts.length === 0) {
    return <div>No posts generated.</div>;
  }

  const grouped = posts.reduce((acc, post) => {
    acc[post.day] = acc[post.day] || [];
    acc[post.day].push(post);
    return acc;
  }, {} as Record<string, RedditPost[]>);

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([day, dayPosts]) => (
        <div key={day} className="space-y-3">
          <h2 className="font-medium">{day}</h2>
          {dayPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ))}
    </div>
  );
}
