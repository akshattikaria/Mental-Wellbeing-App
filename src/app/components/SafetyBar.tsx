import { Phone, X, LogOut } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/app/contexts/AppContext";

export function SafetyBar() {
  const { isLoggedIn, logout } = useApp();
  const [showHelpInfo, setShowHelpInfo] = useState(false);

  const handleQuickExit = () => {
    // Redirect to a neutral site
    window.location.href = "https://www.google.com";
  };

  return (
    <>
      {/* Top safety bar - subtle and non-intrusive */}
      <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="text-sm text-slate-600">Digital Sanctuary</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowHelpInfo(!showHelpInfo)}
              className="flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Need Support?</span>
            </button>
            
            {isLoggedIn && (
              <button
                onClick={logout}
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-800 transition-colors"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            )}
            
            <button
              onClick={handleQuickExit}
              className="flex items-center gap-2 px-4 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-full text-sm text-slate-600 transition-all"
              title="Quick exit to Google"
            >
              <X className="w-4 h-4" />
              <span>Quick Exit</span>
            </button>
          </div>
        </div>
      </div>

      {/* Help information panel */}
      {showHelpInfo && (
        <div className="fixed top-16 right-6 bg-white rounded-2xl shadow-xl border border-slate-200 p-6 z-50 max-w-sm animate-fade-in">
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-lg text-slate-700">Support Resources</h4>
            <button
              onClick={() => setShowHelpInfo(false)}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="bg-emerald-50 rounded-xl p-4">
              <p className="text-sm text-slate-700 mb-2">
                If you need immediate support:
              </p>
              <p className="text-lg text-emerald-600 mb-1">988</p>
              <p className="text-xs text-slate-600">
                Suicide & Crisis Lifeline (24/7)
              </p>
            </div>
            
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm text-slate-700 mb-2">
                Text support available:
              </p>
              <p className="text-lg text-blue-600 mb-1">Text "HELLO" to 741741</p>
              <p className="text-xs text-slate-600">
                Crisis Text Line
              </p>
            </div>
            
            <p className="text-xs text-slate-500 text-center">
              You're not alone. Help is always available.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
