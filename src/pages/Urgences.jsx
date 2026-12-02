import { useId, useState } from 'react'
import hospitalPhoto from '../assets/hopital-tivaouane.webp'
import { IS_DEMO } from '../config.js'

const healthCenters = [
  {
    type: 'Centre de Santé',
    name: 'Centre de Santé Escale',
    quarter: 'Quartier Escale',
    hours: 'Lun–Ven · 08h00–17h00',
    services: ['Consultations', 'Vaccination', 'Maternité'],
    tel: '+221339551101',
  },
  {
    type: 'Poste de Santé',
    name: 'Poste de Santé Darou Marnane',
    quarter: 'Darou Marnane',
    hours: 'Lun–Sam · 08h00–20h00',
    services: ['Consultations', 'Pharmacie'],
    tel: '+221339551103',
  },
  {
    type: 'Centre de Santé',
    name: 'Centre de Santé Tivaouane Nord',
    quarter: 'Quartier Nord',
    hours: '24h/24',
    services: ['Urgences', 'Maternité', 'Laboratoire'],
    tel: '+221339551104',
    urgent: true,
  },
]

const firstAid = [
  {
    title: 'Morsure',
    dont: 'Ne pas sucer la plaie, ne pas poser de garrot, ne pas appliquer de produit irritant.',
    do: 'Nettoyer à l’eau savonneuse, désinfecter et consulter en urgence.',
    conduct: 'Surveiller la zone mordue et noter l’heure de la morsure.',
  },
  {
    title: 'Intoxication',
    dont: 'Ne pas faire vomir, ne pas donner de lait ni d’alcool.',
    do: 'Appeler le SAMU 15 15 et conserver l’emballage du produit ingéré.',
    conduct: 'Ne jamais laisser la victime seule ; surveiller la respiration.',
  },
  {
    title: 'Crise fébrile',
    dont: 'Ne pas couvrir excessivement, ne pas donner d’aspirine.',
    do: 'Découvrir la personne, l’hydrater et administrer du paracétamol selon l’âge.',
    conduct: 'Consulter immédiatement si la fièvre dépasse 40 °C ou si des convulsions apparaissent.',
  },
]

