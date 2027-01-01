import type { BahanAjarIllustration, BahanAjarIllustrationMotif, BahanAjarIllustrationPalette } from '../../lib/bahanAjarTypes';

const PALETTES: Record<
  BahanAjarIllustrationPalette,
  {
    bg1: string;
    bg2: string;
    bg3: string;
    accent: string;
    accentSoft: string;
    glow: string;
    chipBg: string;
    chipText: string;
  }
> = {
  emerald: {
    bg1: '#064e3b',
    bg2: '#047857',
    bg3: '#0f172a',
    accent: '#34d399',
    accentSoft: '#a7f3d0',
    glow: '#6ee7b7',
    chipBg: '#d1fae5',
    chipText: '#065f46',
  },
  teal: {
    bg1: '#134e4a',
    bg2: '#0d9488',
    bg3: '#0f172a',
    accent: '#2dd4bf',
    accentSoft: '#99f6e4',
    glow: '#5eead4',
    chipBg: '#ccfbf1',
    chipText: '#115e59',
  },
  blue: {
    bg1: '#1e3a8a',
    bg2: '#2563eb',
    bg3: '#0f172a',
    accent: '#60a5fa',
    accentSoft: '#bfdbfe',
    glow: '#93c5fd',
    chipBg: '#dbeafe',
    chipText: '#1e40af',
  },
  indigo: {
    bg1: '#312e81',
    bg2: '#4f46e5',
    bg3: '#0f172a',
    accent: '#818cf8',
    accentSoft: '#c7d2fe',
    glow: '#a5b4fc',
    chipBg: '#e0e7ff',
    chipText: '#3730a3',
  },
  purple: {
    bg1: '#4c1d95',
    bg2: '#7c3aed',
    bg3: '#0f172a',
    accent: '#c084fc',
    accentSoft: '#e9d5ff',
    glow: '#d8b4fe',
    chipBg: '#f3e8ff',
    chipText: '#6b21a8',
  },
  rose: {
    bg1: '#881337',
    bg2: '#e11d48',
    bg3: '#0f172a',
    accent: '#fb7185',
    accentSoft: '#fecdd3',
    glow: '#fda4af',
    chipBg: '#ffe4e6',
    chipText: '#9f1239',
  },
  amber: {
    bg1: '#78350f',
    bg2: '#d97706',
    bg3: '#1e1b18',
    accent: '#fbbf24',
    accentSoft: '#fde68a',
    glow: '#fcd34d',
    chipBg: '#fef3c7',
    chipText: '#92400e',
  },
  orange: {
    bg1: '#7c2d12',
    bg2: '#ea580c',
    bg3: '#1c1917',
    accent: '#fb923c',
    accentSoft: '#fed7aa',
    glow: '#fdba74',
    chipBg: '#ffedd5',
    chipText: '#9a3412',
  },
  cyan: {
    bg1: '#164e63',
    bg2: '#0891b2',
    bg3: '#0f172a',
    accent: '#22d3ee',
    accentSoft: '#a5f3fc',
    glow: '#67e8f9',
    chipBg: '#cffafe',
    chipText: '#155e75',
  },
  slate: {
    bg1: '#1e293b',
    bg2: '#334155',
    bg3: '#020617',
    accent: '#94a3b8',
    accentSoft: '#e2e8f0',
    glow: '#cbd5e1',
    chipBg: '#f1f5f9',
    chipText: '#1e293b',
  },
};

