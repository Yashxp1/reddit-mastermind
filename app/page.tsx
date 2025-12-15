import CampaignForm from '@/components/campaignForm';
import { FaReddit } from 'react-icons/fa6';

const page = () => {
  return (
    <main className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold gap-2 flex items-center justify-center">
        <FaReddit className="text-orange-600" /> Reddit Mastermind
      </h1>
      <CampaignForm />
    </main>
  );
};

export default page;
