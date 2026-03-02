import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, HelpCircle, Clock } from 'lucide-react';
import { Question } from '../types';
import { cn } from '../lib/utils';

interface QuizCardProps {
  question: Question;
  onAnswer: (answer: string) => void;
  isLast: boolean;
  mode: 'practice' | 'challenge';
}

export const QuizCard: React.FC<QuizCardProps> = ({ question, onAnswer, isLast, mode }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [oneWordAnswer, setOneWordAnswer] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20); // 20 seconds per question in challenge mode

  // Reset state when question changes
  useEffect(() => {
    setSelectedOption(null);
    setOneWordAnswer('');
    setIsSubmitted(false);
    setShowExplanation(false);
    setTimeLeft(20);
  }, [question.id]);

  // Timer for challenge mode
  useEffect(() => {
    if (mode === 'challenge' && !isSubmitted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (mode === 'challenge' && timeLeft === 0 && !isSubmitted) {
      handleSubmit();
    }
  }, [timeLeft, mode, isSubmitted]);

  const isCorrect = isSubmitted && (
    question.type === 'multiple-choice' 
      ? selectedOption === question.correctAnswer
      : oneWordAnswer.trim().toLowerCase() === question.correctAnswer.toLowerCase()
  );

  const playSound = (type: 'correct' | 'incorrect') => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      if (type === 'correct') {
        // Synthesize a "cheer/applause" like sound
        // Multiple oscillators at different frequencies to create a "crowd" effect
        const frequencies = [440, 554.37, 659.25, 880]; // A major chord
        frequencies.forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime + (i * 0.02));
          
          // Add some "shimmer"
          const lfo = audioCtx.createOscillator();
          const lfoGain = audioCtx.createGain();
          lfo.frequency.value = 15;
          lfoGain.gain.value = 10;
          lfo.connect(lfoGain);
          lfoGain.connect(osc.frequency);
          lfo.start();
          
          gain.gain.setValueAtTime(0, audioCtx.currentTime);
          gain.gain.linearRampToValueAtTime(0.05, audioCtx.currentTime + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
          
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          
          osc.start(audioCtx.currentTime + (i * 0.02));
          osc.stop(audioCtx.currentTime + 0.5);
        });
      } else {
        // Synthesize an "awe/disappointment" sound (descending sigh)
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.6);
        
        gain.gain.setValueAtTime(0, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.8);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.8);
      }
    } catch (e) {
      console.error('Audio context error:', e);
    }
  };

  const handleSubmit = () => {
    if (isSubmitted) return;
    
    const currentAnswer = question.type === 'multiple-choice' ? (selectedOption || '') : oneWordAnswer.trim();
    const correct = question.type === 'multiple-choice' 
      ? currentAnswer === question.correctAnswer
      : currentAnswer.toLowerCase() === question.correctAnswer.toLowerCase();

    if (correct) {
      playSound('correct');
    } else {
      playSound('incorrect');
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(50); // Subtle vibration
      }
    }

    setIsSubmitted(true);
    if (mode === 'practice') {
      setShowExplanation(true);
    } else {
      setTimeout(() => {
        onAnswer(currentAnswer);
      }, 1500);
    }
  };

  const handleNext = () => {
    const finalAnswer = question.type === 'multiple-choice' ? (selectedOption || '') : oneWordAnswer.trim();
    onAnswer(finalAnswer);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-black/5"
    >
      {mode === 'challenge' && (
        <div className="h-1.5 w-full bg-slate-100">
          <motion.div 
            className={cn(
              "h-full transition-colors duration-500",
              timeLeft > 10 ? "bg-indigo-500" : timeLeft > 5 ? "bg-amber-500" : "bg-rose-500"
            )}
            initial={{ width: '100%' }}
            animate={{ width: `${(timeLeft / 20) * 100}%` }}
          />
        </div>
      )}
      
      <div className="p-8 relative">
        <AnimatePresence>
          {isSubmitted && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
            >
              <div className={cn(
                "p-6 rounded-full bg-white shadow-2xl border-4",
                isCorrect ? "border-emerald-500" : "border-rose-500"
              )}>
                {isCorrect ? (
                  <CheckCircle2 className="w-20 h-20 text-emerald-500" />
                ) : (
                  <XCircle className="w-20 h-20 text-rose-500" />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold uppercase tracking-wider">
              {question.category}
            </span>
            {mode === 'challenge' && (
              <span className={cn(
                "px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5",
                timeLeft > 5 ? "bg-slate-100 text-slate-600" : "bg-rose-50 text-rose-600 animate-pulse"
              )}>
                <Clock className="w-3 h-3" />
                {timeLeft}s
              </span>
            )}
          </div>
          <span className="text-slate-400 text-sm font-medium">
            {mode === 'practice' ? 'Practice Mode' : 'Challenge Mode'}
          </span>
        </div>

        <h2 className="text-2xl font-semibold text-slate-800 mb-8 leading-tight">
          {question.question}
        </h2>

        <div className="space-y-3">
          {question.type === 'multiple-choice' ? (
            question.options?.map((option) => (
              <button
                key={option}
                disabled={isSubmitted}
                onClick={() => setSelectedOption(option)}
                className={cn(
                  "w-full p-4 text-left rounded-2xl border-2 transition-all duration-200 flex items-center justify-between group",
                  !isSubmitted && selectedOption === option && "border-indigo-500 bg-indigo-50/50",
                  !isSubmitted && selectedOption !== option && "border-slate-100 hover:border-slate-200 hover:bg-slate-50",
                  isSubmitted && option === question.correctAnswer && "border-emerald-500 bg-emerald-50 text-emerald-700",
                  isSubmitted && selectedOption === option && option !== question.correctAnswer && "border-rose-500 bg-rose-50 text-rose-700",
                  isSubmitted && option !== question.correctAnswer && selectedOption !== option && "border-slate-100 opacity-50"
                )}
              >
                <span className="font-medium">{option}</span>
                {isSubmitted && option === question.correctAnswer && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                {isSubmitted && selectedOption === option && option !== question.correctAnswer && <XCircle className="w-5 h-5 text-rose-500" />}
              </button>
            ))
          ) : (
            <div className="space-y-4">
              <input
                type="text"
                disabled={isSubmitted}
                value={oneWordAnswer}
                onChange={(e) => setOneWordAnswer(e.target.value)}
                placeholder="Type your answer here..."
                className={cn(
                  "w-full p-4 rounded-2xl border-2 outline-none transition-all duration-200 font-medium",
                  !isSubmitted && "border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10",
                  isSubmitted && isCorrect && "border-emerald-500 bg-emerald-50 text-emerald-700",
                  isSubmitted && !isCorrect && "border-rose-500 bg-rose-50 text-rose-700"
                )}
                onKeyDown={(e) => e.key === 'Enter' && !isSubmitted && handleSubmit()}
              />
              {isSubmitted && !isCorrect && (
                <div className="text-sm font-medium text-emerald-600 flex items-center gap-2 px-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Correct answer: <span className="underline">{question.correctAnswer}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-100"
            >
              <div className="flex gap-3">
                <HelpCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-1">Explanation</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{question.explanation}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 flex justify-end">
          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={question.type === 'multiple-choice' ? !selectedOption : !oneWordAnswer.trim()}
              className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-semibold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
            >
              Check Answer
            </button>
          ) : mode === 'practice' ? (
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-semibold hover:bg-indigo-700 transition-all flex items-center gap-2"
            >
              {isLast ? 'Finish Quiz' : 'Next Question'}
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <div className="flex items-center gap-2 text-slate-400 font-medium italic">
              Next question in 1.5s...
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
