import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Crown, CheckCircle2, Minus, Plus } from 'lucide-react';
import { Donor } from '../types';

interface DonationBuilderProps {
  currentDonors: Donor[];
  onDonate: (amount: number, name: string) => void;
}

export const DonationBuilder: React.FC<DonationBuilderProps> = ({ currentDonors, onDonate }) => {
  const [boxCount, setBoxCount] = useState(5);
  const [name, setName] = useState('');
  const BOX_PRICE = 10;
  
  // Cast motion.div to any to prevent TypeScript errors
  const MotionDiv = motion.div as any;

  // Gamification Logic
  const rankingData = useMemo(() => {
    const myDonation = boxCount * BOX_PRICE;
    
    // Create a simulation list
    const potentialList = [
      ...currentDonors, 
      { id: 'me', amount: myDonation, name: 'YOU' }
    ];

    // Sort descending
    potentialList.sort((a, b) => b.amount - a.amount);

    // Find my index (Rank = index + 1)
    const myRank = potentialList.findIndex(d => d.id === 'me') + 1;

    // Find the person just above me (The Target)
    const targetDonor = myRank > 1 ? potentialList[myRank - 2] : null;
    
    // Calculate boxes needed to beat them
    let boxesToBeat = 0;
    if (targetDonor) {
      const diff = targetDonor.amount - myDonation;
      boxesToBeat = Math.floor(diff / BOX_PRICE) + 1;
    }

    return { myRank, targetDonor, boxesToBeat };
  }, [boxCount, currentDonors]);

  const stealSpot = () => {
    setBoxCount(prev => prev + rankingData.boxesToBeat);
  };

  const handlePayment = () => {
      if(!name) return alert("Please enter your brand name.");
      onDonate(boxCount * BOX_PRICE, name);
      setName('');
      setBoxCount(5);
  }

  return (
    <div className="w-full">
      {/* Unified Reference Table / Purchase Card */}
      <div className="bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-200 overflow-hidden flex flex-col md:flex-row">
        
        {/* LEFT COLUMN: Visual Reference (The "Image Table") */}
        <div className="w-full md:w-5/12 bg-slate-50 border-b md:border-b-0 md:border-r border-gray-200 p-8 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Grid Pattern Background */}
            <div 
                className="absolute inset-0 opacity-5 pointer-events-none" 
                style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '16px 16px' }}
            ></div>

            {/* Dynamic Box Visual */}
            <div className="relative z-10 mb-8">
                 <MotionDiv 
                    layout
                    key={boxCount}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="relative grid grid-cols-2 gap-0.5 p-1 bg-white shadow-xl rounded-lg border border-gray-200"
                    style={{ width: '160px', height: '160px' }}
                 >
                    {/* Abstract representation of pixels using the ACTIVE color #41ab5d */}
                    <div className="bg-[#41ab5d] rounded-sm w-full h-full opacity-90"></div>
                    <div className="bg-[#41ab5d] rounded-sm w-full h-full opacity-80"></div>
                    <div className="bg-[#41ab5d] rounded-sm w-full h-full opacity-85"></div>
                    <div className="bg-[#41ab5d] rounded-sm w-full h-full opacity-70"></div>

                    {/* Size Badge */}
                    <div className="absolute -right-4 -bottom-4 bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg border-2 border-white">
                        {boxCount}00 px²
                    </div>
                 </MotionDiv>
            </div>

            <div className="text-center z-10">
                <h3 className="text-lg font-bold text-slate-900 font-sans">Sodakoq Impact Block</h3>
                <p className="text-slate-500 text-sm mt-1">
                    Visible to {rankingData.myRank <= 10 ? 'everyone (High Traffic)' : 'all visitors'}
                </p>
            </div>
        </div>

        {/* RIGHT COLUMN: Configuration & Payment (The "Table" Data) */}
        <div className="w-full md:w-7/12 p-8 flex flex-col justify-center bg-white">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900 font-sans tracking-tight">Configure Pixel Space</h2>
                <p className="text-slate-500 text-sm">Customize your block size and label.</p>
            </div>

            <div className="space-y-6">
                {/* 1. Brand Input */}
                <div className="relative">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Label on Map</label>
                    <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your Brand Name..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#a51682]/50 transition-all"
                    />
                </div>

                {/* 2. Quantity Selector */}
                <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Block Size (Quantity)</label>
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={() => setBoxCount(Math.max(1, boxCount - 1))}
                            className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
                        >
                            <Minus size={18} />
                        </button>
                        <div className="flex-1 text-center bg-slate-50 rounded-lg py-2 border border-slate-100">
                            <span className="text-xl font-bold text-slate-900">{boxCount}</span>
                            <span className="text-xs text-slate-500 ml-1">Boxes</span>
                        </div>
                        <button 
                             onClick={() => setBoxCount(boxCount + 1)}
                            className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
                        >
                            <Plus size={18} />
                        </button>
                    </div>
                </div>

                {/* 3. Rank Intelligence */}
                <div className={`p-4 rounded-lg border flex items-start gap-3 ${rankingData.myRank === 1 ? 'bg-yellow-50 border-yellow-200' : 'bg-slate-50 border-slate-200'}`}>
                    {rankingData.myRank === 1 ? (
                        <Crown size={20} className="text-yellow-600 shrink-0 mt-0.5" />
                    ) : (
                        <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 shrink-0 mt-0.5">#</div>
                    )}
                    
                    <div className="flex-1">
                         <div className="flex justify-between items-center mb-1">
                            <span className={`text-sm font-bold ${rankingData.myRank === 1 ? 'text-yellow-800' : 'text-slate-700'}`}>
                                Projected Rank: #{rankingData.myRank}
                            </span>
                         </div>
                         
                         {rankingData.targetDonor && (
                             <div className="text-xs text-slate-500 flex flex-col gap-2">
                                <span>Beats {rankingData.targetDonor.name} (#{rankingData.myRank - 1})</span>
                                <button onClick={stealSpot} className="text-[#a51682] font-bold hover:underline flex items-center gap-1">
                                    <ArrowUp size={12} />
                                    Add {rankingData.boxesToBeat} boxes (+RM{rankingData.boxesToBeat * BOX_PRICE}) to overtake
                                </button>
                             </div>
                         )}
                         {!rankingData.targetDonor && rankingData.myRank !== 1 && (
                             <p className="text-xs text-slate-500">You are securing a spot on the board.</p>
                         )}
                         {rankingData.myRank === 1 && (
                             <p className="text-xs text-yellow-700">You are the King of the Hill!</p>
                         )}
                    </div>
                </div>

                {/* 4. Pay Action */}
                <button 
                    onClick={handlePayment}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-slate-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                    <span>Secure Pixel Space</span>
                    <span className="bg-white/20 px-2 py-0.5 rounded text-sm">
                        RM{(boxCount * BOX_PRICE).toLocaleString()}
                    </span>
                </button>
                
                <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
                    <CheckCircle2 size={12} className="text-[#a51682]" />
                    Verified Instant Delivery
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};