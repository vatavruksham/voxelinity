/** Type-specific CSS/SVG 3D previews for Voxelinity studio demo. */

const styleThemes = {
  Realistic: {
    stroke: 'rgba(34,211,238,0.9)',
    fill: 'rgba(34,211,238,0.14)',
    accent: 'rgba(163,230,53,0.55)',
    glow: 'rgba(34,211,238,0.4)',
    label: 'PBR shaded',
  },
  Stylized: {
    stroke: 'rgba(167,139,250,0.95)',
    fill: 'rgba(167,139,250,0.18)',
    accent: 'rgba(244,114,182,0.55)',
    glow: 'rgba(167,139,250,0.45)',
    label: 'stylized shade',
  },
  'Low-Poly': {
    stroke: 'rgba(251,191,36,0.95)',
    fill: 'rgba(251,191,36,0.14)',
    accent: 'rgba(34,211,238,0.5)',
    glow: 'rgba(251,191,36,0.4)',
    label: 'faceted mesh',
  },
  Voxel: {
    stroke: 'rgba(163,230,53,0.95)',
    fill: 'rgba(163,230,53,0.2)',
    accent: 'rgba(34,211,238,0.55)',
    glow: 'rgba(163,230,53,0.45)',
    label: 'voxel blocks',
  },
};

export function WireCube({ size = 'md', className = '', style, theme = 'Realistic' }) {
  const sizeClass =
    size === 'lg' ? 'wire-cube wire-cube--lg' : size === 'sm' ? 'wire-cube wire-cube--sm' : 'wire-cube';
  const t = styleThemes[theme] || styleThemes.Realistic;

  return (
    <div className={`scene-3d ${className}`} style={style} aria-hidden="true">
      <div
        className={`${sizeClass} mesh-preserve`}
        style={{
          '--wire-stroke': t.stroke,
          '--wire-fill': t.fill,
          '--wire-accent': t.accent,
          '--wire-glow': t.glow,
        }}
      >
        <div className="wire-face wire-face-front" />
        <div className="wire-face wire-face-back" />
        <div className="wire-face wire-face-right" />
        <div className="wire-face wire-face-left" />
        <div className="wire-face wire-face-top" />
        <div className="wire-face wire-face-bottom" />
      </div>
    </div>
  );
}

export function OctahedronSVG({ className = '', theme = 'Realistic' }) {
  const t = styleThemes[theme] || styleThemes.Realistic;
  return (
    <div className={`scene-3d inline-block ${className}`} aria-hidden="true">
      <svg
        className="origin-center animate-spin3d-slow"
        viewBox="0 0 120 120"
        fill="none"
        style={{ width: '100%', height: '100%', filter: `drop-shadow(0 0 12px ${t.glow})` }}
      >
        <polygon points="60,8 108,60 60,112 12,60" stroke={t.stroke} strokeWidth="1.5" fill={t.fill} />
        <polygon points="60,8 108,60 60,60" stroke={t.accent} strokeWidth="1" fill={t.fill} opacity="0.9" />
        <polygon points="60,60 108,60 60,112" stroke={t.stroke} strokeWidth="1" fill={t.fill} opacity="0.7" />
        <line x1="60" y1="8" x2="60" y2="112" stroke={t.accent} strokeWidth="1" opacity="0.55" />
        <line x1="12" y1="60" x2="108" y2="60" stroke={t.stroke} strokeWidth="1" opacity="0.55" />
      </svg>
    </div>
  );
}

export function IsoVoxelStack({ className = '', theme = 'Voxel' }) {
  const t = styleThemes[theme] || styleThemes.Voxel;
  const blocks = [
    { x: 40, y: 70, o: 0.9 },
    { x: 70, y: 55, o: 0.85 },
    { x: 100, y: 70, o: 0.8 },
    { x: 70, y: 40, o: 0.95 },
    { x: 55, y: 85, o: 0.75 },
    { x: 85, y: 85, o: 0.7 },
  ];

  return (
    <svg className={`iso-voxel ${className}`} viewBox="0 0 160 140" fill="none" aria-hidden="true">
      {blocks.map((b, i) => (
        <g key={i} transform={`translate(${b.x}, ${b.y})`}>
          <polygon points="0,-18 22,-9 0,0 -22,-9" fill={t.stroke} opacity={b.o} />
          <polygon points="-22,-9 0,0 0,18 -22,9" fill={t.fill} opacity={0.9} />
          <polygon points="0,0 22,-9 22,9 0,18" fill={t.accent} opacity={0.7} />
        </g>
      ))}
    </svg>
  );
}

export function OrbitRings({ className = '' }) {
  return (
    <div className={`orbit-stage ${className}`} aria-hidden="true">
      <div className="orbit-ring orbit-ring--a" />
      <div className="orbit-ring orbit-ring--b" />
      <div className="orbit-ring orbit-ring--c" />
    </div>
  );
}

