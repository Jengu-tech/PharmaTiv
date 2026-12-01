import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Urgences from './pages/Urgences.jsx'
import MentionsLegales from './pages/MentionsLegales.jsx'
import PolitiqueConfidentialite from './pages/PolitiqueConfidentialite.jsx'

export default function App() {
  const [page, setPage] = useState('home')

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [page])

  return (
    <>
      <Header page={page} onNavigate={setPage} />
      {page === 'home' && <Home />}
      {page === 'urgences' && <Urgences />}
      {page === 'mentions' && <MentionsLegales onNavigate={setPage} />}
      {page === 'privacy' && <PolitiqueConfidentialite onNavigate={setPage} />}
      <Footer onNavigate={setPage} />
    </>
  )
}
