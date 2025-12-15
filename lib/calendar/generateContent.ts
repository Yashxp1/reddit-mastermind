import { gemini } from '@/lib/gemini';
import { GeneratedPost, ScheduledPost } from '../types';

function extractText(res: any): string {
  return (
    res?.candidates?.[0]?.content?.parts
      ?.map((p: any) => p.text)
      .filter(Boolean)
      .join(' ')
      .trim() || ''
  );
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateContent(
  post: ScheduledPost,
  companyInfo: string
): Promise<GeneratedPost> {
  await sleep(12000);

  const postPrompt = `
Write a Reddit ${post.intent} post.

Persona: ${post.authorPersona.name} (${post.authorPersona.tone})
Subreddit: ${post.subreddit}
Topic: ${post.topic}

Rules:
- No marketing language
- No CTA
- Sound like a real founder
- 120–180 words
`;

  const postRes = await gemini(postPrompt);
  const content = extractText(postRes);

  const replies = [];

  for (const persona of post.replyPersonas) {
    await sleep(12000);

    const replyPrompt = `
Reply naturally to the post above.

Persona: ${persona.name} (${persona.tone})
Rules:
- 40–80 words
- Can disagree or add nuance
- Reference the original post
`;

    const replyRes = await gemini(replyPrompt);
    const replyContent = extractText(replyRes);

    replies.push({
      persona,
      content: replyContent,
    });
  }

  return {
    ...post,
    content,
    replies,
    qualityScore: 0,
  };
}
