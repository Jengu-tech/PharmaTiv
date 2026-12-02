import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import avatar from '../assets/avatar.webp'
import { usePharmacies } from '../hooks/usePharmacies.js'
import { IS_DEMO } from '../config.js'
import { messages, labels } from '../i18n.js'

const MapCanvas = lazy(() => import('../components/MapCanvas.jsx'))

const ALTERNATE_MS = 4000

const TIVAOUANE = { lat: 14.9525, lng: -16.8265 }

const landmarks = [
  { id: 'hopital', name: 'Hôpital Dabakh', detail: 'Hôpital', lat: 14.9505, lng: -16.821 },
  { id: 'zawiya', name: 'Zawiya', detail: 'Repère religieux', lat: 14.9538, lng: -16.8244 },
  { id: 'gare', name: 'Gare', detail: 'Transport', lat: 14.9478, lng: -16.832 },
]

function useAlternatingLang() {
  const [lang, setLang] = useState('fr')
  useEffect(() => {
    const id = setInterval(() => setLang((l) => (l === 'fr' ? 'wo' : 'fr')), ALTERNATE_MS)
    return () => clearInterval(id)
  }, [])
  return lang
}

const IconRoute = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 11l18-8-8 18-2-8-8-2z" />
  </svg>
)
const IconMap = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6zM9 3v15M15 6v15" />
  </svg>
)
const IconLocate = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
  </svg>
)
const IconRecenter = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6" />
  </svg>
)

