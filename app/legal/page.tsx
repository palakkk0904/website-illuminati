import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy & Terms of Service',
  description: 'Privacy Policy and Terms of Service for Illuminati Consulting.',
};

export default function LegalPage() {
  return (
    <div className="page-fade-in">
      <section className="py-16 bg-navy-900">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-white">
            Legal Documents
          </h1>
          <p className="text-white/50 mt-4">Privacy Policy & Terms of Service</p>
        </div>
      </section>

      <section className="py-16 bg-cream-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Privacy Policy */}
          <div className="bg-white rounded-2xl border border-gold-500/10 p-8 mb-10">
            <h2 id="privacy" className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy-800 mb-6">
              Privacy Policy
            </h2>
            <p className="text-xs text-navy-400/60 mb-6">Last updated: May 2025</p>

            <div className="space-y-6 text-sm text-navy-600/80 leading-relaxed">
              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">1. Who We Are</h3>
                <p>Illuminati Consulting (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) provides AI consulting, training, and advisory services. This Privacy Policy explains how we collect, use, and protect your personal information when you interact with our website or services.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">2. Information We Collect</h3>
                <p>We may collect: name, email address, phone number, company name, job title, and details of your AI project or challenge when you submit our contact form or sign up for our newsletter. We also collect standard website analytics data (page views, visit duration, etc.) through privacy-compliant tools.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">3. How We Use Your Information</h3>
                <p>We use your information to: respond to your enquiries, deliver services you have engaged us for, send newsletters (where you have subscribed), improve our website and offerings, and comply with legal obligations. We do not sell your data to third parties.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">4. Data Retention</h3>
                <p>We retain contact and enquiry data for up to 3 years unless you request deletion or withdraw consent. Newsletter subscribers may unsubscribe at any time via the link in any email.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">5. Your Rights</h3>
                <p>You have the right to access, correct, or delete your personal data. To exercise these rights, contact us at privacy@illuminaticonsulting.ai. We will respond within 30 days.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">6. Cookies</h3>
                <p>Our website uses essential cookies for functionality and optional analytics cookies to understand how visitors use the site. You can manage cookie preferences through your browser settings.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">7. Contact</h3>
                <p>For privacy-related queries: privacy@illuminaticonsulting.ai</p>
              </div>
            </div>
          </div>

          {/* Terms of Service */}
          <div className="bg-white rounded-2xl border border-gold-500/10 p-8">
            <h2 id="terms" className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy-800 mb-6">
              Terms of Service
            </h2>
            <p className="text-xs text-navy-400/60 mb-6">Last updated: May 2025</p>

            <div className="space-y-6 text-sm text-navy-600/80 leading-relaxed">
              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">1. Acceptance of Terms</h3>
                <p>By accessing or using the Illuminati Consulting website, you agree to be bound by these Terms of Service. If you do not agree, please do not use our website.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">2. Intellectual Property</h3>
                <p>All content on this website — including text, graphics, logos, and methodology descriptions — is the intellectual property of Illuminati Consulting and is protected by applicable copyright laws. Content may not be reproduced without prior written permission.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">3. Consulting Services</h3>
                <p>Consulting engagements are governed by separate Statement of Work (SOW) or Master Service Agreement (MSA) documents. These Terms of Service apply only to website use, not to the delivery of professional services.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">4. Disclaimer of Warranties</h3>
                <p>Our website content is provided for informational purposes. While we strive for accuracy, we make no warranties regarding the completeness, reliability, or accuracy of any content. AI and technology landscapes change rapidly; information may become outdated.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">5. Limitation of Liability</h3>
                <p>Illuminati Consulting shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or reliance on any content published herein.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">6. Governing Law</h3>
                <p>These Terms shall be governed by and construed in accordance with applicable law. Any disputes shall be subject to the exclusive jurisdiction of the relevant courts.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">7. Changes to Terms</h3>
                <p>We reserve the right to update these Terms at any time. Continued use of the website after changes constitutes acceptance of the new Terms.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-navy-800 mb-2">8. Contact</h3>
                <p>For terms-related queries: legal@illuminaticonsulting.ai</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
