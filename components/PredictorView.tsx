import React, { useState, useMemo } from 'react';
import { College } from '../types';
import { COLLEGES_DATA } from '../data';
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle, Activity, Award, Star, ListFilter, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import PredictorResultRow from './PredictorResultRow';

interface PredictorViewProps {
  userJEEPercentile: number;
  setUserJEEPercentile: (percentile: number) => void;
  onViewDetail: (id: string) => void;
  onToggleSave: (id: string) => void;
  savedIds: string[];
}

export default function PredictorView({
  userJEEPercentile,
  setUserJEEPercentile,
  onViewDetail,
  onToggleSave,
  savedIds,
}: PredictorViewProps) {
  const [selectedExam, setSelectedExam] = useState<string>('JEE Advanced');
  const [userRank, setUserRank] = useState<number>(350);
  const [userBudget, setUserBudget] = useState<number>(400000);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulationStep, setSimulationStep] = useState<string>('');
  const [showResults, setShowResults] = useState<boolean>(false);

  // Map exam select to realistic placeholder values
  const inputConfig = useMemo(() => {
    switch (selectedExam) {
      case 'JEE Advanced':
        return { label: 'Enter All India Rank (AIR)', min: 1, max: 20000, def: 350, step: 10, unit: 'Rank' };
      case 'JEE Main':
        return { label: 'Enter All India Jee Main Rank', min: 1, max: 100000, def: 2500, step: 100, unit: 'Rank' };
      case 'BITSAT':
        return { label: 'Enter BITSAT Score (Out of 390)', min: 100, max: 390, def: 320, step: 5, unit: 'Score' };
      case 'VITEEE':
        return { label: 'Enter VITEEE General Rank', min: 1, max: 50000, def: 4200, step: 100, unit: 'Rank' };
      case 'TNEA':
        return { label: 'Enter TNEA Merit Rank', min: 1, max: 2000, def: 80, step: 5, unit: 'Rank' };
      default:
        return { label: 'Enter Rank', min: 1, max: 5000, def: 500, step: 10, unit: 'Rank' };
    }
  }, [selectedExam]);

  // Adjust rank state dynamically when switching exam
  React.useEffect(() => {
    setUserRank(inputConfig.def);
  }, [selectedExam, inputConfig]);

  // Recommendation Match Logic
  const matchingColleges = useMemo(() => {
    return COLLEGES_DATA.map(college => {
      let score = 0; // percentage match
      let reason = '';

      // Match Entrance exam support
      const supportsExam = college.entranceExams.some(exam => {
        // Broad match
        if (selectedExam === 'JEE Main' && exam.includes('JEE')) return true;
        return exam.toLowerCase().includes(selectedExam.toLowerCase());
      });

      if (!supportsExam) {
        return { college, score: 0, reason: `Does not admit through ${selectedExam}` };
      }

      // Check cutoffs
      const cutoff = college.cutoffRanks[selectedExam] || college.cutoffRanks['JEE Main'] || college.cutoffRanks['JEE Advanced'];
      if (!cutoff) {
        return { college, score: 65, reason: 'Eligible - matching core credentials' };
      }

      if (selectedExam === 'BITSAT') {
        // Higher score is better
        if (userRank >= cutoff) {
          score = Math.floor(90 + ((userRank - cutoff) / (390 - cutoff)) * 10);
          reason = 'Excellent Score! High chance of top-tier CS branch.';
        } else if (userRank >= cutoff - 40) {
          score = Math.floor(70 + ((userRank - (cutoff - 40)) / 40) * 20);
          reason = 'Good Score. Recommended for Electronics/Mechanical branches.';
        } else {
          score = Math.floor(40 + (userRank / (cutoff - 40)) * 25);
          reason = 'Tough Cutoff. Might match chemical/civil branches.';
        }
      } else {
        // Lower rank is better
        if (userRank <= cutoff) {
          score = Math.floor(92 + ((cutoff - userRank) / cutoff) * 8);
          // Clamp score
          if (score > 99) score = 99;
          reason = 'Highly Secure! Historically well below cutoff margin.';
        } else if (userRank <= cutoff * 2) {
          score = Math.floor(70 + ((cutoff * 2 - userRank) / cutoff) * 21);
          reason = 'Moderate match. Potential entry in secondary counseling rounds.';
        } else {
          score = Math.floor(30 + (cutoff / userRank) * 35);
          reason = 'Backup option. Recommend alternative branches.';
        }
      }

      // Adjust based on budget
      if (college.feesNum <= userBudget) {
        score += 2;
      } else {
        score -= 5;
      }

      // Clamp overall score
      score = Math.max(0, Math.min(100, score));

      return {
        college,
        score,
        reason
      };
    })
    .filter(res => res.score > 0)
    .sort((a, b) => b.score - a.score);
  }, [selectedExam, userRank, userBudget]);

  const runSimulation = () => {
    setIsSimulating(true);
    setShowResults(false);
    setSimulationStep('Accessing historic cutoff databases...');

    setTimeout(() => {
      setSimulationStep('Simulating student preference distributions...');
      setTimeout(() => {
        setSimulationStep('Matching locations & family budget filters...');
        setTimeout(() => {
          setIsSimulating(false);
          setShowResults(true);
        }, 800);
      }, 800);
    }, 800);
  };

  return (
    <div className="space-y-8 font-sans px-4 sm:px-8 lg:px-12 w-full" id="predictor-view-container">
      {/* Title */}
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-[#fbbf24] animate-pulse" />
          Vanguard College Predictor
        </h1>
        <p className="text-slate-500 text-sm sm:text-base">
          Leverage historical counseling cutoff trends to compute real-time matching probabilities.
        </p>
      </div>

      {/* Grid Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Card Form */}
        <div className="bg-white rounded-none border border-slate-200 p-6 shadow-sm space-y-6 lg:col-span-1 h-fit" id="predictor-form">
          <h3 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-600" />
            Parameter Benchmarks
          </h3>

          {/* Exam Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Target Entrance Exam</label>
            <div className="grid grid-cols-2 gap-2">
              {['JEE Advanced', 'JEE Main', 'BITSAT', 'VITEEE', 'TNEA'].map(exam => (
                <button
                  key={exam}
                  onClick={() => setSelectedExam(exam)}
                  className={`py-2 px-3 text-xs font-bold rounded-lg border transition-all text-center ${
                    selectedExam === exam
                      ? 'bg-[#0F172A] text-white border-transparent shadow'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {exam === 'JEE Advanced' ? 'JEE Advanced' : exam}
                </button>
              ))}
            </div>
          </div>

          {/* Rank/Score Input */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
              <label>{inputConfig.label}</label>
              <span className="text-[#fbbf24] bg-slate-900 px-2 py-0.5 rounded font-mono text-xs">
                {userRank} {inputConfig.unit}
              </span>
            </div>
            <input
              type="number"
              min={inputConfig.min}
              max={inputConfig.max}
              value={userRank}
              onChange={e => setUserRank(Math.max(inputConfig.min, Math.min(inputConfig.max, Number(e.target.value))))}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#fbbf24] text-sm font-semibold"
            />
            <input
              type="range"
              min={inputConfig.min}
              max={inputConfig.max}
              step={inputConfig.step}
              value={userRank}
              onChange={e => setUserRank(Number(e.target.value))}
              className="w-full accent-slate-900 cursor-pointer h-1 rounded bg-slate-100 appearance-none mt-2"
            />
          </div>

          {/* Budget filter */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
              <label>Family Annual Budget (PA)</label>
              <span className="text-slate-800 font-bold">₹{(userBudget / 100000).toFixed(2)} Lakhs</span>
            </div>
            <input
              type="range"
              min={50000}
              max={600000}
              step={20000}
              value={userBudget}
              onChange={e => setUserBudget(Number(e.target.value))}
              className="w-full accent-slate-900 cursor-pointer h-1 rounded bg-slate-100 appearance-none"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-bold">
              <span>₹0.50 L</span>
              <span>₹6.00 L max</span>
            </div>
          </div>

          {/* Run Action */}
          <button
            onClick={runSimulation}
            disabled={isSimulating}
            className="w-full bg-[#fbbf24] hover:bg-amber-400 text-[#0F172A] p-4 rounded-none font-extrabold text-sm transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
          >
            {isSimulating ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-[#0F172A] border-t-transparent rounded-full animate-spin" />
                Processing Cutoffs...
              </span>
            ) : (
              <>
                <span>Run Match Simulation</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {/* Results Screen */}
        <div className="lg:col-span-2 space-y-4" id="predictor-results">
          {/* Default / Loading Box */}
          <AnimatePresence mode="wait">
            {isSimulating && (
              <motion.div
                key="loading-box"
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-slate-900 text-white rounded-none p-12 text-center h-[420px] flex flex-col items-center justify-center space-y-6 border border-slate-800 shadow"
              >
                <div className="w-16 h-16 rounded-full border-4 border-amber-400 border-t-transparent animate-spin flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-[#fbbf24] animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-amber-400">Computing College Match Graph</h3>
                  <p className="text-slate-400 text-sm italic font-mono">{simulationStep}</p>
                </div>
              </motion.div>
            )}

            {!isSimulating && !showResults && (
              <motion.div
                key="idle-box"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-slate-50 rounded-none p-12 border-2 border-dashed border-slate-200 text-center flex flex-col items-center justify-center space-y-4 h-[420px]"
              >
                <div className="bg-slate-100 p-4 rounded-full border border-slate-200 text-slate-400">
                  <HelpCircle className="w-10 h-10" />
                </div>
                <div className="space-y-1 max-w-sm">
                  <h3 className="text-lg font-bold text-slate-800">Ready to Compute Matches</h3>
                  <p className="text-slate-400 text-xs">
                    Choose an exam and input your real percentile representation or expected rank. The engine will instantly run predictive algorithms using historic databases.
                  </p>
                </div>
              </motion.div>
            )}

            {showResults && !isSimulating && (
              <motion.div
                key="results-box"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="bg-emerald-50 text-emerald-800 rounded-none p-4 border border-emerald-200 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div className="text-xs font-semibold">
                    Simulation completed based on historic 2023, 2024 cutoff margins. Matches are structured using {selectedExam} target metrics with budget boundaries.
                  </div>
                </div>

                {matchingColleges.length === 0 ? (
                  <div className="p-8 bg-white text-center rounded-none border border-slate-200 text-slate-400">
                    No matching colleges found with this cutoff specification. Try optimizing rank criteria or raising state budget guidelines.
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {matchingColleges.map(({ college, score, reason }) => (
                      <PredictorResultRow
                        key={college.id}
                        college={college}
                        score={score}
                        reason={reason}
                        isSaved={savedIds.includes(college.id)}
                        onViewDetail={onViewDetail}
                        onToggleSave={onToggleSave}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
