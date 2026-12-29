export function DecorativeElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Top left soft blob */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-blue-100/40 to-cyan-100/30 rounded-full blur-3xl" />
      
      {/* Top right soft shape */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-gradient-to-bl from-green-100/30 to-emerald-100/20 rounded-full blur-3xl" />
      
      {/* Bottom center soft glow */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-gradient-to-t from-amber-50/40 to-transparent rounded-full blur-3xl" />
      
      {/* Abstract wave shapes */}
      <svg
        className="absolute bottom-0 left-0 w-full opacity-20"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#e0f2fe"
          fillOpacity="0.5"
          d="M0,96L48,112C96,128,192,160,288,165.3C384,171,480,149,576,154.7C672,160,768,192,864,197.3C960,203,1056,181,1152,165.3C1248,149,1344,139,1392,133.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </svg>
      
      <svg
        className="absolute bottom-0 left-0 w-full opacity-15"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#d1fae5"
          fillOpacity="0.4"
          d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,208C960,192,1056,160,1152,154.7C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        />
      </svg>
    </div>
  );
}
