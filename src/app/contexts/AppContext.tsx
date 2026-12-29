import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

const API = 'http://localhost:3001/api';

// ─── Types ────────────────────────────────────────────────────────────────────
export type RiskLevel = 'low' | 'moderate' | 'high' | null;

export interface AssessmentResult {
  id: string;
  type: 'phq6' | 'stress' | 'anxiety';
  score: number;
  riskLevel: RiskLevel;
  timestamp: Date;
  answers: number[];
}

export interface Reflection {
  id: string;
  content: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  timestamp: Date;
}

export interface MoodCheckIn {
  id: string;
  mood: string;
  timestamp: Date;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  earned: boolean;
  earnedDate?: Date;
}

interface AppContextType {
  currentPage: string;
  setCurrentPage: (page: string) => void;

  assessmentResults: AssessmentResult[];
  addAssessmentResult: (result: Omit<AssessmentResult, 'id' | 'timestamp'>) => Promise<void>;

  reflections: Reflection[];
  addReflection: (reflection: Omit<Reflection, 'id' | 'timestamp'>) => Promise<void>;

  moodCheckIns: MoodCheckIn[];
  addMoodCheckIn: (checkIn: Omit<MoodCheckIn, 'id' | 'timestamp'>) => Promise<void>;

  streakDays: number;
  badges: Badge[];
  unlockBadge: (badgeId: string) => void;

  currentRiskLevel: RiskLevel;
  updateRiskLevel: (level: RiskLevel) => void;

  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
  currentUser: { name: string; email: string } | null;
  logout: () => void;

  initialAssessmentScore: number | null;
  setInitialAssessmentScore: (score: number) => void;
  pendingInitialAnswers: number[] | null;
  setPendingInitialAnswers: (answers: number[]) => void;
  saveInitialAssessment: () => void;

  showCrisisMode: boolean;
  triggerCrisisMode: () => void;
  dismissCrisisMode: () => void;

  apiLogin: (email: string, password: string) => Promise<void>;
  apiRegister: (name: string, email: string, password: string) => Promise<void>;
  authError: string | null;
  isAuthLoading: boolean;
}

function getToken() {
  return localStorage.getItem('jwt_token');
}

