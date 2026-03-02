import React from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Monitor, Layout, ChevronRight, Trophy, Sparkles, ArrowLeft, Keyboard } from 'lucide-react';

interface GameHubProps {
  onSelectGame: (game: 'hardware' | 'software') => void;
  onSelectTypingMaster: () => void;
  onBack: () => void;
  highScore: number;
}

export const GameHub: React.FC<GameHubProps> = ({ onSelectGame, onSelectTypingMaster, onBack, highScore }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-start mb-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-100 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>
      </div>
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-6"
        >
          <Gamepad2 className="w-4 h-4" />
          Game Mode
        </motion.div>
        <h2 className="text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
          Choose Your <span className="text-indigo-600">Challenge</span>
        </h2>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Test your ICT knowledge through fun, interactive games. Earn points and climb the leaderboard!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Hardware Sorter Game */}
        <motion.button 
          whileHover={{ y: -10 }}
          onClick={() => onSelectGame('hardware')}
          className="group p-8 rounded-[3rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:border-indigo-100 transition-all text-left relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
          
          <div className="relative z-10">
            <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Monitor className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4">Hardware Sorter</h3>
            <p className="text-slate-500 leading-relaxed mb-8 text-sm font-medium">
              Catch falling ICT terms in the correct category bucket. Fast-paced action that tests your hardware, software, and networking knowledge.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
                Play Now <ChevronRight className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 text-amber-600 rounded-xl text-xs font-bold">
                <Trophy className="w-3 h-3" /> High Score: {highScore}
              </div>
            </div>
          </div>
        </motion.button>

        {/* Software Matcher Game */}
        <motion.button 
          whileHover={{ y: -10 }}
          onClick={() => onSelectGame('software')}
          className="group p-8 rounded-[3rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:border-emerald-100 transition-all text-left relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
          
          <div className="relative z-10">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Layout className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4">Software Matcher</h3>
            <p className="text-slate-500 leading-relaxed mb-8 text-sm font-medium">
              Match software names to their correct categories against the clock. Test your knowledge of applications and operating systems.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                Play Now <ChevronRight className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold">
                <Sparkles className="w-3 h-3" /> New Game
              </div>
            </div>
          </div>
        </motion.button>

        {/* Typing Master Game */}
        <motion.button 
          whileHover={{ y: -10 }}
          onClick={onSelectTypingMaster}
          className="group p-8 rounded-[3rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:border-amber-100 transition-all text-left relative overflow-hidden md:col-span-2"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8">
            <div className="w-20 h-20 bg-amber-50 text-amber-600 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
              <Keyboard className="w-10 h-10" />
            </div>
            <div className="flex-1">
              <h3 className="text-3xl font-black text-slate-900 mb-4">Typing Master</h3>
              <p className="text-slate-500 leading-relaxed mb-6 text-sm font-medium">
                Master your keyboard skills with our comprehensive typing academy. From basic home row practice to advanced technical documentation. Improve your WPM and accuracy!
              </p>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-amber-600 font-bold text-sm">
                  Start Training <ChevronRight className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-bold uppercase tracking-wider">Basic</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-bold uppercase tracking-wider">Intermediate</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-bold uppercase tracking-wider">Advanced</span>
                </div>
              </div>
            </div>
          </div>
        </motion.button>
      </div>

      <div className="mt-12 p-8 bg-slate-900 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
            <Trophy className="w-8 h-8 text-amber-400" />
          </div>
          <div>
            <h4 className="text-xl font-bold mb-1">Global Leaderboard</h4>
            <p className="text-slate-400 text-sm">Compete with other students and show off your ICT mastery.</p>
          </div>
        </div>
        <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:bg-slate-100 transition-all">
          View Rankings
        </button>
      </div>
    </div>
  );
};
