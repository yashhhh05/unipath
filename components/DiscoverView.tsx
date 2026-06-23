import React, { useState, useMemo, useEffect } from 'react';
import { College } from '../types';
import { COLLEGES_DATA } from '../data';
import { Search, MapPin, Grid, List, Plus, Check, Star, Filter, SlidersHorizontal, ArrowUpDown, Sparkles, Award, X, ArrowRight, Brain, Target, Compass, RefreshCw, HelpCircle, ChevronRight, GraduationCap, Coins, TrendingUp, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CollegeCard from './CollegeCard';

interface DiscoverViewProps {
  onViewDetail: (id: string) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  comparedIds: string[];
  onToggleCompare: (id: string) => void;
}

export default function DiscoverView({
  onViewDetail,
  savedIds,
  onToggleSave,
  comparedIds,
  onToggleCompare,
}: DiscoverViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExam, setSelectedExam] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid'); // matches Screen 1
  const [nirfFilter, setNirfFilter] = useState(false); // Top 100 filter
  const [sortBy, setSortBy] = useState<'nirf' | 'fees' | 'package' | 'rating'>('nirf');
  const [maxFees, setMaxFees] = useState<number>(600000);
  const [showFilters, setShowFilters] = useState(false);
  const uniqueStateOptions = useMemo(() => {
    const states = COLLEGES_DATA.map(c => c.state);
    return ['All', ...Array.from(new Set(states))];
  }, []);
  const [selectedState, setSelectedState] = useState('All');

  // Career recommendation wizard state
  const [showCareerQuiz, setShowCareerQuiz] = useState(false);
  const [quizStep, setQuizStep] = useState(0); // 0 = closed, 1, 2, 3 = questions, 4 = results
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizDirection, setQuizDirection] = useState<number>(1); // 1 = forward, -1 = back

  // Quiz questions configuration
  const quizQuestions = [
    {
      id: 'superpower',
      title: 'What is your primary superpower when thinking about engineering?',
      options: [
        { value: 'software', label: 'Algorithms & Code Design', description: 'I want to write clean, high-performance logic that operates web systems & secure servers.' },
        { value: 'hardware', label: 'Hardware, Chips, & Physics', description: 'I want to build physical electronic boards, drone avionics, or robotic rigs.' },
        { value: 'ai', label: 'Intelligent Models & Big Data', description: 'I love training models and examining datasets to automate trends & forecasting.' },
        { value: 'creative', label: 'Interactive Design & Graphics', description: 'I want to compile responsive client layouts, immersive game worlds, or virtual simulations.' }
      ]
    },
    {
      id: 'style',
      title: 'How do you prefer to tackle and solve complex problems?',
      options: [
        { value: 'software', label: 'Developing modular code backends', description: 'Testing compilers, microservices, and databases.' },
        { value: 'hardware', label: 'Assembling and testing circuit rigs', description: 'Soldering boards, measuring logic analyzers, and lab diagnostics.' },
        { value: 'ai', label: 'Tuning weights and matrix models', description: 'Manipulating dataset pipelines and neural layer parameters.' },
        { value: 'creative', label: 'Rendering visual interfaces & UX wireframes', description: 'Creating user experience flows and graphics shaders.' }
      ]
    },
    {
      id: 'impact',
      title: 'What modern global challenge would you love to pioneer or conquer?',
      options: [
        { value: 'software', label: 'Protecting cloud privacy databases', description: 'Guarding millions of digital records against active security backdoors.' },
        { value: 'hardware', label: 'Automating high-efficiency machines', description: 'Pioneering electric vehicles, deep-space launch grids, or bionic limbs.' },
        { value: 'ai', label: 'Paving paths to Artificial General Intelligence', description: 'Deploying smart agents that resolve research, medicine, or trade bottlenecks.' },
        { value: 'creative', label: 'Styling interfaces that unite humanity', description: 'Enabling highly responsive social webs, mixed realities, and gorgeous hubs.' }
      ]
    }
  ];

  const getRecommendation = () => {
    const counts = { software: 0, hardware: 0, ai: 0, creative: 0 };
    Object.keys(quizAnswers).forEach(key => {
      const ans = quizAnswers[key];
      if (ans in counts) {
        counts[ans as keyof typeof counts]++;
      }
    });

    const maxVal = Math.max(counts.software, counts.hardware, counts.ai, counts.creative);

    if (counts.ai === maxVal) {
      return {
        discipline: 'Artificial Intelligence & Data Engineering',
        reason: 'Your focus on matrix weights, massive analytical datasets, and smart automation maps directly to neural networks and intelligent big-data algorithms.',
        fitScore: 98,
        subjects: ['Pre-trained Models & NLP', 'Statistical Machine Learning', 'Vector Databases', 'Deep Architecture Optimization'],
        colleges: ['iiit-hyd', 'iit-delhi', 'bits-pilani']
      };
    } else if (counts.hardware === maxVal) {
      return {
        discipline: 'Electronics & Hardware Systems / Aerospace Systems',
        reason: 'Your interest in lab equipment, VLSI chips, signals, and bionic controllers indicates outstanding potential in embedded and avionics systems.',
        fitScore: 96,
        subjects: ['Embedded Microcontrollers', 'VLSI Silicon Chip Design', 'Radio Frequency Circuits', 'Mechatronics & Drone Avionics'],
        colleges: ['bits-pilani', 'iit-delhi', 'nsut-delhi']
      };
    } else if (counts.creative === maxVal) {
      return {
        discipline: 'Computer Science & Human-Centered Design',
        reason: 'Your preference for styling responsive graphics, web structures, and wireframes is an excellent fit for front-end architecture and interactive interfaces.',
        fitScore: 94,
        subjects: ['Graphics Programming', 'Interaction Design Experience', 'Human-Computer Physics', 'Full-stack Client Engineering'],
        colleges: ['iiit-hyd', 'bits-pilani', 'dtu-delhi']
      };
    } else {
      return {
        discipline: 'Computer Science & Algorithmic Security',
        reason: 'Your drive to write clean server scripts, manage cloud engines, and block vulnerabilities makes you prime for computer networks & enterprise cybersecurity.',
        fitScore: 97,
        subjects: ['Algorithmic Structures', 'Applied Cryptography', 'Cloud Container Optimization', 'Distributed Network Security'],
        colleges: ['iit-delhi', 'iiit-hyd', 'bits-pilani']
      };
    }
  };

  const currentRec = getRecommendation();

  const handleQuizAnswer = (qKey: string, optVal: string) => {
    setQuizAnswers(prev => ({ ...prev, [qKey]: optVal }));
    setQuizDirection(1);
    const currentQuestionIndex = quizQuestions.findIndex(q => q.id === qKey);
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setQuizStep(currentQuestionIndex + 2); // Goto next question (indexed Q1 = step 1, etc.)
    } else {
      setQuizStep(4); // Show final recommendations
    }
  };

  const handleQuizBack = () => {
    if (quizStep > 1) {
      setQuizDirection(-1);
      setQuizStep(prev => prev - 1);
    } else {
      setShowCareerQuiz(false);
      setQuizStep(0);
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizDirection(-1);
    setQuizStep(1);
  };

  // Simulated Loading state to create the illusion of real-time server database matching
  const [isSimulatedLoading, setIsSimulatedLoading] = useState(false);
  const [loadingPhrase, setLoadingPhrase] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(4);
  const [loadingMore, setLoadingMore] = useState(false);

  const loadingPhrases = useMemo(() => [
    'Locking in exam percentiles & matching cutoffs...',
    'Querying JoSAA, BITSAT, TNEA & VITEEE seat matrix databases...',
    'Auditing official average CTC packages & corporate recruiters list...',
    'Mapping state-wise college seat reserves and student eligibility...',
    'Recalibrating admissions probability factors for 2026 session...'
  ], []);

  useEffect(() => {
    setVisibleLimit(4);
    const randomPhrase = loadingPhrases[Math.floor(Math.random() * loadingPhrases.length)];
    setLoadingPhrase(randomPhrase);
    
    setIsSimulatedLoading(true);
    const timer = setTimeout(() => {
      setIsSimulatedLoading(false);
    }, 750);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedExam, selectedState, nirfFilter, maxFees, sortBy, loadingPhrases]);

  // Handle pagination-setters elegantly
  const setVisibleCount = (val: number) => {
    setVisibleLimit(val);
  };


  // Filter & sort logic
  const filteredColleges = useMemo(() => {
    let result = [...COLLEGES_DATA];

    // Search term match name / location / shortName
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        c =>
          c.name.toLowerCase().includes(term) ||
          c.location.toLowerCase().includes(term) ||
          c.shortName.toLowerCase().includes(term) ||
          c.state.toLowerCase().includes(term)
      );
    }

    // Exam match
    if (selectedExam !== 'All') {
      result = result.filter(c =>
        c.entranceExams.some(exam => exam.toLowerCase().includes(selectedExam.toLowerCase()))
      );
    }

    // State match
    if (selectedState !== 'All') {
      result = result.filter(c => c.state === selectedState);
    }

    // NIRF Top 100 Toggle (e.g. NIRF rank <= 30)
    if (nirfFilter) {
      result = result.filter(c => c.nirfRank <= 30);
    }

    // Max Budget
    result = result.filter(c => c.feesNum <= maxFees);

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'nirf') return a.nirfRank - b.nirfRank;
      if (sortBy === 'fees') return a.feesNum - b.feesNum;
      if (sortBy === 'package') return b.pkgAvgNum - a.pkgAvgNum;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

    return result;
  }, [searchTerm, selectedExam, selectedState, nirfFilter, maxFees, sortBy]);

  // Paginated output using state-driven limits and simulated loader
  const itemsToShow = useMemo(() => {
    return filteredColleges.slice(0, visibleLimit);
  }, [filteredColleges, visibleLimit]);

  const hasMore = filteredColleges.length > visibleLimit;

  const handleLoadMore = () => {
    if (loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleLimit(prev => Math.min(prev + 3, filteredColleges.length));
      setLoadingMore(false);
    }, 1200);
  };

  return (
    <div className="space-y-12 sm:space-y-16 lg:space-y-20 font-sans px-4 sm:px-8 lg:px-12 w-full" id="discover-view-container">
      {/* 1. Hero and Career Banner Section */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Hero Title Column */}
        <div className="xl:col-span-5 flex flex-col justify-center text-left space-y-3">
          <span className="text-xs font-bold text-[#fbbf24] bg-[#0F172A] w-fit px-3.5 py-1.5 rounded-lg uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#fbbf24] animate-pulse" />
            Empowering Careers
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0F172A] leading-none">
            Discover Your <br className="hidden sm:inline" />
            Engineering Future
          </h1>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-semibold">
            Uncover accredited tier-1 engineering institutions across India, audit average package metrics, and match cutoff score dynamics smoothly.
          </p>
        </div>

        {/* Dynamic Career Compass Slide-Banner */}
        <div className="xl:col-span-7">
          <AnimatePresence mode="wait">
            {/* If quiz is not running: Show primary premium banner (matches user screenshot block) */}
            {quizStep === 0 && (
              <motion.div
                key="banner-closed"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500/10 via-[#fbbf24]/5 to-slate-100 border border-amber-200/60 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm"
              >
                {/* Decorative background visual */}
                <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
                  <GraduationCap className="w-48 h-48 text-amber-600" />
                </div>

                <div className="space-y-3 max-w-lg z-10">
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                    <Brain className="w-5 h-5 text-amber-500 animate-pulse" />
                    Confused about the best career choice?
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                    Discover your path with <span className="font-bold text-amber-700">Career Compass</span>, our personalized career recommendation tool. Explore your skills, personality, and interests for career advice and guidance designed just for you.
                  </p>
                </div>

                <div className="flex-shrink-0 z-10">
                  <button
                    onClick={() => {
                      setShowCareerQuiz(true);
                      setQuizStep(1);
                    }}
                    className="w-full sm:w-auto bg-[#fbbf24] hover:bg-amber-400 text-[#0F172A] font-black text-xs sm:text-sm px-6 py-3.5 rounded-2xl transition-all shadow-md hover:shadow-amber-400/25 active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <span>Get Career Recommendations</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* If step is between 1 and 3: Render gorgeous interactive slick sliding question step */}
            {quizStep >= 1 && quizStep <= 3 && (
              <motion.div
                key={`quiz-step-${quizStep}`}
                custom={quizDirection}
                initial="enter"
                animate="center"
                exit="exit"
                variants={{
                  enter: (dir: number) => ({ x: dir * 150, opacity: 0 }),
                  center: { x: 0, opacity: 1 },
                  exit: (dir: number) => ({ x: -dir * 150, opacity: 0 })
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-3xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xl border border-slate-800 min-h-[240px]"
              >
                {/* Header status bar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-amber-400/10 text-amber-400 border border-amber-400/20 text-[10px] font-bold rounded uppercase tracking-wider">
                      Career Compass Quiz
                    </span>
                    <span className="text-[11px] text-slate-400 font-bold font-mono">
                      Step {quizStep} of 3
                    </span>
                  </div>
                  <button
                    onClick={() => setQuizStep(0)}
                    className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Progress bar line */}
                <div className="w-full bg-slate-850 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#fbbf24] transition-all duration-300"
                    style={{ width: `${(quizStep / 3) * 100}%` }}
                  />
                </div>

                {/* Question body */}
                <div className="space-y-4">
                  <h4 className="text-base sm:text-lg font-extrabold text-slate-100 flex items-center gap-2">
                    <Target className="w-5 h-5 text-amber-400 shrink-0" />
                    {quizQuestions[quizStep - 1].title}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {quizQuestions[quizStep - 1].options.map((opt) => {
                      const isSelected = quizAnswers[quizQuestions[quizStep - 1].id] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          onClick={() => handleQuizAnswer(quizQuestions[quizStep - 1].id, opt.value)}
                          className={`group text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-1 cursor-pointer ${
                            isSelected
                              ? 'bg-[#fbbf24] text-slate-950 border-[#fbbf24]'
                              : 'bg-slate-950/65 text-slate-200 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                          }`}
                        >
                          <div className="flex justify-between items-center w-full">
                            <span className="font-extrabold text-xs sm:text-sm">
                              {opt.label}
                            </span>
                            <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'text-slate-950 translate-x-0.5' : 'text-slate-400 group-hover:translate-x-0.5'}`} />
                          </div>
                          <span className={`text-[10.5px] leading-snug font-medium ${isSelected ? 'text-slate-900' : 'text-slate-400'}`}>
                            {opt.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Navigation bottom */}
                <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                  <button
                    onClick={handleQuizBack}
                    className="text-xs font-extrabold text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    ← Back
                  </button>
                  <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wide">
                    Live MATCH engine active
                  </span>
                </div>
              </motion.div>
            )}

            {/* Step 4: Show stunning individualized recommendations */}
            {quizStep === 4 && (
              <motion.div
                key="quiz-results"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="relative rounded-3xl bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col gap-5 border border-slate-800 shadow-2xl overflow-hidden"
              >
                {/* Visual sparkles confetti design */}
                <div className="absolute right-0 top-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

                {/* Header block */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-black px-2.5 py-1 rounded uppercase">
                      Analysis Complete
                    </span>
                    <h4 className="text-xs text-slate-400 font-bold font-mono">Matched recommendation</h4>
                  </div>
                  <button
                    onClick={() => setQuizStep(0)}
                    className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Main Results grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  {/* Left: Score fit of recommended branch */}
                  <div className="md:col-span-7 space-y-3.5">
                    <div className="space-y-1">
                      <span className="text-amber-450 text-[11px] font-black uppercase tracking-wider block">Recommended Curricular Stream</span>
                      <h3 className="text-lg sm:text-2xl font-black text-white tracking-tight leading-snug">
                        {currentRec.discipline}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans font-medium italic bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                      "{currentRec.reason}"
                    </p>

                    <div className="space-y-2">
                      <span className="text-slate-400 font-bold text-[10.5px] uppercase tracking-wide">Key subjects you will excel in</span>
                      <div className="flex flex-wrap gap-1.5">
                        {currentRec.subjects.map(sub => (
                          <span key={sub} className="text-[10px] bg-slate-850 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-800 font-semibold animate-fade-in">
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Colleges matching this curriculum */}
                  <div className="md:col-span-5 bg-slate-900 border border-slate-800 p-4 sm:p-5 rounded-2xl flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-[10.5px] font-bold uppercase">Aptitude Match</span>
                        <span className="bg-[#fbbf24] text-slate-950 text-xs font-black font-mono px-2 py-0.5 rounded shadow">
                          {currentRec.fitScore}% Fit
                        </span>
                      </div>

                      <div className="space-y-2">
                        <span className="text-[10.5px] text-slate-400 font-bold uppercase block">Top Institute Alignments</span>
                        <div className="space-y-2">
                          {currentRec.colleges.map(collegeId => {
                            const cObj = COLLEGES_DATA.find(c => c.id === collegeId);
                            if (!cObj) return null;
                            return (
                              <div
                                key={collegeId}
                                onClick={() => {
                                  onViewDetail(collegeId);
                                  setQuizStep(0);
                                }}
                                className="group flex items-center justify-between gap-3 p-2 bg-slate-950/60 hover:bg-[#fbbf24]/10 rounded-xl border border-slate-850 hover:border-[#fbbf24]/20 transition-all cursor-pointer"
                              >
                                <div className="flex items-center gap-2">
                                  <img src={cObj.logo} alt={cObj.shortName} className="w-7 h-7 rounded border border-slate-800" />
                                  <div>
                                    <h5 className="font-bold text-xs text-slate-250 group-hover:text-[#fbbf24]">{cObj.shortName}</h5>
                                    <p className="text-[9px] text-slate-500 font-semibold">{cObj.location}</p>
                                  </div>
                                </div>
                                <span className="text-slate-400 group-hover:text-[#fbbf24] text-[10px] font-bold flex items-center gap-0.5">
                                  Specs →
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleResetQuiz}
                      className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold py-2.5 rounded-xl border border-slate-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Re-run Personality Matcher
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 1.5. Interactive Quick Matchmaker Hub */}
      <div className="space-y-6 pt-6 sm:pt-10 border-t border-slate-100">
        <div className="text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              Admissions Assistant Presets
            </h3>
            <p className="text-slate-900 font-extrabold text-2xl tracking-tight mt-1">
              Filter by your target academic goals
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-900 text-white rounded-lg px-3.5 py-1.5 text-[11px] font-mono font-bold shrink-0 self-start sm:self-center shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Counseling Pulse active
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="discovery-matcher-modes">
          {/* MODE 1: Return on Investment */}
          <div 
            onClick={() => {
              setMaxFees(250000); // lower fees
              setSortBy('package'); // high packages
              setNirfFilter(false);
              setSelectedExam('All');
              setSelectedState('All');
              setSearchTerm('');
              // show a customized visual scroll down
              const targetEl = document.getElementById('college-search-input');
              if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            className="group bg-white hover:bg-emerald-50/40 p-5 rounded-none border border-slate-200 hover:border-emerald-300 transition-all cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="bg-emerald-100 p-2.5 rounded-none text-emerald-700 w-fit transition-transform group-hover:scale-105">
                <Coins className="w-5 h-5" />
              </div>
              <h4 className="text-[22px] font-black text-slate-800 tracking-tight group-hover:text-emerald-800">
                Best ROI (Safe Fees)
              </h4>
              <p className="text-[14.5px] sm:text-[15px] text-slate-500 font-medium leading-relaxed">
                Matches premier tier-1 engineering options with moderate annual tuition fee structures & top-tier placement averages.
              </p>
            </div>
            <div className="flex items-center justify-between text-[14.5px] sm:text-[15px] font-bold text-emerald-600 border-t border-slate-100 pt-2.5">
              <span>Max Fees: ₹2.5L + High CTC</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* MODE 2: Elite NIRF Rankings */}
          <div 
            onClick={() => {
              setNirfFilter(true); // NIRF top 30
              setMaxFees(600000); // clear fee constraint
              setSortBy('nirf'); // Sort by rank
              setSelectedExam('All');
              setSelectedState('All');
              setSearchTerm('');
              const targetEl = document.getElementById('college-search-input');
              if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            className="group bg-white hover:bg-amber-50/40 p-5 rounded-none border border-slate-200 hover:border-amber-300 transition-all cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="bg-amber-100 p-2.5 rounded-none text-amber-750 w-fit transition-transform group-hover:scale-105">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-[22px] font-black text-slate-800 tracking-tight group-hover:text-amber-850">
                Elite Tier 1 (NIRF Top 30)
              </h4>
              <p className="text-[14.5px] sm:text-[15px] text-slate-500 font-medium leading-relaxed">
                Quickly isolate national tier-1 institutes representing absolute engineering excellence and high research ratings.
              </p>
            </div>
            <div className="flex items-center justify-between text-[14.5px] sm:text-[15px] font-bold text-amber-600 border-t border-slate-100 pt-2.5">
              <span>Filter Rank &lt; 30 + Top Tier</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* MODE 3: High-Pay Tech Placements */}
          <div 
            onClick={() => {
              setSortBy('package'); // high packages
              setNirfFilter(false);
              setMaxFees(600000);
              setSelectedExam('All');
              setSelectedState('All');
              setSearchTerm('');
              const targetEl = document.getElementById('college-search-input');
              if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            className="group bg-white hover:bg-rose-50/40 p-5 rounded-none border border-slate-200 hover:border-rose-300 transition-all cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="bg-rose-100 p-2.5 rounded-none text-rose-700 w-fit transition-transform group-hover:scale-105">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h4 className="text-[22px] font-black text-slate-800 tracking-tight group-hover:text-rose-850">
                Supreme Placements (LPA)
              </h4>
              <p className="text-[14.5px] sm:text-[15px] text-slate-500 font-medium leading-relaxed">
                Sort by absolute highest average CTC numbers. Isolate elite campuses featuring exceptional startup/quant hiring links.
              </p>
            </div>
            <div className="flex items-center justify-between text-[14.5px] sm:text-[15px] font-bold text-rose-600 border-t border-slate-100 pt-2.5">
              <span>Sort by Max Average Package</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* MODE 4: Personal Career Compass */}
          <div 
            onClick={() => {
              setShowCareerQuiz(true);
              setQuizStep(1);
              const targetEl = document.getElementById('discover-view-container');
              if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="group bg-slate-900 hover:bg-slate-850 p-5 rounded-none border border-slate-800 transition-all cursor-pointer shadow-lg hover:shadow-xl flex flex-col justify-between gap-4 text-white"
          >
            <div className="space-y-2.5">
              <div className="bg-[#fbbf24] p-2.5 rounded-none text-slate-950 w-fit transition-transform group-hover:scale-105">
                <Brain className="w-5 h-5" />
              </div>
              <h4 className="text-[22px] font-black text-white tracking-tight group-hover:text-amber-400">
                Aptitude Matcher Quiz
              </h4>
              <p className="text-[14.5px] sm:text-[15px] text-slate-300 font-medium leading-relaxed">
                Undecided about CSE vs ECE vs AI? Undergo our tailored personality diagnostic to automatically resolve ideal majors & fits.
              </p>
            </div>
            <div className="flex items-center justify-between text-[14.5px] sm:text-[15px] font-bold text-amber-400 border-t border-slate-800 pt-2.5">
              <span>Launch Interactive Diagnosis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive Search Bar */}
      <div className="bg-[#0F172A] rounded-none p-5 sm:p-6 shadow-xl text-white space-y-4">
        <div className="relative flex flex-col sm:flex-row items-stretch gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              className="w-full pl-12 pr-4 py-3.5 bg-white text-slate-900 rounded-none border border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#fbbf24] text-sm sm:text-base font-medium placeholder:text-slate-400"
              placeholder="Search by college name, city, state..."
              value={searchTerm}
              onChange={e => {
                setSearchTerm(e.target.value);
                setVisibleCount(4); // Reset pagination on search
              }}
              id="college-search-input"
            />
          </div>
          <button 
            className="bg-[#fbbf24] hover:bg-amber-400 text-[#0F172A] font-bold px-6 py-3.5 rounded-none transition-all shadow-md active:scale-98 flex items-center justify-center gap-1.5"
            onClick={() => {}}
          >
            Search
          </button>
        </div>

        {/* Quick Filters Panel - Expanded to full width with grid structure */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs sm:text-sm w-full">
          {/* NIRF TOP 100 Filter */}
          <button
            onClick={() => {
              setNirfFilter(!nirfFilter);
              setVisibleCount(4);
            }}
            className={`w-full px-4 py-2.5 rounded-none font-bold flex items-center justify-center gap-2 border transition-all cursor-pointer ${
              nirfFilter
                ? 'bg-amber-400/20 text-[#fbbf24] border-amber-400'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-500'
            }`}
            id="nirf-top-100-btn"
          >
            <Award className="w-3.5 h-3.5 text-[#fbbf24]" />
            <span>NIRF Top 30</span>
          </button>

          {/* Entrance Exam Filter Dropdown */}
          <div className="flex items-center justify-between bg-slate-800 border border-slate-700 px-4 py-2.5 rounded-none w-full">
            <span className="text-slate-400 font-semibold text-xs sm:text-sm">Entrance Exam:</span>
            <select
              value={selectedExam}
              onChange={e => {
                setSelectedExam(e.target.value);
                setVisibleCount(4);
              }}
              className="bg-transparent focus:outline-none text-[#fbbf24] font-bold cursor-pointer text-xs sm:text-sm flex-grow text-right max-w-[200px]"
            >
              <option value="All" className="bg-slate-900 text-white">All Exams</option>
              <option value="JEE Advanced" className="bg-slate-900 text-white">JEE Advanced</option>
              <option value="JEE Main" className="bg-slate-900 text-white">JEE Main</option>
              <option value="BITSAT" className="bg-slate-900 text-white">BITSAT</option>
              <option value="VITEEE" className="bg-slate-900 text-white">VITEEE</option>
              <option value="TNEA" className="bg-slate-900 text-white">TNEA</option>
            </select>
          </div>

          {/* Advanced toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-full px-4 py-2.5 bg-slate-800 text-slate-300 hover:text-white rounded-none flex items-center justify-center gap-2 border border-slate-700 cursor-pointer hover:bg-slate-700 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <span>Advanced Filters: {showFilters ? 'Hide' : 'Show'}</span>
          </button>
        </div>

        {/* Collapsible Advanced Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="pt-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-5"
            >
              {/* Fee sliders */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-300 font-semibold">
                  <span>Max Annual Fees:</span>
                  <span className="text-[#fbbf24] font-mono">₹{(maxFees / 100000).toFixed(2)}L</span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="600000"
                  step="25000"
                  value={maxFees}
                  onChange={e => {
                    setMaxFees(Number(e.target.value));
                    setVisibleCount(4);
                  }}
                  className="w-full accent-[#fbbf24] cursor-pointer bg-slate-800 rounded-lg appearance-none h-1.5"
                />
              </div>

              {/* State Filter */}
              <div className="space-y-2">
                <label className="block text-xs text-slate-300 font-semibold">Filter State:</label>
                <select
                  value={selectedState}
                  onChange={e => {
                    setSelectedState(e.target.value);
                    setVisibleCount(4);
                  }}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#fbbf24] text-sm"
                >
                  {uniqueStateOptions.map(st => (
                    <option key={st} value={st}>
                      {st === 'All' ? 'All Indian States' : st}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort selector */}
              <div className="space-y-2">
                <label className="block text-xs text-slate-300 font-semibold flex items-center gap-1">
                  <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  Sort By:
                </label>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as any)}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#fbbf24] text-sm"
                >
                  <option value="nirf">NIRF Rank (Low to High)</option>
                  <option value="package">Avg Packages (High to Low)</option>
                  <option value="fees">Fees (Low to High)</option>
                  <option value="rating">Rating (Highest Rated)</option>
                </select>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. Filter Stats & View switcher */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="text-slate-500 text-sm">
          Showing <span className="font-bold text-[#0F172A]">{filteredColleges.length}</span> matching colleges
        </div>

        {/* View Mode & Sorter */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-slate-500 text-xs sm:text-sm font-semibold mr-1">
            <span>View Mode:</span>
            <div className="inline-flex bg-slate-100 rounded-lg p-0.5 border border-slate-200">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md transition-all ${
                  viewMode === 'grid' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                }`}
                title="Grid view"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-md transition-all ${
                  viewMode === 'list' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                }`}
                title="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Filter Results Grid */}
      {isSimulatedLoading ? (
        <div className="space-y-6" id="illusory-academic-loader">
          {/* Main animated loader bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-none p-6 flex flex-col md:flex-row items-center justify-between gap-5 shadow-lg">
            <div className="flex items-center gap-3.5">
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full border-2 border-amber-400/25 border-t-[#fbbf24] animate-spin" />
                <Sparkles className="w-5 h-5 text-[#fbbf24] absolute top-3.5 left-3.5 animate-pulse" />
              </div>
              <div className="text-left space-y-0.5">
                <h4 className="text-xs font-black text-slate-300 uppercase tracking-widest font-mono">Dynamic Cutoff Auditor</h4>
                <p className="text-xs sm:text-sm text-[#fbbf24] font-black flex items-center gap-1.5 font-sans">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                  {loadingPhrase}
                </p>
              </div>
            </div>
            
            <div className="w-full md:w-56 bg-slate-800 h-2 rounded-full overflow-hidden self-center">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#fbbf24] to-yellow-500"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.72, ease: 'easeInOut' }}
              />
            </div>
          </div>

          {/* Skeleton card loading layouts matching visual hierarchy */}
          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4' : 'space-y-4'}`}>
            {[1, 2, 3, 4].map(idx => (
              <div 
                key={idx} 
                className={`bg-white border border-slate-200 rounded-none overflow-hidden p-6 space-y-4 shadow-sm animate-pulse min-h-[300px] flex flex-col justify-between`}
              >
                <div className="space-y-3 w-full">
                  <div className="h-4 bg-slate-250 rounded-full w-1/4" />
                  <div className="h-7 bg-slate-250 rounded-full w-5/6" />
                  
                  <div className="flex gap-2">
                    <div className="h-6 bg-slate-200 rounded-full w-20" />
                    <div className="h-6 bg-slate-200 rounded-full w-24" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-5 border-t border-slate-100">
                    <div className="h-10 bg-slate-100 rounded-none" />
                    <div className="h-10 bg-slate-100 rounded-none" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : filteredColleges.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-none border border-slate-200 shadow-sm space-y-4">
          <p className="text-slate-400 text-lg">No premium institutions matched your customized filters.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedExam('All');
              setSelectedState('All');
              setNirfFilter(false);
              setMaxFees(600000);
            }}
            className="text-[#fbbf24] hover:text-amber-500 font-bold underline text-sm"
          >
            Clear Selected Filters & Reset
          </button>
        </div>
      ) : (
        <div
          className={`${
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6'
              : 'space-y-6'
          }`}
          id="colleges-list"
        >
          {itemsToShow.map(college => (
            <CollegeCard
              key={college.id}
              college={college}
              viewMode={viewMode}
              isSaved={savedIds.includes(college.id)}
              isCompared={comparedIds.includes(college.id)}
              onToggleSave={onToggleSave}
              onToggleCompare={onToggleCompare}
              onViewDetail={onViewDetail}
            />
          ))}
        </div>
      )}

      {/* 5. Loader & Load More Interactive Section for Colleges */}
      <div className="border-t border-slate-200 pt-8 flex flex-col items-center justify-center space-y-4 shadow-sm pb-4">
        {hasMore ? (
          <div className="w-full max-w-xs text-center space-y-3">
            {loadingMore ? (
              <div className="flex flex-col items-center justify-center space-y-2 py-4">
                <RefreshCw className="w-6 h-6 text-indigo-600 animate-spin" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest animate-pulse">
                  More colleges loading...
                </span>
                <div className="w-32 h-1 bg-slate-100 overflow-hidden relative">
                  <motion.div
                    className="absolute top-0 left-0 h-full bg-indigo-600 rounded-none"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                  />
                </div>
              </div>
            ) : (
              <button
                onClick={handleLoadMore}
                className="w-full bg-[#0F172A] hover:bg-slate-800 text-white font-extrabold text-xs uppercase tracking-wider py-3.5 px-6 rounded-none transition-all duration-200 shadow-sm border border-slate-800 hover:border-slate-700 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Load More Colleges</span>
                <ChevronRight className="w-4 h-4 text-amber-400" />
              </button>
            )}
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Showing {itemsToShow.length} of {filteredColleges.length} premium colleges
            </p>
          </div>
        ) : (
          filteredColleges.length > 0 && (
            <div className="text-center py-4 text-slate-400 font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
              <span>All {filteredColleges.length} premium institutions matched and loaded successfully</span>
            </div>
          )
        )}
      </div>
    </div>
  );
}
