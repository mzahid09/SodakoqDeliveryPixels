import React, { useState, useEffect } from 'react';
import { MosaicWall } from './components/MosaicWall';
import { DonationBuilder } from './components/DonationBuilder';
import { ImpactSection } from './components/ImpactSection';
import { Donor } from './types';
import { getGradient } from './utils/colors';

// Helper to create dates relative to now
const daysAgo = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return d.toISOString();
};

// Initial Mock Data - Updated with requested Top Malaysian Organizations and Inactive (Red) status
const INITIAL_DONORS: Donor[] = [
  { id: '1', name: 'Mydin Mohamed Holdings Berhad', amount: 50000, website: '#', slogan: "Borong Dulu, Baru Amal", lastDonationDate: daysAgo(1), recentDonationCount: 5 }, 
  { id: '2', name: 'Restoran Nasi Kandar Pelita', amount: 40000, website: '#', slogan: "Kuah Campur Banjir", lastDonationDate: daysAgo(2), recentDonationCount: 3 }, 
  { id: '3', name: 'Islamic Relief Malaysia', amount: 35000, website: '#', slogan: "Sincerity in Giving", lastDonationDate: daysAgo(4), recentDonationCount: 4 }, 
  { id: '4', name: 'Homst', amount: 25000, website: '#', slogan: "Chinese Muslim Cuisine", lastDonationDate: daysAgo(120), recentDonationCount: 2 }, // Inactive (>90 days) -> RED
  { id: '5', name: 'Mohd Chan Restaurant', amount: 20000, website: '#', slogan: "Taste of Authenticity", lastDonationDate: daysAgo(3), recentDonationCount: 2 },
  { id: '6', name: 'Yayasan Ikhlas', amount: 15000, website: '#', slogan: "Peduli & Prihatin", lastDonationDate: daysAgo(10), recentDonationCount: 2 },
  { id: '7', name: 'MAPIM Malaysia', amount: 12000, website: '#', slogan: "Ummah Relief", lastDonationDate: daysAgo(95), recentDonationCount: 1 }, // Inactive (>90 days) -> RED
  { id: '8', name: 'Belia Masjid Malaysia', amount: 10000, website: '#', slogan: "Youth Movement", lastDonationDate: daysAgo(15), recentDonationCount: 1 },
  // Smaller filler blocks
  { id: '9', name: 'Gerai Kopi Ahmad', amount: 4000, website: '#', slogan: "Kopi O Kaw", lastDonationDate: daysAgo(150), recentDonationCount: 1 }, // Inactive -> RED
  { id: '10', name: 'Boutique Nur', amount: 3500, website: '#', slogan: "Fesyen Muslimah", lastDonationDate: daysAgo(20), recentDonationCount: 1 },
  { id: '11', name: 'Travel Agency KL', amount: 3000, website: '#', slogan: "Jom Cuti", lastDonationDate: daysAgo(12), recentDonationCount: 1 },
  { id: '12', name: 'PetStore Cat', amount: 2500, website: '#', slogan: "Meow", lastDonationDate: daysAgo(200), recentDonationCount: 1 }, // Inactive -> RED
  { id: '13', name: 'LawFirm Justice', amount: 2000, website: '#', slogan: "Adil & Saksama", lastDonationDate: daysAgo(92), recentDonationCount: 0 }, // Inactive -> RED
  { id: '14', name: 'Fitness Gym', amount: 1800, website: '#', slogan: "Sihat Selalu", lastDonationDate: daysAgo(25), recentDonationCount: 1 },
  { id: '15', name: 'Flower Shop', amount: 1500, website: '#', slogan: "Segar", lastDonationDate: daysAgo(5), recentDonationCount: 1 },
  { id: '16', name: 'Book Store', amount: 1200, website: '#', slogan: "Iqra", lastDonationDate: daysAgo(35), recentDonationCount: 1 },
  { id: '17', name: 'Pizza Place', amount: 1000, website: '#', slogan: "Sedap", lastDonationDate: daysAgo(1), recentDonationCount: 1 },
  { id: '18', name: 'Music Studio', amount: 900, website: '#', slogan: "Irama", lastDonationDate: daysAgo(100), recentDonationCount: 0 }, // Inactive -> RED
  { id: '19', name: 'Shoe Store', amount: 800, website: '#', slogan: "Langkah", lastDonationDate: daysAgo(300), recentDonationCount: 1 }, // Inactive -> RED
  { id: '20', name: 'Unknown Donor', amount: 500, website: '#', slogan: "Hamba Allah", lastDonationDate: daysAgo(2), recentDonationCount: 1 },
];

