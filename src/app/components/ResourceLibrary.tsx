import { BookOpen, Moon, Focus, Heart } from "lucide-react";

interface Resource {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

const resources: Resource[] = [
  {
    id: "sleep",
    title: "Better Sleep",
    description: "Simple tips for restful nights",
    icon: <Moon className="w-6 h-6" />,
    color: "text-indigo-500",
    bgColor: "from-indigo-100/60 to-indigo-50/40",
  },
  {
    id: "focus",
    title: "Finding Focus",
    description: "Gentle ways to stay present",
    icon: <Focus className="w-6 h-6" />,
    color: "text-emerald-500",
    bgColor: "from-emerald-100/60 to-emerald-50/40",
  },
  {
    id: "stress",
    title: "Managing Stress",
    description: "Easy techniques that help",
    icon: <Heart className="w-6 h-6" />,
    color: "text-rose-500",
    bgColor: "from-rose-100/60 to-rose-50/40",
  },
  {
    id: "habits",
    title: "Building Habits",
    description: "Small steps, big changes",
    icon: <BookOpen className="w-6 h-6" />,
    color: "text-amber-500",
    bgColor: "from-amber-100/60 to-amber-50/40",
  },
];

export function ResourceLibrary() {
  return (
    <div className="bg-white/40 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-slate-100/50">
      <h3 className="text-xl mb-4 text-slate-700">Wellness Resources</h3>
      <p className="text-sm text-slate-600 mb-6">Quick reads to support your journey</p>
      
      <div className="grid grid-cols-2 gap-4">
        {resources.map((resource) => (
          <button
            key={resource.id}
            className={`
              group bg-gradient-to-br ${resource.bgColor} rounded-2xl p-5 
              text-left transition-all duration-300 hover:shadow-md hover:scale-105
              border border-white/50
            `}
          >
            <div className={`${resource.color} mb-3`}>
              {resource.icon}
            </div>
            <h4 className="text-slate-700 mb-1">{resource.title}</h4>
            <p className="text-xs text-slate-600">{resource.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
