'use client';

import { useEffect, useState } from 'react';
import CalendarView from '@/components/calendarView';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Page() {
  const [data, setData] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('calendar');
    if (stored) setData(JSON.parse(stored));
  }, []);

  if (!data) return <div className="p-6">No calendar generated.</div>;

  const { campaignId, posts } = data;

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-semibold">Weekly Content Calendar</h1>

      <CalendarView posts={posts} />

      {!posts ? (
        <Link href="/">
          <Button>Go back</Button>
        </Link>
      ) : (
        <Button
          onClick={async () => {
            setIsGenerating(true);
            const res = await fetch('/api/calendar/next-week', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ campaignId }),
            });

            const nextWeek = await res.json();

            setData({
              campaignId,
              posts: nextWeek.posts,
            });

            localStorage.setItem(
              'calendar',
              JSON.stringify({
                campaignId,
                posts: nextWeek.posts,
              })
            );
            setIsGenerating(false);
          }}
        >
          {isGenerating ? 'Generating...' : 'Generate Next Week'}
        </Button>
      )}
    </main>
  );
}
