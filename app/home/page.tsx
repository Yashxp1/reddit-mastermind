'use client';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import LLmQuesries from './LLmQuesries';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FaReddit } from 'react-icons/fa';

const Page = () => {
  const [queries, setQueries] = useState<string[]>([]);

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
            <label className="text-sm font-medium">Select Persona</label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="w-full font-normal justify-between">
                  Choose a persona
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-full">
                <DropdownMenuLabel>Available Personas</DropdownMenuLabel>
                <DropdownMenuSeparator />

                <DropdownMenuItem className="flex flex-col items-start gap-1">
                  <span className="font-semibold">Alex</span>
                  <p className="text-sm text-muted-foreground">
                    Curious practitioner who asks genuine questions
                  </p>
                </DropdownMenuItem>

                <DropdownMenuItem className="flex flex-col items-start gap-1">
                  <span className="font-semibold">Maya</span>
                  <p className="text-sm text-muted-foreground">
                    Experienced professional with structured answers
                  </p>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Target Subreddits</label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="w-full font-normal justify-between">
                  Select subreddits
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-full">
                <DropdownMenuItem>r/SaaS</DropdownMenuItem>
                <DropdownMenuItem>r/Entrepreneur</DropdownMenuItem>
                <DropdownMenuItem>r/Startup</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
