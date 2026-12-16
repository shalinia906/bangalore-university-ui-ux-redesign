import React, { useState, useEffect, useRef } from 'react';
import {
  Bot,
  X,
  Send,
  Sparkles,
  ExternalLink,
  ChevronRight,
  RotateCcw,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  CalendarDays,
  GraduationCap,
  LayoutGrid,
  FileText,
  MapPin,
  Award,
  HelpCircle,
  Clock,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

const OUT_OF_SCOPE_RESPONSE = 'Sorry, I can assist only with information related to Bangalore University, including its departments, centres, facilities, admissions, examinations and official services.';

interface SuggestedAction {
  label: string;
  url: string;
  external: boolean;
}

interface Message {
  role: 'user' | 'assistant';
  text: string;
  suggestedActions?: SuggestedAction[];
  quickFollowUps?: string[];
  source?: string;
  timestamp?: string;
}

interface UniversityAIAssistantProps {
  onNavigate?: (path: string) => void;
}

// Category tabs for instant topic exploration
const TOPIC_CATEGORIES = [
  { id: 'all', label: 'All Topics', icon: Sparkles },
  { id: 'portals', label: 'Student Portals', icon: LayoutGrid },
  { id: 'exams', label: 'Exam Schedules', icon: CalendarDays },
  { id: 'curriculum', label: 'NEP Curriculum', icon: GraduationCap },
  { id: 'results', label: 'Results & Reval', icon: Award },
  { id: 'campus', label: 'Campus & Help', icon: MapPin },
] as const;

// Quick starter prompt suggestions categorized
const CURATED_QUESTIONS = [
  {
    category: 'portals',
    title: 'UUCMS Student Login',
    subtitle: 'Step-by-step login & password reset',
    query: 'How do I log in to the UUCMS Student Portal and what should I do if I forgot my password?',
  },
  {
    category: 'exams',
    title: 'Exam Schedules & Timetables',
    subtitle: 'Find current examination information',
    query: 'Where can I find Bangalore University examination schedules and timetables?',
  },
  {
    category: 'curriculum',
    title: 'Curriculum & Syllabus',
    subtitle: 'Browse verified curriculum information',
    query: 'Where can I find Bangalore University curriculum and syllabus information?',
  },
  {
    category: 'results',
    title: 'Results & Revaluation',
    subtitle: 'Find verified result and revaluation links',
    query: 'Where can I find Bangalore University results and verified revaluation information?',
  },
  {
    category: 'exams',
    title: 'Hall Ticket Download',
    subtitle: 'Find verified hall-ticket information',
    query: 'Where can I find verified Bangalore University hall-ticket information?',
  },
  {
    category: 'curriculum',
    title: 'Passing Marks Criteria',
    subtitle: 'Check verified examination regulations',
    query: 'Where can I find the verified Bangalore University examination and passing regulations?',
  },
  {
    category: 'portals',
    title: 'SBI Collect Fee Payment',
    subtitle: 'Open verified university payment services',
    query: 'Where can I find Bangalore University online payment services?',
  },
  {
    category: 'campus',
    title: 'Campus Locations & Library',
    subtitle: 'Jnana Bharathi facilities and locations',
    query: 'Tell me about the Jnana Bharathi campus facilities and locations available in this website.',
  },
];

export const UniversityAIAssistant: React.FC<UniversityAIAssistantProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const [messages, setMessages] = useState<Message[]>(() => {
    return [
      {
        role: 'assistant',
        text: `### 🎓 Welcome to the Official Bangalore University AI Assistant!

I can assist students, candidates, and faculty with information available on the Bangalore University website.

**How can I assist you today?**
* **Student Portals:** UUCMS login, Inhawk examination portal, fee payments, and DigiLocker.
* **Exam Schedules:** Semester timetables, hall ticket downloads, practical exams, results, and revaluation.
* **Curriculum & Syllabus:** Browse verified programme, department and syllabus information available on this website.
* **Campus & Admissions:** Find verified admissions, campus facilities, departments and administration information.

*Select a quick topic below or type any question!*`,
        suggestedActions: [
          { label: 'UUCMS Student Portal', url: 'https://uucms.karnataka.gov.in', external: true },
          { label: 'Exam Portal & Timetable', url: '/examination', external: false },
          { label: 'Academics & Syllabus', url: '/academics', external: false },
          { label: 'Online Fee Payment', url: '/online-payment', external: false },
        ],
        quickFollowUps: [
          'How do I log in to UUCMS Student Portal?',
          'When are the semester exam timetables released?',
          'Where can I find curriculum and syllabus information?',
        ],
        source: 'Bangalore University Website Knowledge Base',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll on new messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  // Global event listener to open AI assistant from any button on site
  useEffect(() => {
    const handleGlobalOpen = (e: any) => {
      setIsOpen(true);
      if (e.detail?.query) {
        setTimeout(() => {
          handleAsk(e.detail.query);
        }, 100);
      }
    };
    window.addEventListener('open-bu-ai-assistant', handleGlobalOpen as EventListener);
    return () => window.removeEventListener('open-bu-ai-assistant', handleGlobalOpen as EventListener);
  }, []);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    } else {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
    }
  }, [isOpen]);

  // Handle Speech Recognition if supported
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-IN';

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInput(transcript);
          handleAsk(transcript);
        }
        setIsListening(false);
      };

      rec.onerror = (e: any) => {
        console.warn('Speech recognition error:', e);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Voice speech recognition is not supported in this browser.');
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error('Could not start speech recognition:', err);
      }
    }
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Strip markdown formatting for cleaner speech synthesis
    const cleanText = text
      .replace(/###/g, '')
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/•/g, '')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleClearChat = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setMessages([
      {
        role: 'assistant',
        text: 'Chat history cleared. How can I help you regarding Bangalore University student portals, exam schedules, or curriculum?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const handleActionClick = (action: SuggestedAction) => {
    if (action.external) {
      window.open(action.url, '_blank', 'noopener,noreferrer');
    } else if (onNavigate) {
      onNavigate(action.url);
    } else {
      window.location.href = action.url;
    }
  };

  const handleAsk = async (queryText?: string) => {
    const q = (queryText ?? input).trim();
    if (!q || isLoading) return;

    setInput('');
    const userMessage: Message = {
      role: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          history: messages.slice(-4).map((m) => ({
            role: m.role === 'user' ? 'user' : 'model',
            text: m.text,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      const assistantMessage: Message = {
        role: 'assistant',
        text: data.answer || 'Thank you for your inquiry regarding Bangalore University.',
        suggestedActions: data.suggestedActions || [],
        quickFollowUps: data.quickFollowUps || [],
        source: undefined,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error('AI assistant query failed:', err);
      // Resilient fallback in client in case network is disconnected
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: OUT_OF_SCOPE_RESPONSE,
          suggestedActions: [],
          source: undefined,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper to format markdown text in message bubbles
  const renderFormattedText = (raw: string) => {
    const lines = raw.split('\n');

    return (
      <div className="space-y-2 text-slate-800 text-[13px] leading-relaxed">
        {lines.map((line, idx) => {
          const trimmed = line.trim();

          if (!trimmed) {
            return <div key={idx} className="h-1.5" />;
          }

          // Header level 3
          if (trimmed.startsWith('### ')) {
            return (
              <h4 key={idx} className="font-bold text-blue-950 text-sm mt-2 mb-1 flex items-center gap-1.5 border-b border-blue-100 pb-1">
                {trimmed.replace('### ', '')}
              </h4>
            );
          }

          // Header level 2 or 1
          if (trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
            return (
              <h3 key={idx} className="font-extrabold text-blue-950 text-base mt-2.5 mb-1.5">
                {trimmed.replace(/^#+\s/, '')}
              </h3>
            );
          }

          // Bullet point
          if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
            const content = trimmed.substring(2);
            return (
              <div key={idx} className="flex items-start gap-2 pl-1.5 text-slate-700">
                <span className="text-amber-500 font-bold mt-1 text-xs">•</span>
                <span className="flex-1">{formatInlineMarkup(content)}</span>
              </div>
            );
          }

          // Numbered list
          if (/^\d+\.\s/.test(trimmed)) {
            const match = trimmed.match(/^(\d+\.)\s(.*)/);
            if (match) {
              return (
                <div key={idx} className="flex items-start gap-2 pl-1.5 text-slate-700">
                  <span className="font-bold text-blue-900 text-xs min-w-4 mt-0.5">{match[1]}</span>
                  <span className="flex-1">{formatInlineMarkup(match[2])}</span>
                </div>
              );
            }
          }

          // Standard paragraph
          return <p key={idx}>{formatInlineMarkup(trimmed)}</p>;
        })}
      </div>
    );
  };

  // Helper to render inline **bold**, *italic*, and [link](url)
  const formatInlineMarkup = (text: string) => {
    // Match markdown links [label](url)
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(renderBoldItalic(text.substring(lastIndex, match.index)));
      }
      const label = match[1];
      const url = match[2];
      const isExt = url.startsWith('http');

      parts.push(
        <button
          key={match.index}
          onClick={() => {
            if (isExt) {
              window.open(url, '_blank', 'noopener,noreferrer');
            } else if (onNavigate) {
              onNavigate(url);
            } else {
              window.location.href = url;
            }
          }}
          className="inline-flex items-center gap-0.5 text-blue-700 hover:text-blue-900 font-semibold underline decoration-blue-300 hover:decoration-blue-700 cursor-pointer mx-0.5"
        >
          {label}
          {isExt ? <ExternalLink className="w-2.5 h-2.5 ml-0.5" /> : <ChevronRight className="w-2.5 h-2.5" />}
        </button>
      );
      lastIndex = linkRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(renderBoldItalic(text.substring(lastIndex)));
    }

    return parts;
  };

  const renderBoldItalic = (segment: string) => {
    // Process bold **text**
    const boldSplit = segment.split(/(\*\*[^*]+\*\*)/g);
    return boldSplit.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      // Process italic *text*
      const italicSplit = part.split(/(\*[^*]+\*)/g);
      return italicSplit.map((sub, j) => {
        if (sub.startsWith('*') && sub.endsWith('*')) {
          return <em key={j} className="italic text-slate-700">{sub.slice(1, -1)}</em>;
        }
        return sub;
      });
    });
  };

  const filteredQuestions =
    activeCategory === 'all'
      ? CURATED_QUESTIONS
      : CURATED_QUESTIONS.filter((q) => q.category === activeCategory);

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed right-5 bottom-5 z-50 group flex items-center gap-3 bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white pl-4 pr-5 py-3 rounded-full shadow-2xl border-2 border-amber-400 hover:border-amber-300 hover:shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all duration-300"
          aria-label="Open Bangalore University AI Assistant"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-blue-950 flex items-center justify-center font-bold shadow-inner">
              <Bot className="w-5 h-5" />
            </div>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>

          <div className="text-left">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm tracking-wide text-white group-hover:text-amber-300 transition-colors">
                BU AI Assistant
              </span>
            </div>
            <p className="text-[11px] text-slate-300 font-medium">
              Portals • Exam Schedules • Syllabus
            </p>
          </div>
        </button>
      )}

      {/* Interactive AI Assistant Modal / Drawer */}
      {isOpen && (
        <aside
          className={`fixed z-[9999] flex flex-col bg-white border border-slate-300/80 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${
            isExpanded
              ? 'inset-3 sm:inset-6 md:inset-10'
              : 'right-3 sm:right-5 bottom-3 sm:bottom-5 w-[calc(100vw-24px)] sm:w-[440px] md:w-[480px] h-[calc(100vh-80px)] max-h-[720px]'
          }`}
          aria-label="Bangalore University AI Campus Assistant"
        >
          {/* Header */}
          <header className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white px-4 py-3.5 flex items-center justify-between border-b border-amber-500/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 text-blue-950 flex items-center justify-center shadow-md font-bold">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-sm sm:text-base tracking-tight text-white">
                    Bangalore University AI Assistant
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Online
                  </span>
                  <span className="text-slate-500">•</span>
                  <span>Jnana Bharathi</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 text-slate-300">
              <button
                type="button"
                onClick={handleClearChat}
                title="Clear chat conversation"
                className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                aria-label="Clear chat"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsExpanded((v) => !v)}
                title={isExpanded ? 'Restore window size' : 'Expand window'}
                className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors hidden sm:block"
                aria-label="Toggle expand"
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close assistant"
                className="p-1.5 rounded-lg hover:bg-red-500/80 hover:text-white transition-colors"
                aria-label="Close assistant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Category Tabs */}
          <nav className="bg-slate-100/90 border-b border-slate-200 px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {TOPIC_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-900 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-200/80 border border-slate-200'
                  }`}
                >
                  <Icon className={`w-3 h-3 ${isActive ? 'text-amber-300' : 'text-slate-500'}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Message Thread */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((msg, index) => {
              const isAssistant = msg.role === 'assistant';
              return (
                <div
                  key={index}
                  className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                >
                  <div className="flex items-center gap-2 mb-1 px-1">
                    <span className="text-[11px] font-semibold text-slate-500">
                      {isAssistant ? 'BU AI Assistant' : 'You'}
                    </span>
                    {msg.timestamp && (
                      <span className="text-[10px] text-slate-400 flex items-center gap-0.5">
                        <Clock className="w-2.5 h-2.5" />
                        {msg.timestamp}
                      </span>
                    )}
                  </div>

                  <div
                    className={`relative rounded-2xl p-4 shadow-xs transition-all ${
                      isAssistant
                        ? 'bg-white text-slate-800 border border-slate-200/90 max-w-[94%] sm:max-w-[90%]'
                        : 'bg-gradient-to-r from-blue-900 to-blue-950 text-white rounded-br-none max-w-[85%]'
                    }`}
                  >
                    {isAssistant ? (
                      <div>
                        {renderFormattedText(msg.text)}

                        {/* Interactive Action Buttons */}
                        {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                          <div className="mt-3.5 pt-3 border-t border-slate-100">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                              Recommended Actions & Portals
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {msg.suggestedActions.map((action, actionIdx) => (
                                <button
                                  key={actionIdx}
                                  type="button"
                                  onClick={() => handleActionClick(action)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-900 hover:bg-blue-100 hover:text-blue-950 border border-blue-200/80 transition-all cursor-pointer shadow-xs active:scale-95"
                                >
                                  <span>{action.label}</span>
                                  {action.external ? (
                                    <ExternalLink className="w-3 h-3 text-blue-600" />
                                  ) : (
                                    <ChevronRight className="w-3 h-3 text-blue-600" />
                                  )}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Clickable Quick Follow-up suggestions */}
                        {msg.quickFollowUps && msg.quickFollowUps.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-dashed border-slate-200">
                            <span className="text-[10px] font-semibold text-slate-500 block mb-1.5">
                              Related Questions:
                            </span>
                            <div className="flex flex-col gap-1.5">
                              {msg.quickFollowUps.map((followUp, followUpIdx) => (
                                <button
                                  key={followUpIdx}
                                  type="button"
                                  onClick={() => handleAsk(followUp)}
                                  className="text-left text-xs text-blue-800 hover:text-blue-950 hover:bg-blue-50/60 px-2 py-1 rounded-md border border-slate-100 transition-colors flex items-center justify-between group cursor-pointer"
                                >
                                  <span>{followUp}</span>
                                  <ChevronRight className="w-3 h-3 text-slate-400 group-hover:text-blue-700 transition-transform group-hover:translate-x-0.5" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Message Footer: Source badge + copy + speech */}
                        <div className="mt-3 pt-2 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-100">
<span />

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => speakText(msg.text)}
                              title="Listen to response"
                              className="p-1 rounded hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
                            >
                              {isSpeaking ? (
                                <VolumeX className="w-3.5 h-3.5 text-red-500" />
                              ) : (
                                <Volume2 className="w-3.5 h-3.5" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleCopy(msg.text, index)}
                              title="Copy answer"
                              className="p-1 rounded hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
                            >
                              {copiedIndex === index ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-white text-[13px] leading-relaxed whitespace-pre-wrap font-medium">
                        {msg.text}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Thinking / Loading indicator */}
            {isLoading && (
              <div className="flex flex-col items-start">
                <span className="text-[11px] font-semibold text-slate-500 mb-1 px-1">
                  BU AI Assistant is checking records...
                </span>
                <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-900 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-xs text-slate-600 font-medium">
                    Retrieving student portal & examination guidelines...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <div className="relative flex-1">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about UUCMS login, exam schedule, syllabus, revaluation..."
                className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 focus:border-blue-900 focus:ring-2 focus:ring-blue-900/10 outline-none text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 bg-slate-50/50 focus:bg-white transition-all"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={toggleListening}
                title={isListening ? 'Stop voice recording' : 'Voice search'}
                className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors ${
                  isListening
                    ? 'text-red-500 bg-red-50 animate-pulse'
                    : 'text-slate-400 hover:text-blue-900 hover:bg-slate-100'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            </div>

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="px-4 py-2.5 rounded-xl bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5 text-amber-400" />
            </button>
          </form>

          {/* Footer note */}
          <footer className="bg-slate-100/90 px-3 py-1.5 border-t border-slate-200 text-center text-[10px] text-slate-500 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <AlertCircle className="w-3 h-3 text-amber-600" />
              Answers grounded in Bangalore University website data
            </span>
            <span className="hidden sm:inline font-semibold text-slate-600">
              Verify current notices on the official website
            </span>
          </footer>
        </aside>
      )}
    </>
  );
};
