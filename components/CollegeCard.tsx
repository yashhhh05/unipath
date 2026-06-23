"use client";

import React from 'react';
import { College } from '../types';
import { Award, Star, Plus, MapPin, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface CollegeCardProps {
  college: College;
  viewMode?: 'grid' | 'list';
  isSaved: boolean;
  isCompared: boolean;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onViewDetail: (id: string) => void;
}

export default function CollegeCard({
  college,
  viewMode = 'grid',
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
  onViewDetail,
}: CollegeCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      id={`college-card-${college.id}`}
      className={`bg-white rounded-none border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between ${
        viewMode === 'list' ? 'lg:flex-row lg:items-stretch lg:h-72' : ''
      }`}
    >
      {/* College Image header */}
      <div className={`relative ${viewMode === 'list' ? 'lg:w-[35%] h-52 lg:h-full' : 'h-52'} flex-shrink-0 bg-slate-100`}>
        <img
          referrerPolicy="no-referrer"
          src={college.image}
          alt={college.name}
          className="w-full h-full object-cover"
        />

        {/* NIRF Rank floating flag */}
        <div className="absolute top-4 left-4 bg-[#856404] text-[#fff] text-xs font-bold px-3 py-1.5 rounded-lg shadow-md flex items-center gap-1 border border-[#ffd54f]/30">
          <Award className="w-3.5 h-3.5 text-[#fbc02d]" />
          NIRF Rank #{college.nirfRank}
        </div>

        {/* Save/Shortlist Floating Circle Icon */}
        <button
          onClick={() => onToggleSave(college.id)}
          className={`absolute top-4 right-4 w-9 h-9 rounded-full bg-white text-slate-800 shadow-md flex items-center justify-center transition-all hover:scale-105 active:scale-95 ${
            isSaved ? 'text-amber-500 bg-amber-50 border border-amber-300' : 'text-slate-600 hover:text-amber-500'
          }`}
          title={isSaved ? 'Remove from shortlisted' : 'Shortlist college'}
          id={`shortlist-btn-${college.id}`}
        >
          {isSaved ? <Star className="w-5 h-5 fill-amber-400 text-amber-400" /> : <Plus className="w-5 h-5" />}
        </button>
      </div>

      {/* College Content area */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Location Pin */}
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
            <MapPin className="w-3.5 h-3.5" />
            <span>{college.location}</span>
          </div>

          {/* Name */}
          <h3 
            className="font-bold text-lg text-slate-900 leading-tight tracking-tight hover:text-slate-700 cursor-pointer" 
            onClick={() => onViewDetail(college.id)}
            id={`college-title-${college.id}`}
          >
            {college.name}
          </h3>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {college.entranceExams.map(exam => (
              <span
                key={exam}
                className="text-xs font-bold px-2.5 py-1.5 rounded-md text-blue-800 bg-blue-50 border border-blue-100/60 shadow-sm"
              >
                {exam}
              </span>
            ))}
            <span
              className="text-xs font-bold px-2.5 py-1.5 rounded-md text-emerald-800 bg-emerald-50 border border-emerald-100/60 shadow-sm"
            >
              B.Tech Program
            </span>
          </div>
        </div>

        {/* Metric Panel */}
        <div className="grid grid-cols-2 gap-4 pt-3.5 border-t border-slate-100 text-slate-500 text-xs font-sans">
          <div className="space-y-0.5">
            <div className="text-[10px] tracking-wider uppercase text-slate-400 font-bold">AVG. FEES (PA)</div>
            <div className="text-sm font-bold text-slate-800">{college.feesPA}</div>
          </div>
          <div className="space-y-0.5">
            <div className="text-[10px] tracking-wider uppercase text-slate-400 font-bold">AVG. PLACEMENT</div>
            <div className="text-sm font-bold text-slate-800">{college.pkgAvg}</div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={() => onViewDetail(college.id)}
            className="flex-grow bg-[#fbbf24] hover:bg-amber-400 text-[#0F172A] font-bold py-2.5 px-4 rounded-none text-center text-sm transition-colors shadow-sm cursor-pointer"
            id={`view-detail-btn-${college.id}`}
          >
            View Detailed Profile
          </button>

          {/* Compare Check checkbox button */}
          <button
            onClick={() => onToggleCompare(college.id)}
            className={`px-3 py-2.5 rounded-none border text-xs font-bold transition-all flex items-center justify-center gap-1 ${
              isCompared
                ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
            title={isCompared ? 'Remove from compare' : 'Add to compare'}
            id={`compare-btn-${college.id}`}
          >
            {isCompared ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Compared</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 text-slate-400" />
                <span>Compare</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
