import React, { useMemo, useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Donor, PackedDonor } from '../types';
import { packDonors } from '../utils/packer';
import { BlockCard } from './BlockCard';

interface MosaicWallProps {
  donors: Donor[];
  className?: string;
  areaPerDollar?: number; 
  fixedHeight?: number; 
}

export const MosaicWall: React.FC<MosaicWallProps> = ({ donors, className = "", areaPerDollar = 50, fixedHeight }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(1200);
  const [isMobile, setIsMobile] = useState(false);

  // Responsive Logic
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const w = containerRef.current.clientWidth;
        setContainerWidth(w);
        setIsMobile(w < 768);
      }
    };

    window.addEventListener('resize', handleResize);
    setTimeout(handleResize, 100);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate Layout
  const { packedItems, totalHeight } = useMemo(() => {
    if (isMobile) {
        // Mobile Layout: Stack
        const sorted = [...donors].sort((a, b) => b.amount - a.amount);
        let currentY = 0;
        const packed = sorted.map((d, i) => {
            const h = i === 0 ? 250 : 100; 
            const item = { ...d, x: 0, y: currentY, w: containerWidth, h, rank: i + 1 };
            currentY += h; 
            return item;
        });
        return { packedItems: packed, totalHeight: currentY };
    } else {
        // Desktop Layout: Finviz Treemap Packing
        let scale = areaPerDollar;
        
        if (fixedHeight && containerWidth > 0 && donors.length > 0) {
            const totalAmount = donors.reduce((sum, d) => sum + d.amount, 0);
            const targetArea = containerWidth * fixedHeight;
            scale = targetArea / totalAmount;
        }

        return packDonors(donors, containerWidth, scale);
    }
  }, [donors, containerWidth, isMobile, areaPerDollar, fixedHeight]);

  return (
    <div className={`w-full flex flex-col ${className}`}>
      
      {/* Title Bar - Mimicking a Browser Window or Billboard Header */}
      <div className="bg-slate-900 text-white px-3 py-2 flex justify-between items-center border-t-2 border-x-2 border-slate-900 rounded-t-sm">
         <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#a51682]">
             LIVE MAP: {donors.length} BLOCKS SOLD
         </span>
         <div className="flex gap-1">
             <div className="w-2 h-2 rounded-full bg-red-500"></div>
             <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
             <div className="w-2 h-2 rounded-full bg-green-500"></div>
         </div>
      </div>

      <div className="w-full h-full relative group">
          <div 
            ref={containerRef} 
            // CHANGED: No rounded corners, thick border, strict height containment
            className="relative w-full bg-slate-200 border-x-2 border-b-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] overflow-hidden"
            style={{ height: totalHeight, minHeight: isMobile ? '300px' : (fixedHeight || '300px') }}
          >
            {/* Empty State Grid Background */}
            <div 
                className="absolute inset-0 pointer-events-none opacity-10"
                style={{
                    backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                }}
            ></div>

            <AnimatePresence>
              {packedItems.map((donor) => (
                <BlockCard key={donor.id} donor={donor} />
              ))}
            </AnimatePresence>
            
            {packedItems.length === 0 && (
                <div className="flex items-center justify-center h-full text-slate-500 font-mono text-sm uppercase tracking-widest">
                    Waiting for pixels...
                </div>
            )}
          </div>
      </div>
    </div>
  );
};