'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Plus } from 'lucide-react';

type Props = {
  value: string[];
  onChange: (queries: string[]) => void;
};

export default function LLmQuesries({ value, onChange }: Props) {
  const [input, setInput] = useState('');

  const addQuery = () => {
    if (!input.trim()) return;
    onChange([...value, input.trim()]);
    setInput('');
  };

  const removeQuery = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium">ChatGPT Queries to Target</label>

      <div className="flex gap-2">
        <Input
          placeholder="e.g. How do startups get leads from Reddit?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addQuery()}
        />
        <Button type="button" onClick={addQuery}>
          <Plus size={16} />
        </Button>
      </div>

      {value.length > 0 && (
        <ul className="space-y-2">
          {value.map((query, index) => (
            <li
              key={index}
              className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
            >
              <span>{query}</span>
              <button
                type="button"
                onClick={() => removeQuery(index)}
                className="text-muted-foreground hover:text-destructive"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
