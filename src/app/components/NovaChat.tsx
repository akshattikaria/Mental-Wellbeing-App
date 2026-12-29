import { useState, useRef, useEffect, useCallback } from 'react';
import { X, Minus, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '@/app/contexts/AppContext';

// ─── Types ──────────────────────────────────────────────────────────────────

type EmotionTag =
  | 'Anxiety'
  | 'Sadness'
  | 'Stress'
  | 'Frustration'
  | 'Loneliness'
  | 'Exhaustion'
  | 'Joy'
  | 'Fear'
  | 'Overwhelm'
  | null;

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'nova';
  timestamp: Date;
  emotion?: EmotionTag;
  quickReplies?: string[];
}

// ─── Emotion detection ───────────────────────────────────────────────────────

const emotionMap: { keywords: string[]; emotion: EmotionTag; color: string; bg: string }[] = [
  {
    keywords: ['anxious', 'anxiety', 'panic', 'scared', 'afraid', 'nervous', 'worry', 'worried'],
    emotion: 'Anxiety',
    color: 'text-amber-700',
    bg: 'bg-amber-50 border-amber-200',
  },
  {
    keywords: ['sad', 'sadness', 'depressed', 'depression', 'hopeless', 'down', 'cry', 'crying', 'grief', 'loss'],
    emotion: 'Sadness',
    color: 'text-blue-700',
    bg: 'bg-blue-50 border-blue-200',
  },
  {
    keywords: ['stress', 'stressed', 'stressful', 'pressure', 'deadline', 'exam', 'work'],
    emotion: 'Stress',
    color: 'text-rose-700',
    bg: 'bg-rose-50 border-rose-200',
  },
  {
    keywords: ['angry', 'anger', 'frustrated', 'frustration', 'irritated', 'annoyed', 'mad'],
    emotion: 'Frustration',
    color: 'text-orange-700',
    bg: 'bg-orange-50 border-orange-200',
  },
  {
    keywords: ['lonely', 'alone', 'isolated', 'loneliness', 'no one', 'nobody'],
    emotion: 'Loneliness',
    color: 'text-purple-700',
    bg: 'bg-purple-50 border-purple-200',
  },
  {
    keywords: ['tired', 'exhausted', 'drained', 'burnout', 'fatigue', 'sleep', 'insomnia'],
    emotion: 'Exhaustion',
    color: 'text-slate-600',
    bg: 'bg-slate-100 border-slate-200',
  },
  {
    keywords: ['happy', 'joy', 'excited', 'grateful', 'good', 'great', 'better', 'wonderful'],
    emotion: 'Joy',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50 border-emerald-200',
  },
  {
    keywords: ['scared', 'fear', 'terrified', 'phobia', 'dread'],
    emotion: 'Fear',
    color: 'text-violet-700',
    bg: 'bg-violet-50 border-violet-200',
  },
  {
    keywords: ['overwhelmed', 'too much', 'cant cope', "can't cope", 'falling apart', 'break down'],
    emotion: 'Overwhelm',
    color: 'text-pink-700',
    bg: 'bg-pink-50 border-pink-200',
  },
];

function detectEmotion(text: string): EmotionTag {
  const lower = text.toLowerCase();
  for (const entry of emotionMap) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.emotion;
    }
  }
  return null;
}

function getEmotionStyle(emotion: EmotionTag) {
  const found = emotionMap.find((e) => e.emotion === emotion);
  return found ?? { color: 'text-slate-600', bg: 'bg-slate-100 border-slate-200' };
}

// ─── Quick replies ────────────────────────────────────────────────────────────

function getQuickReplies(emotion: EmotionTag): string[] {
  switch (emotion) {
    case 'Anxiety':
      return ['Try breathing exercise', 'Ground me', 'Tell me more', 'I need calm'];
    case 'Sadness':
      return ['Tell me more', 'What can help?', 'I feel alone', 'Distract me'];
    case 'Stress':
      return ['Help me prioritize', 'Breathing exercise', 'Distract me', 'Tell me more'];
    case 'Exhaustion':
      return ['Sleep tips', 'Help me recharge', 'Tell me more', 'Quick calm'];
    case 'Loneliness':
      return ['Tell me more', 'What can I do?', 'I need support', 'Distract me'];
    case 'Joy':
      return ['Tell me more 😊', 'Share a tip', 'Keep this going', 'Check in later'];
    default:
      return ['Tell me more', 'Try breathing exercise', 'I feel anxious', 'Distract me'];
  }
}