function renderMotif(motif: BahanAjarIllustrationMotif, accent: string, soft: string, glow: string) {
  switch (motif) {
    case 'bio_growth':
      return (
        <g>
          <path d="M90 198 C92 150, 96 125, 118 96" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" />
          <path d="M118 96 C95 82, 70 86, 62 108 C86 116, 108 110, 118 96 Z" fill={accent} opacity="0.9" />
          <path d="M118 96 C142 74, 174 78, 180 104 C154 116, 130 112, 118 96 Z" fill={glow} />
          <path d="M104 142 C82 132, 68 140, 66 156 C86 158, 98 152, 104 142 Z" fill={soft} opacity="0.85" />
          <line x1="50" y1="198" x2="170" y2="198" stroke={soft} strokeWidth="3" opacity="0.5" />
          <circle cx="290" cy="115" r="46" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="6 5" />
          <circle cx="290" cy="69" r="10" fill="#fde047" />
          <circle cx="336" cy="115" r="10" fill={glow} />
          <circle cx="290" cy="161" r="10" fill="#fb923c" />
          <circle cx="244" cy="115" r="10" fill="#a78bfa" />
          <circle cx="290" cy="115" r="16" fill={soft} opacity="0.25" />
          <circle cx="290" cy="115" r="6" fill={soft} />
        </g>
      );
    case 'bio_heredity':
      return (
        <g>
          <path d="M60 72 C110 118, 150 62, 200 108 C250 154, 290 98, 340 144" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <path d="M60 144 C110 98, 150 154, 200 108 C250 62, 290 118, 340 72" fill="none" stroke={glow} strokeWidth="5" strokeLinecap="round" />
          {[95, 130, 165, 235, 270, 305].map((x, i) => (
            <line key={x} x1={x} y1={i % 2 === 0 ? 84 : 92} x2={x} y2={i % 2 === 0 ? 132 : 124} stroke={soft} strokeWidth="3" opacity="0.8" />
          ))}
          <rect x="148" y="152" width="104" height="58" rx="8" fill="#0f172a" opacity="0.55" stroke={soft} strokeWidth="1.5" />
          <line x1="200" y1="152" x2="200" y2="210" stroke={soft} strokeWidth="1.2" opacity="0.6" />
          <line x1="148" y1="181" x2="252" y2="181" stroke={soft} strokeWidth="1.2" opacity="0.6" />
          <text x="174" y="171" fill={glow} fontSize="11" fontWeight="800" textAnchor="middle">AA</text>
          <text x="226" y="171" fill={soft} fontSize="11" fontWeight="800" textAnchor="middle">Aa</text>
          <text x="174" y="200" fill={soft} fontSize="11" fontWeight="800" textAnchor="middle">Aa</text>
          <text x="226" y="200" fill="#fde68a" fontSize="11" fontWeight="800" textAnchor="middle">aa</text>
        </g>
      );
    case 'sosiologi_network':
    case 'sosiologi_scale':
    case 'sosiologi_digital':
      return (
        <g>
          <line x1="115" y1="112" x2="200" y2="82" stroke={soft} strokeWidth="2.2" opacity="0.55" />
          <line x1="200" y1="82" x2="285" y2="112" stroke={soft} strokeWidth="2.2" opacity="0.55" />
          <line x1="115" y1="112" x2="155" y2="178" stroke={soft} strokeWidth="2.2" opacity="0.55" />
          <line x1="285" y1="112" x2="245" y2="178" stroke={soft} strokeWidth="2.2" opacity="0.55" />
          <line x1="155" y1="178" x2="245" y2="178" stroke={accent} strokeWidth="2.4" opacity="0.7" />
          <line x1="200" y1="82" x2="200" y2="138" stroke={glow} strokeWidth="2.5" opacity="0.8" />
          <circle cx="200" cy="138" r="26" fill={accent} opacity="0.25" stroke={glow} strokeWidth="2" />
          <circle cx="200" cy="131" r="8" fill={soft} />
          <path d="M185 150 C188 140, 212 140, 215 150" fill={soft} />
          {[[115, 112], [200, 82], [285, 112], [155, 178], [245, 178]].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="17" fill="#0f172a" opacity="0.75" stroke={idx % 2 === 0 ? accent : glow} strokeWidth="2" />
              <circle cx={cx} cy={cy - 4} r="5" fill={soft} />
              <path d={`M${cx - 9} ${cy + 9} C${cx - 7} ${cy + 1}, ${cx + 7} ${cy + 1}, ${cx + 9} ${cy + 9}`} fill={soft} opacity="0.9" />
            </g>
          ))}
        </g>
      );
    case 'geografi_globe':
    case 'geografi_map':
      return (
        <g>
          <circle cx="145" cy="132" r="64" fill={accent} opacity="0.18" stroke={glow} strokeWidth="2.5" />
          <ellipse cx="145" cy="132" rx="34" ry="64" fill="none" stroke={soft} strokeWidth="1.6" opacity="0.5" />
          <line x1="81" y1="132" x2="209" y2="132" stroke={soft} strokeWidth="1.6" opacity="0.5" />
          <path d="M108 106 Q135 96, 152 114 T182 126 Q172 152, 140 156 T108 106 Z" fill={accent} opacity="0.85" />
          <path d="M235 86 L345 86 L345 190 L235 190 Z" rx="10" fill="#0f172a" opacity="0.55" stroke={soft} strokeWidth="1.6" />
          <path d="M248 164 L274 128 L298 148 L322 106 L334 118" fill="none" stroke={glow} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="290" cy="108" r="7" fill="#fde047" />
          <path d="M290 108 L290 124" stroke="#fde047" strokeWidth="2" />
          <circle cx="322" cy="106" r="5" fill="#fb7185" />
        </g>
      );
    case 'geografi_layers':
    case 'geografi_hazard':
      return (
        <g>
          <path d="M40 198 L120 102 L175 154 L235 88 L305 168 L360 198 Z" fill={accent} opacity="0.35" />
          <path d="M205 122 L235 88 L265 122 L245 112 L235 122 L225 112 Z" fill={soft} />
          <path d="M40 198 Q120 176 200 194 T360 186 L360 218 L40 218 Z" fill={glow} opacity="0.45" />
          <path d="M72 90 Q112 68 152 90" fill="none" stroke={soft} strokeWidth="2.5" strokeDasharray="5 4" opacity="0.7" />
          <circle cx="112" cy="70" r="14" fill="#fde047" opacity="0.85" />
          <rect x="250" y="64" width="96" height="44" rx="10" fill="#0f172a" opacity="0.6" stroke={glow} strokeWidth="1.4" />
          <path d="M262 94 Q282 70 302 90 T336 82" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
        </g>
      );
    case 'math_algebra':
    case 'math_calculus':
      return (
        <g>
          <line x1="65" y1="196" x2="235" y2="196" stroke={soft} strokeWidth="2" opacity="0.6" />
          <line x1="88" y1="68" x2="88" y2="210" stroke={soft} strokeWidth="2" opacity="0.6" />
          {[115, 145, 175, 205].map((x) => (
            <line key={x} x1={x} y1="72" x2={x} y2="196" stroke={soft} strokeWidth="0.6" opacity="0.22" />
          ))}
          {[100, 132, 164].map((y) => (
            <line key={y} x1="88" y1={y} x2="232" y2={y} stroke={soft} strokeWidth="0.6" opacity="0.22" />
          ))}
          <path d="M88 184 Q145 178, 172 128 T228 74" fill="none" stroke={glow} strokeWidth="4" strokeLinecap="round" />
          <path d="M88 196 L88 184 Q145 178, 172 128 L172 196 Z" fill={accent} opacity="0.28" />
          <circle cx="172" cy="128" r="6" fill="#fde047" />
          <rect x="250" y="78" width="106" height="108" rx="12" fill="#0f172a" opacity="0.62" stroke={accent} strokeWidth="1.6" />
          <text x="303" y="120" fill={glow} fontSize="22" fontWeight="800" textAnchor="middle">∫ f(x)dx</text>
          <text x="303" y="152" fill={soft} fontSize="14" fontWeight="700" textAnchor="middle">y = ax²+bx+c</text>
          <text x="303" y="172" fill={accent} fontSize="11" fontWeight="700" textAnchor="middle">log · Σ · Δ</text>
        </g>
      );
    case 'math_geometry':
      return (
        <g>
          <circle cx="135" cy="134" r="56" fill={accent} opacity="0.2" stroke={glow} strokeWidth="2.8" />
          <polygon points="135,78 185,165 85,165" fill="none" stroke={soft} strokeWidth="2.5" />
          <line x1="135" y1="134" x2="185" y2="165" stroke="#fde047" strokeWidth="2.5" />
          <circle cx="135" cy="134" r="5" fill="#fde047" />
          <polygon points="245,180 280,82 350,104 318,194" fill={accent} opacity="0.32" stroke={glow} strokeWidth="2.2" />
          <line x1="245" y1="180" x2="350" y2="104" stroke={soft} strokeWidth="1.8" strokeDasharray="5 4" />
          <circle cx="280" cy="82" r="5" fill={soft} />
          <circle cx="350" cy="104" r="5" fill={soft} />
        </g>
      );
    case 'math_stats':
      return (
        <g>
          <rect x="64" y="148" width="28" height="50" rx="5" fill={accent} opacity="0.85" />
          <rect x="104" y="114" width="28" height="84" rx="5" fill={glow} />
          <rect x="144" y="88" width="28" height="110" rx="5" fill={soft} />
          <rect x="184" y="126" width="28" height="72" rx="5" fill={accent} opacity="0.9" />
          <line x1="52" y1="198" x2="226" y2="198" stroke={soft} strokeWidth="2.5" />
          <path d="M242 192 Q290 66, 344 192" fill={glow} opacity="0.22" stroke={glow} strokeWidth="3" />
          <circle cx="293" cy="128" r="7" fill="#fde047" />
          <line x1="293" y1="128" x2="293" y2="198" stroke="#fde047" strokeWidth="2" strokeDasharray="4 4" />
        </g>
      );
    case 'sejarah_timeline':
    case 'sejarah_nusantara':
    case 'sejarah_world':
      return (
        <g>
          <line x1="48" y1="142" x2="352" y2="142" stroke={glow} strokeWidth="3.5" strokeLinecap="round" />
          {[82, 160, 240, 318].map((x, idx) => (
            <g key={x}>
              <line x1={x} y1="142" x2={x} y2={idx % 2 === 0 ? 102 : 178} stroke={soft} strokeWidth="2" />
              <circle cx={x} cy="142" r="9" fill={idx % 2 === 0 ? accent : '#fde047'} stroke="#0f172a" strokeWidth="2" />
              <rect x={x - 32} y={idx % 2 === 0 ? 66 : 174} width="64" height="32" rx="8" fill="#0f172a" opacity="0.65" stroke={soft} strokeWidth="1.2" />
              <text x={x} y={idx % 2 === 0 ? 86 : 194} fill={soft} fontSize="10" fontWeight="800" textAnchor="middle">
                {idx === 0 ? 'ERA I' : idx === 1 ? 'ERA II' : idx === 2 ? 'ERA III' : 'KINI'}
              </text>
            </g>
          ))}
          <path d="M168 122 L200 72 L232 122 Z" fill={accent} opacity="0.3" stroke={soft} strokeWidth="1.5" />
          <rect x="190" y="96" width="20" height="26" fill={soft} opacity="0.65" />
        </g>
      );
    case 'english_book':
    case 'english_media':
      return (
        <g>
          <rect x="64" y="76" width="122" height="122" rx="10" fill={accent} opacity="0.28" stroke={soft} strokeWidth="2.2" />
          <line x1="125" y1="76" x2="125" y2="198" stroke={soft} strokeWidth="2" />
          {[98, 114, 130, 146, 162].map((y) => (
            <g key={y}>
              <line x1="78" y1={y} x2="112" y2={y} stroke={soft} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
              <line x1="138" y1={y} x2="172" y2={y} stroke={glow} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
            </g>
          ))}
          <rect x="216" y="84" width="126" height="58" rx="16" fill="#0f172a" opacity="0.68" stroke={glow} strokeWidth="2" />
          <text x="279" y="119" fill={glow} fontSize="17" fontWeight="800" textAnchor="middle">Read · Think</text>
          <rect x="236" y="152" width="106" height="40" rx="14" fill={accent} opacity="0.85" />
          <text x="289" y="177" fill="#0f172a" fontSize="13" fontWeight="800" textAnchor="middle">Speak · Write</text>
        </g>
      );
    case 'pjok_ball':
    case 'pjok_track':
    case 'pjok_health':
      return (
        <g>
          <circle cx="122" cy="134" r="56" fill={accent} opacity="0.24" stroke={glow} strokeWidth="3" />
          <path d="M66 134 Q122 86, 178 134" fill="none" stroke={soft} strokeWidth="2.6" />
          <path d="M66 134 Q122 182, 178 134" fill="none" stroke={soft} strokeWidth="2.6" />
          <line x1="122" y1="78" x2="122" y2="190" stroke={soft} strokeWidth="2.6" />
          <path d="M210 174 L245 140 L272 152 L310 92 L346 116" fill="none" stroke="#fde047" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="310" cy="92" r="9" fill="#fde047" />
          <path d="M215 198 L345 198" stroke={glow} strokeWidth="3" strokeDasharray="8 6" />
        </g>
      );
    case 'antikorupsi_integrity':
      return (
        <g>
          <line x1="200" y1="70" x2="200" y2="196" stroke={soft} strokeWidth="5" strokeLinecap="round" />
          <line x1="145" y1="196" x2="255" y2="196" stroke={glow} strokeWidth="6" strokeLinecap="round" />
          <line x1="108" y1="98" x2="292" y2="98" stroke={glow} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="200" cy="70" r="10" fill="#fde047" />
          <path d="M108 98 L82 148 L134 148 Z" fill={accent} opacity="0.72" stroke={soft} strokeWidth="1.5" />
          <path d="M292 98 L266 148 L318 148 Z" fill={accent} opacity="0.72" stroke={soft} strokeWidth="1.5" />
          <path d="M178 122 L200 108 L222 122 L222 146 C222 162, 200 174, 200 174 C200 174, 178 162, 178 146 Z" fill="#0f172a" stroke="#fde047" strokeWidth="2.4" />
          <path d="M190 142 L197 149 L212 134" fill="none" stroke="#fde047" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'bk_compass':
    case 'bk_mind':
      return (
        <g>
          <circle cx="200" cy="134" r="62" fill={accent} opacity="0.2" stroke={glow} strokeWidth="3" />
          <circle cx="200" cy="134" r="46" fill="none" stroke={soft} strokeWidth="1.5" strokeDasharray="4 4" />
          <polygon points="200,82 214,134 200,148 186,134" fill="#fde047" />
          <polygon points="200,186 214,134 200,120 186,134" fill={accent} />
          <circle cx="200" cy="134" r="7" fill="#0f172a" stroke={soft} strokeWidth="2" />
          <text x="200" y="64" fill={soft} fontSize="11" fontWeight="800" textAnchor="middle">TUJUAN</text>
          <circle cx="88" cy="112" r="22" fill="#0f172a" opacity="0.55" stroke={soft} strokeWidth="1.5" />
          <text x="88" y="116" fill={glow} fontSize="9.5" fontWeight="800" textAnchor="middle">MINAT</text>
          <circle cx="312" cy="112" r="22" fill="#0f172a" opacity="0.55" stroke={soft} strokeWidth="1.5" />
          <text x="312" y="116" fill={glow} fontSize="9.5" fontWeight="800" textAnchor="middle">BAKAT</text>
        </g>
      );
    case 'info_code':
    case 'info_network':
      return (
        <g>
          <rect x="64" y="72" width="272" height="128" rx="14" fill="#020617" opacity="0.78" stroke={accent} strokeWidth="2" />
          <circle cx="88" cy="92" r="5" fill="#fb7185" />
          <circle cx="105" cy="92" r="5" fill="#fde047" />
          <circle cx="122" cy="92" r="5" fill="#4ade80" />
          <text x="84" y="124" fill={glow} fontSize="13" fontFamily="monospace" fontWeight="700">{'def solusi(data):'}</text>
          <text x="100" y="146" fill={soft} fontSize="12" fontFamily="monospace">{'if data.valid:'}</text>
          <text x="116" y="168" fill="#fde047" fontSize="12" fontFamily="monospace">{'return proses(data)'}</text>
          <circle cx="294" cy="152" r="22" fill={accent} opacity="0.22" stroke={glow} strokeWidth="1.8" />
          <text x="294" y="156" fill={glow} fontSize="11" fontWeight="800" textAnchor="middle">{'{ }'}</text>
        </g>
      );
    case 'ai_neural':
    case 'ai_data':
      return (
        <g>
          {[[88, 96], [88, 138], [88, 180]].map(([x1, y1]) =>
            [[200, 82], [200, 124], [200, 166], [200, 198]].map(([x2, y2]) => (
              <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={soft} strokeWidth="1.4" opacity="0.38" />
            )),
          )}
          {[[200, 82], [200, 124], [200, 166], [200, 198]].map(([x1, y1]) =>
            [[312, 112], [312, 162]].map(([x2, y2]) => (
              <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={glow} strokeWidth="1.8" opacity="0.55" />
            )),
          )}
          {[[88, 96], [88, 138], [88, 180]].map(([cx, cy], i) => (
            <circle key={`l${i}`} cx={cx} cy={cy} r="13" fill={accent} stroke={soft} strokeWidth="2" />
          ))}
          {[[200, 82], [200, 124], [200, 166], [200, 198]].map(([cx, cy], i) => (
            <circle key={`m${i}`} cx={cx} cy={cy} r="14" fill="#0f172a" stroke={glow} strokeWidth="2.5" />
          ))}
          {[[312, 112], [312, 162]].map(([cx, cy], i) => (
            <circle key={`r${i}`} cx={cx} cy={cy} r="16" fill="#fde047" stroke="#0f172a" strokeWidth="2.5" />
          ))}
        </g>
      );
    case 'lampung_tapis':
    case 'lampung_aksara':
      return (
        <g>
          <path d="M40 80 L80 62 L120 80 L160 62 L200 80 L240 62 L280 80 L320 62 L360 80" fill="none" stroke="#fde047" strokeWidth="3.5" />
          <path d="M40 198 L80 180 L120 198 L160 180 L200 198 L240 180 L280 198 L320 180 L360 198" fill="none" stroke="#fde047" strokeWidth="3.5" />
          <polygon points="200,90 250,130 200,170 150,130" fill={accent} opacity="0.28" stroke="#fde047" strokeWidth="2.8" />
          <polygon points="200,104 232,130 200,156 168,130" fill="#0f172a" opacity="0.72" stroke={soft} strokeWidth="1.6" />
          <text x="200" y="136" fill="#fde047" fontSize="14" fontWeight="900" textAnchor="middle">KA·GA·NGA</text>
          <circle cx="96" cy="130" r="18" fill="none" stroke={glow} strokeWidth="2.4" />
          <circle cx="304" cy="130" r="18" fill="none" stroke={glow} strokeWidth="2.4" />
          <text x="96" y="135" fill={soft} fontSize="10" fontWeight="800" textAnchor="middle">PIIL</text>
          <text x="304" y="135" fill={soft} fontSize="10" fontWeight="800" textAnchor="middle">ADAT</text>
        </g>
      );
    case 'phys_wave':
    case 'phys_energy':
    case 'phys_modern':
      return (
        <g>
          <path d="M42 134 Q78 68, 114 134 T186 134 T258 134 T330 134" fill="none" stroke={glow} strokeWidth="4" strokeLinecap="round" />
          <path d="M42 134 Q78 190, 114 134 T186 134 T258 134 T330 134" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="6 4" opacity="0.8" />
          <line x1="42" y1="134" x2="358" y2="134" stroke={soft} strokeWidth="1.5" opacity="0.45" />
          <circle cx="200" cy="134" r="24" fill="#0f172a" opacity="0.72" stroke="#fde047" strokeWidth="2.2" />
          <text x="200" y="139" fill="#fde047" fontSize="12" fontWeight="900" textAnchor="middle">E=mc²</text>
        </g>
      );
    case 'chem_green':
    case 'chem_reaction':
      return (
        <g>
          <path d="M104 72 L134 72 L134 116 L170 184 Q174 196 162 196 L76 196 Q64 196 68 184 L104 116 Z" fill={accent} opacity="0.32" stroke={glow} strokeWidth="3" />
          <path d="M84 166 L154 166 L166 190 Q168 194 160 194 L78 194 Q70 194 72 190 Z" fill={glow} opacity="0.75" />
          <circle cx="110" cy="142" r="6" fill={soft} />
          <circle cx="128" cy="126" r="4" fill="#fde047" />
          <circle cx="116" cy="100" r="5" fill={glow} />
          <polygon points="274,84 316,108 316,156 274,180 232,156 232,108" fill="none" stroke={glow} strokeWidth="3" />
          <polygon points="274,100 302,116 302,148 274,164 246,148 246,116" fill={accent} opacity="0.28" />
          <circle cx="274" cy="132" r="10" fill="#fde047" />
        </g>
      );
    case 'chem_atom':
    case 'chem_bond':
    case 'chem_organic':
    default:
      return (
        <g>
          <ellipse cx="145" cy="132" rx="68" ry="26" fill="none" stroke={glow} strokeWidth="2.5" transform="rotate(-24 145 132)" />
          <ellipse cx="145" cy="132" rx="68" ry="26" fill="none" stroke={accent} strokeWidth="2.5" transform="rotate(36 145 132)" />
          <ellipse cx="145" cy="132" rx="68" ry="26" fill="none" stroke={soft} strokeWidth="2" transform="rotate(96 145 132)" opacity="0.7" />
          <circle cx="145" cy="132" r="18" fill="#fde047" />
          <circle cx="139" cy="126" r="5" fill="#f97316" />
          <circle cx="151" cy="137" r="5" fill="#ef4444" />
          <circle cx="204" cy="106" r="7" fill={glow} />
          <circle cx="96" cy="166" r="7" fill={accent} />
          <line x1="252" y1="158" x2="294" y2="108" stroke={soft} strokeWidth="3.5" />
          <line x1="294" y1="108" x2="338" y2="148" stroke={soft} strokeWidth="3.5" />
          <circle cx="252" cy="158" r="14" fill={accent} stroke={soft} strokeWidth="2" />
          <circle cx="294" cy="108" r="18" fill={glow} stroke="#0f172a" strokeWidth="2" />
          <circle cx="338" cy="148" r="14" fill="#fb7185" stroke={soft} strokeWidth="2" />
        </g>
      );
  }
}

