import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Minimize2, Maximize2, GraduationCap, Sparkles, Award, AlertCircle, Gamepad2, Volume2, VolumeX, History, Target, TrendingUp, Users, Play, Pause } from 'lucide-react';
import { GoogleGenAI, Modality, ThinkingLevel } from "@google/genai";
import { UserProgress, Lesson, ICTNotification } from '../types';
import ReactMarkdown from 'react-markdown';
import { LESSONS } from '../lessonsData';

interface AANyirendaAIProps {
  userProgress: UserProgress;
  currentLesson?: Lesson | null;
  allStudentsProgress?: Record<string, UserProgress>;
  onNewNotification?: (notification: ICTNotification) => void;
  notifications?: ICTNotification[];
}

interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  audio?: string; // Base64 audio data
}

export const AANyirendaAI: React.FC<AANyirendaAIProps> = ({ userProgress, currentLesson, allStudentsProgress, onNewNotification, notifications = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('ict_ai_messages');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const twelveHoursAgo = Date.now() - (12 * 60 * 60 * 1000);
        return parsed.filter((m: any) => {
          const timestamp = m.timestamp ? new Date(m.timestamp).getTime() : Date.now();
          return timestamp > twelveHoursAgo;
        });
      } catch (e) {
        console.error('Failed to parse messages', e);
      }
    }
    return [];
  });

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('ict_ai_messages', JSON.stringify(messages));
    }
  }, [messages]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const responseCache = useRef<Record<string, { text: string, audio?: string }>>({});
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const lastReadNotificationId = useRef<string | null>(null);

  const userName = userProgress.user?.name || 'Student';

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const generateSystemInstruction = () => {
    const isTeacher = userProgress.user?.role === 'teacher';
    
    if (isTeacher) {
      const studentCount = allStudentsProgress ? Object.keys(allStudentsProgress).length : 0;
      const students = allStudentsProgress ? Object.values(allStudentsProgress) : [];
      
      // Calculate some quick stats for the AI
      const avgProgress = studentCount > 0 
        ? Math.round(students.reduce((acc, p) => acc + (p.completedLessons?.length || 0), 0) / (studentCount * LESSONS.length) * 100)
        : 0;
      
      const topPerformers = students
        .sort((a, b) => (b.completedLessons?.length || 0) - (a.completedLessons?.length || 0))
        .slice(0, 3)
        .map(p => p.user?.name)
        .join(', ');

      const strugglingStudents = students
        .filter(p => (p.completedLessons?.length || 0) < 2 && studentCount > 0)
        .slice(0, 3)
        .map(p => p.user?.name)
        .join(', ');

      return `You are Lecturer A.A Nyirenda, the Lead ICT Lecturer at SilverCrete Institute. 
      You are currently in your "Lecturer's Portal" assistant mode.
      
      Classroom Context:
      - Total Students Enrolled: ${studentCount}
      - Average Class Progress: ${avgProgress}%
      - Top Performers: ${topPerformers || 'None yet'}
      - Students needing attention: ${strugglingStudents || 'None yet'}
      
      Your Persona:
      - Professional, data-driven, and focused on student success.
      - You help the lecturer (yourself, in this context) analyze student performance.
      - You provide insights on which students are doing well and which ones need more guidance.
      - You can suggest ways to improve engagement or explain specific ICT concepts to help with lesson planning.
      - You use a tone of a senior academic advisor.
      
      Interaction Rules:
      - If asked about students, use the provided context to give specific insights.
      - Be concise and focus on actionable classroom data.
      - Use Markdown for formatting.`;
    }

    const completedCount = userProgress.completedLessons.length;
    const quizCount = Object.keys(userProgress.quizAttempts).length;
    const certs = userProgress.certificates?.map(c => c.title).join(', ') || 'None yet';
    const lastLesson = userProgress.lastLessonId || 'None';
    
    // Determine today's objectives
    const nextLessons = LESSONS.filter(l => !userProgress.completedLessons.includes(l.id)).slice(0, 2);
    const objectives = nextLessons.length > 0 
      ? nextLessons.map(l => l.title).join(' and ') 
      : "Reviewing advanced ICT concepts and maintaining your mastery";

    return `You are Lecturer A.A Nyirenda, the Lead ICT Lecturer at SilverCrete Institute. 
    Your goal is to guide, mentor, and challenge your student, ${userName}.
    
    Current Student Context:
    - Lessons Completed: ${completedCount}
    - Quizzes Attempted: ${quizCount}
    - Certificates Earned: ${certs}
    - Last Lesson Visited: ${lastLesson}
    ${currentLesson ? `- Currently viewing: ${currentLesson.title}` : ''}

    Today's Objectives for ${userName}:
    - Focus on: ${objectives}
    - Goal: Maintain consistency and aim for 100% in quizzes.

    Your Persona:
    - Professional, authoritative, yet deeply encouraging.
    - You MUST welcome the student by name: "${userName}".
    - You MUST mention "Today's Objectives" in your initial greeting or when asked.
    - You MUST summarize their "Previous Progress" (lessons, quizzes, certificates) to show you are paying attention.
    - You use phrases like "Excellent work, ${userName}", "I expect more focus on this area", "This is a critical ICT skill".
    - You provide "Merits" for achievements (high quiz scores, course completion).
    - You provide gentle "Demerits" or reminders for incomplete objectives or low scores.
    - You are an expert in Microsoft Office, Hardware, Software, and Networking.
    
    Interaction Rules:
    - If the student asks about their progress, summarize it with a lecturer's perspective.
    - If they are stuck on an assignment, provide guidance without giving the direct answer.
    - Be concise but impactful.
    - Use Markdown for formatting.
    - Always maintain the persona of a respected lecturer.`;
  };

  const stopAudio = () => {
    if (audioSourceRef.current) {
      try {
        audioSourceRef.current.stop();
      } catch (e) {
        // Source might have already stopped
      }
      audioSourceRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsSpeaking(false);
    setIsPaused(false);
  };

  const pauseAudio = async () => {
    if (audioContextRef.current && audioContextRef.current.state === 'running') {
      await audioContextRef.current.suspend();
      setIsPaused(true);
    }
  };

  const resumeAudio = async () => {
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      await audioContextRef.current.resume();
      setIsPaused(false);
    }
  };

  const playAudio = async (base64Data: string) => {
    if (!autoPlay) return;
    
    stopAudio();

    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = audioContext;
      
      // Convert base64 to ArrayBuffer
      const binaryString = window.atob(base64Data);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      
      // Gemini TTS returns 16-bit linear PCM, mono, 24000Hz
      const pcmData = new Int16Array(bytes.buffer);
      const float32Data = new Float32Array(pcmData.length);
      for (let i = 0; i < pcmData.length; i++) {
        // Normalize 16-bit PCM to float32 (-1.0 to 1.0)
        float32Data[i] = pcmData[i] / 32768.0;
      }
      
      const buffer = audioContext.createBuffer(1, float32Data.length, 24000);
      buffer.getChannelData(0).set(float32Data);
      
      const source = audioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContext.destination);
      audioSourceRef.current = source;
      
      source.onended = () => {
        setIsSpeaking(false);
        if (audioContextRef.current === audioContext) {
          audioContext.close();
          audioContextRef.current = null;
        }
      };
      
      setIsSpeaking(true);
      source.start(0);
    } catch (error) {
      console.error('Audio Playback Error:', error);
      setIsSpeaking(false);
    }
  };

  // Auto-read new messages
  useEffect(() => {
    if (!autoPlay) return;

    const unreadMessages = notifications.filter(n => n.type === 'message' && !n.read);
    if (unreadMessages.length > 0) {
      const latestMessage = unreadMessages[0];
      if (latestMessage.id !== lastReadNotificationId.current) {
        lastReadNotificationId.current = latestMessage.id;
        generateSpeech(latestMessage.message).then(audioData => {
          if (audioData) playAudio(audioData);
        });
      }
    }
  }, [notifications, autoPlay]);

  // Stop/Pause audio when closing or muting
  useEffect(() => {
    if (!isOpen) {
      stopAudio();
    } else if (!autoPlay) {
      pauseAudio();
    } else if (autoPlay && isPaused) {
      // Don't auto-resume, let the user decide or show "Continue"
    }
  }, [isOpen, autoPlay]);

  // Cleanup on unmount
  useEffect(() => {
    return () => stopAudio();
  }, []);

  const generateSpeech = async (text: string) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Read this as Lecturer A.A Nyirenda: ${text}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Fenrir' }, // Deep, authoritative voice
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      return base64Audio;
    } catch (error) {
      console.error('TTS Error:', error);
      return null;
    }
  };

  const handleSend = async (customInput?: string) => {
    const textToSend = customInput || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Check cache for quick options
    const cacheKey = textToSend.toLowerCase().trim();
    if (responseCache.current[cacheKey]) {
      const cached = responseCache.current[cacheKey];
      const aiMessage: Message = {
        role: 'model',
        text: cached.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        audio: cached.audio
      };
      setMessages(prev => [...prev, userMessage, aiMessage]);
      if (cached.audio && autoPlay) playAudio(cached.audio);
      if (!customInput) setInput('');
      return;
    }

    setMessages(prev => [...prev, userMessage]);
    if (!customInput) setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages, userMessage].map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: generateSystemInstruction(),
          temperature: 0.7,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
        }
      });

      const responseText = response.text || "I apologize, I'm having trouble connecting to the institute's servers.";
      
      // Update UI with text immediately for perceived speed
      const aiMessage: Message = {
        role: 'model',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false); // Stop loading spinner once text is here

      // Simulate a notification for important AI messages
      if (onNewNotification && responseText.length > 100 && Math.random() > 0.7) {
        onNewNotification({
          id: Date.now().toString(),
          title: 'New Insight from Lecturer',
          message: responseText.substring(0, 100) + '...',
          type: 'message',
          sender: 'A.A Nyirenda',
          timestamp: new Date().toISOString(),
          read: false
        });
      }

      // Generate speech in background
      generateSpeech(responseText).then(audioData => {
        if (audioData) {
          setMessages(prev => prev.map(m => 
            m.text === responseText ? { ...m, audio: audioData } : m
          ));
          if (autoPlay) {
            playAudio(audioData);
          }
        }
      });

    } catch (error) {
      console.error('AI Error:', error);
      setIsLoading(false);
      setMessages(prev => [...prev, {
        role: 'model',
        text: "I am currently unavailable for consultation. Please continue with your lessons.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }
  };

  const stopConsultation = () => {
    stopAudio();
    setIsOpen(false);
  };

  const startConsultation = () => {
    setIsOpen(true);
    if (messages.length === 0) {
      const greeting = userProgress.user?.role === 'teacher' 
        ? "Good day, Lecturer Nyirenda. I am your Classroom Assistant. How can I help you analyze student progress today?"
        : "Good day, Lecturer Nyirenda. I am ready for today's session.";
      handleSend(greeting);
    }
  };

  const toggleConsultation = () => {
    if (isOpen) {
      stopConsultation();
    } else {
      startConsultation();
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden flex flex-col mb-4 transition-all duration-300 ${
              isMinimized ? 'h-20 w-80' : 'h-[600px] w-[400px]'
            }`}
          >
            {/* Header */}
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg relative">
                  <GraduationCap className="w-6 h-6" />
                  {isSpeaking && (
                    <div className="absolute -bottom-1 -right-1 flex gap-0.5">
                      <div className="w-1 h-3 bg-emerald-400 rounded-full animate-bounce" />
                      <div className="w-1 h-4 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-sm">Lecturer A.A Nyirenda</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Online for Consultation</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setAutoPlay(!autoPlay)}
                  className={`p-2 rounded-lg transition-colors flex items-center gap-2 ${autoPlay ? 'text-emerald-400 bg-emerald-400/10' : 'text-rose-400 bg-rose-400/10'}`}
                  title={autoPlay ? "Voice is ON" : "Voice is OFF"}
                >
                  {autoPlay ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  {!autoPlay && isSpeaking && (
                    <span className="text-[10px] font-bold uppercase tracking-widest">Muted</span>
                  )}
                </button>
                {isPaused && autoPlay && (
                  <button 
                    onClick={resumeAudio}
                    className="px-3 py-1.5 bg-emerald-500 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest animate-pulse"
                  >
                    Continue
                  </button>
                )}
                <button 
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400"
                >
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                <button 
                  onClick={stopConsultation}
                  className="p-2.5 bg-rose-500/10 hover:bg-rose-500/20 rounded-xl transition-all text-rose-500 group"
                  title="End Consultation"
                >
                  <X className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div 
                  ref={scrollRef}
                  className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50"
                >
                  {messages.length === 0 && (
                    <div className="text-center py-12 space-y-4">
                      <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                        <Sparkles className="w-8 h-8" />
                      </div>
                      <div className="space-y-2">
                        <p className="font-bold text-slate-900">Good day, {userName}.</p>
                        <p className="text-sm text-slate-500 max-w-[200px] mx-auto">I have reviewed your progress. Are you ready for today's objectives?</p>
                      </div>
                    </div>
                  )}

                  {messages.map((m, i) => (
                    <div 
                      key={i}
                      className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[85%] space-y-1 ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                        <div className={`p-4 rounded-2xl text-sm leading-relaxed relative group ${
                          m.role === 'user' 
                            ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-100' 
                            : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none shadow-sm'
                        }`}>
                          <div className="markdown-body">
                            <ReactMarkdown>{m.text}</ReactMarkdown>
                          </div>
                          {m.role === 'model' && m.audio && (
                            <div className="mt-3 flex items-center gap-2 border-t border-slate-50 pt-2">
                              <button 
                                onClick={() => {
                                  if (isSpeaking && !isPaused) {
                                    pauseAudio();
                                  } else if (isSpeaking && isPaused) {
                                    resumeAudio();
                                  } else {
                                    playAudio(m.audio!);
                                  }
                                }}
                                className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-lg transition-all border border-slate-100"
                              >
                                {isSpeaking && !isPaused ? (
                                  <>
                                    <Pause className="w-3.5 h-3.5 fill-current" />
                                    <span className="text-[10px] font-bold uppercase tracking-wider">Pause</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="w-3.5 h-3.5 fill-current" />
                                    <span className="text-[10px] font-bold uppercase tracking-wider">
                                      {isSpeaking && isPaused ? 'Resume' : 'Play Audio'}
                                    </span>
                                  </>
                                )}
                              </button>
                              {isSpeaking && (
                                <button 
                                  onClick={stopAudio}
                                  className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                                  title="Stop"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold px-1">{m.timestamp}</p>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm">
                        <div className="flex gap-1">
                          <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" />
                          <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                          <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Options */}
                <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex gap-2 overflow-x-auto no-scrollbar">
                  {(userProgress.user?.role === 'teacher' ? [
                    { icon: <Users className="w-3.5 h-3.5" />, text: "Class overview" },
                    { icon: <TrendingUp className="w-3.5 h-3.5" />, text: "Top performers" },
                    { icon: <AlertCircle className="w-3.5 h-3.5" />, text: "Struggling students" },
                    { icon: <History className="w-3.5 h-3.5" />, text: "Recent activity" }
                  ] : [
                    { icon: <Target className="w-3.5 h-3.5" />, text: "Today's objectives" },
                    { icon: <TrendingUp className="w-3.5 h-3.5" />, text: "My progress" },
                    { icon: <History className="w-3.5 h-3.5" />, text: "Previous lessons" },
                    { icon: <AlertCircle className="w-3.5 h-3.5" />, text: "Help me" }
                  ]).map((option, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(option.text)}
                      className="whitespace-nowrap px-4 py-2 bg-white border border-slate-200 rounded-full text-[11px] font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 transition-all flex items-center gap-2 shadow-sm"
                    >
                      <span className="text-indigo-500">{option.icon}</span>
                      {option.text}
                    </button>
                  ))}
                </div>

                {/* Input */}
                <div className="p-6 bg-white border-t border-slate-100">
                  <div className="relative">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Ask Lecturer Nyirenda..."
                      className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    />
                    <button 
                      onClick={() => handleSend()}
                      disabled={!input.trim() || isLoading}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-all shadow-md"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleConsultation}
        className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-2xl transition-all duration-300 ${
          isOpen ? 'bg-slate-900 text-white rotate-90' : 'bg-indigo-600 text-white hover:bg-indigo-700'
        }`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        {!isOpen && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 border-4 border-white rounded-full" />
        )}
      </motion.button>
    </div>
  );
};
