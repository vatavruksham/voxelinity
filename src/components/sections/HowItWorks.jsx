import { Type, Box, Palette, Download } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const steps = [
  {
    number: '01',
    icon: Type,
    title: 'Prompt',
    description: 'Describe an object or drop a reference image. Voxelinity reads intent, scale, and material cues.',
  },
  {
    number: '02',
    icon: Box,
    title: 'Mesh',
    description: 'AI reconstructs clean geometry with usable topology — not a noisy blob, a pipeline-ready model.',
  },
  {
    number: '03',
    icon: Palette,
    title: 'Texture',
    description: 'PBR maps (albedo, normal, roughness, metal) land on UVs so assets relight correctly in-engine.',
  },
  {
    number: '04',
    icon: Download,
    title: 'Export',
    description: 'Download glTF, FBX, OBJ, or USD and drop straight into Unity, Unreal, Blender, or print tools.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pipeline"
          title="From Prompt to Export-Ready Mesh"
        />

        <div className="relative grid grid-cols-1 gap-0 md:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative flex flex-col p-6 md:px-4">
                {i < steps.length - 1 && (
                  <div
                    className="pointer-events-none absolute right-0 top-10 hidden h-px w-full translate-x-1/2 bg-gradient-to-r from-primary/60 to-accent/40 md:block"
                    aria-hidden="true"
                  />
                )}
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-xs tracking-widest text-primary">{step.number}</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