// ─── AI response generator ────────────────────────────────────────────────────

function generateNovaResponse(userMessage: string): { text: string; quickReplies: string[] } {
  const lowerMessage = userMessage.toLowerCase();
  let text = '';
  let emotion: EmotionTag = detectEmotion(userMessage);

  if (
    lowerMessage.includes('suicide') ||
    lowerMessage.includes('kill myself') ||
    lowerMessage.includes('end it all') ||
    lowerMessage.includes('want to die')
  ) {
    text =
      "I'm really glad you reached out, and I want you to know — your life matters deeply. 💚\n\nPlease contact the 988 Suicide & Crisis Lifeline right now by calling or texting **988**. They're available 24/7 with trained professionals who truly care.\n\nYou don't have to carry this alone.";
    return { text, quickReplies: ['Call 988 now', 'Tell me more', 'I need someone to talk to'] };
  }

  if (
    lowerMessage.includes('anxious') ||
    lowerMessage.includes('panic') ||
    lowerMessage.includes('scared') ||
    lowerMessage.includes('afraid') ||
    lowerMessage.includes('i feel anxious')
  ) {
    text =
      "I hear you — anxiety can feel really overwhelming, and it's completely valid to feel this way. 🌿\n\nLet's try a quick grounding exercise together:\n\n• **See** 5 things around you\n• **Touch** 4 surfaces near you\n• **Hear** 3 sounds right now\n• **Smell** 2 things\n• **Taste** 1 thing\n\nYou're safe in this moment. Would you like to try a breathing exercise too?";
    return { text, quickReplies: getQuickReplies('Anxiety') };
  }

  if (
    lowerMessage.includes('sad') ||
    lowerMessage.includes('depressed') ||
    lowerMessage.includes('hopeless') ||
    lowerMessage.includes('down')
  ) {
    text =
      "Thank you for sharing this with me — it takes real courage. What you're feeling is real and valid. 💙\n\nSadness doesn't mean something is wrong with you. It means you're human.\n\nA gentle question: have you eaten today? Had some water? Sometimes the smallest acts of self-care open a small door. I'm right here with you.";
    return { text, quickReplies: getQuickReplies('Sadness') };
  }

  if (
    lowerMessage.includes('stress') ||
    lowerMessage.includes('overwhelmed') ||
    lowerMessage.includes('too much') ||
    lowerMessage.includes('help me prioritize')
  ) {
    text =
      "Feeling overwhelmed is exhausting, and it makes sense that you're struggling. You're carrying a lot. 🌱\n\nLet's try to simplify:\n\n1. What's **one** thing you can do in the next 5 minutes?\n2. What can wait until tomorrow?\n3. Is there anything you can let go of entirely?\n\nProgress over perfection — always.";
    return { text, quickReplies: getQuickReplies('Stress') };
  }

  if (
    lowerMessage.includes('breathing') ||
    lowerMessage.includes('breathe') ||
    lowerMessage.includes('calm') ||
    lowerMessage.includes('try breathing') ||
    lowerMessage.includes('i need calm')
  ) {
    text =
      "Let's breathe together. This is the **4-4-4 box breathing** technique:\n\n🌬️ **Breathe in** for 4 counts\n⏸️ **Hold** for 4 counts\n💨 **Breathe out** for 4 counts\n⏸️ **Rest** for 4 counts\n\nRepeat this 3–4 times. You can also try our guided Breathing Exercises in the dashboard for a more immersive experience. How are you feeling now?";
    return { text, quickReplies: ['I feel calmer', 'Still anxious', 'Tell me more', 'Another exercise'] };
  }

  if (lowerMessage.includes('distract me') || lowerMessage.includes('distract')) {
    text =
      "I love this — sometimes the best thing is a gentle reset. 🎨\n\nHere are a few tiny joys to try right now:\n\n• Watch a short nature video (try 'jellyfish swimming' on YouTube)\n• Doodle something silly on paper\n• Name 3 things you're looking forward to this week\n• Text someone you appreciate\n\nYou deserve a little lightness today. ✨";
    return { text, quickReplies: ['That helped!', 'Tell me more', 'Another idea', 'Back to feelings'] };
  }

  if (lowerMessage.includes('sleep') || lowerMessage.includes('insomnia') || lowerMessage.includes('sleep tips') || lowerMessage.includes('tired')) {
    text =
      "Sleep struggles are so real, and exhaustion affects everything. Let's work on this. 💙\n\nSome gentle suggestions:\n\n• Keep consistent sleep & wake times\n• Dim lights 30 min before bed\n• Try the **4-7-8 breathing** technique\n• Keep your phone outside the bedroom if possible\n\nIf this has been going on for weeks, it may be worth mentioning to a doctor. You deserve real rest.";
    return { text, quickReplies: getQuickReplies('Exhaustion') };
  }

  if (lowerMessage.includes('lonely') || lowerMessage.includes('alone') || lowerMessage.includes('i feel alone')) {
    text =
      "Loneliness is one of the hardest feelings, and I want you to know — reaching out here took courage. 💜\n\nYou're not invisible. You matter.\n\nEven tiny connections help: a message to an old friend, saying hi to a barista, joining an online community around something you love. Connection doesn't have to be big to be real.";
    return { text, quickReplies: getQuickReplies('Loneliness') };
  }

  if (lowerMessage.includes('thank') || lowerMessage.includes('that helped') || lowerMessage.includes('better') || lowerMessage.includes('good') || lowerMessage.includes('i feel calmer')) {
    text =
      "I'm really glad to hear that. 🌟 That shift — even a tiny one — is real progress.\n\nCelebrate it. Keep nurturing what brings you peace. And remember, I'm here whenever you need support.\n\nYou're doing better than you think.";
    return { text, quickReplies: ['Keep going', 'Tell me more', 'Check in later', 'Thank you NOVA'] };
  }

  if (lowerMessage.includes('ground me') || lowerMessage.includes('grounding')) {
    text =
      "Let's anchor you back to the present moment. 🌿\n\nLook around right now and notice:\n\n🔵 **Blue things** — name 3\n🔲 **Textures** — touch 2 nearby surfaces\n🔊 **Sounds** — listen for 1 distant sound\n\nYou are here. You are safe. Your feet are on the ground.\n\nHow does that feel?";
    return { text, quickReplies: ['I feel grounded', 'Still anxious', 'Try breathing', 'Tell me more'] };
  }

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    text =
      "Hello! 🌟 It's so good to hear from you. I'm NOVA — your calm, judgment-free companion.\n\nI'm here to listen, support, and walk alongside you. How are you feeling today?";
    return { text, quickReplies: ["I'm feeling anxious", "I'm stressed", "I just want to talk", 'I feel great!'] };
  }

  if (lowerMessage.includes('professional') || lowerMessage.includes('therapist') || lowerMessage.includes('what can i do')) {
    text =
      "Seeking professional support is one of the most courageous things you can do. 💚\n\nHere's how to start:\n\n• Ask your doctor for a referral\n• Check your insurance directory\n• Explore online platforms (BetterHelp, Talkspace)\n• Look into community mental health centers\n\nOur **Wellness Resources** section has more helpful links. Would you like guidance on anything specific?";
    return { text, quickReplies: ['Tell me more', 'Find a therapist', 'What else can help?', 'Thank you'] };
  }

  // Default warm response
  text =
    "Thank you for sharing that with me. Whatever you're carrying right now — you don't have to carry it alone. 🌿\n\nI'm here to listen without judgment. Would you like to tell me a little more about what's on your mind?";
  return { text, quickReplies: getQuickReplies(emotion) };
}

