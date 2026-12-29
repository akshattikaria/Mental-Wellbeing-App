import { useState } from 'react';
import { useApp } from '@/app/contexts/AppContext';
import { ArrowLeft } from 'lucide-react';

const questions = [
  "How often have you felt stressed or overwhelmed?",
  "How often have you felt unable to control important things in your life?",
  "How often have you felt confident about handling personal problems?",
  "How often have you felt things were going your way?",
  "How often have you felt difficulties piling up so high you couldn't overcome them?"
];

const options = [
  { label: "Never", value: 0 },
  { label: "Rarely", value: 1 },
  { label: "Sometimes", value: 2 },
  { label: "Often", value: 3 },
  { label: "Very Often", value: 4 }
];

export function StressAssessment() {
  const { setCurrentPage, addAssessmentResult, updateRiskLevel } = useApp();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const totalScore = newAnswers.reduce((sum, val) => sum + val, 0);
      
      let riskLevel: 'low' | 'moderate' | 'high' = 'low';
      if (totalScore >= 14) {
        riskLevel = 'high';
      } else if (totalScore >= 8) {
        riskLevel = 'moderate';
      }

      addAssessmentResult({
        id: Date.now().toString(),
        type: 'stress',
        score: totalScore,
        riskLevel,
        timestamp: new Date(),
        answers: newAnswers
      });

      updateRiskLevel(riskLevel);
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
    } else {
      setCurrentPage('dashboard');
    }
  };

  const getTotalScore = () => answers.reduce((sum, val) => sum + val, 0);

  if (showResult) {
    const score = getTotalScore();
    let message = '';
    let suggestions: string[] = [];

    if (score < 8) {
      message = "Your stress levels appear manageable. Keep up your healthy coping practices.";
      suggestions = [
        "Continue practicing stress management techniques",
        "Maintain your current self-care routine",
        "Stay connected with supportive people"
      ];
    } else if (score < 14) {
      message = "You may be experiencing elevated stress. Consider focusing on stress management.";
      suggestions = [
        "Try daily breathing exercises",
        "Schedule regular breaks and downtime",
        "Consider talking to someone you trust",
        "Explore stress management resources"
      ];
    } else {
      message = "Your stress levels appear quite high. Professional support could be beneficial.";
      suggestions = [
        "Consider speaking with a mental health professional",
        "Practice grounding exercises daily",
        "Reach out to supportive people in your life",
        "Review our wellness resources for immediate coping strategies"
      ];
    }

    return (
      <div className="min-h-screen relative">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1501597301489-8b75b675ba0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwcGVhY2VmdWwlMjBtZWRpdGF0aW9uJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzA0NTY3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
          }}
        />
        <div className="absolute inset-0 bg-white/85 backdrop-blur-sm" />

        <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
          <div className="max-w-2xl w-full">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-slate-200">
              <h2 className="text-3xl text-slate-800 mb-4 text-center">
                Screening Complete
              </h2>
              
              <div className="text-center mb-8">
                <p className="text-lg text-slate-600 mb-6">
                  {message}
                </p>
                
                <div className="bg-teal-50 rounded-2xl p-6 mb-6">
                  <h3 className="text-lg text-slate-800 mb-4">Suggested Next Steps:</h3>
                  <ul className="space-y-3 text-left">
                    {suggestions.map((suggestion, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-teal-600 mt-1">•</span>
                        <span className="text-slate-700">{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-slate-500 mb-6">
                  This platform does not provide medical diagnosis or treatment. 
                  It supports early mental health awareness and guides users toward licensed professionals when needed.
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setCurrentPage('dashboard')}
                  className="flex-1 py-3 px-6 bg-teal-500 hover:bg-teal-600 text-white rounded-xl transition-colors duration-200"
                >
                  Back to Dashboard
                </button>
                <button
                  onClick={() => setCurrentPage('breathing')}
                  className="flex-1 py-3 px-6 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl transition-colors duration-200"
                >
                  Try Breathing Exercise
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen relative">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1501597301489-8b75b675ba0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwcGVhY2VmdWwlMjBtZWRpdGF0aW9uJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzA0NTY3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
        }}
      />
      <div className="absolute inset-0 bg-white/85 backdrop-blur-sm" />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl w-full">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-600">Question {currentQuestion + 1} of {questions.length}</span>
              <span className="text-sm text-slate-600">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-teal-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-slate-200">
            <h2 className="text-2xl md:text-3xl text-slate-800 mb-2">
              Stress Screening
            </h2>
            <p className="text-sm text-slate-500 mb-8">
              In the past month:
            </p>

            <h3 className="text-xl md:text-2xl text-slate-700 mb-8">
              {questions[currentQuestion]}
            </h3>

            <div className="space-y-3 mb-8">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className="w-full p-4 text-left rounded-xl bg-slate-50 hover:bg-teal-50 border-2 border-transparent hover:border-teal-300 transition-all duration-200"
                >
                  <span className="text-slate-700">{option.label}</span>
                </button>
              ))}
            </div>

            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{currentQuestion === 0 ? 'Back to Dashboard' : 'Previous Question'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
