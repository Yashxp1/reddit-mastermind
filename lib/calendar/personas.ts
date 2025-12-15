import { Persona, PostPlan, ScheduledPost } from '../types';

export function assignPersonas(
  plans: PostPlan[],
  personas: Persona[]
): ScheduledPost[] {
  return plans.map((plan, idx) => {
    const author = personas[idx % personas.length];
    const replies = personas.filter((p) => p.id !== author.id).slice(0, 2);

    return {
      ...plan,
      authorPersona: author,
      replyPersonas: replies,
      day: '',
      time: '',
    };
  });
}