// ─── Crisis keywords ──────────────────────────────────────────────────────────

const CRISIS_KEYWORDS = [
  'suicide', 'suicidal', 'kill myself', 'end it all', 'want to die',
  'self harm', 'self-harm', 'hurt myself', 'cutting myself', 'no reason to live',
  'better off dead', 'cant go on', "can't go on",
];

function isCrisisMessage(text: string): boolean {
  const lower = text.toLowerCase();
  return CRISIS_KEYWORDS.some((kw) => lower.includes(kw));
}

// ─── Panda Avatar SVG ────────────────────────────────────────────────────────

function PandaFace({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="NOVA panda"
    >
      {/* Ears */}
      <circle cx="16" cy="20" r="13" fill="#1a1a2e" />
      <circle cx="64" cy="20" r="13" fill="#1a1a2e" />
      <circle cx="16" cy="20" r="7" fill="#2d3561" />
      <circle cx="64" cy="20" r="7" fill="#2d3561" />

      {/* Face */}
      <circle cx="40" cy="44" r="30" fill="white" />
      <circle cx="40" cy="44" r="30" fill="url(#faceGrad)" />

      {/* Eye patches */}
      <ellipse cx="28" cy="38" rx="10" ry="9" fill="#1a1a2e" />
      <ellipse cx="52" cy="38" rx="10" ry="9" fill="#1a1a2e" />

      {/* Eyes */}
      <circle cx="28" cy="38" r="4.5" fill="white" />
      <circle cx="52" cy="38" r="4.5" fill="white" />
      <circle cx="29" cy="37" r="2.5" fill="#1a1a2e" />
      <circle cx="53" cy="37" r="2.5" fill="#1a1a2e" />
      {/* Eye shine */}
      <circle cx="30" cy="36" r="1" fill="white" />
      <circle cx="54" cy="36" r="1" fill="white" />

      {/* Nose */}
      <ellipse cx="40" cy="50" rx="5" ry="3.5" fill="#1a1a2e" />

      {/* Mouth */}
      <path d="M35 54 Q40 59 45 54" stroke="#1a1a2e" strokeWidth="1.8" fill="none" strokeLinecap="round" />

      {/* Cheek blush */}
      <circle cx="22" cy="52" r="5" fill="#f9a8d4" opacity="0.5" />
      <circle cx="58" cy="52" r="5" fill="#f9a8d4" opacity="0.5" />

      <defs>
        <radialGradient id="faceGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#f0fdfa" />
          <stop offset="100%" stopColor="#e6f7f5" />
        </radialGradient>
      </defs>
    </svg>
  );
}