const IconAlert = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3 2 20h20L12 3z" /><path d="M12 9v5M12 17h.01" />
  </svg>
)
const IconPhone = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
)
const IconRoute = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 11l18-8-8 18-2-8-8-2z" />
  </svg>
)
const IconPin = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
)
const IconChevron = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export default function Urgences() {
  const [openAidIndex, setOpenAidIndex] = useState(null)
  const aidId = useId()

  const toggleAid = (index) => {
    setOpenAidIndex((current) => (current === index ? null : index))
  }

  return (
    <div className="urgences-page">
      <div className="urgences-container">
        {IS_DEMO && (
          <div className="demo-banner" role="note">
            Démonstration — numéros et centres non officiels
          </div>
        )}

        <section className="urgent-banner" aria-label="Urgences immédiates">
          <div className="urgent-banner-copy">
            <span className="urgent-icon"><IconAlert /></span>
            <div>
              <h1>Urgences Immédiates • Tivaouane &amp; Région</h1>
              <p>En cas de danger de mort ou de détresse vitale, appelez immédiatement l’un des services ci-dessous.</p>
            </div>
          </div>
          <div className="urgent-banner-actions">
            <a className="urgent-call white" href="tel:1515"><IconPhone /> SAMU : 15 15</a>
            <a className="urgent-call amber" href="tel:18"><IconPhone /> Pompiers : 18</a>
          </div>
        </section>

        <section className="urgences-section" aria-labelledby="hospital-title">
          <div className="section-heading">
            <h2 id="hospital-title">Hôpital de référence</h2>
            <p>El Hadji Malick Sy de Tivaouane · structure de référence 24h/24.</p>
          </div>
          <div className="hospital-grid">
            <div className="hospital-main">
              <span className="hospital-badge">HÔPITAL DE RÉFÉRENCE 24H/24</span>
              <h3>Hôpital El Hadji Malick Sy de Tivaouane</h3>
              <div className="gauge">
                <div className="gauge-label">
                  <span>Affluence des urgences</span>
                  <strong>Modérée · 68 %</strong>
                </div>
                <div className="gauge-track"><span className="gauge-fill" style={{ width: '68%' }} /></div>
              </div>
              <div className="hospital-services">
                <span>SAU 24h/24</span>
                <span>Maternité &amp; Néonat</span>
                <span>Banque de Sang</span>
              </div>
              <div className="hospital-actions">
                <a className="hospital-call" href="tel:+221339551122"><IconPhone /> Appeler le Standard 33 955 11 22</a>
                <a
                  className="hospital-route"
                  href="https://www.google.com/maps/dir/?api=1&destination=14.9766875,-16.7750625"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconRoute /> Itinéraire Immédiat
                </a>
              </div>
            </div>
            <div className="hospital-visual">
              <div className="hospital-photo">
                <img
                  src={hospitalPhoto}
                  alt="Façade de l'Hôpital El Hadji Malick Sy de Tivaouane"
                  width="1080"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="hospital-location"><IconPin /> X6GF+MX, Tivaouane</div>
            </div>
          </div>
        </section>

        <section className="urgences-section" aria-labelledby="centers-title">
          <div className="section-heading">
            <h2 id="centers-title">Centres &amp; Postes de Santé de Proximité</h2>
            <p>Repères de démonstration, à remplacer par les données officielles.</p>
          </div>
          <div className="centers-grid">
            {healthCenters.map((center) => (
              <article className="center-card" key={center.name}>
                <div className="center-top">
                  <span className="center-type">{center.type}</span>
                  {center.urgent && <span className="center-24">24h/24</span>}
                </div>
                <h3>{center.name}</h3>
                <p className="center-quarter">{center.quarter}</p>
                <p className="center-hours">{center.hours}</p>
                <div className="center-tags">
                  {center.services.map((service) => <span key={service}>{service}</span>)}
                </div>
                <a className="center-call" href={`tel:${center.tel}`}><IconPhone /> Appeler</a>
              </article>
            ))}
          </div>
        </section>

        <section className="urgences-section" aria-labelledby="aid-title">
          <div className="section-heading">
            <h2 id="aid-title">Gestes qui sauvent • Premiers secours d’urgence</h2>
            <p>Trois fiches réflexes à connaître.</p>
          </div>
          <div className="aid-grid">
            {firstAid.map((aid, index) => {
              const isOpen = openAidIndex === index
              const toggleId = `${aidId}-${index}-toggle`
              const panelId = `${aidId}-${index}-panel`
              return (
                <article className={`aid-card${isOpen ? ' is-open' : ''}`} key={aid.title}>
                  <h3>
                    <button
                      type="button"
                      className="aid-toggle"
                      id={toggleId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleAid(index)}
                    >
                      <span>{aid.title}</span>
                      <span className="aid-chevron" aria-hidden="true"><IconChevron /></span>
                    </button>
                  </h3>
                  <div
                    className="aid-panel"
                    id={panelId}
                    role="region"
                    aria-labelledby={toggleId}
                    aria-hidden={!isOpen}
                  >
                    <div className="aid-panel-inner">
                      <div className="aid-box aid-dont"><strong>À NE PAS FAIRE</strong><p>{aid.dont}</p></div>
                      <div className="aid-box aid-do"><strong>À FAIRE IMMÉDIATEMENT</strong><p>{aid.do}</p></div>
                      <p className="aid-conduct"><strong>Conduite à tenir :</strong> {aid.conduct}</p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="gamou-banner" aria-label="Dispositif Exceptionnel Gamou / Mawlid">
          <div>
            <h2>Dispositif Exceptionnel Gamou / Mawlid</h2>
            <p>Des Postes Médicaux Avancés (PMA) sont déployés pour assurer la prise en charge des pèlerins et des visiteurs.</p>
          </div>
          <a className="gamou-call" href="tel:1515"><IconPhone /> Contacter la Coordination Médicale (15 15)</a>
        </section>
      </div>
    </div>
  )
}
