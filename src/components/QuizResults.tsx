import React from 'react';
import { motion } from 'motion/react';
import { Trophy, RotateCcw, CheckCircle, XCircle, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { cn } from '../lib/utils';

interface QuizResultsProps {
  score: number;
  total: number;
  timeTaken: number; // in seconds
  onRestart: () => void;
}

export const QuizResults: React.FC<QuizResultsProps> = ({ score, total, timeTaken, onRestart }) => {
  const percentage = Math.round((score / total) * 100);
  
  React.useEffect(() => {
    if (percentage >= 70) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4F46E5', '#10B981', '#F59E0B']
      });
    }
  }, [percentage]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-black/5 text-center p-12"
    >
      <div className="mb-8 inline-flex p-5 rounded-full bg-amber-50 text-amber-500">
        <Trophy className="w-16 h-16" />
      </div>

      <h2 className="text-4xl font-bold text-slate-900 mb-2">Quiz Completed!</h2>
      <p className="text-slate-500 font-medium mb-10">Here's how you performed in your ICT challenge</p>

      <div className="grid grid-cols-3 gap-4 mb-12">
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
          <div className="flex justify-center mb-2">
            <CheckCircle className="w-6 h-6 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{score}</div>
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Correct</div>
        </div>
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
          <div className="flex justify-center mb-2">
            <XCircle className="w-6 h-6 text-rose-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{total - score}</div>
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Incorrect</div>
        </div>
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
          <div className="flex justify-center mb-2">
            <Clock className="w-6 h-6 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{formatTime(timeTaken)}</div>
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Time</div>
        </div>
      </div>

      <div className="mb-12">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-sm font-bold text-slate-700">Overall Score</span>
          <span className="text-sm font-bold text-indigo-600">{percentage}%</span>
        </div>
        <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={cn(
              "h-full rounded-full",
              percentage >= 70 ? "bg-emerald-500" : percentage >= 40 ? "bg-amber-500" : "bg-rose-500"
            )}
          />
        </div>
      </div>

      <button
        onClick={onRestart}
        className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-3 group"
      >
        <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
        Try Again
      </button>
    </motion.div>
  );
};
