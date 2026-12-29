import { useState, useEffect } from "react";

export function BreatheExercise() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [count, setCount] = useState(4);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev > 1) return prev - 1;
        
        // Switch to next phase
        if (phase === "inhale") {
          setPhase("hold");
          return 4;
        } else if (phase === "hold") {
          setPhase("exhale");
          return 4;
        } else {
          setPhase("inhale");
          return 4;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, phase]);

  const toggleExercise = () => {
    setIsActive(!isActive);
    if (!isActive) {
      setPhase("inhale");
      setCount(4);
    }
  };

  const getPhaseText = () => {
    switch (phase) {
      case "inhale":
        return "Breathe in...";
      case "hold":
        return "Hold...";
      case "exhale":
        return "Breathe out...";
    }
  };

  const getCircleScale = () => {
    if (!isActive) return "scale-50";
    switch (phase) {
      case "inhale":
        return "scale-100";
      case "hold":
        return "scale-100";
      case "exhale":
        return "scale-50";
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50/60 to-cyan-50/40 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-blue-100/50">
      <h3 className="text-xl mb-6 text-slate-700 text-center">Take a Moment to Breathe</h3>
      
      <div className="flex flex-col items-center justify-center gap-6">
        {/* Breathing circle animation */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          <div 
            className={`
              absolute w-full h-full rounded-full bg-gradient-to-br from-blue-300/40 to-cyan-300/30 
              transition-all duration-4000 ease-in-out shadow-lg
              ${getCircleScale()}
            `}
          />
          <div 
            className={`
              absolute w-32 h-32 rounded-full bg-gradient-to-br from-blue-400/50 to-cyan-400/40 
              transition-all duration-4000 ease-in-out
              ${isActive ? 'scale-100' : 'scale-75'}
            `}
          />
          <div className="relative z-10 text-center">
            {isActive && (
              <>
                <p className="text-3xl text-slate-700 mb-1">{count}</p>
                <p className="text-sm text-slate-600">{getPhaseText()}</p>
              </>
            )}
            {!isActive && (
              <p className="text-sm text-slate-600">Ready when you are</p>
            )}
          </div>
        </div>

        <button
          onClick={toggleExercise}
          className="px-8 py-3 bg-gradient-to-r from-blue-400 to-cyan-400 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
        >
          {isActive ? "Pause" : "Start Breathing"}
        </button>
      </div>
    </div>
  );
}
