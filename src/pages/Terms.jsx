import useDocumentTitle from '../hooks/useDocumentTitle';
import SectionHeading from '../components/ui/SectionHeading';

export default function Terms() {
  useDocumentTitle('Terms of Service — Voxelinity');

  return (
    <>
      <section className="bg-gradient-to-b from-surface-100 to-surface-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading eyebrow="Legal" title="Terms of Service" />
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
        <div className="rounded-2xl border border-white/10 bg-surface-100/90 p-8 shadow-card backdrop-blur prose prose-sm max-w-none">
          <p className="text-ink-soft leading-relaxed mb-6">
            Last updated: January 2026
          </p>

          <h3 className="font-display font-bold text-ink">1. Acceptance of Terms</h3>
          <p className="text-ink-soft leading-relaxed mb-4">
            By accessing or using Voxelinity, you agree to be bound by these Terms of Service.
            If you do not agree, you may not use the service.
          </p>

          <h3 className="font-display font-bold text-ink">2. Service Description</h3>
          <p className="text-ink-soft leading-relaxed mb-4">
            Voxelinity provides AI-powered 3D asset generation services. We generate 3D models,
            textures, and environments based on your text prompts and image inputs, available for
            export in industry-standard formats.
          </p>

          <h3 className="font-display font-bold text-ink">3. User Responsibilities</h3>
          <p className="text-ink-soft leading-relaxed mb-4">
            You are responsible for maintaining the confidentiality of your account credentials,
            ensuring your use complies with applicable laws, and not using the service to generate
            content that infringes on third-party intellectual property.
          </p>

          <h3 className="font-display font-bold text-ink">4. Payment & Billing</h3>
          <p className="text-ink-soft leading-relaxed mb-4">
            Subscription fees are billed monthly. You may cancel at any time, with cancellation
            taking effect at the end of the current billing period. Refunds are available within
            14 days of purchase.
          </p>

          <h3 className="font-display font-bold text-ink">5. Intellectual Property</h3>
          <p className="text-ink-soft leading-relaxed mb-4">
            You retain full commercial rights and ownership of all 3D assets generated through
            your account. Voxelinity retains ownership of the underlying AI technology, models,
            and platform infrastructure.
          </p>

          <h3 className="font-display font-bold text-ink">6. Limitation of Liability</h3>
          <p className="text-ink-soft leading-relaxed mb-4">
            Voxelinity is provided &quot;as is.&quot; While we strive for quality and reliability, we are
            not liable for any indirect damages arising from use of generated assets or service
            interruptions.
          </p>

          <h3 className="font-display font-bold text-ink">7. Contact</h3>
          <p className="text-ink-soft leading-relaxed">
            Questions about these terms? Contact us at support@voxelinity.com.
          </p>
        </div>
      </section>
    </>
  );
}
