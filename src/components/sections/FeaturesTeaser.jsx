import { Link } from 'react-router-dom';
import { Type, ImagePlus, Palette, Download, ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { WireCube, OctahedronSVG, IsoVoxelStack } from '../ui/WireMesh';

const showcases = [
  {
    id: 'text',
    title: 'Text-to-3D',
    copy: 'Type a prompt. Get a mesh with materials in seconds.',
    icon: Type,
    visual: 'cube',
  },
  {
    id: 'image',
    title: 'Image-to-3D',
    copy: 'Upload a sketch or photo — reconstruct depth and form.',
    icon: ImagePlus,
    visual: 'octa',
  },
  {
    id: 'pbr',
    title: 'PBR Texturing',
    copy: 'Seamless albedo, normal, roughness, and metal maps.',
    icon: Palette,
    visual: 'voxel',
  },
  {
    id: 'export',
    title: 'Multi-format Export',
    copy: 'glTF, FBX, OBJ, USD — engine and print ready.',
    icon: Download,
    visual: 'cube',
  },
];

function MiniVisual({ kind }) {
  if (kind === 'octa') return <OctahedronSVG className="h-20 w-20 opacity-90" theme="Low-Poly" />;
  if (kind === 'voxel') return <IsoVoxelStack className="h-20 w-24 opacity-90" theme="Voxel" />;
  return (
    <div className="origin-center scale-[0.55]">
      <WireCube size="sm" theme="Realistic" />
    </div>
  );
}

export default function FeaturesTeaser() {
  return (
    <section className="bg-surface-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Capabilities" title="A Studio Built for Real 3D Work" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {showcases.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface-100 p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-glow"
              >
                <div className="studio-grid absolute inset-0 opacity-40" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">{item.copy}</p>
                  </div>
                  <div className="shrink-0 pt-2 opacity-70 transition-opacity group-hover:opacity-100">
                    <MiniVisual kind={item.visual} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/features"
            className="inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-primary-light"
          >
            View all features
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
