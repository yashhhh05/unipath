"use client";

import React, { useState } from 'react';
import { Application } from '../types';
import { FileText, Clock, AlertCircle, CheckCircle, Trash, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ApplicationRowProps {
  app: Application;
  onDeleteApplication: (id: string) => void;
}

export default function ApplicationRow({
  app,
  onDeleteApplication,
}: ApplicationRowProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  return (
    <div className="border border-slate-200 rounded-none p-4 space-y-3 hover:border-slate-300 transition-colors" id={`application-row-${app.id}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={app.collegeLogo}
            alt={app.collegeName}
            className="w-10 h-10 object-cover rounded border border-slate-100"
          />
          <div>
            <h4 className="font-bold text-slate-900 text-sm sm:text-base mr-1">{app.collegeName}</h4>
            <p className="text-xs text-slate-500 font-semibold">{app.course} • {app.term}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-transform cursor-pointer"
            id={`track-btn-${app.id}`}
          >
            {isExpanded ? 'Close Tracking' : 'Track'}
          </button>
          <button
            onClick={() => onDeleteApplication(app.id)}
            className="p-1.5 text-slate-400 hover:text-red-500 rounded hover:bg-slate-50 transition-all ml-1 cursor-pointer"
            title="Withdraw application"
            id={`withdraw-btn-${app.id}`}
          >
            <Trash className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress slider layout */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500 font-semibold flex items-center gap-1">
            {app.status === 'Under Review' && <Clock className="w-3.5 h-3.5 text-blue-500" />}
            {app.status === 'Awaiting Documents' && <AlertCircle className="w-3.5 h-3.5 text-amber-500" />}
            {app.status === 'Accepted' && <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />}
            Status: <span className="font-bold text-slate-800">{app.status}</span>
          </span>
          <span className="font-bold font-mono text-slate-700">{app.progress}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              app.status === 'Accepted' ? 'bg-emerald-500' : 'bg-[#fbbf24]'
            }`}
            style={{ width: `${app.progress}%` }}
          />
        </div>
        <p className="text-[11px] text-slate-400 font-semibold italic">Remarks: {app.statusNote}</p>
      </div>

      {/* Expandable Tracking audit logs */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-slate-100 pt-3 mt-3 space-y-3"
            id={`audit-logs-${app.id}`}
          >
            <div className="bg-slate-50 rounded-lg p-3 text-xs space-y-2">
              <h5 className="font-bold text-slate-800 uppercase tracking-wide text-[10px]">Real-time Tracking Audit Logs</h5>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 bg-emerald-50 rounded-full p-0.5 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-800">Verification Complete</p>
                  <p className="text-slate-400">JEE score documents checked against state console database records.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 bg-emerald-50 rounded-full p-0.5 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-800">Counseling Fees Logged</p>
                  <p className="text-slate-400">Payment of counseling fee received successfully.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="relative flex h-3.5 w-3.5 mt-0.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#fbbf24] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500 p-0.5 text-white flex items-center justify-center font-bold text-[8px]">•</span>
                </span>
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-800">Final Seat Allotment Round</p>
                  <p className="text-slate-400">Awaiting preference selection list publication next week.</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
