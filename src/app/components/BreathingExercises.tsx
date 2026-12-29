import { useState, useEffect } from 'react';
import { useApp } from '@/app/contexts/AppContext';
import { ArrowLeft, Wind, Play, Pause } from 'lucide-react';

export function BreathingExercises() {
  const { setCurrentPage } = useApp();
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [count, setCount] = useState(4);
  const [selectedExercise, setSelectedExercise] = useState<'box' | '478' | 'calm'>('box');

  const exercises = {
    box: {
      name: 'Box Breathing',
      description: 'Equal breathing - 4 seconds each phase',
      inhale: 4,
      hold: 4,
      exhale: 4,
      holdAfter: 4
    },
    '478': {
      name: '4-7-8 Breathing',
      description: 'Calming technique for sleep and relaxation',
      inhale: 4,
      hold: 7,
      exhale: 8,
      holdAfter: 0
    },
    calm: {
      name: 'Calm Breathing',
      description: 'Simple and gentle breathing',
      inhale: 4,
      hold: 2,
      exhale: 6,
      holdAfter: 0
    }
  };

  useEffect(() => {
    if (!isActive) return;

    const currentExercise = exercises[selectedExercise];
    
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev > 1) return prev - 1;
        
        // Switch to next phase
        if (phase === 'inhale') {
          setPhase('hold');
          return currentExercise.hold;
        } else if (phase === 'hold') {
          setPhase('exhale');
          return currentExercise.exhale;
        } else {
          if (currentExercise.holdAfter > 0) {
            // For box breathing, add hold after exhale
            setPhase('inhale');
            return currentExercise.holdAfter;
          }
          setPhase('inhale');
          return currentExercise.inhale;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, phase, selectedExercise]);

  const toggleExercise = () => {
    if (!isActive) {
      setPhase('inhale');
      setCount(exercises[selectedExercise].inhale);
    }
    setIsActive(!isActive);
  };

  const changeExercise = (type: 'box' | '478' | 'calm') => {
    setSelectedExercise(type);
    setIsActive(false);
    setPhase('inhale');
    setCount(exercises[type].inhale);
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale':
        return 'Breathe In';
      case 'hold':
        return 'Hold';
      case 'exhale':
        return 'Breathe Out';
    }
  };

  const getCircleScale = () => {
    if (!isActive) return 'scale-50';
    switch (phase) {
      case 'inhale':
        return 'scale-100';
      case 'hold':
        return 'scale-100';
      case 'exhale':
        return 'scale-50';
    }
  };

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
        <div className="max-w-4xl w-full">
          <button
            onClick={() => setCurrentPage('dashboard')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>

          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-slate-200">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
                <Wind className="w-6 h-6 text-cyan-600" />
              </div>
              <div>
                <h2 className="text-3xl text-slate-800">
                  Breathing & Calm Exercises
                </h2>
                <p className="text-sm text-slate-500">
                  Take a moment to center yourself
                </p>
              </div>
            </div>

            {/* Exercise Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {Object.entries(exercises).map(([key, exercise]) => (
                <button
                  key={key}
                  onClick={() => changeExercise(key as 'box' | '478' | 'calm')}
                  className={`p-4 rounded-xl text-left transition-all duration-200 ${
                    selectedExercise === key
                      ? 'bg-cyan-100 border-2 border-cyan-400'
                      : 'bg-slate-50 border-2 border-transparent hover:border-slate-300'
                  }`}
                >
                  <h4 className="text-lg text-slate-800 mb-1">{exercise.name}</h4>
                  <p className="text-xs text-slate-600">{exercise.description}</p>
                </button>
              ))}
            </div>

            {/* Breathing Animation */}
            <div className="flex flex-col items-center justify-center gap-8 py-8">
              <div className="relative w-64 h-64 flex items-center justify-center">
                <div 
                  className={`
                    absolute w-full h-full rounded-full bg-gradient-to-br from-cyan-300/40 to-teal-300/30 
                    transition-all duration-[4000ms] ease-in-out shadow-xl
                    ${getCircleScale()}
                  `}
                />
                <div 
                  className={`
                    absolute w-40 h-40 rounded-full bg-gradient-to-br from-cyan-400/50 to-teal-400/40 
                    transition-all duration-[4000ms] ease-in-out
                    ${isActive ? 'scale-100' : 'scale-75'}
                  `}
                />
                <div className="relative z-10 text-center">
                  {isActive ? (
                    <>
                      <p className="text-5xl text-slate-700 mb-2">{count}</p>
                      <p className="text-lg text-slate-600">{getPhaseText()}</p>
                    </>
                  ) : (
                    <>
                      <Play className="w-12 h-12 text-cyan-600 mx-auto mb-2" />
                      <p className="text-sm text-slate-600">Ready to begin</p>
                    </>
                  )}
                </div>
              </div>

              <button
                onClick={toggleExercise}
                className="flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                {isActive ? (
                  <>
                    <Pause className="w-5 h-5" />
                    <span className="text-lg">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    <span className="text-lg">Start Breathing</span>
                  </>
                )}
              </button>

              {/* Instructions */}
              <div className="bg-cyan-50 rounded-xl p-6 max-w-lg">
                <h4 className="text-slate-800 mb-3">How to practice:</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600">•</span>
                    <span>Find a comfortable seated or lying position</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600">•</span>
                    <span>Follow the visual guide and count</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600">•</span>
                    <span>Breathe naturally through your nose</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-600">•</span>
                    <span>Practice for 3-5 minutes or as long as feels comfortable</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
