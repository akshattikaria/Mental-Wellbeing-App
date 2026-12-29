import { useApp } from '@/app/contexts/AppContext';
import { ArrowLeft, Award, Calendar, TrendingUp, Star } from 'lucide-react';

export function StreaksAndBadges() {
  const { setCurrentPage, streakDays, badges, assessmentResults, reflections, moodCheckIns } = useApp();

  const totalActions = assessmentResults.length + reflections.length + moodCheckIns.length;
  const hasData = totalActions > 0;
  const earnedBadges = badges.filter(b => b.earned);

  if (!hasData) {
    return (
      <div className="min-h-screen relative">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1501597301489-8b75b675ba0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwcGVhY2VmdWwlMjBtZWRpdGF0aW9uJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzA0NTY3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
          }}
        />
        <div className="absolute inset-0 bg-white/85 backdrop-blur-sm" />

        <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
          <div className="max-w-2xl w-full">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-slate-200 text-center">
              <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10 text-amber-600" />
              </div>
              
              <h2 className="text-3xl text-slate-800 mb-4">
                Your Journey Awaits
              </h2>
              
              <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
                Complete your first check-in, reflection, or assessment to start earning badges and building your streak!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setCurrentPage('phq6')}
                  className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl transition-colors duration-200"
                >
                  Start First Check-In
                </button>
                <button
                  onClick={() => setCurrentPage('dashboard')}
                  className="px-8 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1501597301489-8b75b675ba0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwcGVhY2VmdWwlMjBtZWRpdGF0aW9uJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzA0NTY3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
        }}
      />
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => setCurrentPage('dashboard')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          
          <h1 className="text-4xl text-slate-800 mb-2">
            Check-In Streaks & Badges
          </h1>
          <p className="text-slate-600">
            Your journey and milestones
          </p>
        </div>

        {/* Streak Card */}
        <div className="bg-gradient-to-br from-amber-400 to-orange-400 rounded-3xl p-8 md:p-12 shadow-lg mb-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
                <Calendar className="w-8 h-8" />
                <h2 className="text-3xl">Current Streak</h2>
              </div>
              <p className="text-7xl font-bold mb-2">{streakDays}</p>
              <p className="text-xl opacity-90">day{streakDays !== 1 ? 's' : ''} in a row</p>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                <p className="text-3xl font-bold">{totalActions}</p>
                <p className="text-sm opacity-90">Total Actions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Earned Badges */}
        {earnedBadges.length > 0 && (
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200 mb-8">
            <h2 className="text-2xl text-slate-800 mb-6 flex items-center gap-3">
              <Star className="w-6 h-6 text-amber-500" />
              Earned Badges ({earnedBadges.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {earnedBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl p-6 text-center"
                >
                  <div className="w-16 h-16 bg-amber-400 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg text-slate-800 mb-1">{badge.name}</h3>
                  <p className="text-sm text-slate-600 mb-2">{badge.description}</p>
                  {badge.earnedDate && (
                    <p className="text-xs text-amber-600">
                      Earned {new Date(badge.earnedDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Locked Badges */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
          <h2 className="text-2xl text-slate-800 mb-6">
            Badges to Unlock
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {badges
              .filter(b => !b.earned)
              .map((badge) => (
                <div
                  key={badge.id}
                  className="bg-slate-50 border-2 border-slate-200 rounded-xl p-6 text-center opacity-60"
                >
                  <div className="w-16 h-16 bg-slate-300 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Award className="w-8 h-8 text-slate-500" />
                  </div>
                  <h3 className="text-lg text-slate-700 mb-1">{badge.name}</h3>
                  <p className="text-sm text-slate-600">{badge.description}</p>
                </div>
              ))}
          </div>
        </div>

        {/* Motivation */}
        <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-6 mt-8 text-center">
          <p className="text-slate-700">
            Keep going! Every check-in, reflection, and moment of self-care counts. 🌱
          </p>
        </div>
      </div>
    </div>
  );
}
