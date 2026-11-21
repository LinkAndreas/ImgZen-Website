// Japanese copy. Keys mirror en.js exactly (checked at build time).
// Neutral polite です/ます register in prose, terse UI labels as in the app; Japanese punctuation (、。「」).

export default {
  meta: {
    title: 'ImgZen — iPhone・iPadで画像をかんたん変換',
    alternateName: 'ImgZen：画像コンバーター',
    description:
      'iPhoneとiPadで、写真や画像をJPEG、HEIC、WebP、PNG、TIFF、BMPに変換できる画像変換アプリ。まとめて変換し、画質を選んで、結果を共有できます。すべての処理はデバイス上で完結。無料で、アカウントも不要です。',
    ogTitle: 'ImgZen — 画像コンバーター',
    ogDescription: 'iPhoneとiPadで、画像をJPEG、HEIC、WebP、PNG、TIFF、BMPに変換。すべてデバイス上で完結します。',
    ogImageAlt: 'ImgZenのAppアイコン（紫と青の山並みの上に輝く太陽）と、「ImgZen、画像コンバーター」という言葉。',
  },

  common: {
    skip: 'コンテンツへスキップ',
    backToTop: 'ImgZen、ページの先頭へ戻る',
    sections: 'セクション',
    download: 'ダウンロード',
    appStoreBadge: 'App Storeからダウンロード',
    language: '言語',
    chooseLanguage: '言語を選択',
    home: 'ホーム',
    themeToDark: 'ダークモードに切り替える',
    themeToLight: 'ライトモードに切り替える',
  },

  nav: {
    formats: '形式',
    how: '使い方',
    ipad: 'iPad',
    privacy: 'プライバシー',
  },

  hero: {
    eyebrow: 'iPhone・iPad向けImgZen',
    title: 'どんな画像も、<br /><span class="hero__title-glow">必要な形式に。</span>',
    lede: 'HEICの写真は共有用にJPEGへ、スクリーンショットはPNGへ、画像はWeb用の小さなWebPファイルへ。画像を選び、形式を選んで、まとめて変換。すべてデバイス上で行われます。',
    secondary: '形式を比較',
    meta: '無料 · アカウント不要 · アップロードなし',
    phoneAlt: 'iPhoneのImgZen：変換を待つ6枚の写真。上部に「変換」、下部に出力形式（JPEG、画質「高」）が表示されています。',
  },

  glance: {
    label: 'ImgZenの概要',
    formats: '種類の形式（非可逆圧縮・可逆圧縮）',
    qualities: '段階の画質から選択',
    uploads: 'アップロード — すべてデバイス上で完結',
    accounts: 'アカウントやサインアップ',
  },

  formats: {
    eyebrow: '形式',
    title: '小さなファイルか、細部まですべてか。<br class="br-lg" />選ぶのはあなたです。',
    lede: '非可逆圧縮形式はファイルを小さくし、どれだけ細部を残すかを選べます。可逆圧縮形式はすべてのピクセルを保持し、ファイルは大きくなります。画質を選ぶと、1枚の写真でどう変わるかを確認できます。',
    ticks: [
      '<strong>6種類の形式：</strong>容量を節約するならJPEG、HEIC、WebP。細部まですべて残すならPNG、TIFF、BMP。',
      '非可逆圧縮形式には<strong>4段階の画質</strong>があり、ファイルが最小の「低」から細部まですべて残す「最高」まで選べます。おすすめは「高」です。',
      'Appでは<strong>各形式に短い説明</strong>が付いていて、何に最適かがわかるので、細かい知識は必要ありません。',
    ],
    sampleLabel: 'サンプル写真',
    sample: '1,200万画素 · iPhoneで撮影した写真',
    qualityLabel: '画質',
    qualities: { low: '低', medium: '中', high: '高', maximum: '最高' },
    qualityHints: {
      low: 'ファイルサイズは最小。圧縮ノイズが目立ちます。',
      medium: 'Webサイトやメッセージ向けの小さめのファイル。細部がややぼやけます。',
      high: 'おすすめ。見た目はオリジナルのまま、サイズはずっと小さく。',
      maximum: '細部まですべて保持。ファイルサイズは最大。',
    },
    lossy: '非可逆圧縮形式',
    lossless: '可逆圧縮形式 — 常に元の画質のまま',
    subtitles: {
      jpeg: 'どこでも使える形式。写真の共有に最適。',
      heic: '通常はJPEGより小さいサイズ。Appleデバイスに最適。',
      webp: 'Webサイト向けの小さなファイル。',
      png: 'くっきりしたグラフィックやスクリーンショットに。透明部分を保持。',
      tiff: '印刷やアーカイブに最適。',
      bmp: '非圧縮。古いソフトウェア向け。',
    },
    fineprint:
      'サイズは、ImgZenと同じ画像フレームワークを使って、1,200万画素の写真1枚で測定したものです。写真によってサイズは異なり、細部の多いシーンはシンプルなシーンより容量が大きくなります。',
  },

  how: {
    eyebrow: '使い方',
    title: '3つのステップで、数秒で完了。',
    lede: '設定を探し回る必要も、アカウントを作る必要もありません。ImgZenを開いて、すぐに変換を始められます。',
    steps: [
      {
        title: '画像を追加',
        body: 'フォトライブラリから写真を、または「ファイル」Appからファイルを、好きなだけ選べます。ImgZenが見られるのは、選んだ画像だけです。',
        alt: '6枚の写真が選択された写真ピッカーと、ImgZenがアクセスできるのは選択した項目のみであるという説明。',
      },
      {
        title: '形式を選ぶ',
        body: '必要な形式と、非可逆圧縮形式の場合は画質を選びます。どの選択肢にも、何に向いているかが短く書かれています。',
        alt: 'JPEG、HEIC、WebPが並ぶ出力形式のシート。HEICが選択され、画質は「高」に設定されています。',
      },
      {
        title: '変換して共有',
        body: '「変換」をタップすれば、画像はすぐに準備完了。確認して、必要な画像を選び、共有または保存できます。',
        alt: '「共有の準備完了」：変換された6枚のHEIC写真がすべて選択され、下部に「すべての選択を解除」と「共有（6）」が表示されています。',
      },
    ],
  },

  details: {
    eyebrow: '細やかな工夫',
    title: '見た目はシンプル。<br class="br-lg" />中身はていねい。',
    cards: [
      {
        title: 'たくさんの画像をまとめて',
        body: '数十枚の写真を追加して、一度に変換できます。進行状況カードで進み具合がわかり、いつでもキャンセルできます。',
      },
      {
        title: 'サイズと解像度がひと目でわかる',
        body: '各画像の形式、解像度、ファイルサイズを、変換の前後で確認できます。',
      },
      {
        title: '必要なものだけを共有',
        body: '変換した画像は最初からすべて選択されています。除外したい画像をタップして、残りをまとめて共有できます。',
      },
      {
        title: '目的の場所へそのまま',
        body: '「写真」や「ファイル」に保存したり、「メッセージ」や「メール」で送ったり、どのAppとも共有できます。おなじみの共有シートから操作できます。',
      },
      {
        title: 'ドラッグ&ドロップ',
        body: 'iPadでは、ほかのAppから画像をImgZenに直接ドロップできます。',
      },
      {
        title: 'ワンタップでリセット',
        body: '「すべて消去」でリストが空になります。「写真」と「ファイル」にあるオリジナルはそのまま残ります。',
      },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: '画像のための、もっと広いスペース。',
    lede: 'iPadでは画像が画面いっぱいに広がり、出力形式はその横に表示されたまま。メニューを開かずに変更できます。',
    alt: 'iPadのImgZen：左側に6枚の写真のグリッド、右側にJPEGと画質「高」が選ばれた出力形式のリスト、下部に「変換」と「画像を追加」が表示されています。',
    points: [
      '<strong>画像の横に出力形式</strong> — いつでもワンタップで変更できます。',
      'ハードウェアキーボードでは<strong>⌘ Returnで変換</strong>できます。',
      'ほかのAppから画像を<strong>ドラッグ&ドロップ</strong>できます。',
    ],
  },

  privacy: {
    eyebrow: 'プライバシー',
    title: 'あなたの写真は、あなたのもの。',
    lede: 'ImgZenはすべての変換をデバイス上で行います。アップロードも、データの収集も、アカウントもありません。',
    pillars: [
      { title: 'デバイス上で処理', body: 'すべての変換はiPhoneやiPad上で行われます。画像がデバイスの外に出ることはありません。' },
      { title: '選んだものだけ', body: 'ImgZenはフォトライブラリへのアクセスを求めません。見られるのは、あなたが選んだ画像だけです。' },
      { title: 'アカウントもトラッキングもなし', body: '登録も、分析も、広告もありません。Appを開いて変換するだけです。' },
    ],
    link: 'プライバシーポリシーを読む',
  },

  icons: {
    eyebrow: 'Appアイコン',
    title: '自分好みに。',
    lede: '8種類のAppアイコンから好きなものを選べます。ImgZenは、ロゴから背景まで、選んだアイコンの色に変わります。',
    label: 'Appアイコン',
    names: { classic: 'クラシック', amethyst: 'アメジスト', blush: 'ブラッシュ', ember: 'エンバー', glacier: 'グレイシャー', lagoon: 'ラグーン', midnightGold: 'ナイトゴールド', noir: 'ノワール' },
    note: 'ImgZenは完全に無料です。すべての機能とすべてのアイコンを、誰でも使えます。App内課金はありません。',
  },

  cta: {
    iconAlt: 'ImgZenのAppアイコン',
    title: '必要な形式に、<br />数秒で。',
    lede: 'ImgZenは、iPhoneとiPad向けにApp Storeで無料配信中です。',
    meta: '11言語に対応',
  },

  footer: {
    label: '法的情報とお問い合わせ',
    versions: 'バージョン履歴',
    privacy: 'プライバシーポリシー',
    imprint: '法的表示',
    terms: '利用規約',
    feedback: 'フィードバックを送信',
    source: 'オープンソース',
    disclaimer:
      'Apple、Appleのロゴ、iPad、iPhone、App Storeは、米国およびその他の国や地域で登録されたApple Inc.の商標です。',
  },

  versions: {
    title: 'バージョン履歴',
    lede: 'App StoreのImgZenの各バージョンの新機能。',
    description: 'App Storeで公開されたImgZenのすべてのリリースと、その内容。iPhoneとiPadのための画像変換アプリです。',
    version: 'バージョン',
  },

  legal: {
    effective: '施行日',
    lastUpdated: '施行日',
    contents: '目次',
    otherLanguages: 'ほかの言語',
    backHome: 'ImgZenに戻る',
    privacyTitle: 'プライバシーポリシー',
    privacyDescription: 'ImgZenにおけるデータの取り扱いについて：個人データは収集されず、画像はデバイス上で変換されます。',
    termsTitle: '利用規約',
    termsDescription: 'ImgZen Appの利用規約：Appleの標準使用許諾契約（EULA）に、責任についての簡単な追加条項を加えたものです。',
    imprintTitle: '法的表示（Impressum）',
    imprintDescription: 'ImgZenの法的表示（Impressum）：ドイツデジタルサービス法（DDG）第5条に基づく提供者情報。',
    redirecting: 'リダイレクトしています…',
  },
};
