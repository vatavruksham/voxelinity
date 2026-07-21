import { useEffect, useState } from 'react';
import { Sparkles, ArrowRight, Box } from 'lucide-react';
import Button from '../ui/Button';
import { HeroAssetPreview } from '../ui/WireMesh';

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const enter = () =>
    `transition-all duration-700 ease-out motion-reduce:transition-none ${
      mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
    }`;
  const stagger = (ms) => ({ transitionDelay: mounted ? `${ms}ms` : '0ms' });

  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(34,211,238,0.14),transparent_50%),radial-gradient(ellipse_at_80%_70%,rgba(163,230,53,0.08),transparent_45%)]" />
        <div className="studio-grid absolute inset-0 opacity-40" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <span
              className={`${enter()} inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary backdrop-blur`}
              style={stagger(0)}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              AI 3D Asset Generation
            </span>

            <h1
              className={`${enter()} mt-6 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl leading-tight`}
              style={stagger(80)}
            >
              Generate{' '}
              <span className="gradient-text">Production-Ready 3D With AI</span>
            </h1>

            <p
              className={`${enter()} mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft lg:mx-0`}
              style={stagger(160)}
            >
              Generate clean meshes, PBR materials, and export-ready assets for games,
              film, and AR — from a text prompt or a single reference image.
            </p>

            <div
              className={`${enter()} mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start justify-center`}
              style={stagger(240)}
            >
              <Button href="/#demo" size="lg">
                <span className="inline-flex items-center gap-2">
                  <Box className="h-4 w-4" aria-hidden="true" />
                  AI Demo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Button>
              <Button href="/pricing" variant="secondary" size="lg">
                View Pricing
              </Button>
            </div>

            <p
              className={`${enter()} mt-4 text-sm text-ink-muted`}
              style={stagger(300)}
            >
              No free trial needed — test the live AI demo below.
            </p>
          </div>

          <div className={`relative ${enter()}`} style={stagger(320)}>
            <HeroAssetPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