export default function App() {
  const [donors, setDonors] = useState<Donor[]>(INITIAL_DONORS);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle Scroll for Header Styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNewDonation = (amount: number, name: string) => {
    const newDonor: Donor = {
      id: Math.random().toString(36).substr(2, 9),
      name: name,
      amount: amount,
      website: '#',
      slogan: "Just joined! 🚀",
      lastDonationDate: new Date().toISOString(),
      recentDonationCount: 1 
    };
    
    setDonors(prev => [...prev, newDonor]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-950 min-h-screen font-sans text-slate-900 selection:bg-[#a51682] selection:text-white">
      
      {/* Sticky Header */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/90 backdrop-blur-md shadow-lg py-3 border-b border-white/10' : 'bg-transparent py-6'}`}>
        <div className={`max-w-7xl mx-auto px-6 flex justify-between items-center ${isScrolled ? 'text-white' : 'text-slate-900'}`}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#a51682] rounded-lg flex items-center justify-center font-bold text-lg font-mono shadow-sm text-white">S</div>
            <h1 className="text-xl font-bold tracking-tight brand-font">Sodakoq<span className="text-[#a51682]">Delivery</span></h1>
          </div>
          <button 
             onClick={() => document.getElementById('donate-section')?.scrollIntoView({ behavior: 'smooth' })}
             className="bg-[#a51682] hover:bg-[#85126a] text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-sm border border-[#a51682] focus:ring-4 focus:ring-[#a51682]/30 transition-all"
          >
            Buy Pixel
          </button>
        </div>
      </nav>

      {/* 1. TOP: Impact Section with Embedded Mosaic Wall (Full Width Above Text) */}
      <ImpactSection 
        renderHeroVisual={() => (
          <MosaicWall 
            donors={donors} 
            fixedHeight={600} 
            className="rounded-xl shadow-2xl"
          />
        )}
      />

      {/* 2. MIDDLE: Donation Builder Section */}
      <section id="donate-section" className="relative z-10 py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
            
            {/* Left Content */}
            <div>
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 tracking-tight leading-tight">
                    Dominate the<br/>
                    <span className="text-[#a51682]">Market Map</span>
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed font-normal">
                    Secure your position on the map. Larger contributions displace smaller competitors. 
                    <br/><br/>
                    <span className="bg-gray-200 text-gray-800 px-2 py-0.5 text-sm font-semibold rounded">STRATEGY:</span> Compete for the top-left "King" position for maximum visibility. Colors indicate donor health.
                </p>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                        <p className="text-sm font-medium text-gray-500 mb-1">Active Traders</p>
                        <h3 className="text-3xl font-semibold text-gray-900">{donors.length}</h3>
                    </div>
                     <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                        <p className="text-sm font-medium text-gray-500 mb-1">Market Cap</p>
                        <h3 className="text-3xl font-semibold text-[#a51682]">RM{donors.reduce((acc, d) => acc + d.amount, 0).toLocaleString()}</h3>
                    </div>
                </div>
            </div>

            {/* Right Content: The Builder */}
            <div>
                <DonationBuilder currentDonors={donors} onDonate={handleNewDonation} />
            </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-12 text-center text-sm font-medium border-t border-slate-900">
        <p>&copy; 2024 SODAKOQ DELIVERY. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}