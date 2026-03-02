import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Play, RotateCcw, ArrowLeft, Gamepad2, CheckCircle2, XCircle, Timer, Sparkles, Users, Medal, BookOpen, Brain } from 'lucide-react';
import { UserProgress } from '../types';

const SOFTWARE_ITEMS = [
  { name: 'Microsoft Word', category: 'Word Processor', icon: 'FileText' },
  { name: 'Microsoft Excel', category: 'Spreadsheet', icon: 'Table' },
  { name: 'Microsoft PowerPoint', category: 'Presentation', icon: 'Presentation' },
  { name: 'Microsoft Publisher', category: 'Desktop Publishing', icon: 'Layout' },
  { name: 'Microsoft Access', category: 'Database', icon: 'Database' },
  { name: 'Microsoft Outlook', category: 'Email Client', icon: 'Mail' },
  { name: 'Google Chrome', category: 'Web Browser', icon: 'Globe' },
  { name: 'Adobe Photoshop', category: 'Image Editor', icon: 'Image' },
  { name: 'Windows 11', category: 'Operating System', icon: 'Monitor' },
  { name: 'Linux', category: 'Operating System', icon: 'Terminal' },
  { name: 'VLC Player', category: 'Media Player', icon: 'PlayCircle' },
  { name: 'WinRAR', category: 'File Archiver', icon: 'Archive' },
];

const CATEGORIES = Array.from(new Set(SOFTWARE_ITEMS.map(item => item.category)));

const SOUNDS = {
  correct: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3',
  wrong: 'https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3'
};

interface SoftwareMatcherProps {
  onGameOver: (score: number) => void;
  onBack: () => void;
}

