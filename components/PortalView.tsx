"use client";

import React from 'react';
import { College, Application } from '../types';
import { COLLEGES_DATA, USER_DEADLINES } from '../data';
import { Star, Calendar, FileText, ArrowRight, Sparkles, Check } from 'lucide-react';
import ScoreProfileWidget from './ScoreProfileWidget';
import ApplicationRow from './ApplicationRow';
import SavedCollegeMiniCard from './SavedCollegeMiniCard';

interface PortalViewProps {
  userJEEPercentile: number;
  setUserJEEPercentile: (percentile: number) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  applications: Application[];
  onUpdateApplicationStatus: (id: string, status: Application['status'], progress: number) => void;
  onViewDetail: (id: string) => void;
  onNavigateToPredictor: () => void;
  onDeleteApplication: (id: string) => void;
}

export default function PortalView({
  userJEEPercentile,
  setUserJEEPercentile,
  savedIds,
  onToggleSave,
  applications,
  onViewDetail,
  onNavigateToPredictor,
  onDeleteApplication,
}: PortalViewProps) {
  // Retrieve saved colleges
  const savedColleges = React.useMemo(() => {
    return COLLEGES_DATA.filter(col => savedIds.includes(col.id));
  }, [savedIds]);

  return (
    <div className="space-y-8 font-sans px-4 sm:px-8 lg:px-12 w-full" id="portal-view-container">
      {/* 1. Header Greeting (Matches Screen 4) */}
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Hello, Aravind</h1>
        <p className="text-slate-500 text-sm sm:text-base">
          Your admission journey is <span className="font-bold text-[#fbbf24] text-slate-800">65% complete</span>. Keep going!
        </p>
      </div>

      {/* 2. Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Shortlisted count box */}
        <div className="bg-[#fbbf24] rounded-none p-6 text-[#0F172A] relative overflow-hidden shadow-sm flex items-center justify-between">
          <div className="space-y-1 z-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/70">SAVED ITEMS</span>
            <h3 className="text-4xl font-extrabold tracking-tight">{savedColleges.length}</h3>
            <p className="text-xs font-bold mt-2">Shortlisted Colleges</p>
          </div>
          <Star className="w-16 h-16 fill-[#0F172A]/10 text-transparent absolute right-4 bottom-4 stroke-2" />
        </div>

        {/* JEE Score Profile widget - Reusable component */}
        <ScoreProfileWidget
          userJEEPercentile={userJEEPercentile}
          setUserJEEPercentile={setUserJEEPercentile}
        />

        {/* Custom Application tracker details */}
        <div className="bg-[#0F172A] rounded-none p-6 text-white relative overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#fbbf24]" />
              College Predictor
            </span>
            <p className="text-slate-300 text-xs leading-relaxed font-semibold">
              Leverage historical JEE & state counseling margins to simulate match models.
            </p>
          </div>
          <button
            onClick={onNavigateToPredictor}
            className="mt-4 bg-[#fbbf24] hover:bg-amber-400 text-[#0F172A] font-extrabold w-full py-2.5 rounded-none text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            Run Simulation
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3. Main Dashboard Layout splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: My Applications & Shortlists */}
        <div className="lg:col-span-2 space-y-8">
          {/* Applications list */}
          <div className="bg-white rounded-none border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                My Applications
              </h3>
              <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1.5 rounded-lg border border-slate-250/20 font-bold">
                {applications.length} submitted
              </span>
            </div>

            {applications.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm">
                No draft applications. Select any premium college from listings and click "Apply Now".
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map(app => (
                  <ApplicationRow
                    key={app.id}
                    app={app}
                    onDeleteApplication={onDeleteApplication}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Shortlisted Colleges list with action - Using Reusable Mini Card */}
          <div className="bg-white rounded-none border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Star className="w-5 h-5 text-[#fbbf24] fill-[#fbbf24]" />
              My Saved & Shortlisted Colleges
            </h3>

            {savedColleges.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-6">
                No shortlisted engineering colleges. Click the star icon next to any college in the explorer to save!
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedColleges.map(c => (
                  <SavedCollegeMiniCard
                    key={c.id}
                    college={c}
                    onToggleSave={onToggleSave}
                    onViewDetail={onViewDetail}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right column: Upcoming Deadlines & Simulation launcher */}
        <div className="lg:col-span-1 space-y-8">
          {/* Upcoming deadlines */}
          <div className="bg-white rounded-none border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-rose-500" />
                Upcoming Deadlines
              </h3>
            </div>

            <div className="space-y-4">
              {USER_DEADLINES.map(dl => (
                <div key={dl.id} className="flex gap-3 text-xs">
                  {/* Styled Date box */}
                  <div className="bg-rose-50 text-rose-700 p-2.5 rounded-none border border-rose-100 flex flex-col items-center justify-center min-w-[56px] h-fit">
                    <span className="font-extrabold uppercase text-[10px] tracking-wider">
                      {dl.date.split(' ')[0]}
                    </span>
                    <span className="text-base font-black tracking-tight leading-none">
                      {dl.date.split(' ')[1].replace(',', '')}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h5 className="font-bold text-slate-900 text-sm">{dl.exam}</h5>
                    <p className={`text-[11px] font-bold ${dl.daysRemaining <= 2 ? 'text-rose-600' : 'text-slate-500'}`}>
                      {dl.action}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats Summary infographic cards */}
          <div className="bg-slate-50 rounded-none border border-slate-200 p-6 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide text-xs">Admissions Checklist Complete</h4>
            <div className="relative flex items-center justify-center py-4">
              {/* Radial circle tracker progress */}
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="absolute w-full h-full transform -rotate-90">
                  <circle cx="56" cy="56" r="44" stroke="#e2e8f0" strokeWidth="8" fill="transparent" />
                  <circle cx="56" cy="56" r="44" stroke="#fbbf24" strokeWidth="8" fill="transparent"
                    strokeDasharray={2 * Math.PI * 44}
                    strokeDashoffset={2 * Math.PI * 44 * (1 - 0.65)}
                  />
                </svg>
                <div className="text-center">
                  <span className="text-2xl font-black text-slate-900">65%</span>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">Done</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs font-semibold">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 bg-emerald-50 rounded-full p-0.5" />
                <span>Verification & Registration Complete</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 bg-emerald-50 rounded-full p-0.5" />
                <span>2 Target Colleges Shortlisted</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 border border-indigo-400 text-indigo-600 rounded-full flex items-center justify-center text-[10px] font-extrabold">3</span>
                <span>Complete the final mock allotment round</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
