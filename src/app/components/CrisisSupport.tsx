import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, MessageCircle, Wind, Heart, Shield, ChevronRight, Sparkles } from 'lucide-react';
import { useApp } from '@/app/contexts/AppContext';

// ─── Calming blob shapes ──────────────────────────────────────────────────────

function BlobOne() {
  return (
    <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path
        d="M 250 80 C 340 60, 430 130, 440 220 C 450 310, 390 400, 300 430 C 210 460, 110 410, 80 320 C 50 230, 90 120, 170 90 C 200 80, 225 84, 250 80 Z"
        fill="rgba(251, 207, 232, 0.45)"
      />
    </svg>
  );
}

function BlobTwo() {
  return (
    <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path
        d="M 250 70 C 360 50, 450 140, 445 255 C 440 370, 350 445, 240 448 C 130 451, 50 370, 55 255 C 60 140, 140 90, 250 70 Z"
        fill="rgba(254, 215, 170, 0.35)"
      />
    </svg>
  );
}

function BlobThree() {
  return (
    <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path
        d="M 260 90 C 350 70, 430 150, 420 250 C 410 350, 330 420, 230 415 C 130 410, 70 330, 80 230 C 90 130, 170 110, 260 90 Z"
        fill="rgba(221, 214, 254, 0.4)"
      />
    </svg>
  );
}

// ─── Breathing ring animation ─────────────────────────────────────────────────

