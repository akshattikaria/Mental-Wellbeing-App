import { useState } from "react";
import { Sparkles } from "lucide-react";

const prompts = [
  "What made you smile today?",
  "What are you grateful for right now?",
  "What's one small thing that went well today?",
  "How did you take care of yourself today?",
  "What's something you're looking forward to?",
];

export function JournalPrompt() {
  const [currentPrompt] = useState(prompts[Math.floor(Math.random() * prompts.length)]);
  const [journalEntry, setJournalEntry] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (journalEntry.trim()) {
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        setJournalEntry("");
      }, 2000);
    }
  };

  return (
    <div className="bg-gradient-to-br from-peach-50/60 to-amber-50/40 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-peach-100/50">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-amber-500" />
        <h3 className="text-xl text-slate-700">Daily Reflection</h3>
      </div>
      
      <p className="text-slate-600 mb-4 italic">"{currentPrompt}"</p>
      
      <textarea
        value={journalEntry}
        onChange={(e) => setJournalEntry(e.target.value)}
        placeholder="Write your thoughts here... (optional)"
        className="w-full h-32 p-4 rounded-2xl bg-white/70 border border-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-300/50 resize-none text-slate-700 placeholder:text-slate-400"
      />
      
      <div className="flex justify-between items-center mt-4">
        <span className="text-xs text-slate-500">
          {journalEntry.length > 0 ? `${journalEntry.length} characters` : "No pressure, just thoughts"}
        </span>
        <button
          onClick={handleSave}
          disabled={!journalEntry.trim()}
          className={`
            px-6 py-2 rounded-full transition-all duration-300
            ${journalEntry.trim() 
              ? 'bg-gradient-to-r from-amber-400 to-peach-400 text-white shadow-md hover:shadow-lg hover:scale-105' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }
          `}
        >
          {saved ? "Saved ✓" : "Save Thought"}
        </button>
      </div>
    </div>
  );
}
