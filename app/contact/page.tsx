import type { Metadata } from 'next';
import { Mail, Phone, MapPin } from 'lucide-react';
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
];


export default function ContactPage() {
  return (
    <div className="page-fade-in">
      {/* Hero */}
      <section className="pt-8 pb-4 bg-cream-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06)_0%,transparent_65%)]" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-gold-600 text-xs font-bold tracking-[0.25em] uppercase">Get in Touch</span>
          <h1 className="mt-1 font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
            Start the Conversation
          </h1>
          <div className="divider-gold mt-5 mb-6" />
          <p className="text-navy-600/70 max-w-xl mx-auto text-base">
            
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