export function StudioFloor({ className = '' }) {
  return <div className={`studio-floor ${className}`} aria-hidden="true" />;
}

/** Knight / character wire silhouette */
function CharacterMesh({ theme, size = 'md' }) {
  const t = styleThemes[theme] || styleThemes.Realistic;
  const isVoxel = theme === 'Voxel';
  const sizeClass =
    size === 'lg' ? 'mesh-float h-56 w-48 sm:h-64 sm:w-56' : 'mesh-float h-44 w-40';
  return (
    <svg
      viewBox="0 0 160 180"
      className={sizeClass}
      style={{ filter: `drop-shadow(0 0 14px ${t.glow})` }}
      aria-hidden="true"
    >
      {/* cape */}
      <path d="M48 70 Q30 110 42 155 L70 150 Q58 110 62 78 Z" fill={t.fill} stroke={t.accent} strokeWidth="1.2" />
      <path d="M112 70 Q130 110 118 155 L90 150 Q102 110 98 78 Z" fill={t.fill} stroke={t.accent} strokeWidth="1.2" />
      {/* torso armor */}
      {isVoxel ? (
        <>
          <rect x="58" y="68" width="44" height="28" rx="2" fill={t.fill} stroke={t.stroke} />
          <rect x="62" y="96" width="36" height="26" rx="2" fill={t.fill} stroke={t.stroke} />
        </>
      ) : (
        <path
          d="M55 68 L80 58 L105 68 L108 100 L95 125 L65 125 L52 100 Z"
          fill={t.fill}
          stroke={t.stroke}
          strokeWidth="1.6"
        />
      )}
      {/* helmet */}
      <ellipse cx="80" cy="42" rx="22" ry="24" fill={t.fill} stroke={t.stroke} strokeWidth="1.6" />
      <path d="M62 44 H98" stroke={t.accent} strokeWidth="2" />
      <path d="M80 18 L80 32" stroke={t.stroke} strokeWidth="2" />
      {/* legs */}
      <path d="M68 125 L62 168" stroke={t.stroke} strokeWidth="3" strokeLinecap="round" />
      <path d="M92 125 L98 168" stroke={t.stroke} strokeWidth="3" strokeLinecap="round" />
      {/* sword */}
      <path d="M118 55 L148 28" stroke={t.accent} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M112 48 L126 62" stroke={t.stroke} strokeWidth="2" />
      {/* facet lines for low-poly feel */}
      {theme === 'Low-Poly' && (
        <>
          <path d="M80 58 L95 90 L65 90 Z" fill="none" stroke={t.accent} strokeWidth="1" opacity="0.7" />
          <path d="M55 68 L80 90 L52 100" fill="none" stroke={t.accent} strokeWidth="1" opacity="0.5" />
        </>
      )}
    </svg>
  );
}

/** Hover-bike / vehicle wire silhouette */
function VehicleMesh({ theme }) {
  const t = styleThemes[theme] || styleThemes.Realistic;
  return (
    <svg
      viewBox="0 0 200 120"
      className="mesh-float h-36 w-52"
      style={{ filter: `drop-shadow(0 0 14px ${t.glow})` }}
      aria-hidden="true"
    >
      {/* body */}
      <path
        d="M28 72 C40 48 70 38 110 40 C145 42 170 55 178 70 L168 78 C150 68 120 62 90 64 C60 66 40 72 32 80 Z"
        fill={t.fill}
        stroke={t.stroke}
        strokeWidth="1.8"
      />
      {/* cockpit */}
      <ellipse cx="95" cy="52" rx="28" ry="14" fill={t.fill} stroke={t.accent} strokeWidth="1.4" />
      {/* thrusters */}
      <ellipse cx="38" cy="78" rx="16" ry="8" fill={t.fill} stroke={t.stroke} strokeWidth="1.4" />
      <ellipse cx="155" cy="76" rx="14" ry="7" fill={t.fill} stroke={t.stroke} strokeWidth="1.4" />
      {/* neon accents */}
      <path d="M50 68 H160" stroke={t.accent} strokeWidth="2" opacity="0.85" />
      <path d="M70 58 H125" stroke={t.accent} strokeWidth="1.5" opacity="0.6" />
      {/* low-poly facets */}
      {theme === 'Low-Poly' && (
        <>
          <path d="M40 70 L90 48 L140 70" fill="none" stroke={t.accent} strokeWidth="1" />
          <path d="M90 48 L110 70 L70 70 Z" fill="none" stroke={t.stroke} strokeWidth="1" opacity="0.6" />
        </>
      )}
      {theme === 'Voxel' && (
        <>
          <rect x="70" y="48" width="50" height="18" fill={t.fill} stroke={t.stroke} opacity="0.8" />
          <rect x="50" y="66" width="100" height="14" fill={t.fill} stroke={t.stroke} opacity="0.7" />
        </>
      )}
    </svg>
  );
}