function HeartPulse() {
  return (
    <div className="relative flex items-center justify-center w-20 h-20">
      {/* Outer pulse rings */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ background: 'rgba(251, 191, 186, 0.3)' }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute inset-2 rounded-full"
        style={{ background: 'rgba(251, 191, 186, 0.25)' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      />
      {/* Core circle */}
      <div
        className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
        style={{ background: 'linear-gradient(135deg, #fda4af, #fb923c)' }}
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Heart className="w-6 h-6 text-white" fill="white" />
        </motion.div>
      </div>
    </div>
  );
}

// ─── Action button components ─────────────────────────────────────────────────

interface ActionButtonProps {
  icon: React.ReactNode;
  label: string;
  sublabel?: string;
  onClick: () => void;
  variant: 'primary' | 'secondary' | 'tertiary';
}

function ActionButton({ icon, label, sublabel, onClick, variant }: ActionButtonProps) {
  const styles = {
    primary: {
      wrapper: 'bg-gradient-to-r from-rose-400 to-orange-400 text-white shadow-lg shadow-rose-200/60 hover:shadow-xl hover:shadow-rose-200/70 hover:from-rose-500 hover:to-orange-500',
      iconBg: 'bg-white/20',
    },
    secondary: {
      wrapper: 'bg-white border border-rose-100 text-slate-700 shadow-md hover:shadow-lg hover:border-rose-200 hover:bg-rose-50/50',
      iconBg: 'bg-rose-50',
    },
    tertiary: {
      wrapper: 'bg-white/70 border border-orange-100 text-slate-600 shadow-sm hover:shadow-md hover:bg-white hover:border-orange-200',
      iconBg: 'bg-orange-50',
    },
  };

  const s = styles[variant];

  return (
    <motion.button
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-200 group ${s.wrapper}`}
      whileHover={{ scale: 1.015, y: -1 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.iconBg}`}>
        {icon}
      </div>
      <div className="flex-1 text-left">
        <p className={`font-semibold ${variant === 'primary' ? 'text-white' : 'text-slate-800'}`}
           style={{ fontSize: '0.95rem' }}>
          {label}
        </p>
        {sublabel && (
          <p className={`text-xs mt-0.5 ${variant === 'primary' ? 'text-white/80' : 'text-slate-500'}`}>
            {sublabel}
          </p>
        )}
      </div>
      <ChevronRight
        className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
          variant === 'primary' ? 'text-white/70' : 'text-slate-400'
        }`}
      />
    </motion.button>
  );
}

// ─── Breathing Exercise Mini Widget ──────────────────────────────────────────

function BreathingWidget({ onClose }: { onClose: () => void }) {
  const [phase, setPhase] = useState<'in' | 'hold' | 'out' | 'rest'>('in');
  const [count, setCount] = useState(4);
  const [cycle, setCycle] = useState(0);

  const phaseConfig = {
    in:   { label: 'Breathe in',  next: 'hold', duration: 4000, color: '#14b8a6', scale: 1.35 },
    hold: { label: 'Hold',        next: 'out',  duration: 4000, color: '#f97316', scale: 1.35 },
    out:  { label: 'Breathe out', next: 'rest', duration: 4000, color: '#8b5cf6', scale: 0.9 },
    rest: { label: 'Rest',        next: 'in',   duration: 2000, color: '#94a3b8', scale: 0.9 },
  };

  const cfg = phaseConfig[phase];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      className="mt-4 p-5 rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-emerald-50 relative"
    >
      <button
        onClick={onClose}
        className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center rounded-full hover:bg-teal-100 text-teal-500 transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
      <p className="text-center font-semibold text-teal-700 mb-4" style={{ fontSize: '0.85rem' }}>
        Box Breathing · Cycle {cycle + 1}
      </p>
      <div className="flex flex-col items-center gap-3">
        <motion.div
          className="w-20 h-20 rounded-full flex items-center justify-center shadow-md"
          animate={{ scale: cfg.scale, backgroundColor: cfg.color }}
          transition={{ duration: cfg.duration / 1000, ease: 'easeInOut' }}
          onAnimationComplete={() => {
            const next = cfg.next as 'in' | 'hold' | 'out' | 'rest';
            setPhase(next);
            if (next === 'in') setCycle((c) => c + 1);
          }}
        >
          <Wind className="w-8 h-8 text-white" />
        </motion.div>
        <p className="font-semibold text-slate-700" style={{ fontSize: '1rem' }}>{cfg.label}</p>
        <p className="text-slate-400" style={{ fontSize: '0.75rem' }}>Keep breathing with the circle</p>
      </div>
    </motion.div>
  );
}

// ─── Main CrisisSupport Component ────────────────────────────────────────────

export function CrisisSupport() {
  const { showCrisisMode, dismissCrisisMode, setCurrentPage } = useApp();
  const [showBreathing, setShowBreathing] = useState(false);
  const [showHelplines, setShowHelplines] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const handleTalkToNova = () => {
    dismissCrisisMode();
    // Small delay so the overlay exits cleanly
    setTimeout(() => {
      // The chat opens via its own FAB — we simply close crisis mode
    }, 300);
  };

  const handleCalmingExercise = () => {
    setShowBreathing(true);
    setShowHelplines(false);
    setShowChat(false);
  };

  const handleCallHelpline = () => {
    setShowHelplines(true);
    setShowBreathing(false);
    setShowChat(false);
  };

  const handleChatWithSomeone = () => {
    setShowChat(true);
    setShowBreathing(false);
    setShowHelplines(false);
  };

  return (
    <AnimatePresence>
      {showCrisisMode && (
        <>
          {/* ── Backdrop ── */}
          <motion.div
            key="crisis-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100]"
            style={{
              background:
                'linear-gradient(145deg, #fff1f2 0%, #fef3c7 30%, #fce7f3 60%, #ede9fe 100%)',
            }}
          />

          {/* ── Decorative blobs ── */}
          <div className="fixed inset-0 z-[101] pointer-events-none overflow-hidden">
            <motion.div
              className="absolute -top-24 -left-24 w-96 h-96 opacity-70"
              animate={{ rotate: [0, 8, 0], scale: [1, 1.04, 1] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            >
              <BlobOne />
            </motion.div>
            <motion.div
              className="absolute -bottom-16 -right-20 w-80 h-80 opacity-60"
              animate={{ rotate: [0, -6, 0], scale: [1, 1.06, 1] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            >
              <BlobTwo />
            </motion.div>
            <motion.div
              className="absolute top-1/3 -right-16 w-72 h-72 opacity-40"
              animate={{ rotate: [0, 10, 0], y: [0, -12, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <BlobThree />
            </motion.div>
            {/* Soft wave line decorations */}
            <svg
              className="absolute bottom-24 left-0 w-full opacity-20"
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
            >
              <path
                d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40"
                stroke="#fda4af"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M0,55 C240,95 480,15 720,55 C960,95 1200,15 1440,55"
                stroke="#fdba74"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
          </div>

          {/* ── Main card ── */}
          <motion.div
            key="crisis-card"
            initial={{ opacity: 0, scale: 0.92, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', stiffness: 240, damping: 26, delay: 0.1 }}
            className="fixed inset-0 z-[102] flex items-center justify-center p-4"
          >
            <div
              className="relative w-full max-w-md flex flex-col"
              style={{
                background: 'rgba(255, 255, 255, 0.88)',
                backdropFilter: 'blur(20px)',
                borderRadius: '28px',
                boxShadow:
                  '0 32px 80px -12px rgba(251,113,133,0.18), 0 16px 40px -8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
                border: '1px solid rgba(253, 164, 175, 0.3)',
                maxHeight: '90vh',
                overflowY: 'auto',
              }}
            >
              {/* ── Close button ── */}
              <button
                onClick={dismissCrisisMode}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-rose-50 text-slate-400 hover:text-slate-600 transition-all z-10"
                aria-label="Close crisis support"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="px-7 pt-8 pb-7 flex flex-col gap-6">
                {/* ── Header ── */}
                <motion.div
                  className="flex flex-col items-center text-center gap-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <HeartPulse />

                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-2">
                      <h1
                        className="text-slate-800"
                        style={{ fontSize: '1.65rem', fontWeight: 700, lineHeight: 1.2 }}
                      >
                        You're not alone
                      </h1>
                    </div>
                    <p className="text-slate-500 max-w-xs mx-auto" style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                      We're here to support you through this moment, one breath at a time.
                    </p>
                  </div>
                </motion.div>

                {/* ── Divider ── */}
                <div className="h-px bg-gradient-to-r from-transparent via-rose-100 to-transparent" />

                {/* ── Supportive message ── */}
                <motion.div
                  className="rounded-2xl px-5 py-4 text-center"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,241,242,0.8), rgba(255,237,213,0.8))',
                    border: '1px solid rgba(253,164,175,0.25)',
                  }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  <p className="text-slate-700" style={{ fontSize: '0.92rem', lineHeight: 1.7 }}>
                    It sounds like you're going through something really difficult right now.
                  </p>
                  <p className="text-rose-500 mt-2" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                    You deserve support, care, and kindness — especially from yourself. 💛
                  </p>
                </motion.div>

                {/* ── Action buttons ── */}
                <motion.div
                  className="flex flex-col gap-3"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                >
                  {/* Primary */}
                  <ActionButton
                    icon={<Sparkles className="w-5 h-5 text-white" />}
                    label="Talk to NOVA"
                    sublabel="Your AI companion is here to listen"
                    onClick={handleTalkToNova}
                    variant="primary"
                  />

                  {/* Secondary */}
                  <ActionButton
                    icon={<Phone className="w-5 h-5 text-rose-500" />}
                    label="Call a Helpline"
                    sublabel="Speak with a real person, anytime"
                    onClick={handleCallHelpline}
                    variant="secondary"
                  />

                  <ActionButton
                    icon={<MessageCircle className="w-5 h-5 text-orange-500" />}
                    label="Chat with Someone"
                    sublabel="Email & online support available"
                    onClick={handleChatWithSomeone}
                    variant="secondary"
                  />

                  <ActionButton
                    icon={<Wind className="w-5 h-5 text-teal-500" />}
                    label="Try a Calming Exercise"
                    sublabel="Box breathing to ease tension right now"
                    onClick={handleCalmingExercise}
                    variant="tertiary"
                  />
                </motion.div>

                {/* ── Helplines panel ── */}
                <AnimatePresence>
                  {showHelplines && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">📞 Call a helpline</p>
                      <div className="rounded-2xl border border-rose-100 overflow-hidden">
                        {/* iCALL */}
                        <a
                          href="tel:9152987821"
                          className="flex items-center gap-4 px-5 py-4 bg-rose-50 hover:bg-rose-100 transition-colors border-b border-rose-100"
                        >
                          <div className="w-9 h-9 rounded-xl bg-rose-500 flex items-center justify-center shadow-sm">
                            <Phone className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <p className="font-bold text-rose-700" style={{ fontSize: '1rem' }}>iCALL — 9152987821</p>
                            <p className="text-slate-600" style={{ fontSize: '0.78rem' }}>
                              TISS Psychosocial Helpline · Mon–Sat, 8am–10pm · Free
                            </p>
                          </div>
                        </a>
                        {/* Vandrevala Foundation */}
                        <a
                          href="tel:18602662345"
                          className="flex items-center gap-4 px-5 py-4 bg-orange-50 hover:bg-orange-100 transition-colors border-b border-orange-100"
                        >
                          <div className="w-9 h-9 rounded-xl bg-orange-400 flex items-center justify-center shadow-sm">
                            <Phone className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <p className="font-bold text-orange-700" style={{ fontSize: '0.95rem' }}>
                              Vandrevala Foundation — 1860-2662-345
                            </p>
                            <p className="text-slate-600" style={{ fontSize: '0.78rem' }}>
                              24/7 · Free · All languages
                            </p>
                          </div>
                        </a>
                        {/* iDare / Fortis */}
                        <a
                          href="tel:8376804102"
                          className="flex items-center gap-4 px-5 py-4 bg-purple-50 hover:bg-purple-100 transition-colors"
                        >
                          <div className="w-9 h-9 rounded-xl bg-purple-400 flex items-center justify-center shadow-sm">
                            <Phone className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <p className="font-bold text-purple-700" style={{ fontSize: '0.95rem' }}>
                              Fortis Stress Helpline — 8376804102
                            </p>
                            <p className="text-slate-600" style={{ fontSize: '0.78rem' }}>
                              Nationwide · Mental health support
                            </p>
                          </div>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── Chat / Online support panel ── */}
                <AnimatePresence>
                  {showChat && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">💬 Chat or write to someone</p>
                      <div className="rounded-2xl border border-orange-100 overflow-hidden">
                        {/* iCALL email */}
                        <a
                          href="mailto:icall@tiss.edu"
                          className="flex items-center gap-4 px-5 py-4 bg-teal-50 hover:bg-teal-100 transition-colors border-b border-teal-100"
                        >
                          <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center shadow-sm">
                            <MessageCircle className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <p className="font-bold text-teal-700" style={{ fontSize: '0.95rem' }}>
                              iCALL — icall@tiss.edu
                            </p>
                            <p className="text-slate-600" style={{ fontSize: '0.78rem' }}>
                              Email counselling · TISS · Confidential
                            </p>
                          </div>
                        </a>
                        {/* Vandrevala online */}
                        <a
                          href="https://www.vandrevalafoundation.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 px-5 py-4 bg-orange-50 hover:bg-orange-100 transition-colors border-b border-orange-100"
                        >
                          <div className="w-9 h-9 rounded-xl bg-orange-400 flex items-center justify-center shadow-sm">
                            <MessageCircle className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <p className="font-bold text-orange-700" style={{ fontSize: '0.95rem' }}>
                              vandrevalafoundation.com
                            </p>
                            <p className="text-slate-600" style={{ fontSize: '0.78rem' }}>
                              Online chat support · 24/7 · Free
                            </p>
                          </div>
                        </a>
                        {/* iCall WhatsApp */}
                        <a
                          href="https://wa.me/919152987821"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 px-5 py-4 bg-green-50 hover:bg-green-100 transition-colors"
                        >
                          <div className="w-9 h-9 rounded-xl bg-green-500 flex items-center justify-center shadow-sm">
                            <MessageCircle className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <p className="font-bold text-green-700" style={{ fontSize: '0.95rem' }}>
                              iCALL on WhatsApp
                            </p>
                            <p className="text-slate-600" style={{ fontSize: '0.78rem' }}>
                              Message +91 9152987821 · Mon–Sat
                            </p>
                          </div>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── Breathing widget ── */}
                <AnimatePresence>
                  {showBreathing && (
                    <BreathingWidget onClose={() => setShowBreathing(false)} />
                  )}
                </AnimatePresence>

                {/* ── Emergency note ── */}
                <motion.div
                  className="flex items-start gap-3 px-4 py-3 rounded-xl"
                  style={{
                    background: 'rgba(248, 250, 252, 0.9)',
                    border: '1px solid rgba(226, 232, 240, 0.8)',
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <Shield className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-500" style={{ fontSize: '0.78rem', lineHeight: 1.6 }}>
                    If you're in immediate danger or risk of harm, please contact emergency services{' '}
                    <a href="tel:112" className="text-slate-600 font-semibold hover:text-slate-800 underline underline-offset-2">
                      (112)
                    </a>{' '}
                    or go to your nearest emergency room. Your safety matters most.
                  </p>
                </motion.div>

                {/* ── Footer reassurance ── */}
                <p className="text-center text-slate-400" style={{ fontSize: '0.72rem' }}>
                  This information is confidential · Reaching out is always the right choice 💛
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
