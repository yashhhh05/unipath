"use client";

import React from 'react';
import { College } from '../types';
import { Star, MapPin } from 'lucide-react';

interface SavedCollegeMiniCardProps {
  college: College;
  onToggleSave: (id: string) => void;
  onViewDetail: (id: string) => void;
}

export default function SavedCollegeMiniCard({
  college,
  onToggleSave,
  onViewDetail,
}: SavedCollegeMiniCardProps) {
  return (
    <div className="p-4 bg-slate-50 rounded-none border border-slate-200 hover:border-slate-300 transition-colors space-y-3 flex flex-col justify-between" id={`saved-mini-card-${college.id}`}>
      <div>
        <div className="flex items-center justify-between gap-2">
          <img
            src={college.logo}
            alt={college.shortName}
            className="w-8 h-8 rounded object-cover"
          />
          <button
            onClick={() => onToggleSave(college.id)}
            className="text-amber-500 hover:text-slate-400 cursor-pointer"
            id={`remove-star-btn-${college.id}`}
            title="Remove from shortlisted"
          >
            <Star className="w-4 h-4 fill-amber-400" />
          </button>
        </div>

        <div className="mt-2 space-y-1">
          <h4 className="font-bold text-slate-900 text-sm">{college.shortName}</h4>
          <p className="text-xs text-slate-500 flex items-center gap-0.5 font-semibold">
            <MapPin className="w-3 h-3" />
            {college.location}
          </p>
        </div>
      </div>

      <button
        onClick={() => onViewDetail(college.id)}
        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-[11px] py-1.5 rounded-lg transition-colors cursor-pointer"
        id={`view-academics-btn-${college.id}`}
      >
        Detailed Academics
      </button>
    </div>
  );
}
