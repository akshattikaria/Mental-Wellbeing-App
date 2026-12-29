import { useState } from 'react';
import { useApp } from '@/app/contexts/AppContext';
import { User, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';

export function LoginRegister() {
  const { initialAssessmentScore, apiLogin, apiRegister, authError, isAuthLoading } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!isLogin && !formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      if (isLogin) {
        await apiLogin(formData.email, formData.password);
      } else {
        await apiRegister(formData.name, formData.email, formData.password);
      }
    } catch {
      // authError is set in context
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => { const e = { ...prev }; delete e[field]; return e; });
  };

  return (
    <div className="min-h-screen relative">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1501597301489-8b75b675ba0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwcGVhY2VmdWwlMjBtZWRpdGF0aW9uJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzA0NTY3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080)' }}
      />
      <div className="absolute inset-0 bg-white/85 backdrop-blur-sm" />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-md w-full">
          {initialAssessmentScore !== null && (
            <div className="bg-teal-50 border border-teal-200 rounded-2xl p-6 mb-6 text-center">
              <p className="text-slate-700 mb-2">✓ Your check-in is complete</p>
              <p className="text-sm text-slate-600">
                Create an account or log in to save your results and access your personalized dashboard
              </p>
            </div>
          )}

          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-10 shadow-lg border border-slate-200">
            <div className="flex gap-2 mb-8 bg-slate-100 rounded-xl p-1">
              <button onClick={() => setIsLogin(true)} className={`flex-1 py-2 px-4 rounded-lg transition-all duration-200 ${isLogin ? 'bg-white shadow-sm text-slate-800' : 'text-slate-600 hover:text-slate-800'}`}>
                Log In
              </button>
              <button onClick={() => setIsLogin(false)} className={`flex-1 py-2 px-4 rounded-lg transition-all duration-200 ${!isLogin ? 'bg-white shadow-sm text-slate-800' : 'text-slate-600 hover:text-slate-800'}`}>
                Sign Up
              </button>
            </div>

            <h2 className="text-2xl text-slate-800 mb-2 text-center">
              {isLogin ? 'Welcome Back' : 'Create Your Account'}
            </h2>
            <p className="text-sm text-slate-600 mb-6 text-center">
              {isLogin ? 'Log in to access your wellness dashboard' : 'Join your personal space for mental wellbeing'}
            </p>

            {authError && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4 text-sm text-red-700 text-center">
                {authError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm text-slate-700 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="text" value={formData.name} onChange={e => handleInputChange('name', e.target.value)}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border-2 ${errors.name ? 'border-red-300' : 'border-slate-200'} focus:border-teal-300 focus:outline-none bg-white`}
                      placeholder="Enter your name" />
                  </div>
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>
              )}

              <div>
                <label className="block text-sm text-slate-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="email" value={formData.email} onChange={e => handleInputChange('email', e.target.value)}
                    className={`w-full pl-11 pr-4 py-3 rounded-xl border-2 ${errors.email ? 'border-red-300' : 'border-slate-200'} focus:border-teal-300 focus:outline-none bg-white`}
                    placeholder="your@email.com" />
                </div>
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm text-slate-700 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="password" value={formData.password} onChange={e => handleInputChange('password', e.target.value)}
                    className={`w-full pl-11 pr-4 py-3 rounded-xl border-2 ${errors.password ? 'border-red-300' : 'border-slate-200'} focus:border-teal-300 focus:outline-none bg-white`}
                    placeholder="Enter password" />
                </div>
                {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
              </div>

              <button type="submit" disabled={isAuthLoading}
                className="w-full py-3 px-6 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg mt-6 disabled:opacity-60 disabled:cursor-not-allowed">
                {isAuthLoading
                  ? <><Loader2 className="w-5 h-5 animate-spin" /><span>Please wait...</span></>
                  : <><span>{isLogin ? 'Log In' : 'Create Account'}</span><ArrowRight className="w-5 h-5" /></>
                }
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-xs text-slate-500 text-center">
                Your data is private and securely stored on our server. Only you can access your information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
