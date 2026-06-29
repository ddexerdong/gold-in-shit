import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { articles } from '../data/articles'

export function ArticlePage() {
  const { slug } = useParams()
  const articleIndex = articles.findIndex((item) => item.slug === slug)
  const article = articles[articleIndex]

  useEffect(() => {
    if (!article) return

    const defaultTitle = 'GOLD IN SH*T — 屎里淘金'
    const defaultDescription = '一本给普通大学生看的非官方校园生存手册，从校园烂事、冷门信息、失败经验和真实生活里淘金。'
    const descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]')

    document.title = `${article.title} — GOLD IN SH*T`
    descriptionMeta?.setAttribute('content', article.excerpt)

    return () => {
      document.title = defaultTitle
      descriptionMeta?.setAttribute('content', defaultDescription)
    }
  }, [article])

  if (!article) {
    return (
      <>
        <Header />
        <main id="top" className="page-shell flex min-h-[70vh] flex-col justify-center py-20">
          <p className="kicker">ARCHIVE ERROR / 404</p>
          <h1 className="mt-5 text-6xl font-black tracking-[-0.06em] sm:text-8xl">这页被人撕走了。</h1>
          <Link to="/#issue" className="button-primary mt-10 w-fit">返回 Issue 001 →</Link>
        </main>
        <Footer />
      </>
    )
  }

  const nextArticle = articles[(articleIndex + 1) % articles.length]

  return (
    <>
      <Header />
      <main id="top" className="bg-paper">
        <article>
          <header className="relative overflow-hidden border-b-2 border-ink pb-14 pt-12 sm:pb-20 sm:pt-16">
            <div className="newsprint absolute inset-0 opacity-50" aria-hidden="true" />
            <div className="page-shell relative">
              <div className="flex flex-wrap items-center justify-between gap-4 border-y border-ink py-3 text-[11px] font-black uppercase tracking-[0.16em]">
                <Link to="/#issue" className="transition-colors hover:text-gold">← Issue 001</Link>
                <span>Archive / G-S-{article.id}</span>
                <span>{article.publishedAt}</span>
              </div>

              <div className="mt-10 grid gap-9 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-end">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="border border-ink px-3 py-1 text-[11px] font-black tracking-[0.12em]">{article.tag}</span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/55">{article.readTime} READ</span>
                  </div>
                  <h1 className="mt-6 max-w-6xl text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
                    {article.title}
                  </h1>
                  <p className="mt-7 max-w-3xl text-lg font-bold leading-8 sm:text-2xl sm:leading-10">{article.deck}</p>
                </div>

                <aside className="border-2 border-ink bg-ink p-5 text-paper shadow-brutal-gold lg:-rotate-2">
                  <p className="text-[11px] font-black uppercase tracking-[0.18em] text-gold">Filed by</p>
                  <p className="mt-3 text-xl font-black">{article.author}</p>
                  <div className="mt-6 border-t border-paper/30 pt-3 text-[11px] font-bold uppercase leading-5 tracking-[0.12em] text-paper/65">
                    Non-official<br />Campus Document
                  </div>
                </aside>
              </div>
            </div>
          </header>

          <div className="page-shell py-14 sm:py-20">
            <div className="grid gap-12 lg:grid-cols-[13rem_minmax(0,46rem)] lg:justify-center lg:gap-16">
              <aside className="lg:sticky lg:top-24 lg:h-fit">
                <div className="border-l-4 border-ink pl-4">
                  <p className="text-[11px] font-black uppercase tracking-[0.18em]">Document Index</p>
                  <ol className="mt-4 space-y-3 text-sm font-bold text-ink/60">
                    {article.sections.map((section) => (
                      <li key={section.heading}>{section.heading}</li>
                    ))}
                  </ol>
                </div>
                <p className="mt-8 rotate-[-2deg] border-2 border-ink px-3 py-2 text-center text-[11px] font-black uppercase tracking-[0.16em]">
                  Read / Copy / Pass On
                </p>
              </aside>

              <div>
                <blockquote className="relative border-y-4 border-ink py-8 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                  <span className="absolute -top-4 right-3 bg-gold px-2 py-1 text-[11px] uppercase tracking-[0.16em]">划重点</span>
                  “{article.pullQuote}”
                </blockquote>

                <div className="mt-12 space-y-14">
                  {article.sections.map((section) => (
                    <section key={section.heading}>
                      <h2 className="border-b-2 border-ink pb-3 text-2xl font-black tracking-tight sm:text-3xl">{section.heading}</h2>
                      <div className="mt-6 space-y-6">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph} className="article-copy">{paragraph}</p>
                        ))}
                      </div>
                      {section.note && (
                        <aside className="mt-7 border-l-4 border-gold bg-ink/[0.04] px-5 py-4 text-sm font-bold leading-7">
                          <span className="mr-2 text-[11px] font-black uppercase tracking-[0.16em] text-ink/50">Margin Note /</span>
                          {section.note}
                        </aside>
                      )}
                    </section>
                  ))}
                </div>

                <div className="mt-16 border-2 border-ink bg-ink p-6 text-paper sm:p-8">
                  <p className="text-[11px] font-black uppercase tracking-[0.18em] text-gold">Next file / {nextArticle.id}</p>
                  <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">{nextArticle.title}</h2>
                  <Link to={`/articles/${nextArticle.slug}`} className="mt-6 inline-block border-b border-paper pb-1 text-sm font-black uppercase tracking-[0.12em] hover:border-gold hover:text-gold">
                    继续翻档案 →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
