import { Button } from '@/components/ui/button';
import Link from 'next/link';

const page = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <Link href="/home">
        <Button>Go to home</Button>
      </Link>
    </div>
  );
};

export default page;
