import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, Brain, GraduationCap, ChevronRight, Settings, Clock, Zap, FileText, Table, Presentation, Layout, Monitor, ArrowLeft, ArrowRight, CheckCircle2, Gamepad2, User, LogOut, ClipboardList, Calendar, BarChart, CheckCircle, Paperclip, Bold, Italic, List, Link, Share2, Copy, Trash2, RotateCcw, X, Trophy, Award, Users, TrendingUp, Keyboard, Bell, Mail, Send, MessageSquare, History as HistoryIcon } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { QuizCard } from './components/QuizCard';
import { QuizResults } from './components/QuizResults';
import { Splash } from './components/Splash';
import { HardwareGame } from './components/HardwareGame';
import { SoftwareMatcher } from './components/SoftwareMatcher';
import { TypingMaster } from './components/TypingMaster';
import { GameHub } from './components/GameHub';
import { CertificateView } from './components/CertificateView';
import { AANyirendaAI } from './components/AANyirendaAI';
import { ICT_QUESTIONS } from './quizData';
import { LESSONS } from './lessonsData';
import { QuizState, Category, QuizMode, Lesson, UserProgress, LessonLevel, Certificate, ICTNotification } from './types';
import { cn } from './lib/utils';
import { ResponsiveContainer, BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ReTooltip, Legend } from 'recharts';
import * as d3 from 'd3';

const CATEGORIES: Category[] = [
  'General', 'Hardware', 'Software', 'Networking', 'Internet', 'Programming',
  'Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint', 'Microsoft Publisher', 'Windows OS'
];

