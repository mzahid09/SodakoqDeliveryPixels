import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, ExternalLink } from 'lucide-react';
import { PackedDonor } from '../types';
import { getDonorStatus } from '../utils/statusColor';

interface BlockCardProps {
  donor: PackedDonor;
}

export const BlockCard: React.FC<BlockCardProps> = ({ donor }) => {
  const [isHovered, setIsHovered] = useState(false);
  const status = getDonorStatus(donor);
  
  // Cast motion.div to any to avoid TypeScript errors with layout/initial props
  const MotionDiv = motion.div as any;

  // Determine visibility thresholds
  const area = donor.w * donor.h;
  const isTiny = area < 800; 
  const isSmall = area < 2500;
  const isKing = donor.rank === 1;

  return (
    <MotionDiv
      layout
      initial={{ opacity: 0 }}
      animate={{ 
        x: donor.x, 
        y: donor.y, 
        opacity: 1,
        zIndex: isHovered ? 50 : 1 
      }}
      transition={{ 
        type: "spring", 
        stiffness: 120, 
        damping: 25,
        zIndex: { delay: isHovered ? 0 : 0.2 } 
      }}
      style={{
        width: donor.w,
        height: donor.h,
        position: 'absolute',
        top: 0,
        left: 0,
      }}
      // REMOVED: rounded-xl
      // ADDED: border-white/20, hover:border-yellow-400 (Selection effect)
      className={`absolute border-r border-b border-white/20 box-border overflow-hidden cursor-pointer group transition-colors duration-200 ${status.className} ${isHovered ? 'ring-2 ring-yellow-400 z-50' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => window.open(donor.website, '_blank')}
    >
      {/* Pixel Grid Micro-Pattern */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none" 
        style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)`,
            backgroundSize: '4px 4px'
        }}
      />

      {/* Content Layer */}
      <div className="w-full h-full flex flex-col items-center justify-center text-center text-white relative z-10 p-0.5 overflow-hidden">
        
        {/* King Crown */}
        {isKing && (
          <div className="absolute top-0 left-0 bg-yellow-400 p-0.5 shadow-sm z-20">
            <Crown size={12} className="text-black fill-black" />
          </div>
        )}

        {!isTiny && (
            <>
              {/* Brand Name - Condensed font for pixel look */}
              <h3 className={`font-bold brand-font leading-none tracking-tight break-all w-full px-1 ${isSmall ? 'text-[10px]' : 'text-lg md:text-xl'}`}>
                {donor.name}
              </h3>
              
              {/* Value Amount */}
              {!isSmall && (
                <div className="mt-1 px-1 py-px bg-black/30 text-[9px] md:text-[10px] font-mono font-medium flex items-center justify-center w-fit mx-auto">
                   <span>RM {(donor.amount / 1000).toFixed(1)}k</span>
                </div>
              )}
            </>
        )}
      </div>

      {/* Hover Tooltip - Pixel Style */}
      {isHovered && (
        <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
           {/* We render the tooltip outside or fixed if needed, but for now centered in block or slightly offset via portal is best. 
               Since we are in a tight grid, centered over block is simplest for this specific component structure without a Portal. */}
            <MotionDiv 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-black border-2 border-yellow-400 text-white p-2 min-w-[120px] shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] z-50 pointer-events-none"
                style={{ position: 'fixed', transform: 'translate(-50%, -50%)', left: '50%', top: '50%' }} // Note: This hack centers it relative to viewport if we aren't careful, sticking to simple absolute centering relative to parent for now:
            >
                <div className="text-[10px] uppercase font-bold text-yellow-400 mb-1 tracking-widest">
                    Rank #{donor.rank}
                </div>
                <div className="font-bold text-sm leading-tight mb-1 font-mono">{donor.name}</div>
                <div className="text-xs text-gray-300 mb-2">"{donor.slogan || 'Owner of this block'}"</div>
                <div className="bg-white text-black text-[10px] font-bold px-1 py-0.5 inline-block">
                    VISIT WEBSITE &rarr;
                </div>
            </MotionDiv>
        </div>
      )}
    </MotionDiv>
  );
};