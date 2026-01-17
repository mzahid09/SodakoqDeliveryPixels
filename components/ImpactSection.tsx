import React from 'react';
import { Heart, Trophy, Gift, Smile } from 'lucide-react';

interface ImpactSectionProps {
    renderHeroVisual?: () => React.ReactNode;
}

export const ImpactSection: React.FC<ImpactSectionProps> = ({ renderHeroVisual }) => {
  return (
    <section className="pt-28 pb-24 bg-white">
      
      {/* 1. Hero Visual (Mosaic Wall) - Full Width Container */}
      <div className="w-full mb-20">
         {/* Using a wider container for the map to give it a 'cinematic' feel. */}
         <div className="max-w-[1400px] mx-auto px-4 md:px-6">
            {renderHeroVisual ? renderHeroVisual() : (
                <div className="w-full h-[500px] bg-[#a51682]/10 rounded-xl flex items-center justify-center">
                    <Smile size={64} className="text-[#a51682] opacity-50"/>
                </div>
            )}
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* 2. Text Content - Centered Layout */}
        <div className="max-w-3xl mx-auto text-center">
                <div className="w-16 h-1 bg-yellow-400 mb-6 mx-auto"></div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 brand-font leading-tight">
                    Help someone's <br/>
                    dream come true, <br/>
                    <span className="text-slate-900">Let's go!</span>
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed mb-10 mx-auto max-w-2xl">
                    We work as a catalyst in bringing sustainable change in the lives of underprivileged people and empowering small & medium sized NGOs.
                </p>
                <div>
                     <button className="px-10 py-4 bg-cyan-400 hover:bg-cyan-500 text-white font-bold rounded-full shadow-lg shadow-cyan-200 transition-all text-lg">
                        Donate Now
                     </button>
                </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 px-4 md:px-20 border-t border-gray-100 mt-20">
            <StatItem icon={<Heart size={28} />} value="25,000 +" label="Donors" color="bg-rose-100 text-rose-500" />
            <StatItem icon={<Smile size={28} />} value="12,00,000 +" label="Lives Impacted" color="bg-cyan-100 text-cyan-600" />
            <StatItem icon={<Gift size={28} />} value="1,55,00,000 +" label="Resources" color="bg-amber-100 text-amber-600" />
            <StatItem icon={<Trophy size={28} />} value="25 +" label="Awards" color="bg-[#a51682]/10 text-[#a51682]" />
        </div>

      </div>
    </section>
  );
};

// Helper Components
const StatItem = ({ icon, value, label, color }: any) => (
    <div className="flex flex-col items-center">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${color}`}>
            {icon}
        </div>
        <div className="font-extrabold text-xl md:text-2xl text-slate-900 mb-1">{value}</div>
        <div className="text-slate-500 font-medium text-sm">{label}</div>
    </div>
);
