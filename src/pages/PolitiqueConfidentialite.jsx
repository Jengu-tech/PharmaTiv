export default function PolitiqueConfidentialite({ onNavigate }) {
  return (
    <main className="legal-page">
      <div className="legal-container">
        <button type="button" className="legal-back" onClick={() => onNavigate('home')}>
          Retour à l’accueil
        </button>

        <h1 className="legal-title">Politique de confidentialité</h1>
        <p className="legal-intro">
          Cette politique explique quelles données peuvent être utilisées lorsque vous consultez
          Pharma Tiv et comment elles sont protégées.
        </p>

        <section className="legal-section">
          <h2>Données collectées</h2>
          <p>
            Pharma Tiv ne demande pas de création de compte et ne collecte pas de données
            médicales. Aucun formulaire de santé n’est utilisé sur le site.
          </p>
          <p>
            La géolocalisation n’est activée que si vous cliquez volontairement sur « Me localiser ».
            Votre navigateur vous demande alors votre autorisation. La position est utilisée
            localement pour afficher votre repère sur la carte et calculer la pharmacie la plus
            proche.
          </p>
        </section>

        <section className="legal-section">
          <h2>Utilisation et conservation</h2>
          <p>
            La position géographique reste dans votre navigateur pendant la consultation. Elle
            n’est pas enregistrée sur un serveur par Pharma Tiv et n’est pas transmise à des fins
            publicitaires.
          </p>
          <p>
            Si vous refusez la géolocalisation, le reste du site demeure accessible.
          </p>
        </section>

        <section className="legal-section">
          <h2>Stockage local et fonctionnement hors ligne</h2>
          <p>
            Pharma Tiv est une application web progressive (PWA). Le navigateur peut mettre en
            cache les fichiers de l’application pour améliorer le chargement et permettre un accès
            hors ligne. Ce cache ne contient pas de données médicales personnelles.
          </p>
        </section>

        <section className="legal-section">
          <h2>Services tiers</h2>
          <p>
            La carte est affichée avec Google Maps. Google peut recevoir des données techniques
            liées à votre navigation, conformément à ses propres politiques de confidentialité.
            Pharma Tiv ne contrôle pas ces traitements.
          </p>
        </section>

        <section className="legal-section">
          <h2>Cookies et mesure d’audience</h2>
          <p>
            Pharma Tiv n’utilise pas de cookies publicitaires ni d’outil de mesure d’audience dans
            cette version. Si ces outils sont ajoutés ultérieurement, cette politique sera mise à
            jour.
          </p>
        </section>

        <section className="legal-section">
          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander des informations, une rectification ou la suppression de données
            vous concernant en écrivant à l’adresse ci-dessous.
          </p>
          <p>
            Contact :
            <br />
            <a href="mailto:jengutech@gmail.com">jengutech@gmail.com</a>
          </p>
        </section>

        <section className="legal-section">
          <h2>Sécurité</h2>
          <p>
            Des mesures raisonnables sont mises en œuvre pour protéger le site. En production, il
            est recommandé d’utiliser une connexion sécurisée HTTPS.
          </p>
        </section>

        <p className="legal-update">Dernière mise à jour : décembre 2026.</p>
      </div>
    </main>
  )
}
