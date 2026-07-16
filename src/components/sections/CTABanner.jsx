import { Link } from 'react-router-dom';
import HashLink from '../ui/HashLink';

export default function CTABanner() {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-surface-100 via-surface-50 to-surface-100 px-6 py-16 text-center sm:px-12">
          <div
            className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 right-10 h-48 w-48 rounded-full bg-accent/15 blur-3xl"
            aria-hidden="true"
          />

          <h2 className="relative mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Ship 3D assets at the speed of a prompt
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            Open the studio demo, generate a mesh, and see how Voxelinity fits your
            game, film, or AR pipeline.
          </p>

          <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <HashLink
              to="/#demo"
              className="btn-glow inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-primary to-accent px-8 py-3.5 text-lg font-semibold text-surface transition-all hover:brightness-110"
            >
              Try AI Demo
            </HashLink>
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center rounded-lg border border-primary/50 px-8 py-3.5 text-lg font-semibold text-primary transition-all hover:bg-primary/10"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
