import React from 'react';
import { Campaign } from '../types';
import { Heart } from 'lucide-react';

interface CampaignCardProps {
  campaign: Campaign;
  onDonate: (campaignName: string) => void;
}

const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, onDonate }) => {
  const percentage = Math.min(100, Math.round((campaign.raised / campaign.goal) * 100));

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={campaign.image}
          alt={campaign.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-700 uppercase tracking-wide">
          {campaign.category}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{campaign.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">{campaign.description}</p>
        
        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-brand-600">৳{campaign.raised.toLocaleString()}</span>
            <span className="text-gray-400">of ৳{campaign.goal.toLocaleString()}</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-brand-500 h-2 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
        
        <button
          onClick={() => onDonate(campaign.title)}
          className="w-full py-3 bg-white border-2 border-brand-500 text-brand-600 font-bold rounded-xl hover:bg-brand-500 hover:text-white transition-colors flex items-center justify-center gap-2"
        >
          Donate Now <Heart size={16} className="group-hover:fill-white transition-colors" />
        </button>
      </div>
    </div>
  );
};

export default CampaignCard;