/** Forest / ruins environment */
function EnvironmentMesh({ theme }) {
  const t = styleThemes[theme] || styleThemes.Realistic;
  return (
    <svg
      viewBox="0 0 200 140"
      className="mesh-float h-40 w-52"
      style={{ filter: `drop-shadow(0 0 12px ${t.glow})` }}
      aria-hidden="true"
    >
      {/* ground plane */}
      <polygon points="20,110 100,90 180,110 100,130" fill={t.fill} stroke={t.stroke} strokeWidth="1.4" />
      {/* ruins */}
      <path d="M70 90 L70 55 L88 48 L88 95 Z" fill={t.fill} stroke={t.stroke} strokeWidth="1.4" />
      <path d="M92 94 L92 42 L118 36 L118 98 Z" fill={t.fill} stroke={t.stroke} strokeWidth="1.4" />
      {/* trees */}
      <path d="M40 100 L40 72" stroke={t.stroke} strokeWidth="3" />
      <path d="M40 72 L28 88 L52 88 Z" fill={t.accent} stroke={t.stroke} strokeWidth="1" />
      <path d="M40 62 L30 78 L50 78 Z" fill={t.accent} stroke={t.stroke} strokeWidth="1" opacity="0.85" />
      <path d="M155 102 L155 68" stroke={t.stroke} strokeWidth="3" />
      <path d="M155 68 L140 88 L170 88 Z" fill={t.accent} stroke={t.stroke} strokeWidth="1" />
      {/* bioluminescent dots */}
      <circle cx="55" cy="100" r="2.5" fill={t.accent} />
      <circle cx="130" cy="105" r="2" fill={t.accent} />
      <circle cx="100" cy="98" r="2.2" fill={t.stroke} />
      {theme === 'Voxel' && (
        <>
          <rect x="72" y="58" width="14" height="30" fill={t.fill} stroke={t.stroke} />
          <rect x="96" y="45" width="18" height="45" fill={t.fill} stroke={t.stroke} />
        </>
      )}
    </svg>
  );
}

/** Treasure chest prop */
function PropMesh({ theme }) {
  const t = styleThemes[theme] || styleThemes.Realistic;
  return (
    <svg
      viewBox="0 0 160 140"
      className="mesh-float h-40 w-44"
      style={{ filter: `drop-shadow(0 0 14px ${t.glow})` }}
      aria-hidden="true"
    >
      {/* chest body isometric */}
      <polygon points="30,80 80,100 130,80 80,60" fill={t.fill} stroke={t.stroke} strokeWidth="1.6" />
      <polygon points="30,80 30,110 80,130 80,100" fill={t.fill} stroke={t.stroke} strokeWidth="1.6" opacity="0.85" />
      <polygon points="80,100 80,130 130,110 130,80" fill={t.fill} stroke={t.stroke} strokeWidth="1.6" opacity="0.7" />
      {/* lid */}
      <polygon points="30,80 80,60 130,80 80,45" fill={t.fill} stroke={t.accent} strokeWidth="1.6" />
      {/* lock + gold */}
      <circle cx="80" cy="88" r="6" fill={t.accent} stroke={t.stroke} />
      <ellipse cx="70" cy="58" rx="5" ry="3" fill={t.accent} opacity="0.9" />
      <ellipse cx="90" cy="55" rx="4" ry="3" fill={t.accent} opacity="0.8" />
      <ellipse cx="80" cy="50" rx="4" ry="2.5" fill={t.stroke} opacity="0.7" />
      {theme === 'Low-Poly' && (
        <path d="M50 70 L80 55 L110 70 L80 85 Z" fill="none" stroke={t.accent} strokeWidth="1" />
      )}
    </svg>
  );
}

