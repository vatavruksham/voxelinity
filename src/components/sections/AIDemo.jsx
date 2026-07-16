import { useEffect, useRef, useState } from 'react';
import {
  Loader2,
  Box,
  RotateCcw,
  CheckCircle2,
  User,
  Car,
  Mountain,
  Gem,
  Palette,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { GeneratedMeshPreview, WireCube } from '../ui/WireMesh';

const assetTypes = [
  { id: 'character', label: 'Character', icon: User },
  { id: 'vehicle', label: 'Vehicle', icon: Car },
  { id: 'environment', label: 'Environment', icon: Mountain },
  { id: 'prop', label: 'Prop', icon: Gem },
  { id: 'texture', label: 'Texture', icon: Palette },
];

const styles = ['Realistic', 'Stylized', 'Low-Poly', 'Voxel'];

const samplePrompts = {
  character: 'A medieval knight in full plate armor with a flowing cape and glowing sword',
  vehicle: 'A futuristic hover-bike with neon accents and sleek aerodynamic body',
  environment: 'A mystical forest clearing with ancient ruins and bioluminescent plants',
  prop: 'A treasure chest overflowing with gold coins and magical gems',
  texture: 'Weathered stone brick wall with moss growing in the cracks',
};

const exportFormats = ['glTF', 'FBX', 'OBJ', 'USD'];

export default function AIDemo() {
  const [selectedType, setSelectedType] = useState('character');
  const [selectedStyle, setSelectedStyle] = useState('Realistic');
  const [prompt, setPrompt] = useState(samplePrompts.character);
  const [status, setStatus] = useState('idle');
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
    },
    []
  );

  const reset = () => {
    clearTimeout(timerRef.current);
    setStatus('idle');
  };

  const handleTypeChange = (type) => {
    setSelectedType(type);
    setPrompt(samplePrompts[type]);
    reset();
  };

  const generate = () => {
    if (!prompt.trim()) return;
    setStatus('loading');
    timerRef.current = setTimeout(() => setStatus('done'), 2200);
  };

  return (
    <section id="demo" className="relative scroll-mt-24 overflow-hidden bg-surface-50 py-20">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Live Studio Demo"
          title="Generate a Mesh From a Prompt"
          subtitle="Pick an asset type and style, describe what you need, and watch Voxelinity build a 3D preview — no sign-up."
        />

        <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-surface-100/90 p-6 shadow-card sm:p-8">
          <div className="mb-6">
            <p className="mb-3 text-sm font-semibold text-ink">1. Asset type</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {assetTypes.map((at) => {
                const Icon = at.icon;
                const active = selectedType === at.id;
                return (
                  <button
                    key={at.id}
                    type="button"
                    onClick={() => handleTypeChange(at.id)}
                    aria-pressed={active}
                    className={`flex flex-col items-center gap-2 rounded-xl border p-3 transition-all duration-300 ${
                      active
                        ? 'border-primary bg-primary/10 shadow-glow'
                        : 'border-white/10 bg-surface-50 hover:border-primary/40'
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${active ? 'text-primary' : 'text-ink-muted'}`} />
                    <span className={`text-xs font-medium ${active ? 'text-primary' : 'text-ink-soft'}`}>
                      {at.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-6">
            <p className="mb-3 text-sm font-semibold text-ink">2. Style</p>
            <div className="flex flex-wrap gap-2">
              {styles.map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => {
                    setSelectedStyle(style);
                    reset();
                  }}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    selectedStyle === style
                      ? 'bg-primary text-surface shadow-glow'
                      : 'border border-white/10 bg-surface-50 text-ink-soft hover:border-primary/40'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <p className="mb-3 text-sm font-semibold text-ink">3. Prompt</p>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              className="w-full resize-none rounded-xl border border-white/10 bg-surface-50 p-4 text-sm text-ink placeholder-ink-muted transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              placeholder="Describe the 3D asset you want to generate..."
            />
          </div>

          {status === 'idle' && (
            <div className="mb-6 text-center">
              <button
                type="button"
                onClick={generate}
                className="btn-glow inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent px-8 py-3 text-base font-semibold text-surface transition-all duration-300 hover:brightness-110"
              >
                <Box className="h-5 w-5" aria-hidden="true" />
                Generate 3D
              </button>
            </div>
          )}

          <div className="min-h-[320px] overflow-hidden rounded-2xl border border-white/10 bg-surface-50">
            {status === 'done' ? (
              <div className="animate-fade-in p-5">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent" />
                    <h3 className="text-sm font-semibold text-ink">
                      {selectedStyle} {assetTypes.find((a) => a.id === selectedType)?.label} — ready
                    </h3>
                  </div>
                  <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
                    Mesh preview
                  </span>
                </div>

                <GeneratedMeshPreview type={selectedType} styleLabel={selectedStyle} />

                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-lg border border-white/10 bg-surface-100 p-3 text-center">
                    <p className="text-lg font-bold text-primary">12.4k</p>
                    <p className="text-[10px] text-ink-muted">Polygons</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-surface-100 p-3 text-center">
                    <p className="text-lg font-bold text-accent">4</p>
                    <p className="text-[10px] text-ink-muted">PBR maps</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-surface-100 p-3 text-center">
                    <p className="text-lg font-bold text-ink">8.2s</p>
                    <p className="text-[10px] text-ink-muted">Gen time</p>
                  </div>
                </div>

                <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wide text-ink-soft">
                  Export formats
                </p>
                <div className="flex flex-wrap gap-2">
                  {exportFormats.map((fmt) => (
                    <div
                      key={fmt}
                      className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-surface-100 px-3 py-2"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span className="text-xs font-medium text-ink-soft">{fmt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : status === 'loading' ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="relative animate-generate-pulse">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-primary">
                  Building {selectedStyle.toLowerCase()} {selectedType} mesh…
                </p>
                <p className="max-w-xs text-xs text-ink-muted">
                  Reconstructing geometry · UV unwrap · PBR materials
                </p>
              </div>
            ) : (
              <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 p-8 text-center">
                <div className="opacity-40">
                  <WireCube size="sm" />
                </div>
                <p className="mt-4 max-w-xs text-sm text-ink-muted">
                  Your rotating mesh preview appears here after Generate 3D.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {status === 'done' && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary/50 bg-transparent px-8 py-3 text-base font-semibold text-primary transition-all hover:bg-primary/10"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Try Another
              </button>
            )}
            <p className="text-xs text-ink-muted">Simulated studio preview · demo only</p>
          </div>
        </div>
      </div>
    </section>
  );
}
