export type Persona = {
  id: string;
  name: string;
  tone: string;
};

export type PostPlan = {
  id: string;
  topic: string;
  subreddit: string;
  intent: 'question' | 'advice' | 'experience';
};

export type ScheduledPost = PostPlan & {
  day: string;
  time: string;
  authorPersona: Persona;
  replyPersonas: Persona[];
};

export type GeneratedPost = ScheduledPost & {
  content: string;
  replies: {
    persona: Persona;
    content: string;
  }[];
  qualityScore: number;
};

export type Calendar = {
  weekStart: string;
  posts: GeneratedPost[];
};

export type RedditReply = {
  persona: Persona;
  content: string;
};

export type RedditPost = {
  id: string;
  subreddit: string;
  day: string;
  time: string;
  authorPersona: Persona;

  content: string;
  replies: RedditReply[];

  intent: 'question' | 'advice' | 'experience';
  qualityScore: number;
};
