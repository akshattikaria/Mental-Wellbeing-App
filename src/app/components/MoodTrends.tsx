import { useApp } from '@/app/contexts/AppContext';
import { TrendingUp, Calendar, ArrowLeft } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function MoodTrends() {
  const { setCurrentPage, assessmentResults, reflections, moodCheckIns } = useApp();

  const hasData = assessmentResults.length > 0 || reflections.length > 0 || moodCheckIns.length > 0;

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
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-10 h-10 text-blue-600" />
              </div>
              
              <h2 className="text-3xl text-slate-800 mb-4">
                No Mood Data Yet
              </h2>
              
              <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
                Complete a check-in or assessment to begin tracking your emotional trends.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setCurrentPage('phq6')}
                  className="px-8 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl transition-colors duration-200"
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

  // Prepare chart data from assessments
  const chartData = assessmentResults
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    .map((result) => ({
      date: new Date(result.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      score: result.score,
      type: result.type
    }));

  // Calculate average sentiment from reflections
  const sentimentCounts = reflections.reduce((acc, r) => {
    acc[r.sentiment] = (acc[r.sentiment] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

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
            Your Mood Trends
          </h1>
          <p className="text-slate-600">
            Tracking your emotional patterns over time
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <p className="text-2xl text-slate-800">{assessmentResults.length}</p>
                <p className="text-sm text-slate-500">Check-Ins</p>
              </div>
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl text-slate-800">{reflections.length}</p>
                <p className="text-sm text-slate-500">Reflections</p>
              </div>
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl text-slate-800">
                  {assessmentResults.length + reflections.length}
                </p>
                <p className="text-sm text-slate-500">Total Entries</p>
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}
        {chartData.length > 0 && (
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200 mb-8">
            <h3 className="text-xl text-slate-800 mb-6">Assessment Scores Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#14b8a6" 
                  strokeWidth={3}
                  dot={{ fill: '#14b8a6', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
            <p className="text-xs text-slate-500 mt-4">
              Lower scores indicate better wellbeing. These are tracking metrics, not diagnoses.
            </p>
          </div>
        )}

        {/* Reflection Sentiment */}
        {reflections.length > 0 && (
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
            <h3 className="text-xl text-slate-800 mb-6">Reflection Patterns</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <p className="text-3xl text-green-600 mb-1">{sentimentCounts.positive || 0}</p>
                <p className="text-sm text-slate-600">Positive</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-xl">
                <p className="text-3xl text-slate-600 mb-1">{sentimentCounts.neutral || 0}</p>
                <p className="text-sm text-slate-600">Neutral</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <p className="text-3xl text-blue-600 mb-1">{sentimentCounts.negative || 0}</p>
                <p className="text-sm text-slate-600">Reflective</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