type ViewState = 'welcome' | 'quiz' | 'lessons' | 'lesson-detail' | 'game' | 'classroom' | 'login' | 'profile' | 'typing-master';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [view, setView] = useState<ViewState>(() => {
    const saved = localStorage.getItem('ict_quiz_progress');
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.user ? 'welcome' : 'login';
    }
    return 'login';
  });
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedLevel, setSelectedLevel] = useState<LessonLevel | 'All'>('All');
  const [activeGame, setActiveGame] = useState<'hub' | 'hardware' | 'software'>('hub');
  
  const [filteredQuestions, setFilteredQuestions] = useState(ICT_QUESTIONS);

  const [userProgress, setUserProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('ict_quiz_progress');
    const defaultProgress: UserProgress = { 
      user: null, 
      completedLessons: [], 
      completedAssignments: [], 
      assignmentSubmissions: {}, 
      quizAttempts: {}, 
      gameHighScore: 0, 
      dailyMinutes: {},
      typingMastery: {}
    };
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Robust merge to ensure all expected fields are present and are of correct type
        return {
          ...defaultProgress,
          ...parsed,
          user: parsed.user || null,
          completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
          completedAssignments: Array.isArray(parsed.completedAssignments) ? parsed.completedAssignments : [],
          assignmentSubmissions: parsed.assignmentSubmissions && typeof parsed.assignmentSubmissions === 'object' ? parsed.assignmentSubmissions : {},
          quizAttempts: parsed.quizAttempts && typeof parsed.quizAttempts === 'object' ? parsed.quizAttempts : {},
          dailyMinutes: parsed.dailyMinutes && typeof parsed.dailyMinutes === 'object' ? parsed.dailyMinutes : {},
          gameHighScore: typeof parsed.gameHighScore === 'number' ? parsed.gameHighScore : 0,
          typingMastery: parsed.typingMastery && typeof parsed.typingMastery === 'object' ? parsed.typingMastery : {}
        };
      } catch (e) {
        console.error('Failed to parse user progress', e);
        return defaultProgress;
      }
    }
    return defaultProgress;
  });

  const [loginForm, setLoginForm] = useState({ email: '', name: '', role: 'student' as 'student' | 'teacher' });
  const [isRegistering, setIsRegistering] = useState(false);
  const [allStudentsProgress, setAllStudentsProgress] = useState<Record<string, UserProgress>>({});
  const [isTeacherLoading, setIsTeacherLoading] = useState(false);
  const [viewingStudent, setViewingStudent] = useState<UserProgress | null>(null);
  const [messagingStudent, setMessagingStudent] = useState<UserProgress | null>(null);
  const [messageText, setMessageText] = useState('');
  const [activeCertificate, setActiveCertificate] = useState<Certificate | null>(null);
  const [remarkIndex, setRemarkIndex] = useState(0);

  const LECTURER_REMARKS = [
    "Consistency is the key to mastering ICT. Keep pushing forward!",
    "Your progress is being noted. Excellent work on the recent modules.",
    "Don't forget to review the 'Further Reading' sections for deeper insights.",
    "Mastering Microsoft Office will open many doors in your professional career.",
    "I expect 100% accuracy in your next quiz. You have the potential!",
    "ICT is not just about tools, it's about solving problems efficiently.",
    "Remember to take breaks. A fresh mind learns faster."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setRemarkIndex(prev => (prev + 1) % LECTURER_REMARKS.length);
    }, 10000); // Change remark every 10 seconds
    return () => clearInterval(interval);
  }, []);
  const [notifications, setNotifications] = useState<ICTNotification[]>(() => {
    const saved = localStorage.getItem('ict_quiz_notifications');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: '1',
        title: 'Welcome to SilverCrete!',
        message: 'Start your journey by completing the first lesson in Microsoft Word.',
        type: 'info',
        sender: 'System',
        timestamp: new Date().toISOString(),
        read: false
      },
      {
        id: '2',
        title: 'Message from Lecturer',
        message: 'Welcome to the class! I am here to help you master ICT.',
        type: 'message',
        sender: 'A.A Nyirenda',
        timestamp: new Date().toISOString(),
        read: false
      }
    ];
  });
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await fetch('/api/notifications');
        if (response.ok) {
          const serverNotifications = await response.json();
          setNotifications(prev => {
            const existingIds = new Set(prev.map(n => n.id));
            const newOnes = serverNotifications.filter((n: any) => !existingIds.has(n.id));
            if (newOnes.length === 0) return prev;
            return [...prev, ...newOnes];
          });
        }
      } catch (error) {
        console.error('Failed to fetch notifications:', error);
      }
    };

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  const [showNotifications, setShowNotifications] = useState(false);

  const handleNotificationClick = (notification: ICTNotification) => {
    setNotifications(prev => prev.map(n => n.id === notification.id ? { ...n, read: true } : n));
    if (notification.type === 'message' || notification.type === 'info') {
      // Open AI chat if it's a message or info
      // This is a simple way to "lead to the original message"
      // In a more complex app, we'd navigate to the specific message ID
      const aiButton = document.getElementById('ai-chat-trigger');
      if (aiButton) aiButton.click();
    }
    setShowNotifications(false);
  };

  useEffect(() => {
    localStorage.setItem('ict_quiz_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const checkAndAwardCertificates = useCallback((progress: UserProgress) => {
    const newCertificates: Certificate[] = [...(progress.certificates || [])];
    let awarded = false;

    // 1. Course Completion (All lessons in a category)
    const categories = Array.from(new Set(LESSONS.map(l => l.category)));
    categories.forEach(cat => {
      const catLessons = LESSONS.filter(l => l.category === cat);
      const completedCatLessons = catLessons.filter(l => progress.completedLessons.includes(l.id));
      
      const certId = `cert-course-${cat.toLowerCase().replace(/\s+/g, '-')}`;
      if (completedCatLessons.length === catLessons.length && !newCertificates.find(c => c.id === certId)) {
        newCertificates.push({
          id: certId,
          title: `${cat} Mastery Course`,
          type: 'course-completion',
          issuedAt: new Date().toISOString(),
          criteria: `Completed all ${catLessons.length} lessons in the ${cat} curriculum.`
        });
        awarded = true;
      }
    });

    // 2. Quiz Mastery (High score in a category)
    Object.entries(progress.quizAttempts).forEach(([cat, stats]) => {
      const certId = `cert-quiz-${cat.toLowerCase().replace(/\s+/g, '-')}`;
      if (stats.highScore >= 80 && !newCertificates.find(c => c.id === certId)) {
        newCertificates.push({
          id: certId,
          title: `${cat} Quiz Expert`,
          type: 'quiz-mastery',
          issuedAt: new Date().toISOString(),
          criteria: `Achieved a high score of ${stats.highScore}% in the ${cat} challenge quiz.`
        });
        awarded = true;
      }
    });

    if (awarded) {
      setUserProgress(prev => ({ ...prev, certificates: newCertificates }));
      setShowToast({ message: "Congratulations! You've earned a new certificate!", type: 'success' });
      setTimeout(() => setShowToast(null), 5000);
    }
  }, []);

  // Sync progress to server
  useEffect(() => {
    if (userProgress.user && userProgress.user.role === 'student') {
      // Update lastActive
      const now = new Date().toISOString();
      if (!userProgress.lastActive || (Date.now() - new Date(userProgress.lastActive).getTime() > 60000)) {
        setUserProgress(prev => ({ ...prev, lastActive: now }));
      }

      fetch(`/api/progress/${userProgress.user.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userProgress)
      }).catch(err => console.error('Failed to sync progress:', err));
      
      // Check for certificates
      checkAndAwardCertificates(userProgress);
    }
  }, [userProgress, checkAndAwardCertificates]);

  // Fetch all progress for teacher
  useEffect(() => {
    if (userProgress.user?.role === 'teacher' && view === 'classroom') {
      setIsTeacherLoading(true);
      fetch('/api/progress')
        .then(res => res.json())
        .then(data => {
          setAllStudentsProgress(data);
          setIsTeacherLoading(false);
        })
        .catch(err => {
          console.error('Failed to fetch progress:', err);
          setIsTeacherLoading(false);
        });
    }
  }, [userProgress.user, view]);
  const [assignmentAnswers, setAssignmentAnswers] = useState<Record<string, string>>({});
  const [assignmentAttachments, setAssignmentAttachments] = useState<Record<string, { name: string; size: number; type: string; data?: string }[]>>({});
  const [showToast, setShowToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState<Record<string, boolean>>({});

  const handleFileUpload = (assignmentId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newAttachments = Array.from(files).map(file => ({
      name: file.name,
      size: file.size,
      type: file.type,
    }));

    setAssignmentAttachments(prev => ({
      ...prev,
      [assignmentId]: [...(prev[assignmentId] || []), ...newAttachments]
    }));
  };

  const removeAttachment = (assignmentId: string, index: number) => {
    setAssignmentAttachments(prev => ({
      ...prev,
      [assignmentId]: prev[assignmentId].filter((_, i) => i !== index)
    }));
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const lessonId = params.get('lesson');
    if (lessonId) {
      const lesson = LESSONS.find(l => l.id === lessonId);
      if (lesson) {
        setSelectedLesson(lesson);
        setView('lesson-detail');
      }
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginForm.email || !loginForm.name) return;

    // Strict Lecturer credential validation
    if (loginForm.role === 'teacher') {
      const isLecturer = loginForm.name === 'A.A Nyirenda' && loginForm.email === 'andersonnyirenda27@gmail.com';
      if (!isLecturer) {
        setShowToast({ message: 'Access Denied: This portal is reserved for Lecturer A.A Nyirenda only.', type: 'info' });
        setTimeout(() => setShowToast(null), 4000);
        return;
      }
    }

    try {
      const response = await fetch(`/api/progress/${loginForm.email}`);
      const existingProgress = response.ok ? await response.json() : null;

      if (!isRegistering) {
        // Login Mode
        if (!existingProgress) {
          setShowToast({ message: 'Student not found. Please register first.', type: 'info' });
          setTimeout(() => setShowToast(null), 4000);
          return;
        }
        
        // Notify student login
        if (loginForm.role === 'student') {
          try {
            await fetch('/api/notifications', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                title: 'Student Login',
                message: `${loginForm.name} has logged into the classroom.`,
                type: 'info',
                sender: 'System',
                read: false
              })
            });
          } catch (e) {
            console.error('Failed to send login notification:', e);
          }
        }

        // Load existing progress
        setUserProgress(existingProgress);
        setView(existingProgress.user.role === 'teacher' ? 'classroom' : 'welcome');
        setShowToast({ message: `Welcome back, ${existingProgress.user.name}!`, type: 'success' });
      } else {
        // Registration Mode
        if (existingProgress) {
          setShowToast({ message: 'Email already registered. Please login instead.', type: 'info' });
          setTimeout(() => setShowToast(null), 4000);
          return;
        }

        // Create new progress from scratch
        const defaultProgress: UserProgress = { 
          user: {
            email: loginForm.email,
            name: loginForm.name,
            joinedAt: new Date().toISOString(),
            startedAt: new Date().toISOString(),
            role: loginForm.role
          }, 
          completedLessons: [], 
          completedAssignments: [], 
          assignmentSubmissions: {}, 
          quizAttempts: {}, 
          gameHighScore: 0, 
          dailyMinutes: {},
          typingMastery: {},
          lastActive: new Date().toISOString()
        };

        setUserProgress(defaultProgress);
        setView(defaultProgress.user!.role === 'teacher' ? 'classroom' : 'welcome');
        setShowToast({ message: `Welcome to SilverCrete, ${defaultProgress.user!.name}! Your account is ready.`, type: 'success' });
      }
      setTimeout(() => setShowToast(null), 3000);
    } catch (error) {
      console.error('Login error:', error);
      setShowToast({ message: 'Connection error. Please try again.', type: 'info' });
      setTimeout(() => setShowToast(null), 3000);
    }
  };

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    setUserProgress(prev => ({ ...prev, user: null }));
    setView('login');
    setShowLogoutConfirm(false);
  };

  const confirmReset = () => {
    const resetProgress = { 
      user: userProgress.user, 
      completedLessons: [], 
      completedAssignments: [], 
      assignmentSubmissions: {},
      quizAttempts: {}, 
      gameHighScore: 0, 
      dailyMinutes: {} 
    };
    setUserProgress(resetProgress);
    localStorage.setItem('ict_quiz_progress', JSON.stringify(resetProgress));
    setShowResetConfirm(false);
    setShowToast({ message: 'Progress has been reset.', type: 'info' });
    setTimeout(() => setShowToast(null), 3000);
  };

  const [lessonStartTime, setLessonStartTime] = useState<number | null>(null);

  // Track daily minutes in real-time
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (view === 'lesson-detail') {
      const startTime = Date.now();
      setLessonStartTime(startTime);

      // Update every minute
      interval = setInterval(() => {
        const today = new Date().toISOString().split('T')[0];
        setUserProgress(prev => {
          const currentDaily = prev.dailyMinutes || {};
          return {
            ...prev,
            dailyMinutes: {
              ...currentDaily,
              [today]: (currentDaily[today] || 0) + 1
            }
          };
        });
      }, 60000); // 1 minute
    }

    return () => {
      if (interval) clearInterval(interval);
      setLessonStartTime(null);
    };
  }, [view]);

  const today = new Date().toISOString().split('T')[0];
  const dailyMinutesSpent = (userProgress.dailyMinutes || {})[today] || 0;
  const dailyGoal = 30; // 30 minutes
  const dailyProgress = Math.min(100, (dailyMinutesSpent / dailyGoal) * 100);

  useEffect(() => {
    localStorage.setItem('ict_quiz_progress', JSON.stringify(userProgress));
  }, [userProgress]);

  const [quizState, setQuizState] = useState<QuizState>({
    mode: 'practice',
    currentQuestionIndex: 0,
    score: 0,
    answers: {},
    isFinished: false,
    startTime: null,
    endTime: null,
  });

  const startQuiz = (mode: QuizMode, difficulty?: LessonLevel) => {
    let questions = selectedCategory === 'All' 
      ? [...ICT_QUESTIONS]
      : ICT_QUESTIONS.filter(q => q.category === selectedCategory);
    
    if (difficulty) {
      const filteredByDifficulty = questions.filter(q => q.difficulty === difficulty);
      // If we have enough questions for this difficulty, use them. Otherwise fallback to category.
      if (filteredByDifficulty.length > 0) {
        questions = filteredByDifficulty;
      }
    }

    questions = [...questions].sort(() => Math.random() - 0.5);
    
    setFilteredQuestions(questions);
    setQuizState({
      mode,
      currentQuestionIndex: 0,
      score: 0,
      answers: {},
      isFinished: false,
      startTime: Date.now(),
      endTime: null,
    });
    setView('quiz');
  };

  const handleAnswer = (answer: string) => {
    const currentQuestion = filteredQuestions[quizState.currentQuestionIndex];
    const isCorrect = currentQuestion.type === 'multiple-choice'
      ? answer === currentQuestion.correctAnswer
      : answer.toLowerCase() === currentQuestion.correctAnswer.toLowerCase();

    const newScore = isCorrect ? quizState.score + 1 : quizState.score;
    const nextIndex = quizState.currentQuestionIndex + 1;

    if (nextIndex >= filteredQuestions.length) {
      setQuizState(prev => ({
        ...prev,
        score: newScore,
        answers: { ...prev.answers, [currentQuestion.id]: answer },
        isFinished: true,
        endTime: Date.now(),
      }));

      // Update progress
      setUserProgress(prev => {
        const cat = selectedCategory;
        const currentStats = prev.quizAttempts[cat] || { attempts: 0, highScore: 0, totalQuestions: filteredQuestions.length };
        return {
          ...prev,
          quizAttempts: {
            ...prev.quizAttempts,
            [cat]: {
              attempts: currentStats.attempts + 1,
              highScore: Math.max(currentStats.highScore, newScore),
              totalQuestions: filteredQuestions.length
            }
          }
        };
      });
    } else {
      setQuizState(prev => ({
        ...prev,
        score: newScore,
        answers: { ...prev.answers, [currentQuestion.id]: answer },
        currentQuestionIndex: nextIndex,
      }));
    }
  };

  const restartQuiz = () => {
    setView('welcome');
    setQuizState({
      mode: 'practice',
      currentQuestionIndex: 0,
      score: 0,
      answers: {},
      isFinished: false,
      startTime: null,
      endTime: null,
    });
  };

  const timeTaken = quizState.endTime && quizState.startTime 
    ? Math.floor((quizState.endTime - quizState.startTime) / 1000)
    : 0;

  const handleNextLesson = () => {
    if (!selectedLesson) return;
    const currentIndex = LESSONS.findIndex(l => l.id === selectedLesson.id);
    const nextIndex = currentIndex + 1;
    
    if (nextIndex < LESSONS.length) {
      const nextLesson = LESSONS[nextIndex];
      setSelectedLesson(nextLesson);
      // Mark as completed
      setUserProgress(prev => ({
        ...prev,
        completedLessons: Array.from(new Set([...prev.completedLessons, nextLesson.id]))
      }));
      // Update URL
      window.history.pushState({}, '', `?lesson=${nextLesson.id}`);
      // Scroll to top of the lesson content
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setView('welcome');
      setSelectedLesson(null);
      window.history.pushState({}, '', window.location.pathname);
    }
  };

  const handleAssignmentSubmit = async (lessonId: string) => {
    const lesson = LESSONS.find(l => l.id === lessonId);
    if (!lesson) return;

    setIsSubmitting(prev => ({ ...prev, [lessonId]: true }));

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newSubmissions: Record<string, any> = {};
    lesson.assignments.forEach(a => {
      const answer = assignmentAnswers[a.id] || '';
      let isCorrect = undefined;
      let feedback = undefined;

      // Special logic for a1-2
      if (a.id === 'a1-2') {
        const lowerAnswer = answer.toLowerCase();
        if (lowerAnswer.includes('reusing templates') || lowerAnswer.includes('saving time with pre-made formats')) {
          isCorrect = true;
          feedback = "Excellent! You've correctly identified how templates improve efficiency.";
        } else {
          isCorrect = false;
          feedback = "Think about how pre-designed layouts might help a user. Try mentioning 'reusing templates' or 'saving time'.";
        }
      }

      newSubmissions[a.id] = {
        answer,
        attachments: assignmentAttachments[a.id] || [],
        submittedAt: new Date().toISOString(),
        isCorrect,
        feedback
      };
    });

    setUserProgress(prev => ({
      ...prev,
      assignmentSubmissions: { ...(prev.assignmentSubmissions || {}), ...newSubmissions },
      completedAssignments: Array.from(new Set([...prev.completedAssignments, ...Object.keys(newSubmissions)]))
    }));

    setIsSubmitting(prev => ({ ...prev, [lessonId]: false }));
    setShowToast({ message: 'Assignments submitted successfully!', type: 'success' });
    setTimeout(() => setShowToast(null), 3000);
  };

  const copyLessonLink = (lessonId: string) => {
    const url = `${window.location.origin}?lesson=${lessonId}`;
    navigator.clipboard.writeText(url);
    setShowToast({ message: 'Lesson link copied to clipboard!', type: 'info' });
    setTimeout(() => setShowToast(null), 3000);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText': return <FileText className="w-6 h-6" />;
      case 'Table': return <Table className="w-6 h-6" />;
      case 'Presentation': return <Presentation className="w-6 h-6" />;
      case 'Layout': return <Layout className="w-6 h-6" />;
      case 'BarChart': return <BarChart className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'Monitor': return <Monitor className="w-6 h-6" />;
      default: return <BookOpen className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <AnimatePresence>
        {showSplash && <Splash onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className={cn(
              "fixed bottom-8 left-1/2 z-[100] px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-bold text-sm",
              showToast.type === 'success' ? "bg-emerald-600 text-white" : "bg-indigo-600 text-white"
            )}
          >
            {showToast.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
            {showToast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutConfirm(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-100"
            >
              <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-6">
                <LogOut className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Confirm Logout</h3>
              <p className="text-slate-500 mb-8 leading-relaxed">Are you sure you want to logout? Your progress will be saved automatically.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmLogout}
                  className="flex-1 py-3 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 shadow-lg shadow-rose-200 transition-all"
                >
                  Logout
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showResetConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResetConfirm(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-100"
            >
              <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-6">
                <Trash2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Reset Progress?</h3>
              <p className="text-slate-500 mb-8 leading-relaxed">This will permanently delete all your completed lessons, quiz scores, and game data. This action cannot be undone.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmReset}
                  className="flex-1 py-3 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 shadow-lg shadow-rose-200 transition-all"
                >
                  Reset All
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-emerald-50 rounded-full blur-3xl opacity-50" />
      </div>

      <header className="relative z-10 max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={restartQuiz}>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">ICT Quiz Master</h1>
            <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest leading-none">SilverCrete Institute</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {userProgress.user && (
            <div className="flex items-center gap-4 mr-4">
              <button 
                onClick={() => setView(userProgress.user?.role === 'teacher' ? 'classroom' : 'profile')}
                className="hidden sm:flex flex-col items-end group"
              >
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1 group-hover:text-indigo-600 transition-colors">
                  {userProgress.user?.role === 'teacher' ? 'Lecturer' : 'Student'}
                </p>
                <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{userProgress.user.name}</p>
              </button>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {notifications.filter(n => !n.read).length}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setView('classroom')}
                className="p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors"
                title="Classroom"
              >
                <GraduationCap className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setView('typing-master')}
                className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors"
                title="Typing Master"
              >
                <Keyboard className="w-5 h-5" />
              </button>
              <button 
                onClick={() => {
                  setView('game');
                  setActiveGame('hub');
                }}
                className="p-2 bg-amber-50 text-amber-600 rounded-xl hover:bg-amber-100 transition-colors"
                title="Game Mode"
              >
                <Gamepad2 className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setView('profile')}
                className="p-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
                title="Profile & Settings"
              >
                <User className="w-5 h-5" />
              </button>
              <button 
                onClick={handleLogout}
                className="p-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}
          
          {view === 'quiz' && !quizState.isFinished && (
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-4">
              <div className="hidden sm:block h-2 w-48 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-indigo-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${((quizState.currentQuestionIndex) / filteredQuestions.length) * 100}%` }}
                />
              </div>
              <span className="text-sm font-bold text-slate-500">
                {Math.round((quizState.currentQuestionIndex / filteredQuestions.length) * 100)}% Complete
              </span>
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Question {quizState.currentQuestionIndex + 1} of {filteredQuestions.length}
            </span>
          </div>
        )}

          {view !== 'welcome' && (
            <button 
              onClick={restartQuiz}
              className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500"
            >
              <Settings className="w-5 h-5" />
            </button>
          )}
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {view === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-md mx-auto bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100"
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 mx-auto mb-6">
                  <GraduationCap className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">{isRegistering ? 'Student Registration' : 'Classroom Login'}</h2>
                <p className="text-slate-500 mt-2">
                  {isRegistering 
                    ? 'Create your student account to start learning' 
                    : 'Enter your details to access the platform'}
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                {!isRegistering && (
                  <div className="flex p-1 bg-slate-100 rounded-2xl mb-6">
                    <button
                      type="button"
                      onClick={() => setLoginForm(prev => ({ ...prev, role: 'student' }))}
                      className={cn(
                        "flex-1 py-2 text-sm font-bold rounded-xl transition-all",
                        loginForm.role === 'student' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                      )}
                    >
                      Student
                    </button>
                    <button
                      type="button"
                      onClick={() => setLoginForm(prev => ({ ...prev, role: 'teacher' }))}
                      className={cn(
                        "flex-1 py-2 text-sm font-bold rounded-xl transition-all",
                        loginForm.role === 'teacher' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                      )}
                    >
                      Teacher
                    </button>
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={loginForm.name}
                    onChange={e => setLoginForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={loginForm.email}
                    onChange={e => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                >
                  {isRegistering ? 'Create Account' : 'Enter Classroom'} <ChevronRight className="w-5 h-5" />
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setIsRegistering(!isRegistering);
                      setLoginForm(prev => ({ ...prev, role: 'student' }));
                    }}
                    className="text-sm font-bold text-indigo-600 hover:underline"
                  >
                    {isRegistering ? 'Already have an account? Login' : 'New student? Register here'}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {view === 'profile' && userProgress.user && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white text-4xl font-bold shadow-xl shadow-indigo-200">
                    {userProgress.user.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-4xl font-bold text-slate-900">{userProgress.user.name}</h2>
                    <p className="text-slate-500 mt-1">{userProgress.user.email}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest">
                        Student since {new Date(userProgress.user.joinedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setView('welcome')}
                  className="px-6 py-3 bg-white border border-slate-100 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2"
                >
                  <ArrowLeft className="w-5 h-5" /> Back to Home
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Progress Stats */}
                <div className="lg:col-span-2 space-y-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                    <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                      <BarChart className="w-6 h-6 text-indigo-600" /> Overall Progress
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <div className="flex justify-between items-end">
                          <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Lessons Completed</span>
                          <span className="text-2xl font-bold text-slate-900">{(userProgress.completedLessons || []).length} / {LESSONS.length}</span>
                        </div>
                        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-indigo-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${((userProgress.completedLessons || []).length / LESSONS.length) * 100}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex justify-between items-end">
                          <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Assignments Done</span>
                          <span className="text-2xl font-bold text-slate-900">{(userProgress.completedAssignments || []).length} / {LESSONS.reduce((acc, l) => acc + l.assignments.length, 0)}</span>
                        </div>
                        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-emerald-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${((userProgress.completedAssignments || []).length / LESSONS.reduce((acc, l) => acc + l.assignments.length, 0)) * 100}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex justify-between items-end">
                          <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Quiz Mastery</span>
                          <span className="text-2xl font-bold text-slate-900">{Object.keys(userProgress.quizAttempts || {}).length} / {CATEGORIES.length}</span>
                        </div>
                        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-amber-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${(Object.keys(userProgress.quizAttempts || {}).length / CATEGORIES.length) * 100}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex justify-between items-end">
                          <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Game High Score</span>
                          <span className="text-2xl font-bold text-slate-900">{userProgress.gameHighScore || 0}</span>
                        </div>
                        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-rose-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(100, (userProgress.gameHighScore || 0) * 5)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Achievements Section */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                    <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                      <Trophy className="w-6 h-6 text-amber-500" /> Achievements
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { 
                          id: 'starter', 
                          title: 'Quick Starter', 
                          desc: 'Complete your first lesson', 
                          icon: <Zap className="w-5 h-5" />,
                          unlocked: userProgress.completedLessons.length >= 1,
                          color: 'bg-indigo-50 text-indigo-600'
                        },
                        { 
                          id: 'typing', 
                          title: 'Typing Master', 
                          desc: 'Reach 40+ WPM in any lesson', 
                          icon: <Keyboard className="w-5 h-5" />,
                          unlocked: Object.values(userProgress.typingMastery || {}).some(s => s.wpm >= 40),
                          color: 'bg-emerald-50 text-emerald-600'
                        },
                        { 
                          id: 'master', 
                          title: 'Quiz Master', 
                          desc: 'Get 100% on any quiz', 
                          icon: <Brain className="w-5 h-5" />,
                          unlocked: Object.values(userProgress.quizAttempts).some(a => a.highScore === a.totalQuestions),
                          color: 'bg-indigo-50 text-indigo-600'
                        },
                        { 
                          id: 'dedicated', 
                          title: 'Dedicated Learner', 
                          desc: 'Reach 30m daily goal', 
                          icon: <Clock className="w-5 h-5" />,
                          unlocked: dailyProgress >= 100,
                          color: 'bg-amber-50 text-amber-600'
                        },
                        { 
                          id: 'hardware', 
                          title: 'Hardware Expert', 
                          desc: 'Score 10+ in Hardware Game', 
                          icon: <Monitor className="w-5 h-5" />,
                          unlocked: userProgress.gameHighScore >= 10,
                          color: 'bg-rose-50 text-rose-600'
                        },
                        { 
                          id: 'office', 
                          title: 'Office Guru', 
                          desc: 'Complete all Office lessons', 
                          icon: <FileText className="w-5 h-5" />,
                          unlocked: ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint'].every(cat => 
                            LESSONS.filter(l => l.category === cat).every(l => userProgress.completedLessons.includes(l.id))
                          ),
                          color: 'bg-blue-50 text-blue-600'
                        },
                        { 
                          id: 'classroom', 
                          title: 'Classroom Citizen', 
                          desc: 'Join the SilverCrete Classroom', 
                          icon: <GraduationCap className="w-5 h-5" />,
                          unlocked: !!userProgress.user,
                          color: 'bg-slate-50 text-slate-600'
                        }
                      ].map(achievement => (
                        <div 
                          key={achievement.id}
                          className={cn(
                            "p-6 rounded-3xl border transition-all flex items-center gap-4",
                            achievement.unlocked ? "bg-white border-slate-100 shadow-sm" : "bg-slate-50 border-transparent opacity-50 grayscale"
                          )}
                        >
                          <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0", achievement.color)}>
                            {achievement.icon}
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900">{achievement.title}</h4>
                            <p className="text-xs text-slate-500">{achievement.desc}</p>
                          </div>
                          {achievement.unlocked && (
                            <div className="ml-auto w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                              <CheckCircle className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Typing Master Quick Access */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative group cursor-pointer" onClick={() => setView('typing-master')}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-emerald-100 transition-colors" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                          <Keyboard className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-900">Typing Master</h3>
                          <p className="text-xs text-slate-500 font-medium">Improve your typing speed</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Best Speed</p>
                          <p className="text-lg font-black text-emerald-600">
                            {Math.max(...Object.values(userProgress.typingMastery || {}).map(s => s.wpm), 0)} WPM
                          </p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </div>

                  {/* Certificates Section */}
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                    <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                      <Award className="w-6 h-6 text-amber-500" /> Earned Certificates
                    </h3>
                    {userProgress.certificates && userProgress.certificates.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {userProgress.certificates.map(cert => (
                          <button
                            key={cert.id}
                            onClick={() => setActiveCertificate(cert)}
                            className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-amber-200 hover:bg-amber-50/30 transition-all text-left group"
                          >
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                              <Award className="w-6 h-6 text-amber-500" />
                            </div>
                            <h4 className="font-bold text-slate-900 mb-1">{cert.title}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Issued {new Date(cert.issuedAt).toLocaleDateString()}</p>
                            <div className="text-xs text-amber-600 font-bold flex items-center gap-1">
                              View Certificate <ChevronRight className="w-3 h-3" />
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                        <Award className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                        <p className="text-slate-400 text-sm italic">Complete courses or master quizzes to earn certificates.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Settings */}
                <div className="space-y-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                    <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                      <Settings className="w-6 h-6 text-slate-400" /> Settings
                    </h3>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Display Name</label>
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            value={userProgress.user.name}
                            onChange={e => {
                              const newName = e.target.value;
                              setUserProgress(prev => ({
                                ...prev,
                                user: prev.user ? { ...prev.user, name: newName } : null
                              }));
                            }}
                            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
                        <input 
                          type="email" 
                          disabled
                          value={userProgress.user.email}
                          className="w-full px-4 py-3 bg-slate-100 border border-slate-100 rounded-xl text-sm text-slate-500 cursor-not-allowed"
                        />
                        <p className="text-[10px] text-slate-400 mt-2 italic">Email cannot be changed after registration.</p>
                      </div>

                      <div className="pt-6 border-t border-slate-50">
                        <button 
                          onClick={handleLogout}
                          className="w-full py-3 bg-rose-50 text-rose-600 rounded-xl font-bold hover:bg-rose-100 transition-all flex items-center justify-center gap-2"
                        >
                          <LogOut className="w-5 h-5" /> Logout Session
                        </button>
                      </div>

                      <div className="pt-2">
                        <button 
                          onClick={() => setShowResetConfirm(true)}
                          className="w-full py-3 bg-white border border-rose-100 text-rose-400 rounded-xl font-bold hover:bg-rose-50 transition-all flex items-center justify-center gap-2"
                        >
                          Reset All Progress
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-indigo-200">
                    <GraduationCap className="w-10 h-10 mb-6 opacity-50" />
                    <h3 className="text-xl font-bold mb-2">SilverCrete Institute</h3>
                    <p className="text-indigo-100 text-sm leading-relaxed opacity-80">
                      You are currently enrolled in the ICT Master Curriculum. Keep learning to unlock more advanced topics and certifications.
                    </p>
                    <button 
                      onClick={() => setView('classroom')}
                      className="mt-6 w-full py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl font-bold hover:bg-white/20 transition-all"
                    >
                      Go to Classroom
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'classroom' && (
            <motion.div
              key="classroom"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h2 className="text-4xl font-bold text-slate-900">Classroom Dashboard</h2>
                  <p className="text-slate-500 mt-2">Welcome back, {userProgress.user?.name}</p>
                </div>
                <button 
                  onClick={() => setView('welcome')}
                  className="px-6 py-3 bg-white border border-slate-100 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2"
                >
                  <ArrowLeft className="w-5 h-5" /> Back to Home
                </button>
              </div>

              <div className="bg-indigo-600 rounded-[2.5rem] p-8 sm:p-12 text-white mb-12 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-bold mb-6">
                    <Sparkles className="w-4 h-4" />
                    Daily Recommendation
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Lesson of the Day</h3>
                  {(() => {
                    const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
                    const dailyLesson = LESSONS[dayOfYear % LESSONS.length];
                    return (
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0">
                          {getIcon(dailyLesson.icon)}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold mb-1">{dailyLesson.title}</h4>
                          <p className="text-indigo-100 text-sm mb-4 opacity-80">{dailyLesson.category} • {dailyLesson.level}</p>
                          <button 
                            onClick={() => {
                              setSelectedLesson(dailyLesson);
                              setView('lesson-detail');
                            }}
                            className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-all flex items-center gap-2"
                          >
                            Start Daily Lesson <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full -ml-32 -mb-32 blur-3xl" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Daily Progress</h3>
                  <div className="flex justify-between text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">
                    <span>{dailyMinutesSpent}m / {dailyGoal}m</span>
                    <span>{Math.round(dailyProgress)}%</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-indigo-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${dailyProgress}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-4 italic">Keep it up! 30 minutes a day keeps the knowledge fresh.</p>
                </div>

                <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                    <ClipboardList className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Assignments</h3>
                  <div className="flex justify-between text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">
                    <span>{userProgress.completedAssignments.length} Completed</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-emerald-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${(userProgress.completedAssignments.length / LESSONS.reduce((acc, l) => acc + l.assignments.length, 0)) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-4 italic">Assignments reinforce what you've learned in lessons.</p>
                </div>

                <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                  <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Quiz Mastery</h3>
                  <div className="flex justify-between text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">
                    <span>{Object.keys(userProgress.quizAttempts).length} / {CATEGORIES.length} Topics</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-amber-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${(Object.keys(userProgress.quizAttempts).length / CATEGORIES.length) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-4 italic">Complete quizzes in all categories to become a master.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <Clock className="w-6 h-6 text-indigo-600" /> Recent Lessons
                  </h3>
                  <div className="space-y-4">
                    {LESSONS.filter(l => userProgress.completedLessons.includes(l.id)).slice(-3).reverse().map(lesson => (
                      <div key={lesson.id} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                            {getIcon(lesson.icon)}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{lesson.title}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{lesson.category}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => {
                            setSelectedLesson(lesson);
                            setView('lesson-detail');
                          }}
                          className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    {(userProgress.completedLessons || []).length === 0 && (
                      <p className="text-slate-400 text-sm italic text-center py-8">No lessons completed yet. Start learning!</p>
                    )}
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <ClipboardList className="w-6 h-6 text-emerald-600" /> Pending Assignments
                  </h3>
                  <div className="space-y-4">
                    {LESSONS.filter(l => l.assignments.some(a => !(userProgress.completedAssignments || []).includes(a.id))).slice(0, 3).map(lesson => (
                      <div key={lesson.id} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                            <ClipboardList className="w-5 h-5 text-emerald-500" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{lesson.title} Assignment</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              {lesson.assignments.filter(a => !(userProgress.completedAssignments || []).includes(a.id)).length} Questions Pending
                            </p>
                          </div>
                        </div>
                        <button 
                          onClick={() => {
                            setSelectedLesson(lesson);
                            setView('lesson-detail');
                          }}
                          className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition-all"
                        >
                          Start
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="flex items-center justify-between mb-12">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold"
                >
                  <Sparkles className="w-4 h-4" />
                  Master your ICT Knowledge
                </motion.div>
                {notifications.some(n => !n.read) && (
                  <motion.button
                    onClick={() => setShowNotifications(true)}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center gap-2 px-4 py-2 bg-rose-500 text-white rounded-2xl text-xs font-bold uppercase tracking-widest shadow-lg shadow-rose-900/20 group relative"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                    <span className="group-hover:underline">New Message</span>
                  </motion.button>
                )}
              </div>
              <div className="text-center mb-16">
                <h2 className="text-5xl sm:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.1]">
                  Test your skills with <br />
                  <span className="text-indigo-600">Interactive Challenges</span>
                </h2>
                <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                  Choose your mode and dive into a series of multiple-choice and one-word answer questions designed to sharpen your ICT expertise.
                </p>

                {/* Overall Progress Summary */}
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
                  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                        <span>Daily Goal (30m)</span>
                        <span>{dailyMinutesSpent}m / {dailyGoal}m</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-indigo-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${dailyProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                        <span>Overall Progress</span>
                        <span>{Math.round(((userProgress.completedLessons || []).length / LESSONS.length) * 100)}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-emerald-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${((userProgress.completedLessons || []).length / LESSONS.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lecturer's Remarks */}
                <div className="mt-6 max-w-4xl mx-auto">
                  <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-[2.5rem] text-white shadow-xl shadow-indigo-200 relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                            <GraduationCap className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold uppercase tracking-widest opacity-80">Lecturer's Remarks</span>
                        </div>
                        {notifications.some(n => !n.read) && (
                          <motion.button
                            onClick={() => setShowNotifications(true)}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex items-center gap-2 px-3 py-1.5 bg-rose-500 text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-rose-900/20 group relative"
                          >
                            <MessageSquare className="w-3.5 h-3.5 fill-current" />
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                            <span className="group-hover:underline">New Message</span>
                          </motion.button>
                        )}
                      </div>
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={remarkIndex}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.5 }}
                        >
                          <h3 className="text-2xl font-bold mb-2">
                            {((userProgress.completedLessons || []).length > 5) ? "Outstanding Performance!" : "Welcome to the Course!"}
                          </h3>
                          <p className="text-indigo-100 leading-relaxed mb-6">
                            {notifications.some(n => n.type === 'message' && !n.read) 
                              ? "You have a new message in your inbox. Please review it immediately as it may contain critical feedback."
                              : LECTURER_REMARKS[remarkIndex]}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-indigo-600 font-bold">
                          AA
                        </div>
                        <div>
                          <p className="text-sm font-bold">Mr A.A Nyirenda</p>
                          <p className="text-[10px] uppercase tracking-widest opacity-60">Lead ICT Lecturer</p>
                        </div>
                      </div>
                    </div>
                    <Sparkles className="absolute -bottom-4 -right-4 w-32 h-32 text-white/10 rotate-12" />
                  </div>
                </div>

                {/* Incomplete Objectives Reminder */}
                {userProgress.lastLessonId && LESSONS.find(l => l.id === userProgress.lastLessonId) && (
                  <div className="mt-6 max-w-4xl mx-auto">
                    {(() => {
                      const lastLesson = LESSONS.find(l => l.id === userProgress.lastLessonId)!;
                      const isLessonCompleted = userProgress.completedLessons.includes(lastLesson.id);
                      const pendingAssignments = lastLesson.assignments.filter(a => !userProgress.completedAssignments.includes(a.id));
                      
                      if (!isLessonCompleted || pendingAssignments.length > 0) {
                        return (
                          <div className="bg-white p-8 rounded-[2.5rem] border-2 border-amber-100 shadow-xl shadow-amber-50 relative overflow-hidden">
                            <div className="flex items-start gap-6">
                              <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center shrink-0">
                                <Clock className="w-8 h-8" />
                              </div>
                              <div className="flex-1">
                                <h4 className="text-xl font-bold text-slate-900 mb-2">Pick up where you left off!</h4>
                                <p className="text-slate-500 text-sm mb-4">
                                  You have some unfinished objectives in <span className="font-bold text-slate-900">{lastLesson.title}</span>:
                                </p>
                                <div className="space-y-2 mb-6">
                                  {!isLessonCompleted && (
                                    <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                                      <div className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                                      Complete the lesson content
                                    </div>
                                  )}
                                  {pendingAssignments.length > 0 && (
                                    <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                                      <div className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                                      {pendingAssignments.length} pending assignments
                                    </div>
                                  )}
                                </div>
                                <button 
                                  onClick={() => {
                                    setSelectedLesson(lastLesson);
                                    setView('lesson-detail');
                                  }}
                                  className="px-6 py-3 bg-amber-500 text-white rounded-xl font-bold text-sm hover:bg-amber-600 transition-all shadow-lg shadow-amber-200"
                                >
                                  Continue Lesson
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    })()}
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs font-bold text-slate-400 uppercase mb-1">
                        <span>Quizzes Mastered</span>
                        <span>{Object.keys(userProgress.quizAttempts || {}).length} / {CATEGORIES.length}</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center shrink-0">
                      <Gamepad2 className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs font-bold text-slate-400 uppercase mb-1">
                        <span>Game High Score</span>
                        <span>{userProgress.gameHighScore || 0}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <button 
                  onClick={() => setView('lessons')}
                  className="group p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-emerald-100 transition-all text-left"
                >
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <BookOpen className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Lessons</h3>
                  <p className="text-slate-500 leading-relaxed mb-6 text-sm">Study topics before you test. Comprehensive guides on Microsoft Office and more.</p>
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                    Browse Lessons <ChevronRight className="w-4 h-4" />
                  </div>
                </button>

                <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm">
                  <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                    <Brain className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Quick Quiz</h3>
                  <p className="text-slate-500 leading-relaxed mb-6 text-sm">Jump straight into the action with our curated question sets.</p>
                  
                  <div className="space-y-3">
                    <button 
                      onClick={() => startQuiz('practice')}
                      className="w-full p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-100 transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <Zap className="w-5 h-5 text-amber-500" />
                        <div className="text-left">
                          <div className="font-bold text-slate-800 text-sm">Practice Mode</div>
                          <div className="text-[10px] text-slate-400">No time limits</div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                    </button>

                    <button 
                      onClick={() => startQuiz('challenge')}
                      className="w-full p-4 rounded-2xl bg-slate-50 hover:bg-rose-50 border border-slate-100 hover:border-rose-100 transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-rose-500" />
                        <div className="text-left">
                          <div className="font-bold text-slate-800 text-sm">Challenge Mode</div>
                          <div className="text-[10px] text-slate-400">20s per question</div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-rose-500 group-hover:translate-x-1 transition-all" />
                    </button>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setView('game');
                    setActiveGame('hub');
                  }}
                  className="group p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-amber-100 transition-all text-left"
                >
                  <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Gamepad2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Game Mode</h3>
                  <p className="text-slate-500 leading-relaxed mb-6 text-sm">Interactive arcade game to test your hardware and software sorting skills.</p>
                  <div className="flex items-center gap-2 text-amber-600 font-bold text-sm">
                    Play Now <ChevronRight className="w-4 h-4" />
                  </div>
                </button>
              </div>

              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-indigo-500/5">
                <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Filter by Topic</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className={cn(
                      "px-5 py-2.5 rounded-xl text-sm font-bold transition-all",
                      selectedCategory === 'All' ? "bg-indigo-600 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    All Topics
                  </button>
                  {CATEGORIES.map(cat => {
                    const stats = userProgress.quizAttempts[cat];
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={cn(
                          "px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                          selectedCategory === cat ? "bg-indigo-600 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                        )}
                      >
                        {cat}
                        {stats && (
                          <span className={cn(
                            "text-[10px] px-1.5 py-0.5 rounded-md",
                            selectedCategory === cat ? "bg-indigo-500 text-white" : "bg-indigo-100 text-indigo-600"
                          )}>
                            {Math.round((stats.highScore / stats.totalQuestions) * 100)}%
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {view === 'lessons' && (
            <motion.div
              key="lessons"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <button 
                  onClick={() => setView('welcome')}
                  className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-900 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" /> Back to Home
                </button>
                <h2 className="text-3xl font-bold">Lessons Library</h2>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mb-8 space-y-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2 shrink-0">Topic:</span>
                    <button
                      onClick={() => setSelectedCategory('All')}
                      className={cn(
                        "px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                        selectedCategory === 'All' ? "bg-indigo-600 text-white" : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                      )}
                    >
                      All
                    </button>
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={cn(
                          "px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                          selectedCategory === cat ? "bg-indigo-600 text-white" : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-50 pt-4">
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2 shrink-0">Level:</span>
                    {(['All', 'Basic', 'Intermediate', 'Advanced'] as const).map(lvl => (
                      <button
                        key={lvl}
                        onClick={() => setSelectedLevel(lvl)}
                        className={cn(
                          "px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                          selectedLevel === lvl ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                        )}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                  <div className="text-xs font-medium text-slate-400 italic">
                    Showing {LESSONS.filter(l => (selectedLevel === 'All' || l.level === selectedLevel) && (selectedCategory === 'All' || l.category === selectedCategory)).length} topics
                  </div>
                </div>
              </div>

              <div className="space-y-12">
                {CATEGORIES.filter(cat => selectedCategory === 'All' || cat === selectedCategory).map(category => {
                  const categoryLessons = LESSONS.filter(l => 
                    l.category === category && 
                    (selectedLevel === 'All' || l.level === selectedLevel)
                  );
                  
                  if (categoryLessons.length === 0) return null;

                  return (
                    <div key={category} className="space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-1 bg-indigo-600 rounded-full" />
                        <h3 className="text-2xl font-bold text-slate-900">{category}</h3>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded-lg">
                          {categoryLessons.length} Topics
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {categoryLessons.map(lesson => (
                          <a
                            key={lesson.id}
                            href={`?lesson=${lesson.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              setSelectedLesson(lesson);
                              setView('lesson-detail');
                              // Mark as completed
                              setUserProgress(prev => ({
                                ...prev,
                                completedLessons: Array.from(new Set([...prev.completedLessons, lesson.id])),
                                lastLessonId: lesson.id,
                                lastLessonCompletedAt: new Date().toISOString()
                              }));
                              // Update URL without reload
                              window.history.pushState({}, '', `?lesson=${lesson.id}`);
                            }}
                            className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all text-left group block"
                          >
                            <div className="flex items-center justify-between mb-6">
                              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                {getIcon(lesson.icon)}
                              </div>
                              {userProgress.completedLessons.includes(lesson.id) && (
                                <motion.div 
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1"
                                >
                                  <CheckCircle2 className="w-3 h-3" /> Completed
                                </motion.div>
                              )}
                            </div>
                            <div className="flex items-center justify-between mb-2">
                              <div className="text-xs font-bold text-indigo-500 uppercase tracking-widest">{lesson.category}</div>
                              <div className={cn(
                                "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                                lesson.level === 'Basic' ? "bg-blue-50 text-blue-600" :
                                lesson.level === 'Intermediate' ? "bg-amber-50 text-amber-600" :
                                "bg-rose-50 text-rose-600"
                              )}>
                                {lesson.level}
                              </div>
                            </div>
                            <h4 className="text-xl font-bold mb-4">{lesson.title}</h4>
                            <div className="flex items-center gap-2 text-slate-400 font-bold text-sm">
                              Read Lesson <ChevronRight className="w-4 h-4" />
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {view === 'lesson-detail' && selectedLesson && (
            <motion.div
              key="lesson-detail"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-3xl mx-auto bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden"
            >
              <div className="p-8 sm:p-12">
                <div className="flex items-center justify-between mb-8">
                  <button 
                    onClick={() => {
                      setView('lessons');
                      window.history.pushState({}, '', window.location.pathname);
                    }}
                    className="flex items-center gap-2 text-slate-400 font-bold hover:text-slate-900 transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" /> Back to Lessons
                  </button>
                  
                  <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Daily Goal</p>
                      <p className="text-xs font-bold text-slate-900">{dailyMinutesSpent}m / {dailyGoal}m</p>
                    </div>
                    <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-indigo-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${dailyProgress}%` }}
                      />
                    </div>
                    <Clock className={cn("w-4 h-4", dailyProgress >= 100 ? "text-emerald-500" : "text-indigo-500 animate-pulse")} />
                  </div>
                </div>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                    {getIcon(selectedLesson.icon)}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <div className="text-xs font-bold text-indigo-500 uppercase tracking-widest">{selectedLesson.category}</div>
                      <div className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                        selectedLesson.level === 'Basic' ? "bg-blue-50 text-blue-600" :
                        selectedLesson.level === 'Intermediate' ? "bg-amber-50 text-amber-600" :
                        "bg-rose-50 text-rose-600"
                      )}>
                        {selectedLesson.level}
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold">{selectedLesson.title}</h2>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-8">
                  <button 
                    onClick={() => copyLessonLink(selectedLesson.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all border border-slate-100"
                  >
                    <Copy className="w-4 h-4" /> Copy Lesson Link
                  </button>
                </div>

                <div className="prose prose-slate max-w-none markdown-body">
                  <ReactMarkdown>{selectedLesson.content}</ReactMarkdown>
                </div>

                <div className="mt-12 p-8 bg-indigo-50 rounded-[2.5rem] border border-indigo-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-white text-indigo-600 rounded-xl flex items-center justify-center shadow-sm">
                      <Link className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">Further Reading</h3>
                  </div>
                  <p className="text-slate-600 mb-6">Want to dive deeper into this topic? Check out the official Microsoft documentation and tutorials.</p>
                  <a 
                    href={selectedLesson.furtherReading} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                  >
                    Open Official Guide <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="mt-12 p-8 rounded-3xl bg-indigo-50 border border-indigo-100">
                  <div className="flex items-center gap-3 mb-6">
                    <Sparkles className="w-6 h-6 text-indigo-600" />
                    <h3 className="text-xl font-bold text-indigo-900">Key Takeaways</h3>
                  </div>
                  <ul className="space-y-4">
                    {selectedLesson.takeaways.map((point, i) => (
                      <motion.li 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3 text-indigo-800"
                      >
                        <div className="w-6 h-6 rounded-full bg-indigo-200 text-indigo-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                          {i + 1}
                        </div>
                        <p className="font-medium">{point}</p>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 p-6 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                      <BookOpen className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">Ready for the Quiz?</p>
                      <p className="text-xs text-slate-500">Test your knowledge on this topic</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedCategory(selectedLesson.category);
                      startQuiz('practice', selectedLesson.level);
                    }}
                    className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all flex items-center gap-2"
                  >
                    Start Quiz <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Assignments Section */}
                <div className="mt-12 p-8 rounded-[2rem] bg-slate-900 text-white">
                  <div className="flex items-center gap-3 mb-8">
                    <ClipboardList className="w-6 h-6 text-emerald-400" />
                    <h3 className="text-2xl font-bold">Lesson Assignments</h3>
                  </div>
                  
                  <div className="space-y-8">
                    {selectedLesson.assignments.map((assignment, idx) => (
                      <div key={assignment.id} className="space-y-4">
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-sm font-bold shrink-0">
                            {idx + 1}
                          </div>
                          <div className="flex-1">
                            <p className="text-lg font-medium mb-4">{assignment.question}</p>
                            
                            {assignment.type === 'multiple-choice' ? (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {assignment.options?.map(opt => (
                                  <button
                                    key={opt}
                                    onClick={() => setAssignmentAnswers(prev => ({ ...prev, [assignment.id]: opt }))}
                                    className={cn(
                                      "p-4 rounded-2xl text-left text-sm font-bold transition-all border",
                                      assignmentAnswers[assignment.id] === opt 
                                        ? "bg-indigo-600 border-indigo-500 text-white" 
                                        : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                                    )}
                                  >
                                    {opt}
                                  </button>
                                ))}
                              </div>
                            ) : (
                              <div className="space-y-4">
                                {/* Rich Text Toolbar Mockup */}
                                <div className="flex items-center gap-2 p-2 bg-slate-800 border border-slate-700 rounded-t-2xl">
                                  <button className="p-1.5 hover:bg-slate-700 rounded text-slate-400" title="Bold"><Bold className="w-4 h-4" /></button>
                                  <button className="p-1.5 hover:bg-slate-700 rounded text-slate-400" title="Italic"><Italic className="w-4 h-4" /></button>
                                  <button className="p-1.5 hover:bg-slate-700 rounded text-slate-400" title="List"><List className="w-4 h-4" /></button>
                                  <button className="p-1.5 hover:bg-slate-700 rounded text-slate-400" title="Link"><Link className="w-4 h-4" /></button>
                                  <div className="h-4 w-px bg-slate-700 mx-1" />
                                  <label className="p-1.5 hover:bg-slate-700 rounded text-slate-400 cursor-pointer" title="Attach File">
                                    <Paperclip className="w-4 h-4" />
                                    <input 
                                      type="file" 
                                      multiple 
                                      className="hidden" 
                                      onChange={e => handleFileUpload(assignment.id, e)}
                                    />
                                  </label>
                                </div>
                                <textarea
                                  value={assignmentAnswers[assignment.id] || ''}
                                  onChange={e => setAssignmentAnswers(prev => ({ ...prev, [assignment.id]: e.target.value }))}
                                  className="w-full p-4 bg-slate-800 border border-t-0 border-slate-700 rounded-b-2xl text-white outline-none focus:ring-2 focus:ring-indigo-500 min-h-[150px]"
                                  placeholder="Type your answer here..."
                                />
                                
                                {/* Attachments List */}
                                {assignmentAttachments[assignment.id]?.length > 0 && (
                                  <div className="flex flex-wrap gap-2">
                                    {assignmentAttachments[assignment.id].map((file, i) => (
                                      <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs">
                                        <Paperclip className="w-3 h-3 text-slate-400" />
                                        <span className="text-slate-300 max-w-[150px] truncate">{file.name}</span>
                                        <button 
                                          onClick={() => removeAttachment(assignment.id, i)}
                                          className="text-rose-400 hover:text-rose-300"
                                        >
                                          <Trash2 className="w-3 h-3" />
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleAssignmentSubmit(selectedLesson.id)}
                    disabled={isSubmitting[selectedLesson.id]}
                    className={cn(
                      "mt-10 w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2",
                      isSubmitting[selectedLesson.id] 
                        ? "bg-slate-700 text-slate-400 cursor-not-allowed"
                        : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-200"
                    )}
                  >
                    {isSubmitting[selectedLesson.id] ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        >
                          <Sparkles className="w-5 h-5" />
                        </motion.div>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5" /> Submit Assignments
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-12 pt-12 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="flex flex-col gap-1">
                    <p className="text-slate-400 text-sm font-medium italic">Ready to test your knowledge?</p>
                    <button 
                      onClick={() => {
                        setSelectedCategory(selectedLesson.category);
                        startQuiz('practice');
                      }}
                      className="text-indigo-600 font-bold text-sm hover:underline flex items-center gap-1"
                    >
                      Take Topic Quiz <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <button 
                    onClick={handleNextLesson}
                    className="w-full sm:w-auto px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                  >
                    {LESSONS.findIndex(l => l.id === selectedLesson.id) === LESSONS.length - 1 
                      ? 'Finish Lessons' 
                      : 'Next Lesson'}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'classroom' && userProgress.user?.role === 'teacher' && (
            <motion.div
              key="classroom"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10 pb-20"
            >
              {/* Lecturer Header */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px] -mr-32 -mt-32" />
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl">
                      <GraduationCap className="w-10 h-10" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black tracking-tight">Lecturer's Portal</h2>
                      <p className="text-indigo-300 font-medium">SilverCrete Institute of Technology</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-xl border border-white/5">
                      <User className="w-4 h-4 text-indigo-400" />
                      <span className="text-sm font-bold">A.A Nyirenda</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-xl border border-white/5">
                      <Settings className="w-4 h-4 text-indigo-400" />
                      <span className="text-sm font-bold">Lead ICT Lecturer</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 relative z-10">
                  <button 
                    onClick={() => {
                      setIsTeacherLoading(true);
                      fetch('/api/progress').then(res => res.json()).then(setAllStudentsProgress).finally(() => setIsTeacherLoading(false));
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all border border-white/10"
                  >
                    <RotateCcw className={cn("w-4 h-4", isTeacherLoading && "animate-spin")} />
                    <span className="text-sm font-bold">Refresh Data</span>
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="p-3 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 rounded-2xl transition-all border border-rose-500/20"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: 'Total Students', value: Object.keys(allStudentsProgress).length, icon: <Users className="w-5 h-5" />, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                  { label: 'Avg. Progress', value: `${Object.keys(allStudentsProgress).length > 0 ? Math.round(Object.values(allStudentsProgress).reduce((acc, p) => acc + (p.completedLessons?.length || 0), 0) / (Object.keys(allStudentsProgress).length * LESSONS.length) * 100) : 0}%`, icon: <TrendingUp className="w-5 h-5" />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'Active Today', value: Object.values(allStudentsProgress).filter(p => p.dailyMinutes?.[new Date().toISOString().split('T')[0]] > 0).length, icon: <Clock className="w-5 h-5" />, color: 'text-amber-600', bg: 'bg-amber-50' },
                  { label: 'Certificates', value: Object.values(allStudentsProgress).reduce((acc, p) => acc + (p.certificates?.length || 0), 0), icon: <Award className="w-5 h-5" />, color: 'text-purple-600', bg: 'bg-purple-50' }
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                      {stat.icon}
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                    <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Performance Analytics */}
              <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-10">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">Class Performance Analytics</h3>
                    <p className="text-slate-500">Average quiz scores across different ICT categories.</p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <BarChart className="w-4 h-4" /> Real-time Data
                  </div>
                </div>
                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ReBarChart
                      data={CATEGORIES.map(cat => {
                        const studentsWithCat = Object.values(allStudentsProgress).filter(p => p.quizAttempts?.[cat]);
                        const avg = studentsWithCat.length > 0 
                          ? studentsWithCat.reduce((acc, p) => acc + p.quizAttempts[cat].highScore, 0) / studentsWithCat.length
                          : 0;
                        return { name: cat, score: Math.round(avg) };
                      })}
                      margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="name" 
                        angle={-45} 
                        textAnchor="end" 
                        interval={0} 
                        height={80} 
                        tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }}
                        stroke="#e2e8f0"
                      />
                      <YAxis 
                        tick={{ fontSize: 12, fontWeight: 700, fill: '#64748b' }}
                        stroke="#e2e8f0"
                        domain={[0, 100]}
                      />
                      <ReTooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 700 }}
                      />
                      <Bar dataKey="score" fill="#4f46e5" radius={[8, 8, 0, 0]} barSize={40} />
                    </ReBarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                    <Zap className="w-6 h-6 text-amber-500" /> Recently Active Students
                  </h3>
                  <div className="space-y-4">
                    {Object.values(allStudentsProgress)
                      .filter(p => p.lastActive)
                      .sort((a, b) => new Date(b.lastActive!).getTime() - new Date(a.lastActive!).getTime())
                      .slice(0, 5)
                      .map(p => {
                        const lastActiveDate = new Date(p.lastActive!);
                        const diffMinutes = Math.floor((Date.now() - lastActiveDate.getTime()) / 60000);
                        const isActive = diffMinutes < 5;

                        return (
                          <div key={p.user?.email} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                            <div className="flex items-center gap-3">
                              <div className="relative">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-bold text-indigo-600 shadow-sm">
                                  {p.user?.name?.[0]}
                                </div>
                                {isActive && (
                                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
                                )}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-slate-900">{p.user?.name}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                  {isActive ? 'Active Now' : `${diffMinutes}m ago`}
                                </p>
                              </div>
                            </div>
                            {p.lastLessonCompletedAt && (
                              <div className="text-right">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Lesson</p>
                                <p className="text-xs font-bold text-emerald-600">
                                  {Math.floor((Date.now() - new Date(p.lastLessonCompletedAt).getTime()) / 60000)}m ago
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    {Object.values(allStudentsProgress).filter(p => p.lastActive).length === 0 && (
                      <p className="text-center py-8 text-slate-400 italic text-sm">No recent activity detected.</p>
                    )}
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                    <Award className="w-6 h-6 text-indigo-600" /> Top Performers
                  </h3>
                  <div className="space-y-4">
                    {Object.values(allStudentsProgress)
                      .sort((a, b) => (b.completedLessons?.length || 0) - (a.completedLessons?.length || 0))
                      .slice(0, 5)
                      .map((p, i) => (
                        <div key={p.user?.email} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-bold text-slate-400 text-xs shadow-sm">
                              #{i + 1}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">{p.user?.name}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                {p.completedLessons?.length || 0} Lessons Completed
                              </p>
                            </div>
                          </div>
                          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                            <Trophy className={cn("w-5 h-5", i === 0 ? "text-amber-400" : i === 1 ? "text-slate-400" : i === 2 ? "text-amber-700" : "text-slate-200")} />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center">
                    <Settings className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">Portal Settings</h3>
                    <p className="text-slate-500">Configure your lecturer experience and classroom preferences.</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <Bell className="w-4 h-4 text-indigo-600" /> Notifications
                    </h4>
                    <p className="text-xs text-slate-500 mb-4">Receive alerts when students log in or complete assignments.</p>
                    <button className="w-full py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all">
                      Configure Alerts
                    </button>
                  </div>
                  
                  <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <HistoryIcon className="w-4 h-4 text-indigo-600" /> AI Chat Persistence
                    </h4>
                    <p className="text-xs text-slate-500 mb-4">AI chat history is currently kept for 12 hours for security.</p>
                    <div className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-[10px] font-bold uppercase inline-block">
                      Active: 12 Hours
                    </div>
                  </div>

                  <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <Users className="w-4 h-4 text-indigo-600" /> Student Access
                    </h4>
                    <p className="text-xs text-slate-500 mb-4">Manage how students register and access the portal.</p>
                    <button className="w-full py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all">
                      Access Rules
                    </button>
                  </div>
                </div>
              </div>

              {/* Advanced Student Roster */}
              <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">Advanced Student Roster</h3>
                    <p className="text-slate-500">Comprehensive view of all enrolled students and their detailed metrics.</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={async () => {
                        if (confirm('Are you sure you want to log out all students? This will clear all student progress data from the server and local storage.')) {
                          try {
                            await fetch('/api/progress', { method: 'DELETE' });
                            localStorage.removeItem('ict_quiz_progress');
                            setAllStudentsProgress({});
                            setShowToast({ message: 'All students have been logged out and data cleared.', type: 'success' });
                            setTimeout(() => setShowToast(null), 3000);
                          } catch (error) {
                            console.error('Failed to clear progress:', error);
                            alert('Failed to clear data on server.');
                          }
                        }
                      }}
                      className="px-4 py-2 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl text-xs font-bold hover:bg-rose-100 transition-all flex items-center gap-2"
                    >
                      <X className="w-4 h-4" /> Log Out All Students
                    </button>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Search students..." 
                        className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                      />
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50">
                        <th className="p-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Student Profile</th>
                        <th className="p-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Curriculum Progress</th>
                        <th className="p-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Quiz Performance</th>
                        <th className="p-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Certificates</th>
                        <th className="p-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Lecturer's Remark</th>
                        <th className="p-6 text-xs font-bold text-slate-400 uppercase tracking-widest">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {Object.entries(allStudentsProgress).map(([email, progress]) => {
                        const lessonCount = (progress.completedLessons || []).length;
                        const totalLessons = LESSONS.length;
                        const progressPercent = Math.round((lessonCount / totalLessons) * 100);
                        
                        const quizStats = Object.values(progress.quizAttempts || {});
                        const avgQuiz = quizStats.length > 0 
                          ? Math.round(quizStats.reduce((acc, q) => acc + q.highScore, 0) / quizStats.length)
                          : 0;

                        // Advanced remark logic
                        let remark = "Developing";
                        let remarkColor = "text-slate-400 bg-slate-50";
                        if (progressPercent > 80 && avgQuiz > 80) { remark = "Distinction"; remarkColor = "text-emerald-600 bg-emerald-50"; }
                        else if (progressPercent > 50) { remark = "Satisfactory"; remarkColor = "text-indigo-600 bg-indigo-50"; }
                        else if (progressPercent > 20) { remark = "In-Progress"; remarkColor = "text-amber-600 bg-amber-50"; }

                        return (
                          <tr key={email} className="hover:bg-slate-50/50 transition-colors">
                            <td className="p-6">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-black shadow-lg shadow-indigo-100">
                                  {progress.user?.name?.[0]}
                                </div>
                                <div>
                                  <p className="font-black text-slate-900">{progress.user?.name}</p>
                                  <p className="text-xs text-slate-400 font-medium">{email}</p>
                                  {progress.user?.startedAt && (
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                                      Started: {new Date(progress.user.startedAt).toLocaleDateString()}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="p-6">
                              <div className="w-full max-w-[120px] space-y-2">
                                <div className="flex justify-between text-[10px] font-bold text-slate-400">
                                  <span>{lessonCount}/{totalLessons}</span>
                                  <span>{progressPercent}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${progressPercent}%` }} />
                                </div>
                              </div>
                            </td>
                            <td className="p-6">
                              <div className="flex items-center gap-2">
                                <div className={`px-3 py-1 rounded-full text-xs font-black ${avgQuiz >= 80 ? 'text-emerald-600 bg-emerald-50' : avgQuiz >= 50 ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 bg-slate-50'}`}>
                                  {avgQuiz}%
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{quizStats.length} Quizzes</span>
                              </div>
                            </td>
                            <td className="p-6">
                              <div className="flex -space-x-2">
                                {progress.certificates?.slice(0, 3).map((cert, i) => (
                                  <div key={i} className="w-8 h-8 bg-white border-2 border-slate-50 rounded-full flex items-center justify-center shadow-sm" title={cert.title}>
                                    <Award className="w-4 h-4 text-amber-500" />
                                  </div>
                                ))}
                                {(progress.certificates?.length || 0) > 3 && (
                                  <div className="w-8 h-8 bg-slate-100 border-2 border-white rounded-full flex items-center justify-center text-[10px] font-bold text-slate-500">
                                    +{(progress.certificates?.length || 0) - 3}
                                  </div>
                                )}
                                {(progress.certificates?.length || 0) === 0 && <span className="text-xs text-slate-300 font-medium italic">None</span>}
                              </div>
                            </td>
                            <td className="p-6">
                              <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${remarkColor}`}>
                                {remark}
                              </span>
                            </td>
                            <td className="p-6">
                              <div className="flex items-center gap-2">
                                <button 
                                  onClick={() => setViewingStudent(progress)}
                                  className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all"
                                >
                                  View Profile
                                </button>
                                <button 
                                  onClick={() => setMessagingStudent(progress)}
                                  className="p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors"
                                  title="Message Student"
                                >
                                  <Mail className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {Object.keys(allStudentsProgress).length === 0 && (
                        <tr>
                          <td colSpan={6} className="p-12 text-center text-slate-400 italic">
                            No student progress data available yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Student Detail Modal */}
              <AnimatePresence>
                {viewingStudent && (
                  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setViewingStudent(null)}
                      className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 20 }}
                      className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                    >
                      <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-xl font-bold">
                            {viewingStudent.user?.name?.[0]}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-slate-900">{viewingStudent.user?.name}</h3>
                            <p className="text-slate-500">{viewingStudent.user?.email}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => setViewingStudent(null)}
                          className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                        >
                          <X className="w-6 h-6 text-slate-400" />
                        </button>
                      </div>

                      <div className="flex-1 overflow-y-auto p-8 space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="p-4 bg-indigo-50 rounded-2xl">
                            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Lessons Completed</p>
                            <p className="text-2xl font-bold text-indigo-900">{(viewingStudent.completedLessons || []).length} / {LESSONS.length}</p>
                          </div>
                          <div className="p-4 bg-emerald-50 rounded-2xl">
                            <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-1">Assignments Submitted</p>
                            <p className="text-2xl font-bold text-emerald-900">{Object.keys(viewingStudent.assignmentSubmissions || {}).length}</p>
                          </div>
                          <div className="p-4 bg-amber-50 rounded-2xl">
                            <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-1">Avg. Quiz Score</p>
                            <p className="text-2xl font-bold text-amber-900">
                              {Object.keys(viewingStudent.quizAttempts || {}).length > 0
                                ? Math.round(Object.values(viewingStudent.quizAttempts).reduce((acc, q) => acc + q.highScore, 0) / Object.keys(viewingStudent.quizAttempts).length)
                                : 0}%
                            </p>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <ClipboardList className="w-5 h-5 text-indigo-600" /> Assignment Previews
                          </h4>
                          <div className="space-y-4">
                            {LESSONS.map(lesson => {
                              const submissions = lesson.assignments.filter(a => viewingStudent.assignmentSubmissions?.[a.id]);
                              if (submissions.length === 0) return null;

                              return (
                                <div key={lesson.id} className="border border-slate-100 rounded-3xl overflow-hidden">
                                  <div className="bg-slate-50 p-4 font-bold text-slate-700 text-sm">
                                    {lesson.title}
                                  </div>
                                  <div className="p-4 space-y-4">
                                    {submissions.map(a => (
                                      <div key={a.id} className="space-y-2">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Q: {a.question}</p>
                                        <div className="p-4 bg-slate-50 rounded-2xl">
                                          <p className="text-sm text-slate-700 whitespace-pre-wrap">
                                            {viewingStudent.assignmentSubmissions?.[a.id]?.answer || 'No answer provided.'}
                                          </p>
                                          {viewingStudent.assignmentSubmissions?.[a.id]?.isCorrect !== undefined && (
                                            <div className={cn(
                                              "mt-3 p-2 rounded-xl text-[10px] font-bold flex items-center gap-2",
                                              viewingStudent.assignmentSubmissions?.[a.id]?.isCorrect ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                                            )}>
                                              {viewingStudent.assignmentSubmissions?.[a.id]?.isCorrect ? <CheckCircle2 className="w-3 h-3" /> : <X className="w-3 h-3" />}
                                              {viewingStudent.assignmentSubmissions?.[a.id]?.isCorrect ? "Correct" : "Incorrect"}
                                              {viewingStudent.assignmentSubmissions?.[a.id]?.feedback && (
                                                <span className="ml-2 opacity-80 font-medium italic">"{viewingStudent.assignmentSubmissions?.[a.id]?.feedback}"</span>
                                              )}
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                            {Object.keys(viewingStudent.assignmentSubmissions || {}).length === 0 && (
                              <p className="text-center text-slate-400 italic py-8">No assignments submitted yet.</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {view === 'typing-master' && (
            <TypingMaster 
              userProgress={userProgress}
              onUpdateProgress={(stats, lessonId) => {
                setUserProgress(prev => {
                  const currentBest = prev.typingMastery?.[lessonId];
                  const isBetter = !currentBest || stats.wpm > currentBest.wpm;
                  
                  if (isBetter) {
                    return {
                      ...prev,
                      typingMastery: {
                        ...(prev.typingMastery || {}),
                        [lessonId]: stats
                      }
                    };
                  }
                  return prev;
                });
              }}
            />
          )}

          {view === 'game' && (
            <div className="max-w-4xl mx-auto">
              {activeGame === 'hub' && (
                <GameHub 
                  onSelectGame={(game) => setActiveGame(game)}
                  onSelectTypingMaster={() => setView('typing-master')}
                  onBack={() => setView('welcome')}
                  highScore={userProgress.gameHighScore || 0}
                />
              )}
              {activeGame === 'hardware' && (
                <HardwareGame 
                  onGameOver={(score) => {
                    setUserProgress(prev => ({
                      ...prev,
                      gameHighScore: Math.max(prev.gameHighScore || 0, score)
                    }));
                  }}
                  onBack={() => setActiveGame('hub')}
                />
              )}
              {activeGame === 'software' && (
                <SoftwareMatcher 
                  onGameOver={(score) => {
                    setUserProgress(prev => ({
                      ...prev,
                      gameHighScore: Math.max(prev.gameHighScore || 0, score)
                    }));
                  }}
                  onBack={() => setActiveGame('hub')}
                />
              )}
            </div>
          )}

          {view === 'quiz' && (
            quizState.isFinished ? (
              <QuizResults
                key="results"
                score={quizState.score}
                total={filteredQuestions.length}
                timeTaken={timeTaken}
                onRestart={restartQuiz}
              />
            ) : (
              <QuizCard
                key={filteredQuestions[quizState.currentQuestionIndex].id}
                question={filteredQuestions[quizState.currentQuestionIndex]}
                onAnswer={handleAnswer}
                isLast={quizState.currentQuestionIndex === filteredQuestions.length - 1}
                mode={quizState.mode}
              />
            )
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-12 text-center text-slate-400 text-sm font-medium">
        <p>© {new Date().getFullYear()} ICT Quiz Master • SilverCrete Institute</p>
      </footer>

      {activeCertificate && userProgress.user && (
        <CertificateView 
          certificate={activeCertificate} 
          userName={userProgress.user.name} 
          onClose={() => setActiveCertificate(null)} 
        />
      )}

      {userProgress.user && (
        <AANyirendaAI 
          userProgress={userProgress} 
          currentLesson={selectedLesson}
          allStudentsProgress={allStudentsProgress}
          onNewNotification={(notification) => {
            setNotifications(prev => [notification, ...prev]);
          }}
          notifications={notifications}
        />
      )}

      {/* Message Student Modal */}
      <AnimatePresence>
        {messagingStudent && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setMessagingStudent(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-[100px] -mr-32 -mt-32" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900">Message Student</h3>
                      <p className="text-sm text-slate-500 font-medium">To: {messagingStudent.user?.name}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setMessagingStudent(null)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Your Message</label>
                    <textarea 
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Type your message to the student here..."
                      className="w-full h-40 p-6 bg-slate-50 border border-slate-100 rounded-[2rem] text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setMessagingStudent(null)}
                      className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        if (!messageText.trim()) return;
                        const newNotification: ICTNotification = {
                          id: Date.now().toString(),
                          title: 'New Message from Lecturer',
                          message: messageText,
                          type: 'message',
                          sender: 'A.A Nyirenda',
                          timestamp: new Date().toISOString(),
                          read: false
                        };
                        // In a real app, we would send this to a backend
                        // For this demo, we'll just add it to the local notifications if the user is the recipient
                        // But since we are the lecturer, we can't easily "send" it to another user's localStorage
                        // So we'll just simulate the action and show a success state
                        setNotifications(prev => [newNotification, ...prev]);
                        setMessageText('');
                        setMessagingStudent(null);
                        alert('Message sent successfully!');
                      }}
                      className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" /> Send Message
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Notifications Dropdown */}
      <AnimatePresence>
        {showNotifications && (
          <div className="fixed inset-0 z-[150] flex justify-end p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full max-w-sm bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 flex flex-col pointer-events-auto h-fit max-h-[80vh] mt-20"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50 rounded-t-[2.5rem]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
                    <Bell className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Notifications</h3>
                </div>
                <button 
                  onClick={() => setShowNotifications(false)}
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
                {notifications.length > 0 ? (
                  notifications.map(notification => (
                      <div 
                        key={notification.id}
                        onClick={() => handleNotificationClick(notification)}
                        className={cn(
                          "p-4 rounded-2xl border transition-all cursor-pointer relative group",
                          notification.read ? "bg-white border-slate-100" : "bg-indigo-50/50 border-indigo-100 shadow-sm"
                        )}
                      >
                      {!notification.read && (
                        <div className="absolute top-4 right-4 w-2 h-2 bg-indigo-600 rounded-full" />
                      )}
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-1",
                          notification.type === 'message' ? "bg-emerald-50 text-emerald-600" : "bg-indigo-50 text-indigo-600"
                        )}>
                          {notification.type === 'message' ? <Mail className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{notification.sender}</p>
                          <h4 className="text-sm font-bold text-slate-900 mb-1">{notification.title}</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">{notification.message}</p>
                          <p className="text-[10px] text-slate-400 mt-2 font-medium">{new Date(notification.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center">
                    <p className="text-slate-400 italic text-sm">No notifications yet.</p>
                  </div>
                )}
              </div>

              {notifications.length > 0 && (
                <div className="p-4 border-t border-slate-100">
                  <button 
                    onClick={() => setNotifications([])}
                    className="w-full py-3 text-xs font-bold text-slate-400 hover:text-rose-500 transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" /> Clear All Notifications
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