export const SoftwareMatcher: React.FC<SoftwareMatcherProps> = ({ onGameOver, onBack }) => {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameOver'>('idle');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [currentItem, setCurrentItem] = useState(SOFTWARE_ITEMS[0]);
  const [options, setOptions] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [leaderboard, setLeaderboard] = useState<{ name: string, score: number, lessons: number, mastery: number }[]>([]);

  const playSound = (type: 'correct' | 'wrong') => {
    const audio = new Audio(SOUNDS[type]);
    audio.volume = 0.4;
    audio.play().catch(e => console.error('Audio play failed:', e));
  };

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch('/api/progress');
      const data: Record<string, UserProgress> = await res.json();
      const scores = Object.values(data)
        .map(p => {
          const completedCount = p.completedLessons?.length || 0;
          const quizAvg = Object.values(p.quizAttempts || {}).reduce((acc, curr) => acc + curr.highScore, 0) / 
            (Object.keys(p.quizAttempts || {}).length || 1);
          
          return {
            name: p.user?.name || 'Anonymous',
            score: p.gameHighScore || 0,
            lessons: completedCount,
            mastery: Math.round(quizAvg)
          };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);
      setLeaderboard(scores);
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
    }
  };

  const generateRound = useCallback(() => {
    const item = SOFTWARE_ITEMS[Math.floor(Math.random() * SOFTWARE_ITEMS.length)];
    setCurrentItem(item);
    
    const otherCategories = CATEGORIES.filter(c => c !== item.category);
    const shuffledOthers = otherCategories.sort(() => Math.random() - 0.5).slice(0, 3);
    const roundOptions = [item.category, ...shuffledOthers].sort(() => Math.random() - 0.5);
    
    setOptions(roundOptions);
    setFeedback(null);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('gameOver');
      onGameOver(score);
      fetchLeaderboard();
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, score, onGameOver]);

  const handleAnswer = (answer: string) => {
    if (feedback) return;

    if (answer === currentItem.category) {
      setScore(prev => prev + 10);
      setFeedback('correct');
      playSound('correct');
      setTimeLeft(30); // Reset the clock
      setTimeout(() => generateRound(), 600);
    } else {
      setScore(prev => Math.max(0, prev - 5));
      setFeedback('incorrect');
      playSound('wrong');
      setTimeout(() => setFeedback(null), 600);
    }
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameState('playing');
    generateRound();
  };

  return (
    <div className="w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
      <div className="p-8 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-2xl transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-400" />
            <h2 className="text-xl font-bold">Software Matcher</h2>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-2xl">
            <Timer className={`w-5 h-5 ${timeLeft < 10 ? 'text-rose-400 animate-pulse' : 'text-indigo-400'}`} />
            <span className={`font-mono font-bold text-lg ${timeLeft < 10 ? 'text-rose-400' : ''}`}>{timeLeft}s</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-2xl">
            <Trophy className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-lg">{score}</span>
          </div>
        </div>
      </div>

      <div className="p-12 bg-slate-50 min-h-[500px] flex flex-col items-center justify-center relative">
        <AnimatePresence mode="wait">
          {gameState === 'idle' ? (
            <motion.div 
              key="idle"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
                <Gamepad2 className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-4">Software Matcher</h3>
              <p className="text-slate-500 mb-10 max-w-xs mx-auto">Match the software to its correct category as fast as you can! You have 30 seconds.</p>
              <button 
                onClick={startGame}
                className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200"
              >
                <Play className="w-5 h-5" /> Start Challenge
              </button>
            </motion.div>
          ) : gameState === 'playing' ? (
            <motion.div 
              key="playing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-md text-center"
            >
              <div className="mb-12">
                <motion.div 
                  key={currentItem.name}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-block px-8 py-6 bg-white rounded-[2.5rem] shadow-xl border border-slate-100 mb-6"
                >
                  <h4 className="text-3xl font-black text-slate-900">{currentItem.name}</h4>
                </motion.div>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">What is this software?</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    disabled={!!feedback}
                    className={`
                      p-6 rounded-3xl font-bold text-lg transition-all border-2
                      ${feedback === 'correct' && option === currentItem.category 
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700' 
                        : feedback === 'incorrect' && option !== currentItem.category && option === options.find(o => o === option)
                          ? 'bg-white border-slate-100 text-slate-600 opacity-50'
                          : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-500 hover:text-indigo-600 shadow-sm hover:shadow-md'
                      }
                    `}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <AnimatePresence>
                {feedback && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-8 left-1/2 -translate-x-1/2"
                  >
                    {feedback === 'correct' ? (
                      <div className="flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-600 rounded-full font-bold">
                        <CheckCircle2 className="w-4 h-4" /> Correct! +10
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 px-4 py-2 bg-rose-100 text-rose-600 rounded-full font-bold">
                        <XCircle className="w-4 h-4" /> Oops! -5
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div 
              key="gameOver"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-md"
            >
              <div className="text-center mb-10">
                <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-[2rem] flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-2">Time's Up!</h3>
                <div className="text-6xl font-black text-indigo-600">{score}</div>
              </div>

              {/* Global Leaderboard */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mb-10">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Users className="w-4 h-4" /> Institute Ranks
                </h4>
                <div className="space-y-3">
                  {leaderboard.map((entry, i) => (
                    <div key={i} className="flex flex-col p-4 bg-slate-50 rounded-2xl border border-slate-100/50">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                            i === 0 ? 'bg-amber-100 text-amber-600 shadow-sm' : 
                            i === 1 ? 'bg-slate-200 text-slate-600 shadow-sm' : 
                            i === 2 ? 'bg-amber-50 text-amber-700 shadow-sm' : 'bg-white text-slate-400'
                          }`}>
                            #{i + 1}
                          </div>
                          <span className="text-sm font-black text-slate-700">{entry.name}</span>
                        </div>
                        <div className="flex items-center gap-1 text-indigo-600 font-black text-lg">
                          <Medal className="w-4 h-4" /> {entry.score}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 pl-11">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          <BookOpen className="w-3 h-3 text-indigo-400" />
                          {entry.lessons} Lessons
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          <Brain className="w-3 h-3 text-emerald-400" />
                          {entry.mastery}% Mastery
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={startGame}
                  className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all"
                >
                  <RotateCcw className="w-5 h-5" /> Play Again
                </button>
                <button 
                  onClick={onBack}
                  className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
                >
                  Back to Games
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
