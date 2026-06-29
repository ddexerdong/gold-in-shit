import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="bg-ink py-12 text-paper sm:py-16">
      <div className="page-shell">
        <div className="grid gap-10 border-b border-paper/30 pb-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-5xl font-black leading-none tracking-[-0.07em] sm:text-7xl">GOLD IN SH*T</p>
            <p className="mt-3 text-xl font-black text-gold">屎里淘金</p>
          </div>
          <p className="max-w-sm text-xs font-black uppercase leading-6 tracking-[0.2em] text-paper/60 md:text-right">
            Campus Trash / Real Value / Underground Notes
          </p>
        </div>
        <div className="flex flex-col gap-4 pt-6 text-[11px] font-bold uppercase tracking-[0.14em] text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>Made by students, for students.</p>
          <div className="flex gap-5">
            <Link to="/" className="transition-colors hover:text-gold">Home</Link>
            <a href="#top" className="transition-colors hover:text-gold">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
