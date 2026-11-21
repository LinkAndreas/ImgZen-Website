// French copy. Keys mirror en.js exactly (checked at build time). Uses "tu" (tutoiement).
// Normal spaces before : ; ? ! and inside « » become narrow no-break spaces at render time.

export default {
  meta: {
    title: 'ImgZen — Convertir des images sur iPhone et iPad',
    alternateName: 'ImgZen : le convertisseur d’images',
    description:
      'Convertis tes photos et images entre JPEG, HEIC, WebP, PNG, TIFF et BMP sur iPhone et iPad. Convertis-en plusieurs à la fois, choisis la qualité et partage le résultat. Tout se passe sur ton appareil. Gratuit, sans compte.',
    ogTitle: 'ImgZen — Le convertisseur d’images',
    ogDescription: 'Convertis des images entre JPEG, HEIC, WebP, PNG, TIFF et BMP sur iPhone et iPad — directement sur ton appareil.',
    ogImageAlt: 'L’icône de l’app ImgZen — un soleil au-dessus de montagnes violettes et bleues — à côté des mots : ImgZen, The Image Converter.',
  },

  common: {
    skip: 'Aller au contenu',
    backToTop: 'ImgZen, retour en haut',
    sections: 'Sections',
    download: 'Télécharger',
    appStoreBadge: 'Télécharger dans l’App Store',
    language: 'Langue',
    chooseLanguage: 'Choisir la langue',
    home: 'Accueil',
    themeToDark: 'Passer à l’apparence sombre',
    themeToLight: 'Passer à l’apparence claire',
  },

  nav: {
    formats: 'Formats',
    how: 'Fonctionnement',
    ipad: 'iPad',
    privacy: 'Confidentialité',
  },

  hero: {
    eyebrow: 'ImgZen pour iPhone &amp; iPad',
    title: 'Toutes tes images.<br /><span class="hero__title-glow">Au format qu’il te faut.</span>',
    lede: 'Transforme tes photos HEIC en JPEG pour les partager, tes captures d’écran en PNG, tes images en fichiers WebP légers pour le web. Choisis tes images et un format, puis convertis-les toutes d’un coup — directement sur ton appareil.',
    secondary: 'Comparer les formats',
    meta: 'Gratuit · Sans compte · Rien n’est envoyé en ligne',
    phoneAlt: 'ImgZen sur iPhone : six photos prêtes à être converties, avec Convertir en haut et, en bas, le format de sortie : JPEG en qualité Élevée.',
  },

  glance: {
    label: 'ImgZen en bref',
    formats: 'formats, avec ou sans perte',
    qualities: 'niveaux de qualité au choix',
    uploads: 'envoi en ligne — tout reste sur ton appareil',
    accounts: 'compte ou inscription',
  },

  formats: {
    eyebrow: 'Formats',
    title: 'Des fichiers légers ou chaque détail.<br class="br-lg" /> À toi de choisir.',
    lede: 'Les formats avec perte réduisent la taille des fichiers et te laissent choisir le niveau de détail à conserver. Les formats sans perte conservent chaque pixel, et les fichiers sont plus volumineux. Choisis un niveau de qualité pour voir ce qu’il donne sur une photo.',
    ticks: [
      '<strong>Six formats :</strong> JPEG, HEIC et WebP pour gagner de la place ; PNG, TIFF et BMP pour conserver chaque détail.',
      '<strong>Quatre niveaux de qualité</strong> pour les formats avec perte, de Faible pour les fichiers les plus légers à Maximale pour chaque détail. Élevée est recommandée.',
      '<strong>Une courte note pour chaque format</strong> dans l’app indique à quoi il convient le mieux, sans que tu aies besoin d’en connaître les détails.',
    ],
    sampleLabel: 'Photo d’exemple',
    sample: '12 mégapixels · une photo d’iPhone',
    qualityLabel: 'Qualité',
    qualities: { low: 'Faible', medium: 'Moyenne', high: 'Élevée', maximum: 'Maximale' },
    qualityHints: {
      low: 'Les fichiers les plus légers. Des artefacts deviennent visibles.',
      medium: 'Des fichiers plus légers pour les sites web et les messages. Les détails fins s’estompent.',
      high: 'Recommandée. Comme l’original, pour une fraction de la taille.',
      maximum: 'Chaque détail est conservé. Les fichiers sont les plus volumineux.',
    },
    lossy: 'Formats avec perte',
    lossless: 'Formats sans perte — toujours en qualité maximale',
    subtitles: {
      jpeg: 'Compatible partout. Idéal pour partager des photos.',
      heic: 'Généralement plus léger que JPEG. Idéal sur les appareils Apple.',
      webp: 'Des fichiers légers pour les sites web.',
      png: 'Graphismes nets et captures d’écran. Conserve la transparence.',
      tiff: 'Idéal pour l’impression et l’archivage.',
      bmp: 'Non compressé. Pour les logiciels plus anciens.',
    },
    fineprint:
      'Tailles mesurées pour une photo de 12 mégapixels avec les mêmes frameworks d’image que ceux utilisés par ImgZen. Chaque photo est différente — les scènes détaillées prennent plus de place que les scènes simples.',
  },

  how: {
    eyebrow: 'Fonctionnement',
    title: 'Trois étapes. Terminé en quelques secondes.',
    lede: 'Aucun réglage à explorer, aucun compte à créer. Ouvre ImgZen et commence à convertir.',
    steps: [
      {
        title: 'Ajoute tes images',
        body: 'Choisis des photos dans ta photothèque ou des fichiers dans l’app Fichiers — autant que tu le souhaites. ImgZen ne voit que les images que tu choisis.',
        alt: 'Le sélecteur de photos avec six photos sélectionnées, et une note indiquant qu’ImgZen n’a accès qu’aux éléments que tu sélectionnes.',
      },
      {
        title: 'Choisis un format',
        body: 'Choisis le format qu’il te faut et, pour les formats avec perte, la qualité. Chaque option indique en quelques mots à quoi elle sert.',
        alt: 'La fenêtre Format de sortie avec JPEG, HEIC et WebP, HEIC sélectionné et Qualité d’image réglée sur Élevée.',
      },
      {
        title: 'Convertis et partage',
        body: 'Touche Convertir. Tes images sont prêtes en un instant — vérifie-les, choisis celles que tu veux, puis partage-les ou enregistre-les.',
        alt: 'Prêtes à partager : six photos converties en HEIC, toutes sélectionnées, avec Tout désélectionner et Partager (6) en bas.',
      },
    ],
  },

  details: {
    eyebrow: 'Des détails soignés',
    title: 'Simple en apparence.<br class="br-lg" /> Soigné en profondeur.',
    cards: [
      {
        title: 'Plusieurs images à la fois',
        body: 'Ajoute des dizaines de photos et convertis-les d’un coup. Une carte de progression indique l’avancement, et tu peux annuler à tout moment.',
      },
      {
        title: 'Taille et dimensions en un coup d’œil',
        body: 'Chaque image affiche son format, ses dimensions et la taille de son fichier — avant et après la conversion.',
      },
      {
        title: 'Ne partage que l’essentiel',
        body: 'Toutes les images converties sont sélectionnées d’office. Touches-en pour les exclure, puis partage les autres ensemble.',
      },
      {
        title: 'Directement à destination',
        body: 'Enregistre dans Photos ou Fichiers, envoie dans Messages ou Mail, ou partage avec n’importe quelle app — depuis la feuille de partage que tu connais.',
      },
      {
        title: 'Glisser-déposer',
        body: 'Dépose des images depuis d’autres apps directement dans ImgZen sur iPad.',
      },
      {
        title: 'Repars de zéro d’un toucher',
        body: 'Tout effacer vide la liste. Tes originaux dans Photos et Fichiers restent intacts.',
      },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: 'Plus de place pour tes images.',
    lede: 'Sur iPad, tes images occupent l’écran et le format de sortie reste visible à côté — change-le sans ouvrir de menu.',
    alt: 'ImgZen sur iPad : six photos en grille à gauche, la liste Format de sortie avec JPEG et Qualité d’image Élevée à droite, et Convertir et Ajouter en bas.',
    points: [
      '<strong>Le format à côté de tes images</strong> — toujours à portée de toucher.',
      '<strong>Convertis avec ⌘ Return</strong> sur un clavier physique.',
      '<strong>Glisse-dépose</strong> des images depuis d’autres apps.',
    ],
  },

  privacy: {
    eyebrow: 'Confidentialité',
    title: 'Tes photos restent les tiennes.',
    lede: 'ImgZen convertit tout sur ton appareil. Rien n’est envoyé en ligne, rien n’est collecté, et il n’y a pas de compte.',
    pillars: [
      { title: 'Sur ton appareil', body: 'Chaque conversion a lieu sur ton iPhone ou ton iPad. Tes images ne le quittent jamais.' },
      { title: 'Seulement ce que tu choisis', body: 'ImgZen ne demande pas l’accès à ta photothèque. L’app ne voit que les images que tu choisis.' },
      { title: 'Ni compte ni suivi', body: 'Pas d’inscription, pas d’outils d’analyse, pas de publicité. Ouvre l’app et convertis.' },
    ],
    link: 'Lire la politique de confidentialité',
  },

  icons: {
    eyebrow: 'Icônes de l’app',
    title: 'À ton image.',
    lede: 'Choisis l’une des huit icônes de l’app — et ImgZen adopte les couleurs de celle que tu choisis, de son logo à son arrière-plan.',
    label: 'Icônes de l’app',
    names: { classic: 'Classique', amethyst: 'Améthyste', blush: 'Rose poudré', ember: 'Braise', glacier: 'Glacier', lagoon: 'Lagon', midnightGold: 'Or de minuit', noir: 'Noir' },
    note: 'ImgZen est entièrement gratuit : toutes les fonctions et toutes les icônes, pour tous. Aucun achat intégré.',
  },

  cta: {
    iconAlt: 'Icône de l’app ImgZen',
    title: 'Le format qu’il te faut,<br />en quelques secondes.',
    lede: 'ImgZen est gratuit sur l’App Store pour iPhone et iPad.',
    meta: 'Disponible en 11 langues',
  },

  footer: {
    label: 'Informations légales et contact',
    versions: 'Historique des versions',
    privacy: 'Politique de confidentialité',
    imprint: 'Mentions légales',
    terms: 'Conditions d’utilisation',
    feedback: 'Envoyer un commentaire',
    source: 'Open source',
    disclaimer:
      'Apple, le logo Apple, iPad, iPhone et App Store sont des marques d’Apple Inc., déposées aux États-Unis et dans d’autres pays.',
  },

  versions: {
    title: 'Historique des versions',
    lede: 'Les nouveautés de chaque version d’ImgZen sur l’App Store.',
    description: 'Toutes les versions d’ImgZen sur l’App Store et leurs nouveautés — la conversion d’images pour iPhone et iPad.',
    version: 'Version',
  },

  legal: {
    effective: 'En vigueur depuis le',
    lastUpdated: 'Date d’entrée en vigueur',
    contents: 'Sommaire',
    otherLanguages: 'Également disponible en',
    backHome: 'Retour à ImgZen',
    privacyTitle: 'Politique de confidentialité',
    privacyDescription: 'Comment ImgZen traite tes données : aucune donnée personnelle n’est collectée, et les images sont converties sur ton appareil.',
    termsTitle: 'Conditions d’utilisation',
    termsDescription: 'Les conditions d’utilisation de l’app ImgZen : le contrat de licence standard d’Apple (EULA), complété de quelques points courts : responsabilité.',
    imprintTitle: 'Mentions légales (Impressum)',
    imprintDescription: 'Mentions légales (Impressum) d’ImgZen : informations sur le prestataire conformément au § 5 DDG.',
    redirecting: 'Redirection…',
  },
};
