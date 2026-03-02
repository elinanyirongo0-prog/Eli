import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Stage, Layer, Rect, Text, Group, Circle } from 'react-konva';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Heart, Play, RotateCcw, ArrowLeft, Gamepad2, HelpCircle, X, MousePointer2, Zap } from 'lucide-react';
import { GameObject } from '../types';

const GAME_WIDTH = 600;
const GAME_HEIGHT = 500;
const BUCKET_WIDTH = 120;
const BUCKET_HEIGHT = 60;

const TERMS = [
  { text: 'CPU', category: 'Hardware' },
  { text: 'RAM', category: 'Hardware' },
  { text: 'SSD', category: 'Hardware' },
  { text: 'GPU', category: 'Hardware' },
  { text: 'Monitor', category: 'Hardware' },
  { text: 'Linux', category: 'Software' },
  { text: 'Windows', category: 'Software' },
  { text: 'Excel', category: 'Software' },
  { text: 'Chrome', category: 'Software' },
  { text: 'Python', category: 'Software' },
  { text: 'Router', category: 'Networking' },
  { text: 'Switch', category: 'Networking' },
  { text: 'IP Address', category: 'Networking' },
  { text: 'Firewall', category: 'Networking' },
  { text: 'LAN', category: 'Networking' },
];

const CATEGORIES = ['Hardware', 'Software', 'Networking'] as const;

interface HardwareGameProps {
  onGameOver: (score: number) => void;
  onBack: () => void;
}