// ─── FAB Button ───────────────────────────────────────────────────────────────

function NovaTrigger({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 group focus:outline-none"
      aria-label="Open NOVA chat"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative">
        {/* Outer pulse ring */}
        <div className="absolute inset-0 rounded-full bg-teal-400 animate-ping opacity-20 scale-110" />

        {/* Glow ring */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-teal-400 to-emerald-400 opacity-0 group-hover:opacity-60 blur-md transition-opacity duration-300" />

        {/* Main circle */}
        <div className="relative w-[60px] h-[60px] rounded-full bg-white shadow-xl border-2 border-teal-200 overflow-hidden flex items-center justify-center">
          <PandaFace size={50} />
        </div>

        {/* NOVA label badge */}
        <div className="absolute -top-1 -left-1 bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
          NOVA
        </div>

        {/* Online dot */}
        <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-white shadow-sm" />
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none translate-y-1 group-hover:translate-y-0">
        <div className="bg-slate-800/90 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-xl whitespace-nowrap shadow-lg">
          💬 Chat with NOVA
          <div className="absolute top-full right-5 border-4 border-transparent border-t-slate-800/90" />
        </div>
      </div>
    </motion.button>
  );
}

// ─── Typing indicator ─────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="flex items-end gap-2"
    >
      {/* Mini panda avatar */}
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-100 flex items-center justify-center flex-shrink-0 shadow-sm">
        <PandaFace size={24} />
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-2 h-2 rounded-full bg-teal-400"
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
          <span className="text-xs text-slate-400 italic">NOVA is thinking...</span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Emotion Badge ────────────────────────────────────────────────────────────

function EmotionBadge({ emotion }: { emotion: EmotionTag }) {
  if (!emotion) return null;
  const style = getEmotionStyle(emotion);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold tracking-wide mb-1 ${style.bg} ${style.color}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      Detected: {emotion}
    </motion.div>
  );
}

// ─── Message Bubble ───────────────────────────────────────────────────────────

