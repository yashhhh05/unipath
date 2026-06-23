"use client";

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import DiscoverView from '../components/DiscoverView';
import DetailView from '../components/CollegeDetailView';
import CompareView from '../components/CollegeCompareView';
import PredictorView from '../components/PredictorView';
import PortalView from '../components/PortalView';

import { College, Application } from '../types';
import { COLLEGES_DATA, INITIAL_APPLICATIONS } from '../data';
import { Compass, ArrowRightLeft, Sparkles, User, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Navigation states
  const [activeTab, setActiveTab] = useState<'discover' | 'compare' | 'predictor' | 'portal' | 'detail'>('discover');
  
  // Previous tab to easily go back from DetailView
  const [previousTab, setPreviousTab] = useState<'discover' | 'compare' | 'predictor' | 'portal'>('discover');
  
  // Selected college for DetailView
  const [selectedCollegeId, setSelectedCollegeId] = useState<string>('iit-delhi');

  // Shortlisted IDs (synced across Discover cards, Detail screen, & Portal saved section)
  const [savedCollegeIds, setSavedCollegeIds] = useState<string[]>([]);

  // Compare IDs (synced across Discover, Detail, & Comparison table)
  const [comparedCollegeIds, setComparedCollegeIds] = useState<string[]>([]);

  // User Profile States
  const [userJEEPercentile, setUserJEEPercentile] = useState<number>(99.8);

  const [applications, setApplications] = useState<Application[]>([]);

  // Quick state notification toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load from localStorage on mount in Client Side only
  useEffect(() => {
    const savedShortlist = localStorage.getItem('unipath_shortlist');
    setSavedCollegeIds(savedShortlist ? JSON.parse(savedShortlist) : ['iit-delhi', 'bits-pilani', 'iiit-hyd']);

    const savedCompare = localStorage.getItem('unipath_compare');
    setComparedCollegeIds(savedCompare ? JSON.parse(savedCompare) : ['iit-delhi', 'bits-pilani']);

    const savedPercentile = localStorage.getItem('unipath_percentile');
    setUserJEEPercentile(savedPercentile ? parseFloat(savedPercentile) : 99.8);

    const savedApps = localStorage.getItem('unipath_applications');
    setApplications(savedApps ? JSON.parse(savedApps) : INITIAL_APPLICATIONS);
  }, []);

  // Sync state to local storage when state changes (only run when state is initialized and modifies)
  useEffect(() => {
    if (savedCollegeIds.length > 0) {
      localStorage.setItem('unipath_shortlist', JSON.stringify(savedCollegeIds));
    }
  }, [savedCollegeIds]);

  useEffect(() => {
    if (comparedCollegeIds.length > 0) {
      localStorage.setItem('unipath_compare', JSON.stringify(comparedCollegeIds));
    }
  }, [comparedCollegeIds]);

  useEffect(() => {
    localStorage.setItem('unipath_percentile', userJEEPercentile.toString());
  }, [userJEEPercentile]);

  useEffect(() => {
    if (applications.length > 0) {
      localStorage.setItem('unipath_applications', JSON.stringify(applications));
    }
  }, [applications]);

  // Toast helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Toggle Shortlist star Handler
  const handleToggleSave = (id: string) => {
    const target = COLLEGES_DATA.find(c => c.id === id);
    if (!target) return;

    if (savedCollegeIds.includes(id)) {
      setSavedCollegeIds(prev => prev.filter(item => item !== id));
      triggerToast(`Removed ${target.shortName} from Shortlist`);
    } else {
      setSavedCollegeIds(prev => [...prev, id]);
      triggerToast(`Starred & Shortlisted ${target.shortName}!`);
    }
  };

  // Toggle Compare Handler
  const handleToggleCompare = (id: string) => {
    const target = COLLEGES_DATA.find(c => c.id === id);
    if (!target) return;

    if (comparedCollegeIds.includes(id)) {
      setComparedCollegeIds(prev => prev.filter(item => item !== id));
      triggerToast(`Removed ${target.shortName} from Compare Engine`);
    } else {
      if (comparedCollegeIds.length >= 3) {
        triggerToast("Maximum 3 colleges can be compared side-by-side!");
        return;
      }
      setComparedCollegeIds(prev => [...prev, id]);
      triggerToast(`Added ${target.shortName} to comparison table.`);
    }
  };

  // Safe Detailed Profile Nav
  const handleViewDetail = (id: string) => {
    if (activeTab !== 'detail') {
      setPreviousTab(activeTab as any);
    }
    setSelectedCollegeId(id);
    setActiveTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add new Application registration handler
  const handleApplyNow = (college: College, courseName: string) => {
    // Check if already applied
    const exists = applications.some(app => app.collegeId === college.id && app.course === courseName);
    if (exists) {
      triggerToast(`You already have a submitted application for ${courseName} at ${college.shortName}`);
      return;
    }

    const newApp: Application = {
      id: `app-${Date.now()}`,
      collegeId: college.id,
      collegeName: college.shortName,
      collegeLogo: college.logo,
      course: courseName,
      term: 'Fall 2024',
      status: 'Under Review',
      progress: 50,
      statusNote: 'Admissions office has received the application. Academic logs queued.'
    };

    setApplications(prev => [newApp, ...prev]);
    triggerToast(`Created admissions application for ${college.shortName}!`);
  };

  // Delete Application
  const handleDeleteApplication = (id: string) => {
    const target = applications.find(a => a.id === id);
    setApplications(prev => prev.filter(app => app.id !== id));
    if (target) {
      triggerToast(`Withdrawn application for ${target.collegeName}`);
    }
  };

  // Check if college is applied
  const isAppliedToCollege = (id: string) => {
    return applications.some(app => app.collegeId === id);
  };

  // Reset demo options
  const handleResetData = () => {
    localStorage.removeItem('unipath_shortlist');
    localStorage.removeItem('unipath_compare');
    localStorage.removeItem('unipath_percentile');
    localStorage.removeItem('unipath_applications');
    setSavedCollegeIds(['iit-delhi', 'bits-pilani', 'iiit-hyd']);
    setComparedCollegeIds(['iit-delhi', 'bits-pilani']);
    setUserJEEPercentile(99.8);
    setApplications(INITIAL_APPLICATIONS);
    triggerToast("Dashboard data restored to default profile.");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col justify-between font-sans selection:bg-amber-100 selection:text-amber-900 pb-20 md:pb-0">
      
      {/* 1. Global Navigation Navbar */}
      <Header
        activeTab={activeTab === 'detail' ? previousTab : activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab as any);
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
        shortlistedCount={savedCollegeIds.length}
        userJEEPercentile={userJEEPercentile}
      />

      {/* 2. Floating Toast alerts */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white font-semibold text-xs sm:text-sm py-3 px-5 rounded-none shadow-xl flex items-center gap-2 border border-slate-700 whitespace-nowrap"
          >
            <div className="w-1.5 h-1.5 bg-[#fbbf24] rounded-full animate-ping" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Main Stage Content Section - absolute responsive layout stretch with no narrow pixel capping */}
      <main className="flex-grow w-full px-0 py-6 md:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {activeTab === 'discover' && (
              <DiscoverView
                onViewDetail={handleViewDetail}
                savedIds={savedCollegeIds}
                onToggleSave={handleToggleSave}
                comparedIds={comparedCollegeIds}
                onToggleCompare={handleToggleCompare}
              />
            )}

            {activeTab === 'compare' && (
              <CompareView
                comparedIds={comparedCollegeIds}
                onToggleCompare={handleToggleCompare}
                onViewDetail={handleViewDetail}
                onNavigateToPredictor={() => setActiveTab('predictor')}
              />
            )}

            {activeTab === 'predictor' && (
              <PredictorView
                userJEEPercentile={userJEEPercentile}
                setUserJEEPercentile={setUserJEEPercentile}
                onViewDetail={handleViewDetail}
                onToggleSave={handleToggleSave}
                savedIds={savedCollegeIds}
              />
            )}

            {activeTab === 'portal' && (
              <PortalView
                userJEEPercentile={userJEEPercentile}
                setUserJEEPercentile={setUserJEEPercentile}
                savedIds={savedCollegeIds}
                onToggleSave={handleToggleSave}
                applications={applications}
                onUpdateApplicationStatus={(id, status, progress) => {
                  setApplications(prev =>
                    prev.map(app => (app.id === id ? { ...app, status, progress } : app))
                  );
                }}
                onViewDetail={handleViewDetail}
                onNavigateToPredictor={() => setActiveTab('predictor')}
                onDeleteApplication={handleDeleteApplication}
              />
            )}

            {activeTab === 'detail' && (
              <DetailView
                collegeId={selectedCollegeId}
                onBackToList={() => {
                  setActiveTab(previousTab);
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }}
                onApplyCollege={handleApplyNow}
                isApplied={isAppliedToCollege(selectedCollegeId)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 4. Elegant Footer Context Info (Anti-AI-slop & Humble branding) */}
      <footer className="bg-[#0F172A] text-white border-t border-slate-800 py-10 mt-16 text-center text-xs space-y-4">
        <div className="w-full px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400">
          <p className="font-semibold text-slate-300">
            UniPath Campus Compass • Academic Prestige Environment
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={handleResetData}
              className="text-xs text-slate-400 hover:text-[#fbbf24] transition-colors flex items-center gap-1 font-bold"
              title="Reset state to pristine mock data"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset App Data
            </button>
            <span>|</span>
            <span>All India Engineering Data © 2026</span>
          </div>
        </div>
      </footer>

      {/* 5. Mobile Sticky Bottom Navigation Menu (Matches Screen 4 footer) */}
      <nav 
        className="md:hidden fixed bottom-5 left-4 right-4 z-40 bg-white border border-slate-200 shadow-2xl rounded-none p-1.5 flex justify-between items-center"
        id="mobile-bottom-tabs"
      >
        <button
          onClick={() => {
            setActiveTab('discover');
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
          className={`flex-grow py-2.5 rounded-none flex flex-col items-center justify-center gap-1 transition-colors ${
            activeTab === 'discover' ? 'bg-[#fbbf24] text-[#0F172A] font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Compass className="w-4 h-4 text-zinc-600 block" />
          <span className="text-[10px] font-bold">Discover</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('compare');
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
          className={`flex-grow py-2.5 rounded-none flex flex-col items-center justify-center gap-1 transition-colors ${
            activeTab === 'compare' ? 'bg-[#fbbf24] text-[#0F172A] font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <ArrowRightLeft className="w-4 h-4 text-zinc-600 block" />
          <span className="text-[10px] font-bold">Compare</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('predictor');
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
          className={`flex-grow py-2.5 rounded-none flex flex-col items-center justify-center gap-1 transition-colors ${
            activeTab === 'predictor' ? 'bg-[#fbbf24] text-[#0F172A] font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4 text-zinc-600 block" />
          <span className="text-[10px] font-bold">Predictor</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('portal');
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
          className={`flex-grow py-2.5 rounded-none flex flex-col items-center justify-center gap-1 transition-colors ${
            activeTab === 'portal' ? 'bg-[#fbbf24] text-[#0F172A] font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <User className="w-4 h-4 text-zinc-600 block" />
          <span className="text-[10px] font-bold">Portal</span>
        </button>
      </nav>
    </div>
  );
}
