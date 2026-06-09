'use client';

import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

const ENGAGEMENT_TYPES = [
  { label: 'AI Strategy Consultation', value: 'AI Strategy Consultation' },
  { label: 'Gen AI / Agentic AI Project', value: 'Gen AI / Agentic AI Project' },
  { label: 'ML & Data Engineering', value: 'ML & Data Engineering' },
  { label: 'AI Audit & Review', value: 'AI Audit & Review' },
  { label: 'AI Training Programme', value: 'AI Training Programme' },
  { label: 'Fractional CAO / AI Leadership', value: 'Fractional CAO / AI Leadership' },
  { label: 'Partnership Enquiry', value: 'Partnership Enquiry' },
  { label: 'Other', value: 'Other' },
];

const WHATSAPP_NUMBER = '917887979450'; 

export default function ContactForm() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', company: '',
    engagement: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
  };

  if (status === 'success') {
    const waMsg = encodeURIComponent(
      `Hi Kaushik, I just submitted an enquiry on the Illuminati Consulting website. My name is ${form.firstName} ${form.lastName} (${form.email}). Looking forward to connecting!`
    );
    return (
      <div className="bg-white rounded-3xl border border-gold-500/10 p-8 shadow-sm flex flex-col items-center justify-center text-center min-h-[420px] gap-5">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-semibold text-white transition-all hover:scale-105 shadow-lg"
          style={{ background: '#25D366' }}
        >
          <MessageCircle size={20} />
          Connect on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-gold-500/10 p-8 shadow-sm">
      <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy-800 mb-2">
        Send Us a Message
      </h2>
      <p className="text-navy-500/60 text-sm mb-8">
        Fill in the details below and we will get back to you within 24 hours.
      </p>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-navy-700 mb-2 tracking-wide uppercase">First Name *</label>
            <input type="text" required value={form.firstName} onChange={set('firstName')}
              placeholder="John"
              className="w-full px-4 py-3 rounded-xl border border-navy-800/10 focus:border-gold-500/50 focus:outline-none text-sm text-navy-800 placeholder-navy-400/40 bg-cream-50 focus:bg-white transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-bold text-navy-700 mb-2 tracking-wide uppercase">Last Name *</label>
            <input type="text" required value={form.lastName} onChange={set('lastName')}
              placeholder="Smith"
              className="w-full px-4 py-3 rounded-xl border border-navy-800/10 focus:border-gold-500/50 focus:outline-none text-sm text-navy-800 placeholder-navy-400/40 bg-cream-50 focus:bg-white transition-colors" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-navy-700 mb-2 tracking-wide uppercase">Work Email *</label>
            <input type="email" required value={form.email} onChange={set('email')}
              placeholder="john@company.com"
              className="w-full px-4 py-3 rounded-xl border border-navy-800/10 focus:border-gold-500/50 focus:outline-none text-sm text-navy-800 placeholder-navy-400/40 bg-cream-50 focus:bg-white transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-bold text-navy-700 mb-2 tracking-wide uppercase">Company</label>
            <input type="text" value={form.company} onChange={set('company')}
              placeholder="Acme Corp"
              className="w-full px-4 py-3 rounded-xl border border-navy-800/10 focus:border-gold-500/50 focus:outline-none text-sm text-navy-800 placeholder-navy-400/40 bg-cream-50 focus:bg-white transition-colors" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-navy-700 mb-2 tracking-wide uppercase">What are you looking for? *</label>
          <select required value={form.engagement} onChange={set('engagement')}
            className="w-full px-4 py-3 rounded-xl border border-navy-800/10 focus:border-gold-500/50 focus:outline-none text-sm text-navy-800 bg-cream-50 focus:bg-white transition-colors">
            <option value="">Select an option</option>
            {ENGAGEMENT_TYPES.map((et) => (
              <option key={et.value} value={et.value}>{et.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-navy-700 mb-2 tracking-wide uppercase">Tell us about your challenge *</label>
          <textarea required rows={5} value={form.message} onChange={set('message')}
            placeholder="Briefly describe your AI challenge, what you have tried so far, and what success looks like for you..."
            className="w-full px-4 py-3 rounded-xl border border-navy-800/10 focus:border-gold-500/50 focus:outline-none text-sm text-navy-800 placeholder-navy-400/40 bg-cream-50 focus:bg-white transition-colors resize-none leading-relaxed" />
        </div>

        <div className="flex items-start gap-3 pt-2">
          <input type="checkbox" id="consent" required className="mt-0.5 accent-gold-500" />
          <label htmlFor="consent" className="text-xs text-navy-500/70 leading-relaxed">
            I agree to Illuminati Consulting processing my data to respond to this enquiry. I have read and understand the{' '}
            <a href="/legal" className="text-gold-600 hover:underline">Privacy Policy</a>.
          </label>
        </div>


        <button type="submit"
          className="btn-gold w-full py-4 rounded-full text-sm font-semibold flex items-center justify-center gap-2">
          Submit Request <ArrowRight size={16} />
        </button>

        <p className="text-center text-xs text-navy-400/50">
          We will respond within 24 hours · All conversations are 100% confidential
        </p>
      </form>
    </div>
  );
}
