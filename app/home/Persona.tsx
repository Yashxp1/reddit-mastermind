'use client';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Check } from 'lucide-react';

type Persona = {
  id: string;
  name: string;
  description: string;
};

const PERSONAS: Persona[] = [
  {
    id: 'yash',
    name: 'Yash',
    description: 'Curious practitioner who asks genuine questions',
  },
  {
    id: 'maya',
    name: 'Maya',
    description: 'Experienced professional with structured answers',
  },
  {
    id: 'sam',
    name: 'Sam',
    description: 'Skeptic who challenges claims and asks for tradeoffs',
  },
  {
    id: 'emma',
    name: 'Emma ',
    description: 'Peer sharer who adds short personal experiences',
  },
];

type Props = {
  value: string[];
  onChange: (ids: string[]) => void;
};

export default function PersonaSelector({ value, onChange }: Props) {
  const toggle = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter((v) => v !== id));
    } else {
      onChange([...value, id]);
    }
  };

  const label =
    value.length === 0
      ? 'Select personas'
      : `${value.length} persona${value.length > 1 ? 's' : ''} selected`;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Personas</label>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="w-full justify-between font-normal">
            {label}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-full">
          <DropdownMenuLabel>Available Personas</DropdownMenuLabel>
          <DropdownMenuSeparator />

          {PERSONAS.map((persona) => {
            const selected = value.includes(persona.id);

            return (
              <DropdownMenuItem
                key={persona.id}
                onClick={() => toggle(persona.id)}
                className="flex items-start gap-2 cursor-pointer"
              >
                <div className="mt-1 h-4 w-4">
                  {selected && <Check className="h-4 w-4" />}
                </div>

                <div className="flex flex-col">
                  <span className="font-medium">{persona.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {persona.description}
                  </span>
                </div>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
