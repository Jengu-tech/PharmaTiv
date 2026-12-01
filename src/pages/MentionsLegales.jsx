export default function MentionsLegales({ onNavigate }) {
  return (
    <main className="legal-page">
      <div className="legal-container">
        <button type="button" className="legal-back" onClick={() => onNavigate('home')}>
          Retour à l’accueil
        </button>

        <h1 className="legal-title">Mentions légales</h1>
        <p className="legal-intro">
          Informations relatives à l’édition et à l’utilisation du site Pharma Tiv.
        </p>

        <section className="legal-section">
          <h2>Éditeur du site</h2>
          <p>
            Pharma Tiv est un projet d’information citoyenne consacré aux pharmacies de garde,
            aux urgences et aux services de santé de Tivaouane.
          </p>
          <p>
            Responsable de publication : l’équipe Pharma Tiv.<br />
            Contact : <a href="mailto:jengutech@gmail.com">jengutech@gmail.com</a>
          </p>
        </section>

        <section className="legal-section">
          <h2>Hébergement</h2>
          <p>
            Hébergeur : [À compléter]<br />
            Adresse et contact de l’hébergeur : [À compléter]
          </p>
        </section>

        <section className="legal-section">
          <h2>Objet du site et limites</h2>
          <p>
            Pharma Tiv diffuse des informations pratiques sur les pharmacies de garde et les
            services d’urgence. Ces informations ne remplacent pas un avis médical, un diagnostic
            ou une prise en charge par un professionnel de santé.
          </p>
          <p>
            En cas de danger vital, contactez immédiatement les services d’urgence compétents
            (SAMU, pompiers ou secours locaux).
          </p>
        </section>

        <section className="legal-section">
          <h2>Propriété intellectuelle</h2>
          <p>
            Les textes, éléments graphiques, logos et contenus propres à Pharma Tiv sont protégés
            par les règles applicables à la propriété intellectuelle. Toute reproduction ou
            utilisation non autorisée est interdite.
          </p>
          <p>
            La photographie de l’hôpital est utilisée à titre illustratif ; les droits éventuels
            restent ceux de leurs auteurs.
          </p>
        </section>

        <section className="legal-section">
          <h2>Cartographie et services tiers</h2>
          <p>
            La carte est fournie via Google Maps. Son utilisation est soumise aux conditions et
            politiques de Google. Pharma Tiv ne contrôle pas les données ni les services proposés
            par des plateformes tierces.
          </p>
        </section>

        <section className="legal-section">
          <h2>Liens externes</h2>
          <p>
            Les liens vers des sites ou services externes sont proposés pour faciliter l’accès à
            l’information. Pharma Tiv ne peut être tenu responsable de leur contenu, de leur
            disponibilité ou de leurs pratiques.
          </p>
        </section>

        <section className="legal-section">
          <h2>Contact</h2>
          <p>
            Pour toute question relative au site :
            <br />
            <a href="mailto:jengutech@gmail.com">jengutech@gmail.com</a>
          </p>
        </section>

        <p className="legal-update">Dernière mise à jour : décembre 2026.</p>
      </div>
    </main>
  )
}
