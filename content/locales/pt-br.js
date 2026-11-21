// Brazilian Portuguese copy. Keys mirror en.js exactly (checked at build time).
// Addresses the reader as “você”, as the app does. Format and quality descriptions use the app's own wording.

export default {
  meta: {
    title: 'ImgZen — Converter imagens no iPhone e iPad',
    alternateName: 'ImgZen: o conversor de imagens',
    description:
      'Converta fotos e imagens entre JPEG, HEIC, WebP, PNG, TIFF e BMP no iPhone e iPad. Converta várias de uma vez, escolha a qualidade e compartilhe os resultados. Tudo acontece no seu dispositivo. Gratuito e sem conta.',
    ogTitle: 'ImgZen — O conversor de imagens',
    ogDescription: 'Converta imagens entre JPEG, HEIC, WebP, PNG, TIFF e BMP no iPhone e iPad — direto no seu dispositivo.',
    ogImageAlt: 'O ícone do app ImgZen — um sol sobre montanhas violeta e azuis — com as palavras: ImgZen, The Image Converter.',
  },

  common: {
    skip: 'Pular para o conteúdo',
    backToTop: 'ImgZen, voltar ao topo',
    sections: 'Seções',
    download: 'Baixar',
    appStoreBadge: 'Baixar na App Store',
    language: 'Idioma',
    chooseLanguage: 'Escolher idioma',
    home: 'Início',
    themeToDark: 'Mudar para a aparência escura',
    themeToLight: 'Mudar para a aparência clara',
  },

  nav: {
    formats: 'Formatos',
    how: 'Como funciona',
    ipad: 'iPad',
    privacy: 'Privacidade',
  },

  hero: {
    eyebrow: 'ImgZen para iPhone &amp; iPad',
    title: 'Qualquer imagem.<br /><span class="hero__title-glow">O formato de que você precisa.</span>',
    lede: 'Transforme fotos HEIC em JPEG para compartilhar, capturas de tela em PNG, imagens em arquivos WebP leves para a web. Escolha suas imagens, escolha um formato e converta todas de uma vez — direto no seu dispositivo.',
    secondary: 'Compare os formatos',
    meta: 'Gratuito · Sem conta · Nada é enviado',
    phoneAlt: 'O ImgZen no iPhone: seis fotos prontas para converter, com Converter no topo e, embaixo, o formato de saída, JPEG com qualidade Alta.',
  },

  glance: {
    label: 'O ImgZen em resumo',
    formats: 'formatos, com e sem perda',
    qualities: 'níveis de qualidade à escolha',
    uploads: 'envios — tudo fica no seu dispositivo',
    accounts: 'contas ou cadastros',
  },

  formats: {
    eyebrow: 'Formatos',
    title: 'Arquivos pequenos ou todos os detalhes.<br class="br-lg" /> Você escolhe.',
    lede: 'Os formatos com perda deixam os arquivos menores e permitem escolher quantos detalhes manter. Os formatos sem perda preservam cada pixel, e os arquivos ficam maiores. Escolha um nível de qualidade para ver o que ele significa para uma foto.',
    ticks: [
      '<strong>Seis formatos:</strong> JPEG, HEIC e WebP para economizar espaço; PNG, TIFF e BMP para preservar todos os detalhes.',
      '<strong>Quatro níveis de qualidade</strong> para os formatos com perda, de Baixa, para os menores arquivos, a Máxima, para todos os detalhes. A qualidade Alta é a recomendada.',
      '<strong>Uma nota curta em cada formato</strong> no app diz para que ele é ideal, então você não precisa conhecer os detalhes.',
    ],
    sampleLabel: 'Foto de exemplo',
    sample: '12 megapixels · uma foto de iPhone',
    qualityLabel: 'Qualidade',
    qualities: { low: 'Baixa', medium: 'Média', high: 'Alta', maximum: 'Máxima' },
    qualityHints: {
      low: 'Os menores arquivos. Surgem artefatos visíveis.',
      medium: 'Arquivos menores para sites e mensagens. Os detalhes finos ficam mais suaves.',
      high: 'Recomendada. Parece o original, com uma fração do tamanho.',
      maximum: 'Todos os detalhes são preservados. Os arquivos são os maiores.',
    },
    lossy: 'Formatos com perda',
    lossless: 'Formatos sem perda — sempre com qualidade total',
    subtitles: {
      jpeg: 'Funciona em qualquer lugar. Ideal para compartilhar fotos.',
      heic: 'Geralmente menor que um JPEG. Ideal em dispositivos Apple.',
      webp: 'Arquivos pequenos para sites.',
      png: 'Gráficos nítidos e capturas de tela. Preserva a transparência.',
      tiff: 'Ideal para impressão e arquivamento.',
      bmp: 'Sem compressão. Para softwares mais antigos.',
    },
    fineprint:
      'Tamanhos medidos em uma foto de 12 megapixels com os mesmos frameworks de imagem que o ImgZen usa. Cada foto é diferente — cenas detalhadas ocupam mais espaço que as simples.',
  },

  how: {
    eyebrow: 'Como funciona',
    title: 'Três passos. Pronto em segundos.',
    lede: 'Nenhum ajuste para procurar, nenhuma conta para criar. Abra o ImgZen e comece a converter.',
    steps: [
      {
        title: 'Adicione suas imagens',
        body: 'Escolha fotos da sua fototeca ou arquivos do app Arquivos — quantos quiser. O ImgZen só vê as imagens que você escolher.',
        alt: 'O seletor de fotos com seis fotos selecionadas e um aviso de que o ImgZen só pode acessar os itens que você selecionar.',
      },
      {
        title: 'Escolha um formato',
        body: 'Escolha o formato de que precisa e, nos formatos com perda, a qualidade. Cada opção diz em poucas palavras para que serve.',
        alt: 'O painel de formato de saída com JPEG, HEIC e WebP, HEIC selecionado e Qualidade da imagem definida como Alta.',
      },
      {
        title: 'Converta e compartilhe',
        body: 'Toque em Converter. Suas imagens ficam prontas em instantes — revise-as, escolha as que quiser e compartilhe ou salve.',
        alt: 'Pronto para compartilhar: seis fotos HEIC convertidas, todas selecionadas, com Desmarcar tudo e Compartilhar (6) embaixo.',
      },
    ],
  },

  details: {
    eyebrow: 'Detalhes bem pensados',
    title: 'Simples por fora.<br class="br-lg" /> Cuidadoso por dentro.',
    cards: [
      {
        title: 'Várias imagens de uma vez',
        body: 'Adicione dezenas de fotos e converta todas de uma só vez. Um painel de progresso mostra quanto falta, e você pode cancelar a qualquer momento.',
      },
      {
        title: 'Tamanho e dimensões num relance',
        body: 'Cada imagem mostra o formato, as dimensões e o tamanho do arquivo — antes e depois de converter.',
      },
      {
        title: 'Compartilhe só o que precisa',
        body: 'Todas as imagens convertidas começam selecionadas. Toque para deixar algumas de fora e compartilhe as outras juntas.',
      },
      {
        title: 'Direto para onde vai',
        body: 'Salve em Fotos ou Arquivos, envie pelo Mensagens ou pelo Mail, ou compartilhe com qualquer app — pelo menu Compartilhar que você já conhece.',
      },
      {
        title: 'Arrastar e soltar',
        body: 'Solte imagens de outros apps direto no ImgZen no iPad.',
      },
      {
        title: 'Recomece com um toque',
        body: 'Limpar tudo esvazia a lista. Seus originais em Fotos e Arquivos continuam intactos.',
      },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: 'Mais espaço para suas imagens.',
    lede: 'No iPad, suas imagens ocupam a tela e o formato de saída fica sempre à vista ao lado delas — mude sem abrir nenhum menu.',
    alt: 'O ImgZen no iPad: seis fotos em grade à esquerda, a lista de formatos de saída com JPEG e Qualidade da imagem Alta à direita, e Converter e Adicionar embaixo.',
    points: [
      '<strong>O formato ao lado das imagens</strong> — sempre a um toque.',
      '<strong>Converta com ⌘ Return</strong> em um teclado físico.',
      '<strong>Arraste e solte</strong> imagens de outros apps.',
    ],
  },

  privacy: {
    eyebrow: 'Privacidade',
    title: 'Suas fotos continuam suas.',
    lede: 'O ImgZen converte tudo no seu dispositivo. Nada é enviado, nada é coletado e não há conta.',
    pillars: [
      { title: 'No seu dispositivo', body: 'Cada conversão acontece no seu iPhone ou iPad. Suas imagens nunca saem dele.' },
      { title: 'Só o que você escolher', body: 'O ImgZen não pede acesso à sua fototeca. Ele só vê as imagens que você escolher.' },
      { title: 'Sem conta, sem rastreamento', body: 'Sem cadastro, sem ferramentas de análise, sem anúncios. Abra o app e converta.' },
    ],
    link: 'Ler a Política de Privacidade',
  },

  icons: {
    eyebrow: 'Ícones do app',
    title: 'Deixe com a sua cara.',
    lede: 'Escolha qualquer um dos oito ícones do app — e o ImgZen assume as cores do ícone escolhido, do logotipo ao fundo.',
    label: 'Ícones do app',
    names: { classic: 'Clássico', amethyst: 'Ametista', blush: 'Rosado', ember: 'Brasa', glacier: 'Geleira', lagoon: 'Lagoa', midnightGold: 'Ouro da meia-noite', noir: 'Noir' },
    note: 'O ImgZen é totalmente gratuito: todos os recursos e todos os ícones, para todos. Sem compras dentro do app.',
  },

  cta: {
    iconAlt: 'Ícone do app ImgZen',
    title: 'O formato de que você precisa,<br />em segundos.',
    lede: 'O ImgZen é gratuito na App Store para iPhone e iPad.',
    meta: 'Disponível em 11 idiomas',
  },

  footer: {
    label: 'Informações legais e contato',
    versions: 'Histórico de versões',
    privacy: 'Política de Privacidade',
    imprint: 'Aviso legal',
    terms: 'Termos de Uso',
    feedback: 'Enviar feedback',
    source: 'Código aberto',
    disclaimer:
      'Apple, o logotipo da Apple, iPad, iPhone e App Store são marcas comerciais da Apple Inc., registradas nos EUA e em outros países.',
  },

  versions: {
    title: 'Histórico de versões',
    lede: 'As novidades de cada versão do ImgZen na App Store.',
    description: 'Todas as versões do ImgZen na App Store e o que cada uma trouxe — conversão de imagens para iPhone e iPad.',
    version: 'Versão',
  },

  legal: {
    effective: 'Em vigor desde',
    lastUpdated: 'Data de vigência',
    contents: 'Índice',
    otherLanguages: 'Também disponível em',
    backHome: 'Voltar ao ImgZen',
    privacyTitle: 'Política de Privacidade',
    privacyDescription: 'Como o ImgZen trata seus dados: nenhum dado pessoal é coletado, e as imagens são convertidas no seu dispositivo.',
    termsTitle: 'Termos de Uso',
    termsDescription: 'Os termos de uso do app ImgZen: o EULA padrão da Apple e alguns breves acréscimos — responsabilidade.',
    imprintTitle: 'Aviso legal (Impressum)',
    imprintDescription: 'Aviso legal (Impressum) do ImgZen: informações do provedor nos termos do § 5 da DDG.',
    redirecting: 'Redirecionando…',
  },
};
