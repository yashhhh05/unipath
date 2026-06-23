"use client";

import React, { useState } from 'react';
import { Edit2 } from 'lucide-react';

interface ScoreProfileWidgetProps {
  userJEEPercentile: number;
  setUserJEEPercentile: (percentile: number) => void;
}

export default function ScoreProfileWidget({
  userJEEPercentile,
  setUserJEEPercentile,
}: ScoreProfileWidgetProps) {
  const [isEditingScore, setIsEditingScore] = useState<boolean>(false);
  const [scoreInput, setScoreInput] = useState<string>(userJEEPercentile.toString());

  const handleSaveScore = () => {
    const parsed = parseFloat(scoreInput);
    if (!isNaN(parsed) && parsed >= 0 && parsed <= 100) {
      setUserJEEPercentile(parsed);
      setIsEditingScore(false);
    }
  };

  return (
    <div className="bg-white rounded-none p-6 border border-slate-200 shadow-sm flex flex-col justify-between" id="score-profile-widget">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">JEE Score Profile</span>
        <button
          onClick={() => setIsEditingScore(!isEditingScore)}
          className="text-slate-400 hover:text-[#fbbf24] p-1.5 rounded-lg hover:bg-slate-50 transition-colors"
          title="Edit Profile Score"
          id="edit-score-btn"
        >
          <Edit2 className="w-4 h-4" />
        </button>
      </div>

      <div className="py-2">
        {isEditingScore ? (
          <div className="flex items-center gap-2">
            <input
              type="number"
              step="0.01"
              min="0"
              max="100"
              value={scoreInput}
              onChange={e => setScoreInput(e.target.value)}
              className="bg-slate-50 border border-slate-300 rounded px-2 py-1 text-sm text-slate-900 font-bold focus:outline-none focus:ring-1 focus:ring-[#fbbf24] w-24 font-mono"
              placeholder="e.g. 99.8"
              id="score-percentile-input"
            />
            <button
              onClick={handleSaveScore}
              className="bg-slate-900 hover:bg-slate-800 text-white rounded px-2.5 py-1 text-xs font-bold cursor-pointer"
              id="save-score-btn"
            >
              Save
            </button>
          </div>
        ) : (
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-slate-900 leading-none font-sans" id="score-percentile-val">
              {userJEEPercentile}
            </span>
            <span className="text-sm font-bold text-slate-500 font-sans">%ile Percentile</span>
          </div>
        )}
      </div>

      <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">
        Updates recommended predictor algorithms
      </div>
    </div>
  );
}
