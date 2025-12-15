'use client';
import { Input } from '@/components/ui/input';
import LLmQuesries from './LLmQuesries';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FaReddit } from 'react-icons/fa';
import PersonaSelector from './Persona';
import Subreddits from './Subreddits';
import { RedditPost } from '@/lib/types';

const Page = () => {
  const [formData, setFormData] = useState({
    companyInfo: '',
    personas: [],
    queries: [],
    subreddits: [],
    postsPerWeek: 0,
  });

  const [loading, setLoading] = useState(false);
  const [calendar, setCalendar] = useState<RedditPost[]>([]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/calendar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.schedule) {
        setCalendar(data.schedule);
      }
    } catch (error) {
      console.error('Error generating calendar:', error);
    } finally {
      setLoading(false);
    }
  };

  const [queries, setQueries] = useState<string[]>([]);
  const [personas, setPersonas] = useState<string[]>([]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl rounded-2xl border p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold mb-2 flex items-center gap-2 justify-center">
            <FaReddit className="text-orange-600 size-10" /> Reddit Mastermind
          </h1>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Company Information</label>
            <Input placeholder="Enter your company details..." />
          </div>

          <div className="space-y-2">
            <PersonaSelector value={personas} onChange={setPersonas} />
          </div>

          <div className="space-y-2">
            <Subreddits />
          </div>

          <LLmQuesries value={queries} onChange={setQueries} />

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Number of posts per week
            </label>
            <Input type="number" placeholder="e.g. 5" />
          </div>

          <Button variant="primary" className="w-full">
            Launch Campaign
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Page;