function MessageBubble({ message, showAvatar }: { message: Message; showAvatar: boolean }) {
  const isUser = message.sender === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar (NOVA only) */}
      {!isUser && (
        <div
          className={`w-7 h-7 rounded-full bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-100 flex items-center justify-center flex-shrink-0 shadow-sm transition-opacity ${
            showAvatar ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <PandaFace size={24} />
        </div>
      )}

      <div className={`flex flex-col gap-0.5 max-w-[78%] ${isUser ? 'items-end' : 'items-start'}`}>
        {/* Emotion badge above NOVA messages */}
        {!isUser && message.emotion && <EmotionBadge emotion={message.emotion} />}

        {/* Bubble */}
        <div
          className={`relative px-4 py-2.5 shadow-sm ${
            isUser
              ? 'bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-2xl rounded-br-sm'
              : 'bg-white text-slate-800 border border-slate-200/80 rounded-2xl rounded-bl-sm'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
        </div>

        {/* Timestamp */}
        <p className={`text-[10px] px-1 ${isUser ? 'text-slate-400' : 'text-slate-400'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Quick Reply Pills ────────────────────────────────────────────────────────

function QuickReplies({
  replies,
  onSelect,
}: {
  replies: string[];
  onSelect: (reply: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="flex flex-wrap gap-2 pl-9"
    >
      {replies.map((reply) => (
        <motion.button
          key={reply}
          onClick={() => onSelect(reply)}
          className="px-3 py-1.5 text-xs rounded-full border border-teal-200 text-teal-700 bg-teal-50 hover:bg-teal-100 hover:border-teal-300 hover:shadow-sm transition-all duration-150 font-medium"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          {reply}
        </motion.button>
      ))}
    </motion.div>
  );
}

// ─── Main Chat Window ─────────────────────────────────────────────────────────

export function NovaChat() {
  const { triggerCrisisMode } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi there! 🌟 I'm NOVA, your calm and supportive AI companion.\n\nI'm here to listen without judgment, offer coping tools, and be a steady presence whenever you need it.\n\nHow are you feeling right now?",
      sender: 'nova',
      timestamp: new Date(),
      quickReplies: ["I'm feeling anxious", "I'm stressed", "I just want to talk", 'I feel great!'],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastNovaMessageId = messages.filter((m) => m.sender === 'nova').at(-1)?.id;

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, isMinimized]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!text.trim() || isTyping) return;

      const userMessage: Message = {
        id: Date.now().toString(),
        text: text.trim(),
        sender: 'user',
        timestamp: new Date(),
      };

      setMessages((prev) => prev.map((m) => ({ ...m, quickReplies: undefined })).concat(userMessage));
      setInputValue('');
      setIsSending(true);
      setTimeout(() => setIsSending(false), 300);
      setIsTyping(true);

      // Trigger crisis mode if distress detected
      if (isCrisisMessage(text)) {
        setTimeout(() => triggerCrisisMode(), 600);
      }

      const delay = 1200 + Math.random() * 900;
      setTimeout(() => {
        const { text: responseText, quickReplies } = generateNovaResponse(text);
        const detectedEmotion = detectEmotion(text);

        const novaMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: responseText,
          sender: 'nova',
          timestamp: new Date(),
          emotion: detectedEmotion,
          quickReplies,
        };

        setMessages((prev) => [...prev, novaMessage]);
        setIsTyping(false);
      }, delay);
    },
    [isTyping, triggerCrisisMode]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  };

  // ── Closed state ──
  if (!isOpen) {
    return <NovaTrigger onClick={() => setIsOpen(true)} />;
  }

  // ── Minimized state ──
  if (isMinimized) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <button
          onClick={() => setIsMinimized(false)}
          className="flex items-center gap-2.5 bg-white rounded-2xl shadow-xl border border-slate-200 px-4 py-2.5 hover:shadow-2xl transition-shadow group"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-100 flex items-center justify-center">
            <PandaFace size={28} />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-slate-800">NOVA</p>
            <p className="text-[10px] text-teal-600">Tap to continue</p>
          </div>
          <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse ml-1" />
        </button>
      </motion.div>
    );
  }

  // ── Open state ──
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 20 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] flex flex-col"
      style={{
        height: '600px',
        maxHeight: 'calc(100vh - 5rem)',
        borderRadius: '20px',
        boxShadow: '0 25px 60px -10px rgba(0,0,0,0.2), 0 10px 30px -8px rgba(20,184,166,0.15)',
        overflow: 'hidden',
        background: 'white',
      }}
    >
      {/* ── Header ── */}
      <div
        className="flex items-center justify-between px-4 py-3 flex-shrink-0"
        style={{
          background: 'linear-gradient(135deg, #0d9488 0%, #059669 100%)',
        }}
      >
        {/* Left: avatar + info */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 rounded-full bg-white/95 shadow-md border-2 border-white/50 flex items-center justify-center overflow-hidden">
              <PandaFace size={40} />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-300 rounded-full border-2 border-teal-700 shadow-sm" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-white font-bold" style={{ fontSize: '0.95rem' }}>
                NOVA
              </h3>
              <div className="flex items-center gap-0.5 bg-white/15 rounded-full px-1.5 py-0.5">
                <Sparkles className="w-2.5 h-2.5 text-yellow-200" />
                <span className="text-[9px] text-white/90 font-medium">AI</span>
              </div>
            </div>
            <p className="text-teal-100" style={{ fontSize: '0.7rem' }}>
              Your AI companion · Always here
            </p>
          </div>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsMinimized(true)}
            className="text-white/80 hover:text-white hover:bg-white/15 rounded-lg p-1.5 transition-all"
            aria-label="Minimize"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white hover:bg-white/15 rounded-lg p-1.5 transition-all"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Disclaimer banner ── */}
      <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 border-b border-amber-100 flex-shrink-0">
        <span className="text-amber-500" style={{ fontSize: '12px' }}>💚</span>
        <p className="text-amber-800" style={{ fontSize: '11px' }}>
          NOVA offers emotional support — not professional medical advice.
        </p>
      </div>

      {/* ── Messages ── */}
      <div
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4"
        style={{ background: 'linear-gradient(180deg, #f8fffe 0%, #f4f9f8 100%)' }}
      >
        {messages.map((message, index) => {
          const prevMessage = messages[index - 1];
          const showAvatar = !prevMessage || prevMessage.sender !== message.sender;
          const isLastNova = message.id === lastNovaMessageId && message.sender === 'nova';

          return (
            <div key={message.id}>
              <MessageBubble message={message} showAvatar={showAvatar} />
              {/* Quick replies only on last NOVA message when not typing */}
              {isLastNova && message.quickReplies && !isTyping && (
                <div className="mt-2">
                  <QuickReplies replies={message.quickReplies} onSelect={sendMessage} />
                </div>
              )}
            </div>
          );
        })}

        {/* Typing indicator */}
        <AnimatePresence>
          {isTyping && <TypingIndicator />}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* ── Input area ── */}
      <div className="px-4 pt-3 pb-4 bg-white border-t border-slate-100 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 gap-2 focus-within:border-teal-400 focus-within:bg-white transition-all shadow-sm">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type how you're feeling..."
              className="flex-1 bg-transparent text-slate-800 placeholder-slate-400 focus:outline-none"
              style={{ fontSize: '0.875rem' }}
              disabled={isTyping}
            />
          </div>

          {/* Send button */}
          <motion.button
            onClick={() => sendMessage(inputValue)}
            disabled={!inputValue.trim() || isTyping}
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: inputValue.trim() && !isTyping
                ? 'linear-gradient(135deg, #14b8a6, #10b981)'
                : '#e2e8f0',
            }}
            animate={{ scale: isSending ? [1, 1.2, 1] : 1 }}
            transition={{ duration: 0.3 }}
            whileHover={inputValue.trim() && !isTyping ? { scale: 1.08 } : {}}
            whileTap={inputValue.trim() && !isTyping ? { scale: 0.92 } : {}}
            aria-label="Send message"
          >
            <Send
              className="w-4 h-4"
              style={{ color: inputValue.trim() && !isTyping ? 'white' : '#94a3b8' }}
            />
          </motion.button>
        </div>

        <p className="text-center text-slate-400 mt-2" style={{ fontSize: '10px' }}>
          Press Enter to send · Not a replacement for professional care
        </p>
      </div>
    </motion.div>
  );
}