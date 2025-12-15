'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from './ui/label';

export default function CampaignForm() {
  const router = useRouter();

  const [companyInfo, setCompanyInfo] = useState('');
  const [personas, setPersonas] = useState('');
  const [queries, setQueries] = useState('');
  const [subreddits, setSubreddits] = useState('');
  const [postsPerWeek, setPostsPerWeek] = useState(5);

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    const payload = {
      companyInfo,
      personas: personas.split('\n').map((p, i) => ({
        id: String(i),
        name: p,
        tone: 'neutral',
      })),
      queries: queries.split('\n'),
      subreddits: subreddits.split('\n'),
      postsPerWeek,
    };

    const res = await fetch('/api/calendar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    localStorage.setItem('calendar', JSON.stringify(data));
    router.push('/calendar');
    setIsLoading(false);
  };

  return (
    <div className="space-y-3">
      <Label>Company info</Label>
      <Textarea
        placeholder="Company info"
        value={companyInfo}
        onChange={(e) => setCompanyInfo(e.target.value)}
      />
      <Label>Personas</Label>
      <Textarea
        placeholder="Personas (one per line)"
        value={personas}
        onChange={(e) => setPersonas(e.target.value)}
      />
      <Label>Queries / topics</Label>
      <Textarea
        placeholder="Queries / topics (one per line)"
        value={queries}
        onChange={(e) => setQueries(e.target.value)}
      />
      <Label>Subreddits</Label>
      <Textarea
        placeholder="Subreddits (one per line)"
        value={subreddits}
        onChange={(e) => setSubreddits(e.target.value)}
      />
      <Label>Posts per week</Label>
      <Input
        type="number"
        placeholder="Posts per week"
        value={postsPerWeek}
        onChange={(e) => setPostsPerWeek(Number(e.target.value))}
      />
      <Button
        onClick={handleSubmit}
        disabled={isLoading}
        className="w-full"
        variant="primary"
      >
        {isLoading ? 'Generating...' : 'Generate Calendar'}
      </Button>
    </div>
  );
}