export function CuratedBookCoverSvg({
  illustration,
  alt,
  className = 'h-full w-full',
}: {
  illustration: BahanAjarIllustration;
  alt: string;
  className?: string;
}) {
  const pal = PALETTES[illustration.palette] || PALETTES.indigo;
  const gradId = `cg-${illustration.palette}-${illustration.motif}`;

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${pal.bg1} 0%, ${pal.bg2} 55%, ${pal.bg3} 100%)` }}
    >
      <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={pal.bg1} />
            <stop offset="55%" stopColor={pal.bg2} />
            <stop offset="100%" stopColor={pal.bg3} />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${gradId})`} />
        <circle cx="340" cy="40" r="110" fill={pal.glow} opacity="0.12" />
        <circle cx="48" cy="220" r="90" fill={pal.accent} opacity="0.14" />

        {/* Header editorial label */}
        <rect x="18" y="18" width="364" height="32" rx="10" fill="#0f172a" opacity="0.48" />
        <text x="32" y="38" fill={pal.accentSoft} fontFamily="sans-serif" fontSize="10" fontWeight="800" letterSpacing="0.8">
          {illustration.eyebrow.slice(0, 40).toUpperCase()}
        </text>

        {/* Visual motif artwork */}
        {renderMotif(illustration.motif, pal.accent, pal.accentSoft, pal.glow)}

        {/* Headline ribbon */}
        <rect x="0" y="218" width="400" height="82" fill="#0f172a" opacity="0.86" />
        <line x1="0" y1="218" x2="400" y2="218" stroke={pal.accent} strokeWidth="2.5" />
        <text x="200" y="242" fill="#ffffff" fontFamily="sans-serif" fontSize="12.5" fontWeight="800" textAnchor="middle">
          {illustration.headline.slice(0, 46)}
        </text>

        {/* 3 visual chips */}
        <g fontFamily="sans-serif" fontSize="8.6" fontWeight="800" textAnchor="middle">
          {illustration.chips.map((chip, i) => {
            const x = 16 + i * 124;
            return (
              <g key={i}>
                <rect x={x} y="256" width="118" height="26" rx="13" fill={pal.chipBg} />
                <text x={x + 59} y="272.5" fill={pal.chipText}>
                  {chip.slice(0, 20)}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
