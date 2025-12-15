import { generatePlan } from '@/lib/calendar/plan';
import { assignPersonas } from '@/lib/calendar/personas';
import { schedulePosts } from '@/lib/calendar/schedule';
import { generateContent } from '@/lib/calendar/generateContent';
import { scorePost } from '@/lib/calendar/quality';
import { saveCalendar } from '@/lib/calendar/persist';
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export const POST = async (req: NextRequest) => {
  try {
    const { companyInfo, personas, queries, subreddits, postsPerWeek } =
      await req.json();

    if (!companyInfo || !personas || !queries || !subreddits) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const campaignId = crypto.randomUUID();
    const weekIndex = 0;

    const plan = generatePlan(queries, subreddits, postsPerWeek);
    const withPersonas = assignPersonas(plan, personas);
    const scheduled = schedulePosts(withPersonas);

    const posts = [];

    for (const post of scheduled) {
      const generated = await generateContent(post, companyInfo);
      generated.qualityScore = scorePost(generated);
      posts.push(generated);
    }

    if (posts.length === 0) {
      return NextResponse.json(
        { error: 'Failed to generate content' },
        { status: 500 }
      );
    }

    const calendar = await saveCalendar(campaignId, weekIndex, posts);

    return NextResponse.json(
      {
        campaignId,
        calendar,
        posts,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
};