async function apiFetch(path: string, options: RequestInit = {}) {
  const token = getToken();
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

const ALL_BADGES: Badge[] = [
  { id: 'journey-started',     name: 'Journey Started',     description: 'Completed your first action',          earned: false },
  { id: '7-day-reflection',    name: '7-Day Reflection',    description: 'Reflected for 7 consecutive days',     earned: false },
  { id: 'consistency-builder', name: 'Consistency Builder', description: 'Maintained a 14-day streak',           earned: false },
  { id: 'self-aware',          name: 'Self Aware',          description: 'Completed 5 assessments',              earned: false },
  { id: 'mindful-writer',      name: 'Mindful Writer',      description: 'Written 10 reflections',               earned: false },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState('landing');
  const [assessmentResults, setAssessmentResults] = useState<AssessmentResult[]>([]);
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [moodCheckIns, setMoodCheckIns] = useState<MoodCheckIn[]>([]);
  const [streakDays, setStreakDays] = useState(0);
  const [currentRiskLevel, setCurrentRiskLevel] = useState<RiskLevel>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);
  const [initialAssessmentScore, setInitialAssessmentScore] = useState<number | null>(null);
  const [pendingInitialAnswers, setPendingInitialAnswers] = useState<number[] | null>(null);
  const [showCrisisMode, setShowCrisisMode] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [badges, setBadges] = useState<Badge[]>(ALL_BADGES);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    apiFetch('/me')
      .then(({ user }) => {
        setCurrentUser(user);
        setIsLoggedIn(true);
        setCurrentPage('dashboard');
        loadUserData();
      })
      .catch(() => localStorage.removeItem('jwt_token'));
  }, []);

  async function loadUserData() {
    try {
      const [assessments, refs, moods, earnedBadges] = await Promise.all([
        apiFetch('/assessments'),
        apiFetch('/reflections'),
        apiFetch('/moods'),
        apiFetch('/badges'),
      ]);
      setAssessmentResults(assessments.map((a: any) => ({ ...a, timestamp: new Date(a.timestamp) })));
      setReflections(refs.map((r: any) => ({ ...r, timestamp: new Date(r.timestamp) })));
      setMoodCheckIns(moods.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) })));
      const earnedIds = new Set(earnedBadges.map((b: any) => b.badge_id));
      setBadges(ALL_BADGES.map(b => ({ ...b, earned: earnedIds.has(b.id), earnedDate: earnedIds.has(b.id) ? new Date() : undefined })));
      const total = assessments.length + refs.length + moods.length;
      setStreakDays(Math.min(total, 30));
    } catch (e) {
      console.error('Failed to load user data', e);
    }
  }

  async function savePreLoginAssessment() {
    const score = initialAssessmentScore;
    const answers = pendingInitialAnswers;
    if (score === null || answers === null) return;
    try {
      let riskLevel: 'low' | 'moderate' | 'high' = 'low';
      if (score >= 10) riskLevel = 'high';
      else if (score >= 5) riskLevel = 'moderate';
      const saved = await apiFetch('/assessments', {
        method: 'POST',
        body: JSON.stringify({ type: 'phq6', score, riskLevel, answers }),
      });
      setAssessmentResults(prev => [{ ...saved, timestamp: new Date(saved.timestamp) }, ...prev]);
      checkAndUnlockBadges('assessment');
    } catch (e) {
      console.error('Failed to save pre-login assessment', e);
    } finally {
      setInitialAssessmentScore(null);
      setPendingInitialAnswers(null);
    }
  }

  async function apiLogin(email: string, password: string) {
    setIsAuthLoading(true);
    setAuthError(null);
    try {
      const { token, user } = await apiFetch('/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      localStorage.setItem('jwt_token', token);
      setCurrentUser(user);
      setIsLoggedIn(true);
      await loadUserData();
      await savePreLoginAssessment();
      setCurrentPage('dashboard');
    } catch (e: any) {
      setAuthError(e.message);
      throw e;
    } finally {
      setIsAuthLoading(false);
    }
  }

  async function apiRegister(name: string, email: string, password: string) {
    setIsAuthLoading(true);
    setAuthError(null);
    try {
      const { token, user } = await apiFetch('/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });
      localStorage.setItem('jwt_token', token);
      setCurrentUser(user);
      setIsLoggedIn(true);
      await loadUserData();
      await savePreLoginAssessment();
      setCurrentPage('dashboard');
    } catch (e: any) {
      setAuthError(e.message);
      throw e;
    } finally {
      setIsAuthLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem('jwt_token');
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentPage('landing');
    setAssessmentResults([]);
    setReflections([]);
    setMoodCheckIns([]);
    setStreakDays(0);
    setCurrentRiskLevel(null);
    setBadges(ALL_BADGES);
  }

  async function addAssessmentResult(result: Omit<AssessmentResult, 'id' | 'timestamp'>) {
    const saved = await apiFetch('/assessments', { method: 'POST', body: JSON.stringify(result) });
    setAssessmentResults(prev => [{ ...saved, timestamp: new Date(saved.timestamp) }, ...prev]);
    checkAndUnlockBadges('assessment');
  }

  async function addReflection(reflection: Omit<Reflection, 'id' | 'timestamp'>) {
    const saved = await apiFetch('/reflections', { method: 'POST', body: JSON.stringify(reflection) });
    setReflections(prev => [{ ...saved, timestamp: new Date(saved.timestamp) }, ...prev]);
    checkAndUnlockBadges('reflection');
  }

  async function addMoodCheckIn(checkIn: Omit<MoodCheckIn, 'id' | 'timestamp'>) {
    const saved = await apiFetch('/moods', { method: 'POST', body: JSON.stringify(checkIn) });
    setMoodCheckIns(prev => [{ ...saved, timestamp: new Date(saved.timestamp) }, ...prev]);
    checkAndUnlockBadges('mood');
  }

  async function unlockBadge(badgeId: string) {
    const existing = badges.find(b => b.id === badgeId);
    if (existing?.earned) return;
    await apiFetch(`/badges/${badgeId}`, { method: 'POST' });
    setBadges(prev => prev.map(b => b.id === badgeId ? { ...b, earned: true, earnedDate: new Date() } : b));
  }

  function checkAndUnlockBadges(action: 'assessment' | 'reflection' | 'mood') {
    const total = assessmentResults.length + reflections.length + moodCheckIns.length + 1;
    if (total === 1) unlockBadge('journey-started');
    if (assessmentResults.length + (action === 'assessment' ? 1 : 0) >= 5) unlockBadge('self-aware');
    if (reflections.length + (action === 'reflection' ? 1 : 0) >= 10) unlockBadge('mindful-writer');
    if (total >= 7) unlockBadge('7-day-reflection');
    if (total >= 14) unlockBadge('consistency-builder');
    setStreakDays(Math.min(total, 30));
  }

  return (
    <AppContext.Provider value={{
      currentPage, setCurrentPage,
      assessmentResults, addAssessmentResult,
      reflections, addReflection,
      moodCheckIns, addMoodCheckIn,
      streakDays, badges, unlockBadge,
      currentRiskLevel, updateRiskLevel: setCurrentRiskLevel,
      isLoggedIn, setIsLoggedIn, currentUser, logout,
      initialAssessmentScore, setInitialAssessmentScore,
      pendingInitialAnswers, setPendingInitialAnswers,
      saveInitialAssessment: () => { setInitialAssessmentScore(null); setPendingInitialAnswers(null); },
      showCrisisMode, triggerCrisisMode: () => setShowCrisisMode(true), dismissCrisisMode: () => setShowCrisisMode(false),
      apiLogin, apiRegister, authError, isAuthLoading,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
