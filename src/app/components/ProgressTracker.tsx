import { Award, Flame, Star } from "lucide-react";

export function ProgressTracker() {
  const currentStreak = 5;
  const totalCheckIns = 12;
  const badges = [
    { id: "early-bird", name: "Early Bird", icon: "🌅", earned: true },
    { id: "week-warrior", name: "Week Warrior", icon: "⭐", earned: true },
    { id: "mindful-master", name: "Mindful", icon: "🧘", earned: false },
  ];

  return (
    <div className="bg-gradient-to-br from-emerald-50/60 to-teal-50/40 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-emerald-100/50">
      <h3 className="text-xl mb-6 text-slate-700">Your Journey</h3>
      
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Current Streak */}
        <div className="bg-white/60 rounded-2xl p-4 text-center">
          <Flame className="w-8 h-8 text-orange-500 mx-auto mb-2" />
          <p className="text-2xl text-slate-700 mb-1">{currentStreak}</p>
          <p className="text-xs text-slate-600">Day Streak</p>
        </div>
        
        {/* Total Check-ins */}
        <div className="bg-white/60 rounded-2xl p-4 text-center">
          <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <p className="text-2xl text-slate-700 mb-1">{totalCheckIns}</p>
          <p className="text-xs text-slate-600">Check-ins</p>
        </div>
        
        {/* Achievements */}
        <div className="bg-white/60 rounded-2xl p-4 text-center">
          <Award className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
          <p className="text-2xl text-slate-700 mb-1">
            {badges.filter(b => b.earned).length}
          </p>
          <p className="text-xs text-slate-600">Badges</p>
        </div>
      </div>

      {/* Badges Section */}
      <div>
        <p className="text-sm text-slate-600 mb-3">Your Badges</p>
        <div className="flex gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`
                flex-1 bg-white/60 rounded-xl p-3 text-center transition-all duration-300
                ${badge.earned 
                  ? 'opacity-100 shadow-sm' 
                  : 'opacity-40 grayscale'
                }
              `}
            >
              <div className="text-2xl mb-1">{badge.icon}</div>
              <p className="text-xs text-slate-600">{badge.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Progress message */}
      <div className="mt-4 bg-white/50 rounded-xl p-3 text-center">
        <p className="text-sm text-emerald-600">
          Keep going! You're building a beautiful habit 🌱
        </p>
      </div>
    </div>
  );
}