/** Brick / PBR texture plane */
function TextureMesh({ theme }) {
  const t = styleThemes[theme] || styleThemes.Realistic;
  return (
    <svg
      viewBox="0 0 180 140"
      className="mesh-float h-40 w-48"
      style={{ filter: `drop-shadow(0 0 12px ${t.glow})` }}
      aria-hidden="true"
    >
      {/* angled plane */}
      <polygon points="25,100 95,45 155,70 85,125" fill={t.fill} stroke={t.stroke} strokeWidth="1.6" />
      {/* brick rows */}
      <g stroke={t.stroke} strokeWidth="1" opacity="0.75">
        <line x1="40" y1="95" x2="100" y2="55" />
        <line x1="48" y1="102" x2="108" y2="62" />
        <line x1="56" y1="109" x2="116" y2="69" />
        <line x1="64" y1="116" x2="124" y2="76" />
        <line x1="35" y1="85" x2="55" y2="110" />
        <line x1="55" y1="72" x2="75" y2="97" />
        <line x1="75" y1="60" x2="95" y2="85" />
        <line x1="95" y1="52" x2="115" y2="77" />
        <line x1="115" y1="58" x2="135" y2="83" />
      </g>
      {/* moss patches */}
      <circle cx="70" cy="88" r="5" fill={t.accent} opacity="0.55" />
      <circle cx="105" cy="72" r="4" fill={t.accent} opacity="0.45" />
      {/* normal-map hint label */}
      <text x="90" y="132" textAnchor="middle" fill={t.stroke} fontSize="9" fontFamily="monospace" opacity="0.8">
        albedo · normal · rough
      </text>
    </svg>
  );
}

const meshComponents = {
  character: CharacterMesh,
  vehicle: VehicleMesh,
  environment: EnvironmentMesh,
  prop: PropMesh,
  texture: TextureMesh,
};

export function GeneratedMeshPreview({ type = 'character', styleLabel = 'Realistic' }) {
  const theme = styleThemes[styleLabel] ? styleLabel : 'Realistic';
  const Mesh = meshComponents[type] || CharacterMesh;
  const meta = styleThemes[theme];

  return (
    <div className="relative flex h-72 flex-col items-center justify-center overflow-hidden rounded-xl border border-primary/25 bg-surface">
      <div className="studio-grid absolute inset-0 opacity-90" />
      <StudioFloor className="absolute bottom-0 left-0 right-0 h-28 opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.16),transparent_60%)]" />

      <div className="relative z-10 flex h-52 w-full items-center justify-center">
        <OrbitRings className="absolute inset-0 opacity-70" />
        <Mesh theme={theme} />
      </div>

      <div className="relative z-10 mb-3 flex flex-wrap items-center justify-center gap-2 px-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-surface-100/80 px-3 py-1 backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
            {styleLabel} · {type}
          </span>
        </span>
        <span className="rounded-full border border-white/10 bg-surface-50/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-ink-muted">
          {meta.label}
        </span>
      </div>
    </div>
  );
}

/** Hero right-rail: production asset preview (SVG mesh, no photos). */
export function HeroAssetPreview() {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-surface-100 p-3 shadow-card sm:p-4">
      <div className="relative flex aspect-[4/3] flex-col overflow-hidden rounded-2xl border border-white/5 bg-surface-50">
        <div className="studio-grid absolute inset-0 opacity-70" />
        <StudioFloor className="absolute bottom-[-12%] left-[-10%] right-[-10%] h-[48%] opacity-80" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.18),transparent_58%)]" />

        <div className="relative z-10 flex items-center justify-between gap-2 px-3 pt-3">
          <span className="rounded-md border border-white/10 bg-surface-200/80 px-2 py-1 font-mono text-[10px] tracking-wide text-ink-muted backdrop-blur">
            ASSET · CHARACTER
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/25 bg-accent/10 px-2 py-1 text-[10px] font-semibold text-accent">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Mesh ready
          </span>
        </div>

        <div className="relative z-10 mx-3 mt-2 rounded-lg border border-primary/20 bg-surface-100/70 px-3 py-2 backdrop-blur">
          <p className="font-mono text-[10px] uppercase tracking-wider text-primary/80">Prompt</p>
          <p className="mt-0.5 text-xs leading-snug text-ink-soft sm:text-sm">
            Medieval knight in plate armor, flowing cape, glowing sword
          </p>
        </div>

        <div className="relative z-10 flex flex-1 items-center justify-center">
          <OrbitRings className="absolute inset-[6%] opacity-65" />
          <CharacterMesh theme="Realistic" size="lg" />
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-3 pb-3">
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-md border border-white/10 bg-surface-200/70 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-ink-muted">
              12.4k tris
            </span>
            <span className="rounded-md border border-white/10 bg-surface-200/70 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-ink-muted">
              PBR maps
            </span>
          </div>
          <span className="rounded-md border border-primary/25 bg-primary/10 px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-primary">
            GLB · FBX · USD
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { label: 'Vehicle', Mesh: VehicleMesh, theme: 'Stylized' },
          { label: 'Prop', Mesh: PropMesh, theme: 'Realistic' },
          { label: 'Env', Mesh: EnvironmentMesh, theme: 'Low-Poly' },
        ].map(({ label, Mesh, theme }) => (
          <div
            key={label}
            className="flex aspect-square flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-surface-50/80 p-1"
          >
            <div className="flex h-[4.5rem] w-full items-center justify-center">
              <div className="origin-center scale-[0.42]">
                <Mesh theme={theme} />
              </div>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
