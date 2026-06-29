import { quotes } from '../data/quotes'

export function QuotesSection() {
  return (
    <section id="quotes" className="section-pad overflow-hidden bg-paper">
      <div className="page-shell">
        <div className="mb-10 flex items-center gap-5">
          <p className="kicker shrink-0">TRASH CAN QUOTES / 垃圾桶金句</p>
          <div className="h-px flex-1 bg-ink" />
          <span className="text-2xl font-black text-gold">“</span>
        </div>

        <div className="border-t-2 border-ink">
          {quotes.map((quote, index) => (
            <blockquote key={quote.text} className="quote-row group">
              <div className="flex items-center gap-3 sm:block">
                <span className="text-xs font-black text-gold">0{index + 1}</span>
                <span className={`ml-0 inline-block border border-ink px-2 py-1 text-[11px] font-black tracking-[0.08em] sm:ml-4 ${index % 2 ? 'rotate-2' : '-rotate-2'}`}>
                  {quote.label}
                </span>
              </div>
              <p className="text-2xl font-black leading-tight tracking-tight transition-transform group-hover:translate-x-2 sm:text-4xl lg:text-5xl">
                {quote.text}
              </p>
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-ink/40">{quote.source}</span>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
