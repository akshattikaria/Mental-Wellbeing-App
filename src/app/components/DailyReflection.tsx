import { useState } from 'react';
import { useApp } from '@/app/contexts/AppContext';
import { ArrowLeft, BookOpen, PenLine, Clock } from 'lucide-react';

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function formatTime(date: Date): string {
  return new Date(date).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

const sentimentConfig = {
  positive: { label: 'Positive',  color: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-400' },
  neutral:  { label: 'Neutral',   color: 'bg-slate-100 text-slate-600',     dot: 'bg-slate-400'   },
  negative: { label: 'Difficult', color: 'bg-rose-100 text-rose-700',       dot: 'bg-rose-400'    },
};

export function DailyReflection() {
  const { setCurrentPage, addReflection, updateRiskLevel, reflections } = useApp();
  const [activeTab, setActiveTab] = useState<'write' | 'past'>('write');
  const [content, setContent] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [analyzedSentiment, setAnalyzedSentiment] = useState<'positive' | 'neutral' | 'negative'>('neutral');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleSubmit = () => {
    if (content.trim().length < 10) {
      alert('Please write at least a few words to reflect on your day.');
      return;
    }

    const lowerContent = content.toLowerCase();
    const positiveKeywords = ['happy', 'good', 'great', 'wonderful', 'excited', 'grateful', 'thankful', 'joy', 'peaceful', 'calm', 'khush', 'accha'];
    const negativeKeywords = ['sad', 'anxious', 'worried', 'stressed', 'overwhelmed', 'difficult', 'hard', 'struggle', 'pain', 'hurt', 'tired', 'exhausted', 'dukhi', 'pareshan'];

    const positiveCount = positiveKeywords.filter(word => lowerContent.includes(word)).length;
    const negativeCount = negativeKeywords.filter(word => lowerContent.includes(word)).length;

    let sentiment: 'positive' | 'neutral' | 'negative' = 'neutral';
    let riskLevel: 'low' | 'moderate' | 'high' = 'low';

    if (negativeCount >= 3) {
      sentiment = 'negative';
      riskLevel = 'moderate';
      if (negativeCount >= 5) riskLevel = 'high';
    } else if (positiveCount > negativeCount) {
      sentiment = 'positive';
    }

    setAnalyzedSentiment(sentiment);
    updateRiskLevel(riskLevel);
    addReflection({ content, sentiment });
    setShowResult(true);
  };

  // ── Result screen ──────────────────────────────────────────────────────────
  if (showResult) {
    const messages: Record<string, string> = {
      positive: "It's wonderful to hear positive thoughts from you today.",
      neutral:  "Thank you for sharing your thoughts today.",
      negative: "Thank you for being honest about how you're feeling. It takes courage.",
    };
    const suggestions: Record<string, string[]> = {
      positive: [
        "Keep nurturing what brings you joy",
        "Consider sharing your positive energy with others",
        "Continue your reflection practice",
      ],
      neutral: [
        "Continue checking in with yourself regularly",
        "Try some breathing exercises",
        "Explore wellness resources for daily support",
      ],
      negative: [
        "Consider trying breathing exercises to help center yourself",
        "Reach out to someone you trust",
        "Explore our wellness resources",
        "If feelings persist, consider speaking with a professional",
      ],
    };

    return (
      <div className="min-h-screen relative">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1501597301489-8b75b675ba0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwcGVhY2VmdWwlMjBtZWRpdGF0aW9uJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzA0NTY3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)' }}
        />
        <div className="absolute inset-0 bg-white/85 backdrop-blur-sm" />
        <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
          <div className="max-w-2xl w-full">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-slate-200">
              <h2 className="text-3xl text-slate-800 mb-4 text-center">Reflection Saved</h2>
              <div className="text-center mb-8">
                <p className="text-lg text-slate-600 mb-6">{messages[analyzedSentiment]}</p>
                <div className="bg-purple-50 rounded-2xl p-6 mb-6">
                  <h3 className="text-lg text-slate-800 mb-4">Consider These Steps:</h3>
                  <ul className="space-y-3 text-left">
                    {suggestions[analyzedSentiment].map((s, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-purple-600 mt-1">•</span>
                        <span className="text-slate-700">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => { setShowResult(false); setContent(''); setActiveTab('past'); }}
                  className="flex-1 py-3 px-6 bg-purple-500 hover:bg-purple-600 text-white rounded-xl transition-colors duration-200"
                >
                  View Past Reflections
                </button>
                <button
                  onClick={() => setCurrentPage('dashboard')}
                  className="flex-1 py-3 px-6 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl transition-colors duration-200"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Main page ──────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1501597301489-8b75b675ba0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwcGVhY2VmdWwlMjBtZWRpdGF0aW9uJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzA0NTY3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)' }}
      />
      <div className="absolute inset-0 bg-white/85 backdrop-blur-sm" />

      <div className="relative z-10 min-h-screen flex items-start justify-center px-6 py-20">
        <div className="max-w-3xl w-full">

          {/* Back button */}
          <button
            onClick={() => setCurrentPage('dashboard')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-3xl text-slate-800">Daily Reflection</h2>
              <p className="text-sm text-slate-500">A private space for your thoughts</p>
            </div>
          </div>

          {/* Tab switcher */}
          <div className="flex gap-2 mb-6 bg-white/80 backdrop-blur-sm rounded-2xl p-1.5 shadow-sm border border-slate-100">
            <button
              onClick={() => setActiveTab('write')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === 'write'
                  ? 'bg-purple-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-800 hover:bg-white/60'
              }`}
            >
              <PenLine className="w-4 h-4" />
              Write Today
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === 'past'
                  ? 'bg-purple-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-800 hover:bg-white/60'
              }`}
            >
              <Clock className="w-4 h-4" />
              Past Reflections
              {reflections.length > 0 && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                  activeTab === 'past' ? 'bg-white/25 text-white' : 'bg-purple-100 text-purple-600'
                }`}>
                  {reflections.length}
                </span>
              )}
            </button>
          </div>

          {/* ── Write Tab ── */}
          {activeTab === 'write' && (
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-lg border border-slate-200">
              <div className="mb-6">
                <label className="block text-slate-700 mb-3">
                  How are you feeling today? What's on your mind?
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write freely here... Your thoughts are private and safe."
                  className="w-full h-64 p-4 rounded-xl border-2 border-slate-200 focus:border-purple-300 focus:outline-none resize-none bg-white"
                />
                <p className="text-xs text-slate-500 mt-2">{content.length} characters</p>
              </div>

              <div className="bg-purple-50 rounded-xl p-4 mb-6">
                <p className="text-sm text-slate-600">
                  💡 This is a judgment-free space. Write whatever feels right. Your reflections help
                  you track patterns and understand yourself better.
                </p>
              </div>

              <button
                onClick={handleSubmit}
                disabled={content.trim().length < 10}
                className="w-full py-4 px-6 bg-purple-500 hover:bg-purple-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl transition-colors duration-200"
              >
                Save Reflection
              </button>
            </div>
          )}

          {/* ── Past Reflections Tab ── */}
          {activeTab === 'past' && (
            <div>
              {reflections.length === 0 ? (
                <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-10 shadow-lg border border-slate-200 text-center">
                  <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-purple-300" />
                  </div>
                  <h3 className="text-xl text-slate-700 mb-2">No reflections yet</h3>
                  <p className="text-slate-500 mb-6 max-w-sm mx-auto">
                    Your reflections will appear here once you start writing. Each entry is saved privately for you.
                  </p>
                  <button
                    onClick={() => setActiveTab('write')}
                    className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-xl transition-colors duration-200"
                  >
                    Write Your First Reflection
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {reflections.map((r) => {
                    const cfg = sentimentConfig[r.sentiment] || sentimentConfig.neutral;
                    const isExpanded = expandedId === r.id;
                    const preview = r.content.length > 140 ? r.content.slice(0, 140) + '…' : r.content;

                    return (
                      <div
                        key={r.id}
                        className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-slate-100 hover:border-purple-100 transition-all duration-200"
                      >
                        {/* Date row */}
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="text-sm font-medium text-slate-700">{formatDate(r.timestamp)}</p>
                            <p className="text-xs text-slate-400">{formatTime(r.timestamp)}</p>
                          </div>
                          <span className={`text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5 ${cfg.color}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                            {cfg.label}
                          </span>
                        </div>

                        {/* Content */}
                        <p className="text-slate-600 leading-relaxed text-sm whitespace-pre-wrap">
                          {isExpanded ? r.content : preview}
                        </p>

                        {r.content.length > 140 && (
                          <button
                            onClick={() => setExpandedId(isExpanded ? null : r.id)}
                            className="mt-2 text-xs text-purple-500 hover:text-purple-700 font-medium transition-colors"
                          >
                            {isExpanded ? 'Show less ↑' : 'Read more ↓'}
                          </button>
                        )}
                      </div>
                    );
                  })}

                  {/* Write again nudge */}
                  <div className="pt-2 text-center pb-6">
                    <button
                      onClick={() => setActiveTab('write')}
                      className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-xl text-sm font-medium transition-colors duration-200"
                    >
                      + Write Today's Reflection
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
