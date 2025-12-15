import { Check } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const subreddits = [
  {
    name: 'SaaS',
    description:
      'A community for building and scaling Software-as-a-Service products discussions around pricing growth churn marketing and real founder problems.',
  },
  {
    name: 'Entrepreneur',
    description:
      'A broad entrepreneurship community covering business ideas startups freelancing failures lessons and practical advice across all industries.',
  },
  {
    name: 'Startups',
    description:
      'Focused on startup execution product building funding hiring growth strategies lessons from early-stage to scaling companies.',
  },
  {
    name: 'SideProjects',
    description:
      'A maker-driven community for sharing and getting feedback on side projects, MVPs, indie products, and early-stage ideas built outside full-time work.',
  },
];

const Subreddits = () => {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Select Subreddits</label>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="w-full font-normal justify-between">
            Subreddits
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-full">
          {subreddits.map((subreddit) => (
            <DropdownMenuItem
              key={subreddit.name}
              className="flex w-full items-start gap-2 cursor-pointer"
            >
              <div className="flex flex-col w-full">
                <span className="">{subreddit.name}</span>
                <span className="text-xs text-muted-foreground">
                  {subreddit.description.length > 50
                    ? subreddit.description.slice(0, 50) + '...'
                    : subreddit.description}
                </span>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default Subreddits;
