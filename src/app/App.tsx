import { useEffect } from "react";
import { AppProvider, useApp } from "@/app/contexts/AppContext";
import { Dashboard } from "@/app/components/Dashboard";
import { PHQ6Assessment } from "@/app/components/PHQ6Assessment";
import { StressAssessment } from "@/app/components/StressAssessment";
import { AnxietyAssessment } from "@/app/components/AnxietyAssessment";
import { MoodTrends } from "@/app/components/MoodTrends";
import { DailyReflection } from "@/app/components/DailyReflection";
import { BreathingExercises } from "@/app/components/BreathingExercises";
import { WellnessResources } from "@/app/components/WellnessResources";
import { StreaksAndBadges } from "@/app/components/StreaksAndBadges";
import { LoginRegister } from "@/app/components/LoginRegister";
import { NovaChat } from "@/app/components/NovaChat";
import { CrisisSupport } from "@/app/components/CrisisSupport";

function AppContent() {
  const { currentPage, setCurrentPage, isLoggedIn, setIsLoggedIn, triggerCrisisMode } = useApp();

  // Check if user is already logged in (returning user)
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setIsLoggedIn(true);
      // Redirect returning users directly to dashboard
      if (currentPage === 'landing') {
        setCurrentPage('dashboard');
      }
    }
  }, []);

  // Login/Register page
  if (currentPage === 'login') {
    return (
      <>
        <LoginRegister />
        <NovaChat />
        <CrisisSupport />
      </>
    );
  }

  // Protected pages - require login
  if (isLoggedIn) {
    if (currentPage === 'dashboard') {
      return (
        <>
          <Dashboard />
          <NovaChat />
          <CrisisSupport />
        </>
      );
    }

    if (currentPage === 'phq6') {
      return (
        <>
          <PHQ6Assessment />
          <NovaChat />
          <CrisisSupport />
        </>
      );
    }

    if (currentPage === 'stress') {
      return (
        <>
          <StressAssessment />
          <NovaChat />
          <CrisisSupport />
        </>
      );
    }

    if (currentPage === 'anxiety') {
      return (
        <>
          <AnxietyAssessment />
          <NovaChat />
          <CrisisSupport />
        </>
      );
    }

    if (currentPage === 'mood-trends') {
      return (
        <>
          <MoodTrends />
          <NovaChat />
          <CrisisSupport />
        </>
      );
    }

    if (currentPage === 'reflection') {
      return (
        <>
          <DailyReflection />
          <NovaChat />
          <CrisisSupport />
        </>
      );
    }

    if (currentPage === 'breathing') {
      return (
        <>
          <BreathingExercises />
          <NovaChat />
          <CrisisSupport />
        </>
      );
    }

    if (currentPage === 'resources') {
      return (
        <>
          <WellnessResources />
          <NovaChat />
          <CrisisSupport />
        </>
      );
    }

    if (currentPage === 'streaks') {
      return (
        <>
          <StreaksAndBadges />
          <NovaChat />
          <CrisisSupport />
        </>
      );
    }
  }

  // PHQ6 can be accessed before login (initial assessment)
  if (currentPage === 'phq6') {
    return (
      <>
        <PHQ6Assessment />
        <NovaChat />
        <CrisisSupport />
      </>
    );
  }

  // Landing Page
  return (
    <div className="min-h-screen w-full flex flex-col relative overflow-hidden">
      
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1470&q=80')",
        }}
      />

      {/* Semi-transparent overlay (FIXED) */}
      <div className="absolute inset-0 bg-white/50" />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        <div className="max-w-2xl w-full mx-auto px-6 py-12 flex flex-col items-center text-center gap-6">
          
          {/* Heading */}
          <h1 className="text-5xl font-bold text-teal-700">
            How are you feeling today?
          </h1>

          {/* Description */}
          <p className="text-lg font-medium text-slate-800">
            This is a private space to check in with yourself.  
            There are no right or wrong answers.
          </p>

          {/* Button */}
          <button
            onClick={() => setCurrentPage('phq6')}
            className="px-12 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-100"
          >
            <span className="text-lg font-semibold">Start Check-In</span>
          </button>

          {/* Preview Crisis Support button */}
          <button
            onClick={triggerCrisisMode}
            className="px-6 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105"
          >
            💛 Preview Crisis Support Mode
          </button>

          {/* Footer note */}
          <p className="mt-6 text-sm text-slate-600 max-w-md">
            Take your time. This space is here whenever you need it.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 py-5 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-center">
          <p className="text-slate-700 text-lg font-medium">
            Welcome. Your space for peace
          </p>
        </div>
      </div>

      {/* NOVA Chat - available on all pages */}
      <NovaChat />
      {/* Crisis Support overlay */}
      <CrisisSupport />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}