import { supabase } from '../supabse';
import { GeneratedPost } from '../types';

export async function saveCalendar(
  campaignId: string,
  weekIndex: number,
  posts: GeneratedPost[]
) {
  const { data: calendar, error } = await supabase
    .from('calendars')
    .insert({
      campaign_id: campaignId,
      week_index: weekIndex,
      week_start: new Date().toISOString(),
      quality_score: Math.round(
        posts.reduce((a, b) => a + b.qualityScore, 0) / posts.length
      ),
    })
    .select('*')
    .single();

  if (error) {
    console.error('Error saving calendar:', error);
    return;
  }

  const rows = posts.flatMap((post) => [
    {
      calendar_id: calendar.id,
      subreddit: post.subreddit,
      day: post.day,
      time: post.time,
      persona: post.authorPersona.name,
      type: 'post',
      content: post.content,
      quality_score: post.qualityScore,
    },
    ...post.replies.map((r) => ({
      calendar_id: calendar.id,
      subreddit: post.subreddit,
      day: post.day,
      time: post.time,
      persona: r.persona.name,
      type: 'comment',
      parent_id: post.id,
      content: r.content,
      quality_score: post.qualityScore,
    })),
  ]);

  await supabase.from('posts').insert(rows);

  return calendar;
}
