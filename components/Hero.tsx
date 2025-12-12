import React from 'react';
import { ArrowRight, Globe, Heart } from 'lucide-react';

interface HeroProps {
  onDonateClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onDonateClick }) => {
  return (
    <div id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Charity background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center sm:text-left pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white backdrop-blur-sm border border-white/20 mb-6">
            <Globe size={16} className="text-brand-400" />
            <span className="text-sm font-medium tracking-wide">International Charity Foundation</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Helping Hands for <br />
            <span className="text-brand-400">A Better Future</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
            Join our global community in the fight against poverty. Every donation directly reaches those in need via our transparent network.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onDonateClick}
              className="px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-brand-500/30 flex items-center justify-center gap-2"
            >
              Start Donating <Heart size={20} fill="currentColor" />
            </button>
            <a
              href="#about"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2"
            >
              Learn More <ArrowRight size={20} />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8 text-white/80">
            <div>
              <p className="text-3xl font-bold text-white">50k+</p>
              <p className="text-sm">Lives Impacted</p>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div>
              <p className="text-3xl font-bold text-white">$1.2M</p>
              <p className="text-sm">Funds Raised</p>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div>
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-sm">Transparency</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;