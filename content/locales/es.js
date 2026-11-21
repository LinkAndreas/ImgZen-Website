// Spanish copy. Keys mirror en.js exactly (checked at build time). Uses "tú", as the app does.
// Format and quality descriptions use the app's own wording; quotes are «», as in Breathia.

export default {
  meta: {
    title: 'ImgZen — Convierte imágenes en iPhone y iPad',
    alternateName: 'ImgZen: el conversor de imágenes',
    description:
      'Convierte fotos e imágenes entre JPEG, HEIC, WebP, PNG, TIFF y BMP en iPhone y iPad. Convierte muchas a la vez, elige la calidad y comparte los resultados. Todo ocurre en tu dispositivo. Gratis y sin cuenta.',
    ogTitle: 'ImgZen — El conversor de imágenes',
    ogDescription: 'Convierte imágenes entre JPEG, HEIC, WebP, PNG, TIFF y BMP en iPhone y iPad, directamente en tu dispositivo.',
    ogImageAlt: 'El icono de la app ImgZen —un sol sobre montañas violetas y azules— junto a las palabras: ImgZen, The Image Converter.',
  },

  common: {
    skip: 'Saltar al contenido',
    backToTop: 'ImgZen, volver arriba',
    sections: 'Secciones',
    download: 'Descargar',
    appStoreBadge: 'Descárgalo en el App Store',
    language: 'Idioma',
    chooseLanguage: 'Elegir idioma',
    home: 'Inicio',
    themeToDark: 'Cambiar a apariencia oscura',
    themeToLight: 'Cambiar a apariencia clara',
  },

  nav: {
    formats: 'Formatos',
    how: 'Cómo funciona',
    ipad: 'iPad',
    privacy: 'Privacidad',
  },

  hero: {
    eyebrow: 'ImgZen para iPhone y iPad',
    title: 'Cualquier imagen.<br /><span class="hero__title-glow">En el formato que necesitas.</span>',
    lede: 'Convierte fotos HEIC en JPEG para compartirlas, capturas de pantalla en PNG e imágenes en archivos WebP ligeros para la web. Elige tus imágenes, escoge un formato y conviértelas todas a la vez, directamente en tu dispositivo.',
    secondary: 'Compara los formatos',
    meta: 'Gratis · Sin cuenta · No se sube nada',
    phoneAlt: 'ImgZen en el iPhone: seis fotos listas para convertir, con «Convertir» arriba y, abajo, el formato de salida: JPEG con calidad Alta.',
  },

  glance: {
    label: 'ImgZen de un vistazo',
    formats: 'formatos, con y sin pérdida',
    qualities: 'niveles de calidad para elegir',
    uploads: 'subidas: todo se queda en tu dispositivo',
    accounts: 'cuentas o registros',
  },

  formats: {
    eyebrow: 'Formatos',
    title: 'Archivos pequeños o cada detalle.<br class="br-lg" /> Tú eliges.',
    lede: 'Los formatos con pérdida reducen el tamaño de los archivos y te dejan elegir cuánto detalle conservar. Los formatos sin pérdida conservan cada píxel, y los archivos son más grandes. Elige un nivel de calidad para ver lo que supone en una foto.',
    ticks: [
      '<strong>Seis formatos:</strong> JPEG, HEIC y WebP para ahorrar espacio; PNG, TIFF y BMP para conservar cada detalle.',
      '<strong>Cuatro niveles de calidad</strong> para los formatos con pérdida, de Baja, para los archivos más pequeños, a Máxima, para cada detalle. Se recomienda Alta.',
      '<strong>Una breve nota en cada formato</strong> te dice en la app para qué es ideal, así que no necesitas conocer los detalles.',
    ],
    sampleLabel: 'Foto de ejemplo',
    sample: '12 megapíxeles · una foto de iPhone',
    qualityLabel: 'Calidad',
    qualities: { low: 'Baja', medium: 'Media', high: 'Alta', maximum: 'Máxima' },
    qualityHints: {
      low: 'Los archivos más pequeños. Se notan artefactos.',
      medium: 'Archivos más pequeños para webs y mensajes. Los detalles finos se suavizan.',
      high: 'Recomendada. Se ve como el original, con una fracción del tamaño.',
      maximum: 'Se conserva cada detalle. Los archivos son los más grandes.',
    },
    lossy: 'Formatos con pérdida',
    lossless: 'Formatos sin pérdida: siempre con la calidad completa',
    subtitles: {
      jpeg: 'Funciona en todas partes. Ideal para compartir fotos.',
      heic: 'Suele ocupar menos que JPEG. Ideal en dispositivos Apple.',
      webp: 'Archivos pequeños para sitios web.',
      png: 'Gráficos nítidos y capturas de pantalla. Conserva la transparencia.',
      tiff: 'Ideal para imprimir y archivar.',
      bmp: 'Sin comprimir. Para software antiguo.',
    },
    fineprint:
      'Tamaños medidos en una foto de 12 megapíxeles con los mismos frameworks de imagen que usa ImgZen. Cada foto es distinta: las escenas con mucho detalle ocupan más que las sencillas.',
  },

  how: {
    eyebrow: 'Cómo funciona',
    title: 'Tres pasos. Listo en segundos.',
    lede: 'Sin ajustes que revisar ni cuentas que crear. Abre ImgZen y empieza a convertir.',
    steps: [
      {
        title: 'Añade tus imágenes',
        body: 'Elige fotos de tu fototeca o archivos de la app Archivos, tantos como quieras. ImgZen solo ve las imágenes que eliges.',
        alt: 'El selector de fotos con seis fotos seleccionadas y una nota de que ImgZen solo puede acceder a los elementos que selecciones.',
      },
      {
        title: 'Elige un formato',
        body: 'Escoge el formato que necesitas y, en los formatos con pérdida, la calidad. Cada opción te dice en pocas palabras para qué sirve.',
        alt: 'La hoja del formato de salida con JPEG, HEIC y WebP, HEIC seleccionado y «Calidad de imagen» en Alta.',
      },
      {
        title: 'Convierte y comparte',
        body: 'Toca «Convertir». Tus imágenes están listas en un momento: revísalas, elige las que quieras y compártelas o guárdalas.',
        alt: '«Listas para compartir»: seis fotos HEIC convertidas, todas seleccionadas, con «Anular selección» y «Compartir (6)» abajo.',
      },
    ],
  },

  details: {
    eyebrow: 'Detalles cuidados',
    title: 'Sencilla por fuera.<br class="br-lg" /> Cuidadosa por dentro.',
    cards: [
      {
        title: 'Muchas imágenes a la vez',
        body: 'Añade decenas de fotos y conviértelas de una sola vez. Una tarjeta de progreso muestra cuánto falta, y puedes cancelar en cualquier momento.',
      },
      {
        title: 'Tamaño y dimensiones de un vistazo',
        body: 'Cada imagen muestra su formato, sus dimensiones y el tamaño del archivo, antes y después de convertirla.',
      },
      {
        title: 'Comparte solo lo que necesitas',
        body: 'Todas las imágenes convertidas empiezan seleccionadas. Toca para dejar algunas fuera y comparte el resto juntas.',
      },
      {
        title: 'Directo a su destino',
        body: 'Guarda en Fotos o Archivos, envía por Mensajes o Mail, o comparte con cualquier app, desde el menú Compartir que ya conoces.',
      },
      {
        title: 'Arrastrar y soltar',
        body: 'Suelta imágenes de otras apps directamente en ImgZen en el iPad.',
      },
      {
        title: 'Empieza de cero con un toque',
        body: '«Quitar todo» vacía la lista. Tus originales en Fotos y Archivos no se modifican.',
      },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: 'Más espacio para tus imágenes.',
    lede: 'En el iPad, tus imágenes llenan la pantalla y el formato de salida se queda a la vista junto a ellas: cámbialo sin abrir ningún menú.',
    alt: 'ImgZen en el iPad: seis fotos en una cuadrícula a la izquierda, la lista de formatos de salida con JPEG y «Calidad de imagen» en Alta a la derecha, y «Convertir» y «Añadir» abajo.',
    points: [
      '<strong>El formato junto a tus imágenes</strong>, siempre a un toque.',
      '<strong>Convierte con ⌘ Retorno</strong> en un teclado físico.',
      '<strong>Arrastra y suelta</strong> imágenes desde otras apps.',
    ],
  },

  privacy: {
    eyebrow: 'Privacidad',
    title: 'Tus fotos siguen siendo tuyas.',
    lede: 'ImgZen lo convierte todo en tu dispositivo. No se sube nada, no se recopila nada y no hay cuenta.',
    pillars: [
      { title: 'En tu dispositivo', body: 'Cada conversión se hace en tu iPhone o iPad. Tus imágenes nunca salen de él.' },
      { title: 'Solo lo que eliges', body: 'ImgZen no pide acceso a tu fototeca. Solo ve las imágenes que eliges.' },
      { title: 'Sin cuenta ni seguimiento', body: 'Sin registros, sin análisis, sin anuncios. Abre la app y convierte.' },
    ],
    link: 'Leer la política de privacidad',
  },

  icons: {
    eyebrow: 'Iconos de la app',
    title: 'Hazla tuya.',
    lede: 'Elige cualquiera de los ocho iconos de la app, y ImgZen adopta los colores del que elijas, desde su logotipo hasta su fondo.',
    label: 'Iconos de la app',
    names: { classic: 'Clásico', amethyst: 'Amatista', blush: 'Rosa', ember: 'Brasa', glacier: 'Glaciar', lagoon: 'Laguna', midnightGold: 'Oro de medianoche', noir: 'Noir' },
    note: 'ImgZen es totalmente gratis: todas las funciones y todos los iconos, para todos. Sin compras dentro de la app.',
  },

  cta: {
    iconAlt: 'Icono de la app ImgZen',
    title: 'El formato que necesitas,<br />en segundos.',
    lede: 'ImgZen es gratis en el App Store para iPhone y iPad.',
    meta: 'Disponible en 11 idiomas',
  },

  footer: {
    label: 'Información legal y contacto',
    versions: 'Historial de versiones',
    privacy: 'Política de privacidad',
    imprint: 'Aviso legal',
    terms: 'Condiciones de uso',
    feedback: 'Enviar comentarios',
    source: 'Código abierto',
    disclaimer:
      'Apple, el logotipo de Apple, iPad, iPhone y App Store son marcas de Apple Inc., registradas en EE. UU. y en otros países.',
  },

  versions: {
    title: 'Historial de versiones',
    lede: 'Las novedades de cada versión de ImgZen en el App Store.',
    description: 'Todas las versiones de ImgZen en el App Store y sus novedades: conversión de imágenes para iPhone y iPad.',
    version: 'Versión',
  },

  legal: {
    effective: 'En vigor desde el',
    lastUpdated: 'Fecha de entrada en vigor',
    contents: 'Contenido',
    otherLanguages: 'También disponible en',
    backHome: 'Volver a ImgZen',
    privacyTitle: 'Política de privacidad',
    privacyDescription: 'Cómo trata ImgZen tus datos: no se recopilan datos personales y las imágenes se convierten en tu dispositivo.',
    termsTitle: 'Condiciones de uso',
    termsDescription: 'Las condiciones de uso de la app ImgZen: el EULA estándar de Apple más unas breves condiciones adicionales sobre responsabilidad.',
    imprintTitle: 'Aviso legal (Impressum)',
    imprintDescription: 'Aviso legal (Impressum) de ImgZen: información del prestador según el § 5 DDG.',
    redirecting: 'Redirigiendo…',
  },
};
