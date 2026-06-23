import React, { useState, useEffect } from 'react';
import { GraduationCap, Compass, ArrowRightLeft, User, Sparkles, ArrowRight } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  shortlistedCount: number;
  userJEEPercentile: number;
}

export default function Header({ activeTab, setActiveTab, shortlistedCount, userJEEPercentile }: HeaderProps) {
  const isDiscover = activeTab === 'discover';

  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className="relative w-full z-50 flex flex-col">
      {/* Spacer to hold the layout height of the fixed navigation bar */}
      <div className="h-20 sm:h-24 w-full shrink-0" />

      {/* 1. Global FIXED Navigation Bar - stays positioned correctly and slides dynamically on scroll */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 h-20 sm:h-24 bg-[#0F172A] border-b border-slate-800 flex items-center text-white shadow-lg transform transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          
          {/* Brand Logo with Custom Multi-Color Overlap and Perspective Roadway Path */}
          <div 
            className="flex items-center gap-1.5 cursor-pointer group select-none"
            onClick={() => {
              setActiveTab('discover');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            id="brand-logo"
          >
            {/* Expanded elegant graphic */}
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 filter drop-shadow-md">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  {/* Clip path inside purple circle to confine the dynamic dots */}
                  <clipPath id="purple-clip">
                    <circle cx="95" cy="85" r="42" />
                  </clipPath>
                  
                  {/* Interactive glows */}
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Overlapping vibrant translucent circles creating color depth */}
                <g style={{ mixBlendMode: 'screen' }} className="opacity-95">
                  {/* Purple/Violet primary circular cluster */}
                  <circle cx="95" cy="85" r="42" fill="#581c87" fillOpacity="0.88" />
                  
                  {/* Sky blue secondary circle */}
                  <circle cx="78" cy="104" r="35" fill="#2563eb" fillOpacity="0.75" />
                  
                  {/* Warm amber/orange circle */}
                  <circle cx="126" cy="74" r="30" fill="#f97316" fillOpacity="0.75" />

                  {/* Vibrant rose/pink circle */}
                  <circle cx="112" cy="110" r="32" fill="#f43f5e" fillOpacity="0.8" />
                </g>

                {/* Clip-pathed receding dotted perspective pathway inside purple circle */}
                <g clipPath="url(#purple-clip)">
                  {/* Dynamic grid dots: narrow at horizon (top-right), wide in foreground (bottom-left) */}
                  
                  {/* Column 1 (left side of pathway) */}
                  <circle cx="65" cy="115" r="1.5" fill="#ffffff" opacity="0.25" />
                  <circle cx="70" cy="105" r="1.7" fill="#ffffff" opacity="0.4" />
                  <circle cx="76" cy="95" r="1.9" fill="#ffffff" opacity="0.6" />
                  <circle cx="82" cy="85" r="2.1" fill="#ffffff" opacity="0.8" />
                  <circle cx="88" cy="75" r="2.3" fill="#ffffff" opacity="0.9" />
                  <circle cx="94" cy="65" r="2.5" fill="#ffffff" opacity="0.95" />
                  <circle cx="100" cy="55" r="2.3" fill="#ffffff" opacity="1.0" />
                  <circle cx="106" cy="46" r="2.1" fill="#ffffff" opacity="1.0" />

                  {/* Column 2 (center of pathway) */}
                  <circle cx="77" cy="111" r="1.8" fill="#ffffff" opacity="0.3" />
                  <circle cx="81" cy="101" r="2.0" fill="#ffffff" opacity="0.5" />
                  <circle cx="86" cy="91" r="2.3" fill="#ffffff" opacity="0.7" />
                  <circle cx="91" cy="81" r="2.6" fill="#ffffff" opacity="0.9" />
                  <circle cx="96" cy="71" r="2.8" fill="#ffffff" opacity="1.0" filter="url(#glow)" />
                  <circle cx="101" cy="61" r="2.6" fill="#ffffff" opacity="1.0" />
                  <circle cx="106" cy="51" r="2.3" fill="#ffffff" opacity="1.0" />
                  <circle cx="111" cy="42" r="1.9" fill="#ffffff" opacity="0.8" />

                  {/* Column 3 (right side of pathway) */}
                  <circle cx="89" cy="107" r="2.0" fill="#ffffff" opacity="0.25" />
                  <circle cx="92" cy="97" r="2.2" fill="#ffffff" opacity="0.45" />
                  <circle cx="96" cy="87" r="2.5" fill="#ffffff" opacity="0.65" />
                  <circle cx="100" cy="77" r="2.8" fill="#ffffff" opacity="0.85" />
                  <circle cx="104" cy="67" r="2.9" fill="#ffffff" opacity="0.95" />
                  <circle cx="108" cy="57" r="2.7" fill="#ffffff" opacity="1.0" />
                  <circle cx="112" cy="48" r="2.4" fill="#ffffff" opacity="0.9" />
                  <circle cx="116" cy="39" r="2.0" fill="#ffffff" opacity="0.7" />

                  {/* Flow curve guide line subtle overlay */}
                  <path 
                    d="M 60 120 Q 95 85 118 36" 
                    fill="none" 
                    stroke="white" 
                    strokeWidth="0.75" 
                    strokeDasharray="3 3" 
                    opacity="0.3" 
                  />
                </g>

                {/* Orbiting satellite aesthetic elements (colorful spots outside main cluster) */}
                {/* Purple left dot */}
                <circle cx="36" cy="92" r="4.5" fill="#a78bfa" />
                {/* Yellow bottom-left dot */}
                <circle cx="48" cy="122" r="5" fill="#facc15" />
                {/* Soft pink top-center dot */}
                <circle cx="110" cy="40" r="7.5" fill="#f472b6" />
                {/* Peach right dot */}
                <circle cx="162" cy="100" r="4" fill="#f87171" />
                {/* Tech blue right dot */}
                <circle cx="172" cy="88" r="8" fill="#3b82f6" />
              </svg>
            </div>
            
            {/* Handwritten Elegant Style Text "UniPath" without Watermarks */}
            <div className="flex flex-col -ml-2.5 z-10 select-none">
              <span 
                className="font-brand text-2xl sm:text-3xl tracking-wide leading-none select-none drop-shadow-md text-[#dfad36] group-hover:text-amber-400 transition-colors"
                style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
              >
                UniPath
              </span>
              <span className="text-[7px] sm:text-[8px] uppercase tracking-[0.25em] text-slate-350 font-extrabold mt-0.5 pl-0.5 leading-none">
                CAMPUS COMPASS
              </span>
            </div>
          </div>

          {/* Desktop Navigation links */}
          <div className="hidden md:flex items-center space-x-1" id="desktop-nav">
            <button
              onClick={() => {
                setActiveTab('discover');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className={`px-3.5 py-2 rounded-none text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'discover'
                  ? 'bg-amber-400 text-slate-950 font-black shadow-md shadow-amber-400/20'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Discover</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('compare');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className={`px-3.5 py-2 rounded-none text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'compare'
                  ? 'bg-amber-400 text-slate-950 font-black shadow-md shadow-amber-400/20'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <ArrowRightLeft className="w-4 h-4" />
              <span>Compare</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('predictor');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className={`px-3.5 py-2 rounded-none text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'predictor'
                  ? 'bg-amber-400 text-slate-950 font-black shadow-md shadow-amber-400/20'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Predictor</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('portal');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className={`px-3.5 py-2 rounded-none text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-1.5 relative cursor-pointer ${
                activeTab === 'portal'
                  ? 'bg-amber-400 text-slate-950 font-black shadow-md shadow-amber-400/20'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Portal</span>
              {shortlistedCount > 0 && (
                <span className="ml-1 bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-sm">
                  {shortlistedCount}
                </span>
              )}
            </button>
          </div>

          {/* Right hand Action panel with user initials */}
          <div className="flex items-center gap-3">
            <button
              className="flex items-center justify-center w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-none bg-gradient-to-br from-amber-400 to-amber-500 text-slate-950 font-black text-xs sm:text-sm tracking-tight border border-white/20 hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
              onClick={() => {
                setActiveTab('portal');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              title="View Admission Dashboard"
            >
              AS
            </button>
          </div>
        </div>
      </nav>

      {/* 2. Hero Landing Banner Section - scrolls away naturally, does not stick or collapse */}
      {isDiscover && (
        <div className="relative overflow-hidden text-white bg-slate-950">
          {/* Gorgeous College Campus Background Image */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center brightness-[0.35]"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1622397333309-3056849bc70b?q=80&w=1200")',
              backgroundPosition: 'center 35%',
            }}
          />
          
          {/* Dark premium overlay to guide contrast and legibility */}
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-slate-950/90 via-slate-950/75 to-slate-950" />

          {/* Glowing bottom line separation mark */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-400 via-amber-500 to-amber-300 z-20" />

          {/* Main banner contents */}
          <div className="w-full px-4 sm:px-8 lg:px-12 relative z-20 py-16 sm:py-24 md:py-32 flex flex-col items-start text-left space-y-6">
            
            {/* Multi-channel Counseling Guides (BITS Pilani, Anna University, VIT) */}
            <div className="flex flex-wrap items-center gap-3 animate-fade-in" id="counseling-guides-list">
              <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Active Channels:</span>
              
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 text-[10px] sm:text-xs font-bold rounded-md font-mono select-none transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span>BITS Pilani (BITSAT)</span>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-[10px] sm:text-xs font-bold rounded-md font-mono select-none transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Anna University (TNEA)</span>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border border-pink-500/20 text-[10px] sm:text-xs font-bold rounded-md font-mono select-none transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
                <span>VIT Vellore (VITEEE)</span>
              </div>
            </div>

            {/* Headline and introduction texts */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight tracking-tight">
                Right Guidance, <br />
                <span className="text-[#fbbf24] bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Bright Future</span>
              </h1>
              <p className="text-slate-200 text-sm sm:text-base md:text-lg max-w-2xl font-medium leading-relaxed drop-shadow-sm">
                Guiding thousands of students and parents to discover and match the ideal college options. Audit accurate closing ranks, explore average placement packages, and simulate real-time counseling seats under authentic JEE parameters.
              </p>
            </div>

            {/* Dynamic visual exploration trigger buttons */}
            <div className="flex flex-wrap gap-4 pt-3 items-center">
              <button
                onClick={() => {
                  const targetEl = document.getElementById('discover-view-container');
                  if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="bg-[#fbbf24] hover:bg-amber-400 text-[#0F172A] font-black text-xs sm:text-sm px-6 py-3.5 rounded-none transition-all shadow-lg hover:shadow-amber-400/25 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Find Your College</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setActiveTab('predictor');
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }}
                className="bg-transparent hover:bg-white/10 text-white border-2 border-white/35 hover:border-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-none transition-all cursor-pointer"
              >
                Get Counseling Predictor
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
