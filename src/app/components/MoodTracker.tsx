import { useState } from "react";
import { Cloud, CloudRain, Sun, CloudDrizzle, CloudSnow } from "lucide-react";

interface MoodOption {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

const moods: MoodOption[] = [
  {
    id: "great",
    label: "Wonderful",
    icon: <Sun className="w-8 h-8" />,
    color: "text-amber-500",
    bgColor: "bg-amber-100/80",
  },
  {
    id: "good",
    label: "Good",
    icon: <Cloud className="w-8 h-8" />,
    color: "text-sky-400",
    bgColor: "bg-sky-100/80",
  },
  {
    id: "okay",
    label: "Okay",
    icon: <CloudDrizzle className="w-8 h-8" />,
    color: "text-slate-400",
    bgColor: "bg-slate-100/80",
  },
  {
    id: "low",
    label: "Low",
    icon: <CloudRain className="w-8 h-8" />,
    color: "text-blue-500",
    bgColor: "bg-blue-100/80",
  },
  {
    id: "difficult",
    label: "Difficult",
    icon: <CloudSnow className="w-8 h-8" />,
    color: "text-indigo-400",
    bgColor: "bg-indigo-100/80",
  },
];

export function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-emerald-100/50">
      <h3 className="text-xl mb-4 text-slate-700">How's your weather today?</h3>
      
      <div className="grid grid-cols-5 gap-3">
        {moods.map((mood) => (
          <button
            key={mood.id}
            onClick={() => setSelectedMood(mood.id)}
            className={`
              flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-300
              ${selectedMood === mood.id 
                ? `${mood.bgColor} shadow-md scale-105 ring-2 ring-offset-2 ring-${mood.color.split('-')[1]}-300` 
                : 'bg-white/50 hover:bg-white/80 hover:shadow-sm hover:scale-102'
              }
            `}
          >
            <div className={mood.color}>{mood.icon}</div>
            <span className="text-xs text-slate-600">{mood.label}</span>
          </button>
        ))}
      </div>
      
      {selectedMood && (
        <p className="mt-4 text-sm text-emerald-600 text-center animate-fade-in">
          Thanks for checking in today ✨
        </p>
      )}
    </div>
  );
}
