import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { RedditPost } from '@/lib/types';

export default function PostCard({ post }: { post: RedditPost }) {
  return (
    <Card>
      <CardContent className="space-y-3 p-4">
        <div className="text-sm font-medium">
          {post.authorPersona.name} in {post.subreddit}
        </div>

        <div className="text-sm whitespace-pre-wrap">{post.content}</div>

        <div className="text-xs">Quality score: {post.qualityScore}/10</div>

        {post.replies.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              {post.replies.map((reply, i) => (
                <div key={i} className="text-sm">
                  <strong>{reply.persona.name}:</strong> {reply.content}
                </div>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
