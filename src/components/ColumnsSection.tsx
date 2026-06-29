import { columns } from '../data/columns'

const cardLayouts = [
  'md:col-span-7 lg:col-span-5 md:-rotate-1 bg-ink text-paper',
  'md:col-span-5 lg:col-span-3 md:translate-y-7 md:rotate-2 bg-paper text-ink',
  'md:col-span-6 lg:col-span-4 md:-translate-y-2 md:-rotate-2 bg-[#d8d5ce] text-ink',
  'md:col-span-5 lg:col-span-4 md:translate-x-4 md:rotate-1 bg-paper text-ink',
  'md:col-span-7 lg:col-span-5 md:-translate-y-5 md:-rotate-1 bg-[#d8d5ce] text-ink',
  'md:col-span-12 lg:col-span-3 md:translate-y-3 md:rotate-2 bg-ink text-paper',
]

export function ColumnsSection() {
  return (
    <section id="columns" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 grid-paper opacity-40" aria-hidden="true" />
      <div className="page-shell relative">
        <div className="mb-14 flex flex-col gap-6 border-b-2 border-ink pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="kicker">REGULAR COLUMNS / 固定栏目</p>
            <h2 className="section-title mt-3">不定期出现的<br />固定栏目</h2>
          </div>
          <p className="max-w-sm text-sm font-bold leading-7">
            没有统一版式，没有标准答案。像从六块不同公告栏上撕下来的目录。
          </p>
        </div>

        <div className="grid gap-6 pb-5 md:grid-cols-12 lg:gap-7">
          {columns.map((column, index) => {
            const dark = index === 0 || index === 5
            return (
              <article key={column.id} className={`column-cutout group ${cardLayouts[index]}`}>
                <span className={`paper-tape ${index % 2 ? 'right-5 rotate-6' : 'left-7 -rotate-6'}`} aria-hidden="true" />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`text-[11px] font-black uppercase tracking-[0.16em] ${dark ? 'text-paper/55' : 'text-ink/45'}`}>
                      COL-{column.id} / 00{index + 1}
                    </p>
                    <span className={`mt-4 block text-6xl font-black leading-none ${dark ? 'text-paper/15' : 'text-ink/10'}`}>{column.id}</span>
                  </div>
                  <span className={`stamp-mark ${dark ? 'border-paper/55 text-paper/70' : 'border-ink/50 text-ink/65'}`}>
                    {column.mark}
                  </span>
                </div>
                <h3 className="mt-8 text-3xl font-black tracking-tight sm:text-4xl">{column.title}</h3>
                <p className={`mt-4 border-t pt-4 text-sm font-medium leading-7 ${dark ? 'border-paper/35 text-paper/70' : 'border-ink/40 text-ink/70'}`}>
                  {column.description}
                </p>
                <p className={`mt-6 text-[11px] font-black uppercase tracking-[0.15em] ${dark ? 'text-gold' : 'text-ink/45'}`}>
                  Tear here / 带走这一页 ↗
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