export const HardwareGame: React.FC<HardwareGameProps> = ({ onGameOver, onBack }) => {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameOver'>('idle');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [objects, setObjects] = useState<GameObject[]>([]);
  const [bucketX, setBucketX] = useState(GAME_WIDTH / 2 - BUCKET_WIDTH / 2);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'incorrect', x: number, y: number } | null>(null);
  const [showInstructions, setShowInstructions] = useState(false);
  const [shake, setShake] = useState(false);
  const [particles, setParticles] = useState<{ id: string, x: number, y: number, color: string, vx: number, vy: number, life: number }[]>([]);
  const [combo, setCombo] = useState(0);
  const [bucketScale, setBucketScale] = useState({ x: 1, y: 1 });
  
  const requestRef = useRef<number>(null);
  const lastSpawnTime = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const audioContext = useRef<AudioContext | null>(null);

  const playSound = (type: 'correct' | 'incorrect' | 'switch' | 'gameOver' | 'start') => {
    if (!audioContext.current) {
      audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    const ctx = audioContext.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    const now = ctx.currentTime;
    
    switch (type) {
      case 'correct':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440 + (combo * 20), now);
        osc.frequency.exponentialRampToValueAtTime(880 + (combo * 20), now + 0.1);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
        break;
      case 'incorrect':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.linearRampToValueAtTime(50, now + 0.2);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
        break;
      case 'switch':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(600, now + 0.05);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
        break;
      case 'start':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.3);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
        break;
      case 'gameOver':
        osc.type = 'square';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.linearRampToValueAtTime(100, now + 0.5);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.6);
        osc.start(now);
        osc.stop(now + 0.6);
        break;
    }
  };

  const createParticles = (x: number, y: number, color: string) => {
    const newParticles = Array.from({ length: 12 }).map(() => ({
      id: Math.random().toString(),
      x,
      y,
      color,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
      life: 1.0
    }));
    setParticles(prev => [...prev, ...newParticles]);
  };

  const activeCategory = CATEGORIES[activeCategoryIndex];

  const spawnObject = useCallback(() => {
    const term = TERMS[Math.floor(Math.random() * TERMS.length)];
    const newObject: GameObject = {
      id: Math.random().toString(),
      text: term.text,
      category: term.category as any,
      x: Math.random() * (GAME_WIDTH - 100) + 50,
      y: -20,
      speed: 2 + Math.random() * 2 + (score / 100), // Speed up as score increases
    };
    setObjects(prev => [...prev, newObject]);
  }, [score]);

  const update = useCallback((time: number) => {
    if (gameState !== 'playing') return;

    if (time - lastSpawnTime.current > 2000 - Math.min(1000, score * 5)) {
      spawnObject();
      lastSpawnTime.current = time;
    }

    // Update particles
    setParticles(prev => prev
      .map(p => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        life: p.life - 0.05
      }))
      .filter(p => p.life > 0)
    );

    setObjects(prev => {
      const next: GameObject[] = [];
      let livesLost = 0;
      let scoreGained = 0;

      for (const obj of prev) {
        const nextY = obj.y + obj.speed;
        
        // Check collision with bucket
        const isColliding = 
          nextY + 20 >= GAME_HEIGHT - BUCKET_HEIGHT - 20 &&
          nextY <= GAME_HEIGHT - 20 &&
          obj.x >= bucketX &&
          obj.x <= bucketX + BUCKET_WIDTH;

        if (isColliding) {
          if (obj.category === activeCategory) {
            scoreGained += 10 + Math.floor(combo / 5) * 5;
            setFeedback({ type: 'correct', x: obj.x, y: GAME_HEIGHT - BUCKET_HEIGHT - 40 });
            setCombo(c => c + 1);
            setBucketScale({ x: 1.2, y: 0.8 });
            setTimeout(() => setBucketScale({ x: 1, y: 1 }), 150);
            playSound('correct');
            createParticles(obj.x + 40, GAME_HEIGHT - BUCKET_HEIGHT - 20, '#10b981');
          } else {
            livesLost += 1;
            setFeedback({ type: 'incorrect', x: obj.x, y: GAME_HEIGHT - BUCKET_HEIGHT - 40 });
            setCombo(0);
            playSound('incorrect');
            setShake(true);
            setTimeout(() => setShake(false), 300);
          }
          setTimeout(() => setFeedback(null), 500);
          continue; // Object caught, don't add to next
        }

        if (nextY > GAME_HEIGHT) {
          continue;
        }

        next.push({ ...obj, y: nextY });
      }

      if (livesLost > 0) {
        setLives(l => {
          const newLives = l - livesLost;
          if (newLives <= 0) {
            setGameState('gameOver');
            playSound('gameOver');
            onGameOver(score + scoreGained);
          }
          return newLives;
        });
      }
      
      if (scoreGained > 0) {
        setScore(s => s + scoreGained);
      }

      return next;
    });

    requestRef.current = requestAnimationFrame(update);
  }, [gameState, spawnObject, bucketX, activeCategory, score, onGameOver]);

  useEffect(() => {
    if (gameState === 'playing') {
      requestRef.current = requestAnimationFrame(update);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameState, update]);

  const handleMouseMove = (e: any) => {
    if (gameState !== 'playing') return;
    const stage = e.target.getStage();
    const pointerPos = stage.getPointerPosition();
    if (pointerPos) {
      let newX = pointerPos.x - BUCKET_WIDTH / 2;
      newX = Math.max(0, Math.min(GAME_WIDTH - BUCKET_WIDTH, newX));
      setBucketX(newX);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === ' ') {
      setActiveCategoryIndex(prev => (prev + 1) % CATEGORIES.length);
      playSound('switch');
    }
  };

  const startGame = () => {
    setScore(0);
    setLives(3);
    setCombo(0);
    setObjects([]);
    setParticles([]);
    setGameState('playing');
    playSound('start');
    lastSpawnTime.current = performance.now();
  };

  return (
    <motion.div 
      className="flex flex-col items-center outline-none" 
      onKeyDown={handleKeyDown} 
      tabIndex={0}
      ref={containerRef}
      animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
      transition={{ duration: 0.3 }}
    >
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-black/5 mb-8">
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-6 h-6 text-indigo-400" />
              <h2 className="text-xl font-bold">Hardware Sorter</h2>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <span className="font-bold text-lg">{score}</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(3)].map((_, i) => (
                <Heart 
                  key={i} 
                  className={cn(
                    "w-5 h-5 transition-colors",
                    i < lives ? "text-rose-500 fill-rose-500" : "text-slate-700"
                  )} 
                />
              ))}
            </div>
            <button 
              onClick={() => setShowInstructions(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-xl transition-all text-white text-xs font-bold border border-white/10"
              title="Game Instructions"
            >
              <HelpCircle className="w-4 h-4" />
              <span>How to Play</span>
            </button>
          </div>
        </div>

        <div className="relative bg-slate-50 flex justify-center p-4">
          <Stage 
            width={GAME_WIDTH} 
            height={GAME_HEIGHT} 
            onMouseMove={handleMouseMove}
            className="bg-white rounded-2xl shadow-inner border border-slate-200 cursor-none"
          >
            <Layer>
              {/* Particles */}
              {particles.map(p => (
                <Circle
                  key={p.id}
                  x={p.x}
                  y={p.y}
                  radius={3 * p.life}
                  fill={p.color}
                  opacity={p.life}
                />
              ))}

              {/* Falling Objects */}
              {objects.map(obj => (
                <Group key={obj.id} x={obj.x} y={obj.y}>
                  <Rect
                    width={80}
                    height={30}
                    fill="white"
                    stroke="#e2e8f0"
                    strokeWidth={1}
                    cornerRadius={8}
                    shadowBlur={5}
                    shadowOpacity={0.1}
                  />
                  <Text
                    text={obj.text}
                    width={80}
                    height={30}
                    align="center"
                    verticalAlign="middle"
                    fontSize={12}
                    fontStyle="bold"
                    fill="#1e293b"
                  />
                </Group>
              ))}

              {/* Bucket */}
              <Group 
                x={bucketX + BUCKET_WIDTH / 2} 
                y={GAME_HEIGHT - BUCKET_HEIGHT / 2 - 20}
                scaleX={bucketScale.x}
                scaleY={bucketScale.y}
                offsetX={BUCKET_WIDTH / 2}
                offsetY={BUCKET_HEIGHT / 2}
              >
                <Rect
                  width={BUCKET_WIDTH}
                  height={BUCKET_HEIGHT}
                  fill={activeCategory === 'Hardware' ? '#4f46e5' : activeCategory === 'Software' ? '#10b981' : '#f59e0b'}
                  cornerRadius={12}
                  shadowBlur={10}
                  shadowColor="black"
                  shadowOpacity={0.2}
                />
                <Text
                  text={activeCategory}
                  width={BUCKET_WIDTH}
                  height={BUCKET_HEIGHT}
                  align="center"
                  verticalAlign="middle"
                  fontSize={14}
                  fontStyle="bold"
                  fill="white"
                />
                <Text
                  text="[Space] to Switch"
                  y={BUCKET_HEIGHT + 5}
                  width={BUCKET_WIDTH}
                  align="center"
                  fontSize={10}
                  fill="#94a3b8"
                />
              </Group>

              {feedback && (
                <Group x={feedback.x} y={feedback.y}>
                  <Circle
                    radius={20}
                    fill={feedback.type === 'correct' ? '#10b981' : '#f43f5e'}
                    opacity={0.6}
                  />
                  <Text
                    text={feedback.type === 'correct' ? `+${10 + Math.floor(combo / 5) * 5}` : '-1 Life'}
                    y={-10}
                    x={-20}
                    width={40}
                    align="center"
                    fontSize={12}
                    fontStyle="bold"
                    fill="white"
                  />
                  {feedback.type === 'correct' && combo > 1 && (
                    <Text
                      text={`${combo}x COMBO!`}
                      y={-30}
                      x={-40}
                      width={80}
                      align="center"
                      fontSize={14}
                      fontStyle="bold"
                      fill="#4f46e5"
                    />
                  )}
                </Group>
              )}

              {gameState === 'idle' && (
                <Group x={GAME_WIDTH / 2 - 100} y={GAME_HEIGHT / 2 - 50}>
                  <Rect
                    width={200}
                    height={100}
                    fill="rgba(255,255,255,0.9)"
                    cornerRadius={20}
                  />
                  <Text
                    text="Catch the terms in the\ncorrect category bucket!"
                    width={200}
                    y={20}
                    align="center"
                    fontSize={14}
                    fill="#475569"
                  />
                </Group>
              )}
            </Layer>
          </Stage>

          <AnimatePresence>
            {showInstructions && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md rounded-2xl m-4"
              >
                <div className="bg-white w-full max-w-md p-8 rounded-[2.5rem] shadow-2xl relative">
                  <button 
                    onClick={() => setShowInstructions(false)}
                    className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                      <HelpCircle className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">How to Play</h3>
                  </div>

                  <div className="space-y-6 text-left">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Objective</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        Catch falling ICT terms in the bucket that matches their category. 
                        Be careful! Catching a term in the wrong bucket costs you a life.
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Controls</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <div className="flex items-center gap-2 mb-2">
                            <MousePointer2 className="w-4 h-4 text-indigo-500" />
                            <span className="text-xs font-bold text-slate-900">Move Bucket</span>
                          </div>
                          <p className="text-[10px] text-slate-500">Slide your mouse left or right to position the bucket.</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <div className="flex items-center gap-2 mb-2">
                            <Zap className="w-4 h-4 text-amber-500" />
                            <span className="text-xs font-bold text-slate-900">Switch Category</span>
                          </div>
                          <p className="text-[10px] text-slate-500">Press the <span className="font-bold text-slate-900">[Spacebar]</span> to change the bucket type.</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-50">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-emerald-600">Correct Catch: +10 Points</span>
                        <span className="text-rose-600">Wrong Catch: -1 Life</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setShowInstructions(false)}
                    className="mt-8 w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all"
                  >
                    Got it!
                  </button>
                </div>
              </motion.div>
            )}

            {gameState !== 'playing' && !showInstructions && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm rounded-2xl m-4"
              >
                <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl text-center max-w-sm">
                  {gameState === 'idle' ? (
                    <>
                      <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <Gamepad2 className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">Ready to Play?</h3>
                      <p className="text-slate-500 mb-8">Catch falling ICT terms in the correct category bucket. Use your mouse to move and Space to switch categories.</p>
                      <button 
                        onClick={startGame}
                        className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all"
                      >
                        <Play className="w-5 h-5" /> Start Game
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <Trophy className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">Game Over!</h3>
                      <p className="text-slate-500 mb-2">Your final score:</p>
                      <div className="text-5xl font-black text-indigo-600 mb-8">{score}</div>
                      <button 
                        onClick={startGame}
                        className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
                      >
                        <RotateCcw className="w-5 h-5" /> Try Again
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-6 bg-white border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-indigo-600" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Hardware</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Software</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Networking</span>
            </div>
          </div>
          
          <button 
            onClick={() => setShowInstructions(true)}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 underline underline-offset-4 transition-colors"
          >
            How to Play?
          </button>
        </div>
      </div>
      
      <p className="text-slate-400 text-sm font-medium">Tip: Use [Spacebar] to quickly switch between categories!</p>
    </motion.div>
  );
};

// Helper function for class names
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
