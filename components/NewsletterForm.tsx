'use client';

export default function NewsletterForm({ dark = false }: { dark?: boolean }) {
  return (
    <form className="flex gap-0 w-full max-w-sm" onSubmit={(e) => e.preventDefault()}>
      <input
        type="email"
        placeholder="your@email.com"
        className={[
          'flex-1 px-4 py-2.5 text-sm rounded-l-full focus:outline-none',
          dark
            ? 'bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-gold-500/50 focus:bg-white/8'
            : 'border border-gold-500/30 text-navy-800 placeholder-navy-400/50 focus:border-gold-500/60 bg-white',
        ].join(' ')}
      />
      <button
        type="submit"
        className="px-5 py-2.5 rounded-r-full bg-gold-500 hover:bg-gold-400 text-navy-900 text-sm font-semibold transition-colors whitespace-nowrap"
      >
        Subscribe
      </button>
    </form>
  );
}
