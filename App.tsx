import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CampaignCard from './components/CampaignCard';
import DonationModal from './components/DonationModal';
import Footer from './components/Footer';
import { CAMPAIGNS } from './constants';
import { Heart, Shield, Users, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<string | undefined>(undefined);

  const openDonation = (campaignName?: string) => {
    setSelectedCampaign(campaignName);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onDonateClick={() => openDonation()} />
      
      <main className="flex-grow">
        <Hero onDonateClick={() => openDonation()} />

        {/* About / Features Section */}
        <section id="about" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-sm font-bold text-brand-600 uppercase tracking-wide mb-2">Why Choose Us</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Transparency is Our Priority</h3>
              <p className="text-gray-600">We ensure that every penny you donate reaches the people who need it most. Our operations are open, ethical, and efficient.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Shield, title: "100% Secure", desc: "Your donations are processed securely through trusted gateways." },
                { icon: Users, title: "Direct Impact", desc: "We work directly with local communities, cutting out middlemen." },
                { icon: Globe, title: "Global Reach", desc: "Connecting donors worldwide to local causes in Bangladesh." }
              ].map((feature, idx) => (
                <div key={idx} className="p-8 bg-brand-50 rounded-2xl border border-brand-100 text-center hover:bg-white hover:shadow-lg transition-all duration-300">
                  <div className="w-14 h-14 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-600">
                    <feature.icon size={28} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Campaigns Section */}
        <section id="campaigns" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
             <div className="flex justify-between items-end mb-12">
                <div>
                   <h2 className="text-sm font-bold text-brand-600 uppercase tracking-wide mb-2">Our Causes</h2>
                   <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Urgent Fundraising</h3>
                </div>
                <button 
                  onClick={() => openDonation()}
                  className="hidden md:flex items-center gap-2 text-brand-700 font-semibold hover:text-brand-800"
                >
                    View All Causes <Heart size={16} />
                </button>
             </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CAMPAIGNS.map((campaign) => (
                <CampaignCard 
                    key={campaign.id} 
                    campaign={campaign} 
                    onDonate={openDonation}
                />
              ))}
            </div>
            
            <div className="mt-12 text-center md:hidden">
                 <button 
                  onClick={() => openDonation()}
                  className="px-6 py-3 bg-white border border-gray-300 rounded-full font-semibold text-gray-700 hover:bg-gray-50"
                >
                    View All Causes
                </button>
            </div>
          </div>
        </section>

        {/* Impact / CTA Section */}
        <section id="impact" className="py-20 relative overflow-hidden bg-brand-900 text-white">
             <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-0 w-64 h-64 bg-brand-500 rounded-full filter blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500 rounded-full filter blur-3xl transform translate-x-1/3 translate-y-1/3"></div>
             </div>
             
             <div className="container mx-auto px-4 relative z-10 text-center">
                 <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Change a Life?</h2>
                 <p className="text-xl text-brand-100 max-w-2xl mx-auto mb-10">
                     Your small contribution can provide food, medicine, and hope to a family in desperate need today.
                 </p>
                 <button
                    onClick={() => openDonation()}
                    className="bg-accent-500 hover:bg-accent-600 text-white font-bold py-4 px-10 rounded-full shadow-xl transform transition-transform hover:scale-105 text-lg"
                 >
                     Make a Donation Now
                 </button>
             </div>
        </section>
      </main>

      <Footer />
      
      <DonationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        preselectedCampaign={selectedCampaign}
      />
    </div>
  );
};

export default App;