export default function Home() {
  const lang = useAlternatingLang()
  const { pharmacies } = usePharmacies()
  const [active, setActive] = useState(0)
  const [userPosition, setUserPosition] = useState(null)
  const [geoMessage, setGeoMessage] = useState('')
  const [mapInView, setMapInView] = useState(false)
  const slidesRef = useRef(null)
  const mapFrameRef = useRef(null)
  const mapRef = useRef(null)
  const scrollRaf = useRef(0)

  useEffect(() => {
    const el = mapFrameRef.current
    if (!el || mapInView) return
    if (typeof IntersectionObserver === 'undefined') {
      setMapInView(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapInView(true)
          io.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [mapInView])

  useEffect(() => {
    setActive((i) => (i >= pharmacies.length ? 0 : i))
  }, [pharmacies.length])

  const focusPoint = useCallback((point, zoom = 15) => {
    mapRef.current?.focus(point, zoom)
  }, [])

  const nearestPharmacy = (position) => pharmacies.reduce((best, ph) => {
    const distance = (ph.lat - position.lat) ** 2 + (ph.lng - position.lng) ** 2
    return !best || distance < best.distance ? { ph, distance } : best
  }, null).ph

  const locateMe = (findNearest = false) => {
    if (!navigator.geolocation) {
      setGeoMessage('Géolocalisation indisponible')
      return
    }
    setGeoMessage('Localisation en cours…')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const position = { lat: coords.latitude, lng: coords.longitude }
        setUserPosition(position)
        if (findNearest) {
          const nearest = nearestPharmacy(position)
          setActive(pharmacies.indexOf(nearest))
          focusPoint(nearest, 15)
          setGeoMessage(`Officine la plus proche : ${nearest.name}`)
        } else {
          focusPoint(position, 15)
          setGeoMessage('Votre position est affichée')
        }
      },
      () => setGeoMessage('Position indisponible'),
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  const onScroll = (e) => {
    const el = e.currentTarget
    if (scrollRaf.current) return
    scrollRaf.current = requestAnimationFrame(() => {
      scrollRaf.current = 0
      setActive(Math.round(el.scrollLeft / el.clientWidth))
    })
  }

  const goTo = (i) => {
    const el = slidesRef.current
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' })
    setActive(i)
    focusPoint(pharmacies[i], 15)
  }

  return (
    <>
      <div className="screen">
      <div className="band" />

      <main className="body">
        {IS_DEMO && (
          <div className="demo-banner" role="note">
            Démonstration — données non officielles
          </div>
        )}

        <section className="hero" aria-label="Pharmacies de garde">
          <div className="hero-circle" aria-hidden="true" />

          <div className="avatar" aria-hidden="true">
            <img src={avatar} alt="" width="265" height="900" decoding="async" />
            <span className="talk" style={{ left: 80, top: 62, width: 7, height: 7, animationDelay: '0s' }} />
            <span className="talk" style={{ left: 92, top: 66, width: 10, height: 10, animationDelay: '.25s' }} />
            <span className="talk" style={{ left: 106, top: 71, width: 13, height: 13, animationDelay: '.5s' }} />
          </div>

          <div className="hero-content">
            <div className="message">
              <span className="message-tail" aria-hidden="true" />
              <div className="message-bubble">
                <div className="live">
                  <span className="dot" aria-hidden="true" />
                  {labels.live}
                </div>
                <p className="headline" aria-hidden="true">{messages[lang]}</p>
                <span className="sr-only">{messages.fr}</span>
              </div>
            </div>

            <section className="pharmacy" aria-label="Pharmacies de garde">
              <div className="slides" ref={slidesRef} onScroll={onScroll}>
                {pharmacies.map((ph) => (
                  <article className="slide" key={ph.id}>
                    <span className="chip">{labels.guard}</span>
                    <h2 className="pharmacy-name">{ph.name}</h2>
                    <div className="pharmacy-info">
                      <div>{ph.address}</div>
                      <div>
                        {labels.phone} : <b>{ph.phoneDisplay}</b>
                      </div>
                      <div>
                        GPS : {ph.lat}, {ph.lng}
                      </div>
                    </div>
                    <a
                      className="btn-route"
                      href={`https://www.google.com/maps/dir/?api=1&destination=${ph.lat},${ph.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <IconRoute />
                      {labels.route}
                    </a>
                  </article>
                ))}
              </div>

              <div className="dots">
                {pharmacies.map((ph, i) => (
                  <button
                    key={ph.id}
                    type="button"
                    className="dot-btn"
                    aria-label={`Pharmacie ${i + 1} sur ${pharmacies.length} : ${ph.name}`}
                    aria-current={i === active}
                    onClick={() => goTo(i)}
                  >
                    <span />
                  </button>
                ))}
              </div>
            </section>
          </div>
        </section>

      </main>

      <section className="home-transition" aria-label="Bienvenue sur Pharma Tiv">
        <p className="home-transition-title">Tivaouane, à portée de main</p>
        <p className="home-transition-text">La garde et les urgences, réunies au même endroit.</p>
      </section>

      <section className="map-section">
        <div className="map-card">
          <div className="map-header">
            <div className="map-heading">
              <span className="map-icon"><IconMap /></span>
              <div>
                <h2 className="map-title">Carte des pharmacies</h2>
                <p className="map-subtitle">Gardes, hôpitaux et repères de Tivaouane</p>
              </div>
            </div>
            <span className="map-badge">Positions réelles Tivaouane</span>
          </div>

          <div className="map-outside">
            <span>Vous recherchez une officine hors garde ?</span>
            <button type="button" onClick={() => locateMe(true)}>Localiser la plus proche</button>
          </div>

          <div className="map-frame" ref={mapFrameRef}>
            {mapInView ? (
              <Suspense fallback={<div className="map-placeholder"><strong>Chargement de la carte…</strong></div>}>
                <MapCanvas
                  ref={mapRef}
                  pharmacies={pharmacies}
                  landmarks={landmarks}
                  active={active}
                  userPosition={userPosition}
                  onMarkerClick={setActive}
                />
              </Suspense>
            ) : (
              <div className="map-placeholder">
                <strong>Carte des pharmacies</strong>
                <span>La carte se charge à l’approche…</span>
              </div>
            )}

            <div className="map-controls">
              <button type="button" onClick={() => locateMe(false)}>
                <IconLocate /> Me localiser
              </button>
              <button type="button" onClick={() => focusPoint(TIVAOUANE, 14)}>
                <IconRecenter /> Recentrer
              </button>
            </div>
          </div>

          {geoMessage && <p className="map-status" role="status">{geoMessage}</p>}

          <div className="map-points">
            {pharmacies.map((ph, i) => (
              <button
                type="button"
                key={ph.id}
                className={`map-point${i === active ? ' is-active' : ''}`}
                aria-pressed={i === active}
                onClick={() => goTo(i)}
              >
                <span className="map-point-name">{ph.name}</span>
                <span className="map-point-detail">Pharmacie de garde</span>
              </button>
            ))}
            {landmarks.map((mark) => (
              <button
                type="button"
                key={mark.id}
                className="map-point"
                onClick={() => focusPoint(mark, 15)}
              >
                <span className="map-point-name">{mark.name}</span>
                <span className="map-point-detail">{mark.detail}</span>
              </button>
            ))}
            <button type="button" className="map-point" onClick={() => locateMe(false)}>
              <span className="map-point-name">Ma position</span>
              <span className="map-point-detail">{userPosition ? 'Position affichée' : 'Afficher ma position'}</span>
            </button>
          </div>
        </div>
      </section>
      </div>

    </>
  )
}
