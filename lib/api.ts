export async function generateCalendar(payload: any) {
  const res = await fetch('/api/calendar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error('Failed to generate calendar');
  return res.json();
}

export async function generateNextWeek(campaignId: string) {
  const res = await fetch('/api/calendar/next-week', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ campaignId }),
  });

  if (!res.ok) throw new Error('Failed to generate next week');
  return res.json();
}
