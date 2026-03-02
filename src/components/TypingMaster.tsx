import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Keyboard, Trophy, Zap, Clock, Target, ChevronRight, RotateCcw, Play, Award, Brain, Star, CheckCircle2, AlertCircle, Gamepad2 } from 'lucide-react';
import { TypingLesson, TypingStats, LessonLevel, UserProgress } from '../types';
import { TYPING_LESSONS } from '../typingData';
import { cn } from '../lib/utils';

interface TypingMasterProps {
  userProgress: UserProgress;
  onUpdateProgress: (stats: TypingStats, lessonId: string) => void;
}

type TypingMode = 'practice' | 'challenge' | 'game';

export const TypingMaster: React.FC<TypingMasterProps> = ({ userProgress, onUpdateProgress }) => {
  const [selectedLevel, setSelectedLevel] = useState<LessonLevel>('Basic');
  const [selectedMode, setSelectedMode] = useState<TypingMode>('practice');
  const [activeLesson, setActiveLesson] = useState<TypingLesson | null>(null);
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [errors, setErrors] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const filteredLessons = TYPING_LESSONS.filter(l => l.level === selectedLevel);

  const calculateStats = useCallback(() => {
    if (!activeLesson || !startTime) return;
    
    const now = endTime || Date.now();
    const timeInMinutes = (now - startTime) / 60000;
    const wordsTyped = userInput.length / 5;
    const currentWpm = Math.round(wordsTyped / timeInMinutes) || 0;
    
    let currentErrors = 0;
    const targetText = activeLesson.text;
    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] !== targetText[i]) {
        currentErrors++;
      }
    }
    
    const currentAccuracy = Math.max(0, Math.round(((userInput.length - currentErrors) / userInput.length) * 100)) || 100;
    
    setWpm(currentWpm);
    setAccuracy(currentAccuracy);
    setErrors(currentErrors);
  }, [userInput, activeLesson, startTime, endTime]);

  useEffect(() => {
    if (startTime && !isFinished) {
      calculateStats();
    }
  }, [userInput, startTime, isFinished, calculateStats]);

  useEffect(() => {
    if (selectedMode === 'challenge' && startTime && !isFinished) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            finishLesson();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [selectedMode, startTime, isFinished]);

  const startLesson = (lesson: TypingLesson) => {
    setActiveLesson(lesson);
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setWpm(0);
    setAccuracy(100);
    setErrors(0);
    setIsFinished(false);
    setTimeLeft(selectedMode === 'challenge' ? 60 : 0);
    setShowResults(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    if (!startTime) setStartTime(Date.now());
    
    if (activeLesson && val.length <= activeLesson.text.length) {
      setUserInput(val);
      if (val.length === activeLesson.text.length) {
        finishLesson();
      }
    }
  };

  const finishLesson = () => {
    const now = Date.now();
    setEndTime(now);
    setIsFinished(true);
    if (timerRef.current) clearInterval(timerRef.current);
    
    const finalStats: TypingStats = {
      wpm: Math.round((userInput.length / 5) / ((now - (startTime || now)) / 60000)) || 0,
      accuracy: Math.max(0, Math.round(((userInput.length - errors) / userInput.length) * 100)) || 100,
      errors,
      timeTaken: Math.round((now - (startTime || now)) / 1000),
      completedAt: new Date().toISOString()
    };
    
    if (activeLesson) {
      onUpdateProgress(finalStats, activeLesson.id);
    }
    setShowResults(true);
  };

  const renderText = () => {
    if (!activeLesson) return null;
    const targetText = activeLesson.text;
    
    return (
      <div className="text-2xl font-mono leading-relaxed tracking-wider break-words whitespace-pre-wrap">
        {targetText.split('').map((char, i) => {
          let color = 'text-slate-300';
          if (i < userInput.length) {
            color = userInput[i] === char ? 'text-emerald-500' : 'text-rose-500 bg-rose-50';
          } else if (i === userInput.length) {
            color = 'text-indigo-600 border-b-2 border-indigo-600 animate-pulse';
          }
          return (
            <span key={i} className={cn(color, "transition-colors duration-100")}>
              {char}
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px] -mr-32 -mt-32" />
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl">
              <Keyboard className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-3xl font-black tracking-tight">Typing Master</h2>
              <p className="text-indigo-300 font-medium">SilverCrete Typing Academy</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex bg-white/10 p-1 rounded-xl border border-white/5">
              {(['Basic', 'Intermediate', 'Advanced'] as LessonLevel[]).map(level => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                    selectedLevel === level ? "bg-white text-indigo-900 shadow-sm" : "text-white/60 hover:text-white"
                  )}
                >
                  {level}
                </button>
              ))}
            </div>
            <div className="flex bg-white/10 p-1 rounded-xl border border-white/5">
              {(['practice', 'challenge'] as TypingMode[]).map(mode => (
                <button
                  key={mode}
                  onClick={() => setSelectedMode(mode)}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-xs font-bold transition-all capitalize",
                    selectedMode === mode ? "bg-indigo-600 text-white shadow-sm" : "text-white/60 hover:text-white"
                  )}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6 relative z-10">
          <div className="text-center">
            <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest mb-1">Best WPM</p>
            <p className="text-3xl font-black">{Math.max(...Object.values(userProgress.typingMastery || {}).map(s => s.wpm), 0)}</p>
          </div>
          <div className="w-px h-12 bg-white/10" />
          <div className="text-center">
            <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest mb-1">Avg Accuracy</p>
            <p className="text-3xl font-black">
              {Object.keys(userProgress.typingMastery || {}).length > 0
                ? Math.round(Object.values(userProgress.typingMastery!).reduce((acc, s) => acc + s.accuracy, 0) / Object.keys(userProgress.typingMastery!).length)
                : 100}%
            </p>
          </div>
        </div>
      </div>

      {!activeLesson ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredLessons.map((lesson, i) => {
            const stats = userProgress.typingMastery?.[lesson.id];
            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => startLesson(lesson)}
                className="group bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-indigo-100 transition-colors" />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-2">{lesson.title}</h3>
                  <p className="text-sm text-slate-500 mb-6 line-clamp-2">{lesson.description}</p>
                  
                  {stats ? (
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Best Speed</p>
                        <p className="text-lg font-black text-indigo-600">{stats.wpm} WPM</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Accuracy</p>
                        <p className="text-lg font-black text-emerald-600">{stats.accuracy}%</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-4 bg-indigo-50/50 rounded-2xl">
                      <p className="text-xs font-bold text-indigo-600">Not started yet</p>
                      <Play className="w-4 h-4 text-indigo-600" />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Typing Interface */}
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setActiveLesson(null)}
                  className="p-3 bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200 transition-all"
                >
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
                <div>
                  <h3 className="text-2xl font-black text-slate-900">{activeLesson.title}</h3>
                  <p className="text-slate-500 font-medium">{activeLesson.level} Level • {selectedMode} Mode</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Speed</p>
                  <p className="text-3xl font-black text-indigo-600">{wpm} <span className="text-sm font-bold text-slate-400">WPM</span></p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Accuracy</p>
                  <p className="text-3xl font-black text-emerald-600">{accuracy}%</p>
                </div>
                {selectedMode === 'challenge' && (
                  <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Time</p>
                    <p className={cn("text-3xl font-black", timeLeft < 10 ? "text-rose-500 animate-pulse" : "text-amber-500")}>
                      {timeLeft}s
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="relative min-h-[200px] p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 mb-8">
              {renderText()}
              <textarea
                ref={inputRef}
                value={userInput}
                onChange={handleInputChange}
                disabled={isFinished}
                className="absolute inset-0 w-full h-full opacity-0 cursor-default resize-none"
                autoFocus
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-slate-400 text-sm font-medium">
                <Brain className="w-5 h-5" />
                <span>Keep your eyes on the screen, not the keyboard!</span>
              </div>
              <button 
                onClick={() => startLesson(activeLesson)}
                className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all"
              >
                <RotateCcw className="w-4 h-4" /> Restart
              </button>
            </div>
          </div>

          {/* Results Modal */}
          <AnimatePresence>
            {showResults && (
              <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                  onClick={() => setShowResults(false)}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  className="relative w-full max-w-lg bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-[100px] -mr-32 -mt-32" />
                  
                  <div className="relative z-10 text-center">
                    <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-100">
                      <Trophy className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-black text-slate-900 mb-2">Lesson Complete!</h3>
                    <p className="text-slate-500 font-medium mb-10">Excellent work on the {activeLesson.title} lesson.</p>

                    <div className="grid grid-cols-2 gap-6 mb-10">
                      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Final Speed</p>
                        <p className="text-3xl font-black text-indigo-600">{wpm} WPM</p>
                      </div>
                      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Accuracy</p>
                        <p className="text-3xl font-black text-emerald-600">{accuracy}%</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={() => setActiveLesson(null)}
                        className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                      >
                        Back to Lessons
                      </button>
                      <button
                        onClick={() => startLesson(activeLesson)}
                        className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all"
                      >
                        Try Again
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
