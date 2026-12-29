import { SafetyBar } from "@/app/components/SafetyBar";
import { useApp } from "@/app/contexts/AppContext";
import { 
  Brain, 
  TrendingUp, 
  BookOpen, 
  Wind, 
  Heart, 
  Award,
  Activity,
  Sparkles,
  ChevronRight
} from "lucide-react";

export function Dashboard() {
  const { setCurrentPage, streakDays, assessmentResults, badges } = useApp();
  const userName = "Friend";
  const currentHour = new Date().getHours();
  
  const getGreeting = () => {
    if (currentHour < 12) return "Good morning";
    if (currentHour < 17) return "Good afternoon";
    return "Good evening";
  };

  const earnedBadgesCount = badges.filter(b => b.earned).length;

  // Option cards configuration
  const optionCards = [
    {
      id: 'assessments',
      title: 'Mental Health Assessments',
      description: 'Check in with yourself through guided assessments',
      icon: Brain,
      color: 'from-teal-400 to-emerald-400',
      bgColor: 'bg-teal-50',
      iconColor: 'text-teal-600',
      subOptions: [
        { name: 'PHQ-6 Mood Check', available: true },
        { name: 'Stress Screening', available: true },
        { name: 'Anxiety Check', available: true }
      ]
    },
    {
      id: 'mood-trends',
      title: 'Mood Trends',
      description: 'View your emotional patterns over time',
      icon: TrendingUp,
      color: 'from-blue-400 to-cyan-400',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      subOptions: null
    },
    {
      id: 'reflection',
      title: 'Daily Reflection',
      description: 'A private space for your thoughts and feelings',
      icon: BookOpen,
      color: 'from-purple-400 to-pink-400',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      subOptions: null
    },
    {
      id: 'breathing',
      title: 'Breathing & Calm Exercises',
      description: 'Guided practices to center yourself',
      icon: Wind,
      color: 'from-cyan-400 to-teal-400',
      bgColor: 'bg-cyan-50',
      iconColor: 'text-cyan-600',
      subOptions: null
    },
    {
      id: 'resources',
      title: 'Wellness Resources',
      description: 'Articles, tips, and guidance for your wellbeing',
      icon: Heart,
      color: 'from-rose-400 to-pink-400',
      bgColor: 'bg-rose-50',
      iconColor: 'text-rose-600',
      subOptions: null
    },
    {
      id: 'streaks',
      title: 'Check-In Streaks & Badges',
      description: 'Your journey and milestones',
      icon: Award,
      color: 'from-amber-400 to-orange-400',
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600',
      subOptions: null
    }
  ];

  const handleCardClick = (cardId: string, subOption?: string) => {
    if (subOption) {
      // Handle assessment sub-options
      if (subOption === 'PHQ-6 Mood Check') {
        setCurrentPage('phq6');
      } else if (subOption === 'Stress Screening') {
        setCurrentPage('stress');
      } else if (subOption === 'Anxiety Check') {
        setCurrentPage('anxiety');
      }
    } else {
      // Handle main options
      const pageMap: Record<string, string> = {
        'mood-trends': 'mood-trends',
        'reflection': 'reflection',
        'breathing': 'breathing',
        'resources': 'resources',
        'streaks': 'streaks'
      };
      
      const page = pageMap[cardId];
      if (page) {
        setCurrentPage(page);
      }
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1501597301489-8b75b675ba0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwcGVhY2VmdWwlMjBtZWRpdGF0aW9uJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzA0NTY3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
        }}
      />
      {/* Soft Overlay for Readability */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />
      
      <SafetyBar />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 pt-24">
        {/* Welcome Header */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-teal-500" />
            <span className="text-sm text-slate-600">{getGreeting()}</span>
          </div>
          <h1 className="text-4xl text-slate-700 mb-3">
            Welcome back, {userName}
          </h1>
          <p className="text-lg text-slate-600">
            Choose what feels right for you today
          </p>
        </div>

        {/* Option Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {optionCards.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => !card.subOptions && handleCardClick(card.id)}
                className={`group bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-200 hover:border-teal-300 hover:scale-[1.02] ${!card.subOptions ? 'cursor-pointer' : ''}`}
              >
                {/* Icon and Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`${card.bgColor} p-3 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className={`w-6 h-6 ${card.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg text-slate-800 mb-1 group-hover:text-teal-700 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                {/* Sub-options for Mental Health Assessments */}
                {card.subOptions ? (
                  <div className="mt-4 space-y-2">
                    {card.subOptions.map((subOption) => (
                      <button
                        key={subOption.name}
                        onClick={() => handleCardClick(card.id, subOption.name)}
                        className="w-full flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-teal-50 transition-all duration-200 group/sub hover:scale-[1.02] hover:shadow-sm"
                      >
                        <span className="text-sm text-slate-700 group-hover/sub:text-teal-700">
                          {subOption.name}
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover/sub:text-teal-600 transition-all group-hover/sub:translate-x-1" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gradient-to-r from-teal-50 to-emerald-50 group-hover:from-teal-100 group-hover:to-emerald-100 transition-all duration-200">
                    <span className="text-sm text-teal-700">
                      Get Started
                    </span>
                    <ChevronRight className="w-4 h-4 text-teal-600 transition-all group-hover:translate-x-1" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Stats Bar */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <button 
              onClick={() => handleCardClick('streaks')}
              className="flex items-center gap-3 hover:scale-105 transition-transform duration-200"
            >
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
                <Activity className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <p className="text-2xl text-slate-800">{streakDays}</p>
                <p className="text-xs text-slate-500">Day Streak</p>
              </div>
            </button>
            <div className="h-8 w-px bg-slate-200 hidden sm:block" />
            <button 
              onClick={() => handleCardClick('mood-trends')}
              className="flex items-center gap-3 hover:scale-105 transition-transform duration-200"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl text-slate-800">{assessmentResults.length}</p>
                <p className="text-xs text-slate-500">Check-Ins</p>
              </div>
            </button>
            <div className="h-8 w-px bg-slate-200 hidden sm:block" />
            <button 
              onClick={() => handleCardClick('streaks')}
              className="flex items-center gap-3 hover:scale-105 transition-transform duration-200"
            >
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <Award className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl text-slate-800">{earnedBadgesCount}</p>
                <p className="text-xs text-slate-500">Badges Earned</p>
              </div>
            </button>
          </div>
        </div>

        {/* Bottom Encouragement */}
        <div className="text-center">
          <p className="text-sm text-slate-500">
            Remember: There's no pressure. Take what feels helpful today. 🌿
          </p>
        </div>
      </div>
    </div>
  );
}
