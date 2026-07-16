import useDocumentTitle from '../hooks/useDocumentTitle';
import SectionHeading from '../components/ui/SectionHeading';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import { team } from '../data/team';

export default function About() {
  useDocumentTitle('About — Voxelinity');

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-surface-100 to-surface-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Our Story"
            title="Making 3D Accessible to Everyone"
            subtitle="Founded in Amsterdam in 2024, Voxelinity was born from a simple belief: creating professional 3D content should take seconds, not weeks."
          />
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimateOnScroll>
          <div className="rounded-2xl border border-white/10 bg-surface-100/90 p-8 shadow-card backdrop-blur">
            <h3 className="font-display text-xl font-bold text-ink mb-4">Our Mission</h3>
            <p className="text-ink-soft leading-relaxed mb-4">
              3D content creation has always been a bottleneck. Game developers wait weeks for assets.
              Indie creators struggle with complex tools. Studios burn budgets on outsourced modeling.
              We believe that should change.
            </p>
            <p className="text-ink-soft leading-relaxed mb-4">
              Voxelinity makes professional 3D asset creation accessible to everyone by harnessing
              the power of generative AI. Describe what you need — a character, an environment, a prop —
              and our AI creates production-ready 3D models in seconds, not weeks.
            </p>
            <p className="text-ink-soft leading-relaxed">
              From solo indie developers to AAA studios, from architectural visualization to VFX pipelines,
              Voxelinity gives every creator the power to generate the 3D content they need — at a fraction
              of the traditional cost and time.
            </p>
          </div>
        </AnimateOnScroll>
      </section>

      {/* Story */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimateOnScroll delay={100}>
          <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-primary/5 to-accent/5 p-8">
            <h3 className="font-display text-xl font-bold text-ink mb-4">How It Started</h3>
            <p className="text-ink-soft leading-relaxed mb-4">
              In 2024, our founding team watched a game studio in Amsterdam spend three months and
              over €50,000 on 3D asset production for a single level. The models needed constant
              revision, the pipeline was fragile, and the timeline kept slipping.
            </p>
            <p className="text-ink-soft leading-relaxed">
              We knew there had to be a better way. Combining expertise in AI research, 3D graphics,
              and product design, we built Voxelinity — a platform that lets any creator describe what
              they need and have production-ready 3D assets generated instantly, with clean topology,
              proper materials, and multi-format export.
            </p>
          </div>
        </AnimateOnScroll>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
        <h3 className="mb-8 text-center font-display text-2xl font-bold text-ink">
          Our Team
        </h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, idx) => (
            <AnimateOnScroll key={member.name} delay={idx * 100}>
              <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-surface-100/90 p-6 text-center shadow-card backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  className="h-20 w-20 rounded-full border-2 border-white/10 bg-surface-100 shadow-card"
                />
                <h4 className="mt-4 font-display font-semibold text-ink">
                  {member.name}
                </h4>
                <p className="text-sm text-primary font-medium">{member.title}</p>
                <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                  {member.bio}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </section>
    </>
  );
}
