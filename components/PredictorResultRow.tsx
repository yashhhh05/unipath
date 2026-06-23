"use client";

import React from 'react';
import { College } from '../types';
import { Star, MapPin } from 'lucide-react';

interface PredictorResultRowProps {
  college: College;
  score: number;
  reason: string;
  isSaved: boolean;
  onViewDetail: (id: string) => void;
  onToggleSave: (id: string) => void;
}

export default function PredictorResultRow({
  college,
  score,
  reason,
  isSaved,
  onViewDetail,
  onToggleSave,
}: PredictorResultRowProps) {
  return (
    <div
      className="bg-white rounded-none border border-slate-200 p-5 shadow-sm hover:shadow transition-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-fade-in"
      id={`predictor-result-row-${college.id}`}
    >
      <div className="flex items-start gap-4 flex-grow">
        <img
          src={college.logo}
          alt={college.name}
          className="w-12 h-12 rounded-lg object-cover border border-slate-100 flex-shrink-0"
        />
        <div className="space-y-1">
          <h4
            className="font-extrabold text-base text-slate-900 hover:text-slate-700 cursor-pointer"
            onClick={() => onViewDetail(college.id)}
            id={`result-title-${college.id}`}
          >
            {college.name}
          </h4>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 font-semibold">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {college.location}
            </span>
            <span>•</span>
            <span className="text-slate-800">Fees: {college.feesPA}/PA</span>
            <span>•</span>
            <span className="bg-slate-100 px-1.5 py-0.5 rounded text-[10px] font-bold">NIRF #{college.nirfRank}</span>
          </div>
          <p className="text-xs text-slate-600 italic font-semibold pt-1">
            Recommendation: {reason}
          </p>
        </div>
      </div>

      {/* Match Score Badge & CTA */}
      <div className="flex items-center md:flex-col gap-3 md:gap-2 self-stretch md:self-auto justify-between md:justify-center border-t md:border-t-0 border-slate-100 pt-3 md:pt-0">
        {/* Match percentage */}
        <div className="flex flex-col items-center md:items-end">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">FIT INDEX</span>
          <span className={`text-lg font-black ${score >= 90 ? 'text-emerald-600' : score >= 70 ? 'text-blue-600' : 'text-amber-600'}`} id={`fit-percentage-${college.id}`}>
            {score}% Match
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onViewDetail(college.id)}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
            id={`result-details-btn-${college.id}`}
          >
            View Academics
          </button>
          <button
            onClick={() => onToggleSave(college.id)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              isSaved
                ? 'bg-amber-50 border-amber-300 text-amber-500'
                : 'bg-white border-slate-200 text-slate-400 hover:text-amber-500'
            }`}
            title="Shortlist college"
            id={`result-star-btn-${college.id}`}
          >
            <Star className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
