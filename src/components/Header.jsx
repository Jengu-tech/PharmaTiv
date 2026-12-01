import { useEffect, useState } from 'react'

const IconDownload = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v12m-4-4 4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
)
const IconHome = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m3 10.5 9-7.5 9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-9.5z" />
  </svg>
)
const IconSiren = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ba1a1a" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 18v-6a5 5 0 0 1 10 0v6" />
    <path d="M5 18h14M5 21h14" />
    <path d="M12 2v2M4.93 6.07l1.42 1.42M19.07 6.07l-1.42 1.42" />
  </svg>
)

export const BrandMark = () => (
  <>
    <span className="brand-logo" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
        <path d="M12 5v14M5 12h14" />
      </svg>
    </span>
    <span className="brand-word">Pharma</span>
    <span className="brand-badge">tiv</span>
  </>
)

function LiveClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const gmtTime = now.toISOString().slice(11, 19)
  const isDay = now.getUTCHours() >= 8 && now.getUTCHours() < 20

  return (
    <div className="live-clock" aria-label={`Heure GMT ${gmtTime}, ${isDay ? 'Garde de Jour' : 'Garde de Nuit'}`}>
      <span className="clock-time">{gmtTime} <small>GMT</small></span>
      <span className={`clock-state${isDay ? '' : ' is-night'}`}>
        {isDay ? 'Garde de Jour' : 'Garde de Nuit'}
      </span>
    </div>
  )
}

export default function Header({ page, onNavigate }) {
  const [installPrompt, setInstallPrompt] = useState(null)
  const [iosHint, setIosHint] = useState(false)
  const [isIOS] = useState(
    () => typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent),
  )
  const [isStandalone] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true),
  )

  useEffect(() => {
    const onBeforeInstall = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }
    const onInstalled = () => setInstallPrompt(null)
    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const installApp = async () => {
    if (!installPrompt) {
      if (isIOS) setIosHint((open) => !open)
      return
    }
    installPrompt.prompt()
    await installPrompt.userChoice
    setInstallPrompt(null)
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="brand"
            aria-label="Pharma Tiv, accueil"
            onClick={() => onNavigate('home')}
          >
            <BrandMark />
          </button>

          <div className="topbar-actions">
            {!isStandalone && (installPrompt || isIOS) && (
              <button
                type="button"
                className="install-btn"
                onClick={installApp}
                disabled={!installPrompt && !isIOS}
                title={
                  installPrompt
                    ? 'Installer Pharma Tiv'
                    : isIOS
                      ? 'Comment installer sur iPhone'
                      : 'Installation disponible sur mobile'
                }
              >
                <IconDownload />
                <span>Installer</span>
              </button>
            )}
            <LiveClock />
          </div>
        </div>
      </header>

      {iosHint && (
        <div className="install-hint" role="status">
          <span>
            Pour installer sur iPhone : appuyez sur <b>Partager</b> puis{' '}
            <b>« Sur l’écran d’accueil »</b>.
          </span>
          <button type="button" onClick={() => setIosHint(false)} aria-label="Fermer l’astuce">
            ×
          </button>
        </div>
      )}

      <nav className="bottom-nav" aria-label="Navigation principale">
        <button
          type="button"
          aria-label="Accueil"
          aria-current={page === 'home' ? 'page' : undefined}
          onClick={() => onNavigate('home')}
        >
          <IconHome /><span className="nav-label">Accueil</span>
        </button>
        <button
          type="button"
          aria-label="Urgences"
          aria-current={page === 'urgences' ? 'page' : undefined}
          onClick={() => onNavigate('urgences')}
        >
          <IconSiren /><span className="nav-label">Urgences</span>
        </button>
      </nav>
    </>
  )
}
