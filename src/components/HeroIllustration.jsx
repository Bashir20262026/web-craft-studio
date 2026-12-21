function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 560 440"
      role="img"
      aria-label="Website design illustration"
      style={{ width: "100%", height: "auto", overflow: "visible" }}
    >
      <style>{`
        .hi-float1 { animation: hi-float 5s ease-in-out infinite; }
        .hi-float2 { animation: hi-float 6s ease-in-out infinite 1s; }
        .hi-float3 { animation: hi-float 7s ease-in-out infinite 2s; }
        @keyframes hi-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      <defs>
        <radialGradient id="hi-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0D9488" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hi-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#134E4A" />
        </linearGradient>
      </defs>

      <circle cx="280" cy="220" r="210" fill="url(#hi-glow)" />

      <rect x="95" y="70" width="370" height="240" rx="16" fill="#1E293B" stroke="#334155" strokeWidth="2" />
      <rect x="110" y="85" width="340" height="210" rx="8" fill="url(#hi-screen)" />
      <rect x="60" y="310" width="440" height="18" rx="9" fill="#334155" />
      <rect x="240" y="310" width="80" height="6" rx="3" fill="#475569" />

      <circle cx="128" cy="101" r="4" fill="#F87171" />
      <circle cx="142" cy="101" r="4" fill="#FBBF24" />
      <circle cx="156" cy="101" r="4" fill="#34D399" />
      <rect x="180" y="96" width="140" height="10" rx="5" fill="#334155" />

      <rect x="130" y="130" width="150" height="14" rx="7" fill="#0D9488" />
      <rect x="130" y="156" width="190" height="8" rx="4" fill="#475569" />
      <rect x="130" y="172" width="160" height="8" rx="4" fill="#475569" />
      <rect x="130" y="198" width="80" height="26" rx="8" fill="#F59E0B" />
      <rect x="222" y="198" width="80" height="26" rx="8" fill="none" stroke="#64748B" strokeWidth="2" />
      <rect x="130" y="250" width="200" height="26" rx="8" fill="#1E293B" stroke="#334155" />

      <rect x="350" y="225" width="18" height="40" rx="4" fill="#14B8A6" />
      <rect x="376" y="195" width="18" height="70" rx="4" fill="#0D9488" />
      <rect x="402" y="210" width="18" height="55" rx="4" fill="#2DD4BF" />
      <rect x="428" y="170" width="18" height="95" rx="4" fill="#0F766E" />

      <text x="38" y="150" fill="#F59E0B" fontSize="36" fontWeight="700" fontFamily="Sora, sans-serif">
        {"</>"}
      </text>

      <g className="hi-float1">
        <rect x="385" y="20" width="155" height="56" rx="14" fill="#FFFFFF" />
        <circle cx="412" cy="48" r="14" fill="#0D9488" />
        <text x="412" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">✓</text>
        <text x="436" y="44" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="Sora, sans-serif">Fast Loading</text>
        <text x="436" y="61" fill="#64748B" fontSize="11" fontFamily="Inter, sans-serif">Optimized</text>
      </g>

      <g className="hi-float2">
        <rect x="15" y="290" width="155" height="56" rx="14" fill="#FFFFFF" />
        <circle cx="42" cy="318" r="14" fill="#F59E0B" />
        <text x="42" y="323" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700">★</text>
        <text x="66" y="314" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="Sora, sans-serif">SEO Ready</text>
        <text x="66" y="331" fill="#64748B" fontSize="11" fontFamily="Inter, sans-serif">Search friendly</text>
      </g>

      <g className="hi-float3">
        <rect x="395" y="340" width="150" height="56" rx="14" fill="#FFFFFF" />
        <circle cx="422" cy="368" r="14" fill="#0F766E" />
        <text x="422" y="373" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">✓</text>
        <text x="446" y="364" fill="#0F172A" fontSize="13" fontWeight="700" fontFamily="Sora, sans-serif">Responsive</text>
        <text x="446" y="381" fill="#64748B" fontSize="11" fontFamily="Inter, sans-serif">All devices</text>
      </g>
    </svg>
  );
}

export default HeroIllustration;