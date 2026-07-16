import useDocumentTitle from '../hooks/useDocumentTitle';
import SectionHeading from '../components/ui/SectionHeading';

export default function Privacy() {
  useDocumentTitle('Privacy Policy — Voxelinity');

  return (
    <>
      <section className="bg-gradient-to-b from-surface-100 to-surface-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading eyebrow="Legal" title="Privacy Policy" />
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
        <div className="rounded-2xl border border-white/10 bg-surface-100/90 p-8 shadow-card backdrop-blur prose prose-sm max-w-none">
          <p className="text-ink-soft leading-relaxed mb-6">
            Last updated: January 2026
          </p>

          <h3 className="font-display font-bold text-ink">1. Information We Collect</h3>
          <p className="text-ink-soft leading-relaxed mb-4">
            We collect information you provide directly — your name, email, project details, and any
            content you input when using our AI generation tools. We also collect technical data such as browser
            type, IP address, and usage analytics to improve our services.
          </p>

          <h3 className="font-display font-bold text-ink">2. How We Use Your Information</h3>
          <p className="text-ink-soft leading-relaxed mb-4">
            Your information is used to provide and improve the Voxelinity service, communicate
            with you about your account, and ensure the quality of our AI generation pipeline. We do
            not sell your personal data to third parties.
          </p>

          <h3 className="font-display font-bold text-ink">3. Data Security</h3>
          <p className="text-ink-soft leading-relaxed mb-4">
            All data processed through Voxelinity is encrypted in transit and at rest. We
            maintain strict access controls, conduct regular security audits, and store data
            in SOC 2 Type II certified facilities.
          </p>

          <h3 className="font-display font-bold text-ink">4. Generated Content Ownership</h3>
          <p className="text-ink-soft leading-relaxed mb-4">
            You retain full ownership and commercial rights to all 3D assets generated through your
            Voxelinity account. We do not claim ownership of your generated content or use it to
            train models for other users without explicit consent.
          </p>

          <h3 className="font-display font-bold text-ink">5. Your Rights</h3>
          <p className="text-ink-soft leading-relaxed mb-4">
            You have the right to access, correct, or delete your personal data. You may also request
            data portability or restrict processing. Contact us at support@voxelinity.com to exercise
            these rights.
          </p>

          <h3 className="font-display font-bold text-ink">6. Contact</h3>
          <p className="text-ink-soft leading-relaxed">
            For privacy-related inquiries, please contact us at support@voxelinity.com.
          </p>
        </div>
      </section>
    </>
  );
}
