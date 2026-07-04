import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AboutSection } from './components/AboutSection'
import { ColumnsSection } from './components/ColumnsSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { IssueSection } from './components/IssueSection'
import { IssueArchiveSection } from './components/IssueArchiveSection'
import { QuotesSection } from './components/QuotesSection'
import { ReaderTestNote } from './components/ReaderTestNote'
import { SubmitSection } from './components/SubmitSection'
import { ArticlePage } from './pages/ArticlePage'

function RouteScroll() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    window.requestAnimationFrame(() => {
      if (hash) {
        document.querySelector(hash)?.scrollIntoView()
        return
      }
      window.scrollTo({ top: 0 })
    })
  }, [pathname, hash])

  return null
}

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ReaderTestNote />
        <IssueSection />
        <IssueArchiveSection />
        <ColumnsSection />
        <SubmitSection />
        <QuotesSection />
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <RouteScroll />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/articles/:slug" element={<ArticlePage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </div>
  )
}

export default App
