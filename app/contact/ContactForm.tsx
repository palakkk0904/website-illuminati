'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function ContactForm() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          subject: 'New query on website',
          from_name: 'Illuminati Consulting Website',
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          message: `${form.firstName} ${form.lastName}, ${form.email} has raised interest in us on our website. Get back to them.`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        console.error('Web3Forms error:', res.status, data);
        throw new Error(data?.message || 'Request failed');
      }
      setStatus('success');
    } catch (err) {
      console.error('Contact form submit failed:', err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-gold-500/8 rounded-3xl border border-gold-500/25 p-8 shadow-sm h-full flex flex-col items-center justify-center text-center min-h-[420px] gap-4">
        <div className="w-16 h-16 rounded-full bg-gold-500/15 flex items-center justify-center">
          <CheckCircle className="text-gold-600" size={32} />
        </div>
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy-800">
          Thank you for your message
        </h2>
        <p className="text-navy-600/70 text-sm max-w-sm">
          We will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gold-500/8 rounded-3xl border border-gold-500/25 p-8 shadow-sm h-full flex flex-col">
      <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy-800 mb-2">
        Send Us a Message
      </h2>
      <p className="text-navy-500/60 text-sm mb-8">
        
      </p>

      <form className="space-y-5 flex flex-col flex-1" onSubmit={handleSubmit}>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-navy-700 mb-2 tracking-wide uppercase">First Name *</label>
            <input type="text" required value={form.firstName} onChange={set('firstName')}
              placeholder="John"
              className="w-full px-4 py-3 rounded-xl border border-navy-800/10 focus:border-gold-500/50 focus:outline-none text-sm text-navy-800 placeholder-navy-400/40 bg-white/70 focus:bg-white transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-bold text-navy-700 mb-2 tracking-wide uppercase">Last Name *</label>
            <input type="text" required value={form.lastName} onChange={set('lastName')}
              placeholder="Smith"
              className="w-full px-4 py-3 rounded-xl border border-navy-800/10 focus:border-gold-500/50 focus:outline-none text-sm text-navy-800 placeholder-navy-400/40 bg-white/70 focus:bg-white transition-colors" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-navy-700 mb-2 tracking-wide uppercase">Work Email *</label>
          <input type="email" required value={form.email} onChange={set('email')}
            placeholder="john@company.com"
            className="w-full px-4 py-3 rounded-xl border border-navy-800/10 focus:border-gold-500/50 focus:outline-none text-sm text-navy-800 placeholder-navy-400/40 bg-white/70 focus:bg-white transition-colors" />
        </div>

        <div className="flex items-start gap-3 pt-2">
          <input type="checkbox" id="consent" required className="mt-0.5 accent-gold-500" />
          <label htmlFor="consent" className="text-xs text-navy-500/70 leading-relaxed">
            I agree to Illuminati Consulting processing my data to respond to this enquiry. I have read and understand the{' '}
            <a href="/legal" className="text-gold-600 hover:underline">Privacy Policy</a>.
          </label>
        </div>

        <div className="mt-auto">
          <button type="submit" disabled={status === 'sending'}
            className="btn-gold w-full py-4 rounded-full text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
            {status === 'sending' ? 'Sending…' : <>Submit Request <ArrowRight size={16} /></>}
          </button>
          {status === 'error' && (
            <p className="text-center text-xs text-red-500 mt-3">
              Something went wrong. Please try again.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
