// Italian copy. Keys mirror en.js exactly (checked at build time). Informal “tu”, as in the app; dash “ – ”.
// Strings may contain inline HTML. Format and quality descriptions use the app's own wording.

export default {
  meta: {
    title: 'ImgZen – Converti immagini su iPhone e iPad',
    alternateName: 'ImgZen: il convertitore di immagini',
    description:
      'Converti foto e immagini tra JPEG, HEIC, WebP, PNG, TIFF e BMP su iPhone e iPad. Convertine molte insieme, scegli la qualità e condividi i risultati. Tutto avviene sul tuo dispositivo. Gratuita, senza account.',
    ogTitle: 'ImgZen – Il convertitore di immagini',
    ogDescription: 'Converti immagini tra JPEG, HEIC, WebP, PNG, TIFF e BMP su iPhone e iPad – direttamente sul tuo dispositivo.',
    ogImageAlt: 'L’icona dell’app ImgZen – un sole sopra montagne viola e blu – accanto alle parole: ImgZen, The Image Converter.',
  },

  common: {
    skip: 'Vai al contenuto',
    backToTop: 'ImgZen, torna all’inizio',
    sections: 'Sezioni',
    download: 'Scarica',
    appStoreBadge: 'Scarica su App Store',
    language: 'Lingua',
    chooseLanguage: 'Scegli la lingua',
    home: 'Home',
    themeToDark: 'Passa all’aspetto scuro',
    themeToLight: 'Passa all’aspetto chiaro',
  },

  nav: {
    formats: 'Formati',
    how: 'Come funziona',
    ipad: 'iPad',
    privacy: 'Privacy',
  },

  hero: {
    eyebrow: 'ImgZen per iPhone e iPad',
    title: 'Qualsiasi immagine.<br /><span class="hero__title-glow">Nel formato che ti serve.</span>',
    lede: 'Trasforma le foto HEIC in JPEG da condividere, gli screenshot in PNG, le immagini in piccoli file WebP per il web. Scegli le immagini, scegli un formato e convertile tutte insieme – direttamente sul tuo dispositivo.',
    secondary: 'Confronta i formati',
    meta: 'Gratuita · Senza account · Nessun caricamento',
    phoneAlt: 'ImgZen su iPhone: sei foto pronte da convertire, con Converti in alto e il formato di uscita, JPEG con qualità Alta, in basso.',
  },

  glance: {
    label: 'ImgZen in breve',
    formats: 'formati, con e senza perdita',
    qualities: 'livelli di qualità tra cui scegliere',
    uploads: 'caricamenti – tutto resta sul tuo dispositivo',
    accounts: 'account o registrazioni',
  },

  formats: {
    eyebrow: 'Formati',
    title: 'File piccoli o ogni dettaglio.<br class="br-lg" /> Scegli tu.',
    lede: 'I formati con perdita rendono i file più piccoli e ti lasciano scegliere quanti dettagli conservare. I formati senza perdita conservano ogni pixel e i file sono più grandi. Scegli un livello di qualità per vedere cosa significa per una foto.',
    ticks: [
      '<strong>Sei formati:</strong> JPEG, HEIC e WebP per risparmiare spazio; PNG, TIFF e BMP per conservare ogni dettaglio.',
      '<strong>Quattro livelli di qualità</strong> per i formati con perdita, da Bassa per i file più piccoli a Massima per ogni dettaglio. Alta è quella consigliata.',
      '<strong>Una breve nota per ogni formato</strong> nell’app ti dice a cosa è più adatto, così non devi conoscerne i dettagli.',
    ],
    sampleLabel: 'Foto di esempio',
    sample: '12 megapixel · una foto scattata con iPhone',
    qualityLabel: 'Qualità',
    qualities: { low: 'Bassa', medium: 'Media', high: 'Alta', maximum: 'Massima' },
    qualityHints: {
      low: 'I file più piccoli. Gli artefatti diventano visibili.',
      medium: 'File più piccoli per siti web e messaggi. I dettagli fini si ammorbidiscono.',
      high: 'Consigliata. Sembra l’originale, in una frazione dello spazio.',
      maximum: 'Ogni dettaglio viene conservato. I file sono i più grandi.',
    },
    lossy: 'Formati con perdita',
    lossless: 'Formati senza perdita – sempre alla qualità originale',
    subtitles: {
      jpeg: 'Funziona ovunque. Ideale per condividere foto.',
      heic: 'Di solito più piccolo di un JPEG. Ideale sui dispositivi Apple.',
      webp: 'File piccoli per i siti web.',
      png: 'Grafiche e screenshot nitidi. Mantiene la trasparenza.',
      tiff: 'Ideale per stampare e archiviare.',
      bmp: 'Non compresso. Per software meno recenti.',
    },
    fineprint:
      'Dimensioni misurate su una foto da 12 megapixel con gli stessi framework di elaborazione delle immagini usati da ImgZen. Ogni foto è diversa: le scene ricche di dettagli occupano più spazio di quelle semplici.',
  },

  how: {
    eyebrow: 'Come funziona',
    title: 'Tre passaggi. Fatto in pochi secondi.',
    lede: 'Nessuna impostazione da cercare, nessun account da creare. Apri ImgZen e inizia a convertire.',
    steps: [
      {
        title: 'Aggiungi le tue immagini',
        body: 'Scegli le foto dalla tua libreria o i file dall’app File – quanti ne vuoi. ImgZen vede solo le immagini che scegli.',
        alt: 'La finestra di selezione delle foto con sei foto selezionate e una nota che indica che ImgZen può accedere solo agli elementi che selezioni.',
      },
      {
        title: 'Scegli un formato',
        body: 'Scegli il formato che ti serve e, per i formati con perdita, la qualità. Ogni opzione ti dice in poche parole a cosa serve.',
        alt: 'Il pannello Formato di uscita con JPEG, HEIC e WebP, HEIC selezionato e Qualità immagine impostata su Alta.',
      },
      {
        title: 'Converti e condividi',
        body: 'Tocca Converti. Le tue immagini sono pronte in un attimo – controllale, scegli quelle che vuoi e condividile o salvale.',
        alt: 'Pronte da condividere: sei foto HEIC convertite, tutte selezionate, con Deseleziona tutto e Condividi (6) in basso.',
      },
    ],
  },

  details: {
    eyebrow: 'Dettagli curati',
    title: 'Semplice in superficie.<br class="br-lg" /> Accurata nel profondo.',
    cards: [
      {
        title: 'Tante immagini insieme',
        body: 'Aggiungi decine di foto e convertile in un colpo solo. Una scheda di avanzamento mostra a che punto sei e puoi annullare in qualsiasi momento.',
      },
      {
        title: 'Peso e dimensioni a colpo d’occhio',
        body: 'Ogni immagine mostra formato, dimensioni e peso del file – prima e dopo la conversione.',
      },
      {
        title: 'Condividi solo ciò che ti serve',
        body: 'Tutte le immagini convertite sono già selezionate. Tocca per escluderne alcune, poi condividi le altre insieme.',
      },
      {
        title: 'Dritto a destinazione',
        body: 'Salva in Foto o File, invia con Messaggi o Mail, oppure condividi con qualsiasi app – dal menu Condividi che già conosci.',
      },
      {
        title: 'Trascina e rilascia',
        body: 'Trascina le immagini da altre app direttamente in ImgZen su iPad.',
      },
      {
        title: 'Ricomincia con un tocco',
        body: 'Rimuovi tutto svuota l’elenco. I tuoi originali in Foto e File restano intatti.',
      },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: 'Più spazio per le tue immagini.',
    lede: 'Su iPad le tue immagini riempiono lo schermo e il formato di uscita resta in vista accanto a loro – lo cambi senza aprire alcun menu.',
    alt: 'ImgZen su iPad: sei foto in una griglia a sinistra, l’elenco dei formati di uscita con JPEG e Qualità immagine Alta a destra, e Converti e Aggiungi in basso.',
    points: [
      '<strong>Il formato accanto alle immagini</strong> – sempre a portata di tocco.',
      '<strong>Converti con ⌘ Return</strong> da una tastiera fisica.',
      '<strong>Trascina e rilascia</strong> le immagini da altre app.',
    ],
  },

  privacy: {
    eyebrow: 'Privacy',
    title: 'Le tue foto restano tue.',
    lede: 'ImgZen converte tutto sul tuo dispositivo. Nulla viene caricato, nulla viene raccolto e non serve alcun account.',
    pillars: [
      { title: 'Sul tuo dispositivo', body: 'Ogni conversione avviene sul tuo iPhone o iPad. Le tue immagini non lo lasciano mai.' },
      { title: 'Solo ciò che scegli', body: 'ImgZen non chiede l’accesso alla tua libreria foto. Vede solo le immagini che scegli.' },
      { title: 'Nessun account, nessun tracciamento', body: 'Nessuna registrazione, nessuna analisi, nessuna pubblicità. Apri l’app e converti.' },
    ],
    link: 'Leggi l’informativa sulla privacy',
  },

  icons: {
    eyebrow: 'Icone dell’app',
    title: 'Rendila tua.',
    lede: 'Scegli una delle otto icone dell’app – e ImgZen assume i colori di quella che scegli, dal logo allo sfondo.',
    label: 'Icone dell’app',
    names: { classic: 'Classica', amethyst: 'Ametista', blush: 'Rosa cipria', ember: 'Brace', glacier: 'Ghiacciaio', lagoon: 'Laguna', midnightGold: 'Oro di mezzanotte', noir: 'Noir' },
    note: 'ImgZen è completamente gratuita: ogni funzione e ogni icona, per tutti. Nessun acquisto in-app.',
  },

  cta: {
    iconAlt: 'Icona dell’app ImgZen',
    title: 'Il formato che ti serve,<br />in pochi secondi.',
    lede: 'ImgZen è gratuita su App Store per iPhone e iPad.',
    meta: 'Disponibile in 11 lingue',
  },

  footer: {
    label: 'Note legali e contatti',
    versions: 'Cronologia versioni',
    privacy: 'Informativa sulla privacy',
    imprint: 'Note legali',
    terms: 'Condizioni d’uso',
    feedback: 'Invia feedback',
    source: 'Open source',
    disclaimer:
      'Apple, il logo Apple, iPad, iPhone e App Store sono marchi di Apple Inc., registrati negli Stati Uniti e in altri Paesi.',
  },

  versions: {
    title: 'Cronologia versioni',
    lede: 'Le novità di ogni versione di ImgZen su App Store.',
    description: 'Ogni versione di ImgZen pubblicata su App Store e cosa ha portato – conversione di immagini per iPhone e iPad.',
    version: 'Versione',
  },

  legal: {
    effective: 'In vigore dal',
    lastUpdated: 'Data di entrata in vigore',
    contents: 'Indice',
    otherLanguages: 'Disponibile anche in',
    backHome: 'Torna a ImgZen',
    privacyTitle: 'Informativa sulla privacy',
    privacyDescription: 'Come ImgZen tratta i tuoi dati: nessun dato personale viene raccolto e le immagini vengono convertite sul tuo dispositivo.',
    termsTitle: 'Condizioni d’uso',
    termsDescription: 'Le condizioni d’uso dell’app ImgZen: l’EULA standard di Apple più alcune brevi integrazioni – responsabilità.',
    imprintTitle: 'Note legali (Impressum)',
    imprintDescription: 'Note legali (Impressum) di ImgZen: informazioni sul fornitore ai sensi del § 5 DDG.',
    redirecting: 'Reindirizzamento…',
  },
};
