import type { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact & Demo',
  description: 'Book a free AI strategy call with Illuminati Consulting. Request a demo, start a project, or discuss your AI challenges.',
};

const CONTACT_OPTIONS = [
  {
    icon: <Mail className="w-5 h-5" />,
    title: 'Email Us',
    value: 'moumita.sarker@illuminaticonsulting.ai  kaushik.agate@illuminaticonsulting.ai  ',
    desc: 'For general enquiries and project discussions',
  },
  {
    icon: <Phone className="w-5 h-5" />,
    title: 'Call Us',
    value: '+91-9136938327',
    desc: 'Mon–Fri, 9am–6pm (GMT)',
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: 'Location',
    value: 'Remote-first, Mumbai , Bangalore ',
    desc: 'Serving clients globally',
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: 'Response Time',
    value: 'Within 24 hours',
    desc: 'We respond to all enquiries within one business day',
  },
];


export default function ContactPage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="pt-8 pb-4 bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06)_0%,transparent_65%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-gold-600 text-xs font-bold tracking-[0.25em] uppercase">Get in Touch</span>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
            Start the Conversation
          </h1>
          <div className="divider-gold mt-5 mb-6" />
          <p className="text-navy-600/70 max-w-xl mx-auto text-base">
            No sales pitch. Just an honest conversation about your AI goals — and whether we are the right people to help you achieve them.
          </p>
        </div>
      </section>

      <section className="pt-4 pb-10 bg-cream-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact info */}
            <div className="space-y-6">
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy-800 mb-6">
                Contact Details
              </h2>
              {CONTACT_OPTIONS.map((opt) => (
                <div key={opt.title} className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gold-500/10 hover:border-gold-500/25 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-500 flex-shrink-0">
                    {opt.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-widest uppercase text-navy-400/60 mb-0.5">{opt.title}</div>
                    <div className="text-sm font-semibold text-navy-800">{opt.value}</div>
                    <div className="text-xs text-navy-500/60 mt-0.5">{opt.desc}</div>
                  </div>
                </div>
              ))}

              <div className="p-5 bg-gold-500/8 border border-gold-500/25 rounded-2xl mt-8">
                <h3 className="text-navy-800 font-semibold text-sm mb-2">Free 30-Min Strategy Call</h3>
                <p className="text-navy-600/65 text-xs leading-relaxed mb-4">
                  Tell us about your AI challenge. We will come prepared with relevant examples, initial hypotheses, and honest advice — even if you do not end up working with us.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['No obligation', '100% confidential', 'Real value, not a pitch'].map((b) => (
                    <span key={b} className="text-[10px] font-semibold text-gold-700 bg-gold-500/10 border border-gold-500/25 rounded-full px-2 py-0.5">
                      ✓ {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
