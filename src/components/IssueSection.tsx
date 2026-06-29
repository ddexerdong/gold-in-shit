import { Link } from 'react-router-dom'
import { articles } from '../data/articles'

export function IssueSection() {
  return (
    <section id="issue" className="section-pad bg-ink text-paper">
      <div className="page-shell">
        <div className="mb-12 grid gap-8 border-b border-paper/35 pb-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <p className="kicker text-gold">CURRENT ISSUE / 001</p>
            <p className="mt-5 max-w-xs text-sm leading-7 text-paper/70">
              5 篇调查、0 个暴富神话。把校园里的生意经拆开，看清钱到底从哪里来。
            </p>
          </div>
          <div>
            <h2 className="section-title max-w-5xl text-paper">
              大学生搞钱<span className="text-gold">野路子</span>观察
            </h2>
            <p className="mt-5 max-w-2xl text-base font-bold leading-8 text-paper/80 sm:text-lg">
              我们研究了一圈校园里的小生意，发现最赚钱的不是最体面的。
            </p>
          </div>
        </div>

        <div className="grid gap-px border border-paper/30 bg-paper/30 lg:grid-cols-2">
          {articles.map((article, index) => (
            <Link
              key={article.id}
              to={`/articles/${article.slug}`}
              aria-label={`阅读文章：${article.title}`}
              className={`group relative flex min-h-72 flex-col overflow-hidden bg-ink p-6 transition duration-300 hover:z-10 hover:-translate-y-1 hover:outline hover:outline-2 hover:outline-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:p-8 ${
                index === 0 ? 'lg:col-span-2 lg:grid lg:grid-cols-[10rem_1fr_auto] lg:items-end lg:gap-8' : ''
              }`}
            >
              <span className="absolute right-5 top-5 -rotate-6 rounded-full border border-paper/35 px-3 py-3 text-[11px] font-black uppercase tracking-[0.1em] text-paper/40 transition-colors group-hover:border-gold group-hover:text-gold">
                Open<br />File
              </span>
              <span className={`font-black leading-none text-paper/15 ${index === 0 ? 'text-8xl' : 'text-6xl'}`}>
                {article.id}
              </span>
              <div className="mt-7 flex flex-1 flex-col justify-end lg:mt-0">
                <span className="mb-3 w-fit border border-gold/70 px-2 py-1 text-[11px] font-black uppercase tracking-[0.12em] text-gold">
                  {article.tag}
                </span>
                <h3 className={`max-w-[90%] font-black leading-tight tracking-tight ${index === 0 ? 'max-w-3xl text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl'}`}>
                  {article.title}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-paper/70">{article.excerpt}</p>
              </div>
              <span className="mt-7 w-fit border-b border-paper pb-1 text-xs font-black uppercase tracking-[0.13em] transition-colors group-hover:border-gold group-hover:text-gold">
                Read Full File ↗
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
