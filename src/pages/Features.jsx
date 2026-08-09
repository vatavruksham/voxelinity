import { Type, ImagePlus, Palette, Mountain, Download, Zap } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import SectionHeading from '../components/ui/SectionHeading';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import { WireCube, OctahedronSVG, IsoVoxelStack } from '../components/ui/WireMesh';
import { features } from '../data/features';

const iconComponents = { Type, ImagePlus, Palette, Mountain, Download, Zap };

function FeatureVisual({ kind }) {
  if (kind === 'octa') return <OctahedronSVG className="h-28 w-28" />;
  if (kind === 'voxel') return <IsoVoxelStack className="h-28 w-32" />;
  return (
    <div className="scale-75">
      <WireCube size="sm" />
    </div>
  );
}

export default function Features() {
  useDocumentTitle('Features - Voxelinity');

  return (
    <>
      <section className="bg-surface-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Platform Features"
            title="AI-Powered 3D Asset Creation"
            subtitle="Generate, texture, optimize, and export production-ready 3D — built for real pipelines."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => {
            const Icon = iconComponents[feature.icon] || Type;
            return (
              <AnimateOnScroll key={feature.id} delay={idx * 80}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface-100 transition-all duration-300 hover:border-primary/40 hover:shadow-glow">
                  <div className="relative flex h-44 items-center justify-center overflow-hidden bg-surface-50">
                    <div className="studio-grid absolute inset-0 opacity-50" />
                    <div className="relative z-10 opacity-90">
                      <FeatureVisual kind={feature.visual} />
                    </div>
                    <span className="absolute left-3 top-3 rounded-full border border-primary/30 bg-surface/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary">
                      {feature.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15">
                        <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-ink-soft">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </section>
    </>
  );
}
