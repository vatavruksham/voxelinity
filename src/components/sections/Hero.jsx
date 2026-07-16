import { useEffect, useState } from 'react';
import { Sparkles, ArrowRight, Box } from 'lucide-react';
import Button from '../ui/Button';
import { WireCube, OctahedronSVG, IsoVoxelStack, OrbitRings, StudioFloor } from '../ui/WireMesh';

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const cls = () =>
    `transition-all duration-700 ease-out motion-reduce:transition-none ${
      mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
    }`;
  const sty = (delay) => ({ transitionDelay: mounted ? `${delay}ms` : '0ms' });

  return (
    <section className="relative min-h-[min(92vh,900px)] overflow-hidden bg-surface flex flex-col justify-center">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(34,211,238,0.16),transparent_50%),radial-gradient(ellipse_at_75%_60%,rgba(163,230,53,0.1),transparent_45%),linear-gradient(180deg,#05080f_0%,#071018_50%,#05080f_100%)]" />
        <div className="studio-grid absolute inset-0 opacity-60" />
        <StudioFloor className="absolute bottom-[-8%] left-[-10%] right-[-10%] h-[42%] opacity-50" />

        <div className="absolute left-[6%] top-[22%] opacity-50 hidden sm:block">
          <WireCube size="sm" theme="Stylized" />
        </div>
        <div className="absolute right-[8%] top-[18%] opacity-45 hidden md:block">
          <OctahedronSVG className="h-28 w-28" theme="Low-Poly" />
        </div>
        <div className="absolute right-[18%] bottom-[18%] opacity-55 hidden lg:block">
          <IsoVoxelStack className="h-28 w-32" theme="Voxel" />
        </div>
        <div className="absolute left-[18%] bottom-[14%] opacity-35 hidden xl:block">
          <WireCube size="sm" theme="Realistic" />
        </div>

        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#05080f_92%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <span
            className={`${cls()} inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary backdrop-blur`}
            style={sty(0)}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            AI 3D Asset Generation
          </span>

          <h1
            className={`${cls()} mt-6 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl leading-tight`}
            style={sty(80)}
          >
            Generate{' '}
            <span className="gradient-text">Production-Ready 3D With AI</span>
          </h1>

          <p
            className={`${cls()} mt-6 max-w-xl text-lg leading-relaxed text-ink-soft`}
            style={sty(160)}
          >
            Generate clean meshes, PBR materials, and export-ready assets for games,
            film, and AR — from a text prompt or a single reference image.
          </p>

          <div
            className={`${cls()} mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center`}
            style={sty(240)}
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
        </div>

        <div
          className={`pointer-events-none absolute right-[2%] top-1/2 hidden h-[280px] w-[280px] -translate-y-1/2 lg:block transition-opacity duration-1000 ${
            mounted ? 'opacity-80' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          <OrbitRings className="absolute inset-0" />
          <div className="absolute inset-0 flex items-center justify-center">
            <WireCube size="lg" theme="Realistic" />
          </div>
        </div>
      </div>
    </section>
  );
}
