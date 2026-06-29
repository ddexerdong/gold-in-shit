import { submitFormUrl } from '../data/config'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b-2 border-ink">
      <div className="absolute inset-0 newsprint opacity-50" aria-hidden="true" />
      <div className="page-shell relative pb-16 pt-14 sm:pb-24 sm:pt-20 lg:min-h-[calc(100vh-4rem)] lg:pt-24">
        <div className="mb-8 flex items-center justify-between border-y border-ink py-2 text-[11px] font-black uppercase tracking-[0.16em] sm:text-xs">
          <span>Independent Campus Magazine</span>
          <span className="hidden sm:inline">No. 001 / 2026</span>
          <span>Not For Everyone</span>
        </div>

        <div className="grid items-end gap-10 lg:grid-cols-[1fr_18rem]">
          <div>
            <p className="mb-3 inline-block -rotate-1 bg-gold px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-ink">
              从废纸堆里找真东西
            </p>
            <h1 className="hero-title" aria-label="Gold in Shit">
              GOLD IN
              <span className="block text-stroke">SH*T</span>
            </h1>
          </div>

          <aside className="relative border-2 border-ink bg-paper p-5 shadow-brutal lg:mb-4 lg:-rotate-2">
            <span className="absolute -right-2 -top-3 bg-ink px-2 py-1 text-[11px] font-black tracking-wider text-gold sm:-right-3">
              EDITOR'S NOTE
            </span>
            <p className="text-5xl font-black leading-none">屎里淘金</p>
            <p className="mt-5 border-t border-ink pt-3 text-xs font-bold uppercase tracking-[0.18em]">
              From Campus Trash to Real Value.
            </p>
          </aside>
        </div>

        <div className="mt-10 grid gap-8 border-t-2 border-ink pt-7 md:grid-cols-[1.25fr_0.75fr] md:items-end">
          <p className="max-w-3xl text-lg font-bold leading-relaxed sm:text-xl">
            一本给普通大学生看的非官方生存手册，专门从校园烂事、冷门信息、失败经验、奇怪人物和真实生活里淘金。
          </p>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <a href="#issue" className="button-primary">
              Read Issue 001 <span aria-hidden="true">↓</span>
            </a>
            <a
              href={submitFormUrl || '#submit'}
              className="button-secondary"
              target={submitFormUrl ? '_blank' : undefined}
              rel={submitFormUrl ? 'noreferrer' : undefined}
            >
              Submit Your Shit <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="absolute -bottom-3 right-4 hidden rotate-2 border border-ink bg-paper px-4 py-2 text-[11px] font-black uppercase tracking-wider md:block">
          Warning: contains useful information
        </div>
      </div>
    </section>
  )
}
