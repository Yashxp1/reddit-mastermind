import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabse';
import { generateContent } from '@/lib/calendar/generateContent';
import { scorePost } from '@/lib/calendar/quality';
import { saveCalendar } from '@/lib/calendar/persist';
import { assignPersonas } from '@/lib/calendar/personas';
import { schedulePosts } from '@/lib/calendar/schedule';
import { generatePlan } from '@/lib/calendar/plan';

export const POST = async (req: NextRequest) => {
  const { campaignId } = await req.json();

  const { data: lastCalendar } = await supabase
    .from('calendars')
    .select('*')
    .eq('campaign_id', campaignId)
    .order('week_index', { ascending: false })
    .limit(1)
    .single();

  if (!lastCalendar) {
    return NextResponse.json({ error: 'No calendar found' }, { status: 404 });
  }

  const { data: campaign } = await supabase
    .from('campaigns')
    .select('*')
    .eq('id', campaignId)
    .single();

  const { data: personas } = await supabase
    .from('personas')
    .select('*')
    .eq('campaign_id', campaignId);

  if (!personas || personas.length === 0) {
    return NextResponse.json({ error: 'No personas found' }, { status: 404 });
  }

  const usedTopics = new Set(
    (
      await supabase
        .from('posts')
        .select('content')
        .eq('calendar_id', lastCalendar.id)
    ).data?.map((p) => p.content.slice(0, 50))
  );

  const freshQueries = campaign.queries.filter(
    (q: string) => !usedTopics.has(q)
  );

  const plans = generatePlan(
    freshQueries,
    campaign.subreddits,
    campaign.posts_per_week
  );

  const scheduled = schedulePosts(assignPersonas(plans, personas));

  const posts = [];
  for (const post of scheduled) {
    const generated = await generateContent(post, campaign.company_info);
    generated.qualityScore = scorePost(generated);
    posts.push(generated);
  }

  const calendar = await saveCalendar(
    campaignId,
    lastCalendar.week_index + 1,
    posts
  );

  return NextResponse.json({ calendar, posts });
};
