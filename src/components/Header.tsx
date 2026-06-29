import { Link, useLocation } from 'react-router-dom'
import { submitFormUrl } from '../data/config'

const navItems = [
  { label: 'ISSUE 001', href: '#issue' },
  { label: 'ARCHIVE', href: '#archive' },
  { label: 'COLUMNS', href: '#columns' },
]

export function Header() {
  const { pathname } = useLocation()
  const homeHref = (hash: string) => pathname === '/' ? hash : `/${hash}`

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur-sm">
      <div className="page-shell flex h-16 items-center justify-between gap-5">
        <Link to="/" className="group flex items-center gap-3" aria-label="返回首页">
          <span className="flex h-9 w-9 rotate-2 items-center justify-center bg-ink text-sm font-black text-gold transition-transform group-hover:-rotate-3">
            G/
          </span>
          <span className="hidden text-sm font-black tracking-[-0.04em] sm:block">GOLD IN SH*T</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="主导航">
          {navItems.map((item) => (
            <a key={item.href} className="nav-link" href={homeHref(item.href)}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={submitFormUrl || homeHref('#submit')}
          className="button-small"
          target={submitFormUrl ? '_blank' : undefined}
          rel={submitFormUrl ? 'noreferrer' : undefined}
        >
          SUBMIT <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}
