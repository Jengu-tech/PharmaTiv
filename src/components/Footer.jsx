import { BrandMark } from './Header.jsx'

const emergencies = [
  { name: 'SAMU', display: '1515', tel: '1515' },
  { name: 'Sapeurs-Pompiers', display: '18', tel: '18' },
  { name: 'Hôpital Dabakh', display: '33 955 11 22', tel: '+221339551122' },
  { name: 'Commissariat', display: '17', tel: '17' },
]

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand"><BrandMark /></div>
            <p className="footer-description">
              Une information citoyenne au service de la population de Tivaouane : la pharmacie de garde, mise à jour chaque soir.
            </p>
          </div>

          <div className="footer-emergencies">
            <h2 className="footer-heading">Urgences 24/7</h2>
            <div className="urgency-grid">
              {emergencies.map((item) => (
                <a key={item.name} className="urgency-item" href={`tel:${item.tel}`}>
                  <span className="urgency-label">{item.name}</span>
                  <span className="urgency-number">{item.display}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Service public de la Ville Sainte de Tivaouane</span>
          <div className="footer-bottom-right">
            <span>Garde : 20h00 à 08h00 &amp; week-ends</span>
            <button type="button" className="footer-link" onClick={() => onNavigate('mentions')}>
              Mentions légales
            </button>
            <button type="button" className="footer-link" onClick={() => onNavigate('privacy')}>
              Politique de confidentialité
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
