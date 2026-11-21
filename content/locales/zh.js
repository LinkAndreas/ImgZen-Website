// Simplified Chinese copy. Keys mirror en.js exactly (checked at build time).
// Uses "你", as the app does (Apple zh-Hans style); Chinese full-width punctuation, a space between Chinese and Latin text or numbers.

export default {
  meta: {
    title: 'ImgZen — 在 iPhone 和 iPad 上转换图片格式',
    alternateName: 'ImgZen：图片转换器',
    description:
      '在 iPhone 和 iPad 上将照片和图片在 JPEG、HEIC、WebP、PNG、TIFF 和 BMP 之间转换格式。批量转换，自选质量，并分享转换结果。一切都在你的设备上完成。免费，无需账户。',
    ogTitle: 'ImgZen — 图片转换器',
    ogDescription: '在 iPhone 和 iPad 上将图片在 JPEG、HEIC、WebP、PNG、TIFF 和 BMP 之间转换——直接在你的设备上完成。',
    ogImageAlt: 'ImgZen App 图标（紫色和蓝色山峦上方的太阳），旁边写着：ImgZen, The Image Converter.',
  },

  common: {
    skip: '跳到内容',
    backToTop: 'ImgZen，返回顶部',
    sections: '版块',
    download: '下载',
    appStoreBadge: '在 App Store 下载',
    language: '语言',
    chooseLanguage: '选择语言',
    home: '首页',
    themeToDark: '切换到深色外观',
    themeToLight: '切换到浅色外观',
  },

  nav: {
    formats: '格式',
    how: '使用方法',
    ipad: 'iPad',
    privacy: '隐私',
  },

  hero: {
    eyebrow: 'ImgZen，适用于 iPhone 和 iPad',
    title: '任何图片，<br /><span class="hero__title-glow">都能转成你要的格式。</span>',
    lede: '把 HEIC 照片转成 JPEG 方便分享，把截屏转成 PNG，把图片转成适合网页的小巧 WebP 文件。选好图片，选择格式，一次全部转换——直接在你的设备上完成。',
    secondary: '比较各种格式',
    meta: '免费 · 无需账户 · 不上传任何内容',
    phoneAlt: 'iPhone 上的 ImgZen：六张照片等待转换，顶部是“转换”，底部是输出格式：JPEG，质量为“高”。',
  },

  glance: {
    label: 'ImgZen 一览',
    formats: '种格式，有损和无损',
    qualities: '个质量等级可选',
    uploads: '次上传——一切都留在你的设备上',
    accounts: '账户或注册',
  },

  formats: {
    eyebrow: '格式',
    title: '文件小巧，还是保留每个细节？<br class="br-lg" />由你决定。',
    lede: '有损格式让文件更小，并让你选择保留多少细节。无损格式保留每一个像素，文件也更大。选择一个质量等级，看看它对一张照片意味着什么。',
    ticks: [
      '<strong>六种格式：</strong>JPEG、HEIC 和 WebP 节省空间；PNG、TIFF 和 BMP 保留每个细节。',
      '<strong>四个质量等级</strong>适用于有损格式，从文件最小的“低”到保留所有细节的“最高”。推荐使用“高”。',
      '<strong>每种格式都附有简短说明</strong>，App 会告诉你它最适合的用途，你无需了解技术细节。',
    ],
    sampleLabel: '示例照片',
    sample: '1200 万像素 · 一张 iPhone 照片',
    qualityLabel: '质量',
    qualities: { low: '低', medium: '中', high: '高', maximum: '最高' },
    qualityHints: {
      low: '文件最小。会出现明显的压缩痕迹。',
      medium: '适用于网站和信息的较小文件。精细细节会变得柔和。',
      high: '推荐。看起来与原图无异，大小却只有一小部分。',
      maximum: '保留所有细节。文件最大。',
    },
    lossy: '有损格式',
    lossless: '无损格式——始终保持完整质量',
    subtitles: {
      jpeg: '随处可用。最适合分享照片。',
      heic: '通常比 JPEG 更小。最适合 Apple 设备。',
      webp: '适用于网站的小文件。',
      png: '清晰的图形和截屏。保留透明度。',
      tiff: '最适合打印和存档。',
      bmp: '未压缩。适用于旧版软件。',
    },
    fineprint:
      '大小基于一张 1200 万像素照片测得，使用与 ImgZen 相同的图像框架。每张照片都不同——细节丰富的场景比简单的场景占用更多空间。',
  },

  how: {
    eyebrow: '使用方法',
    title: '三个步骤，几秒完成。',
    lede: '无需翻找设置，无需创建账户。打开 ImgZen，即可开始转换。',
    steps: [
      {
        title: '添加图片',
        body: '从照片图库中选择照片，或从“文件”App 中选择文件——数量不限。ImgZen 只能看到你选择的图片。',
        alt: '照片选择器中已选择六张照片，并提示 ImgZen 只能访问你所选的项目。',
      },
      {
        title: '选择格式',
        body: '选择你需要的格式；对于有损格式，还可以选择质量。每个选项都会用几句话说明它适合什么。',
        alt: '输出格式面板中列有 JPEG、HEIC 和 WebP，已选择 HEIC，“图片质量”设为“高”。',
      },
      {
        title: '转换并分享',
        body: '轻点“转换”。片刻之后图片就准备好了——查看结果，选择需要的图片，然后分享或存储。',
        alt: '“可供分享”：六张已转换的 HEIC 照片全部选中，底部是“取消全选”和“分享（6）”。',
      },
    ],
  },

  details: {
    eyebrow: '贴心细节',
    title: '表面简单，<br class="br-lg" />内里用心。',
    cards: [
      {
        title: '一次处理多张图片',
        body: '添加几十张照片，一次全部转换。进度卡片会显示转换进度，你也可以随时取消。',
      },
      {
        title: '大小和尺寸一目了然',
        body: '每张图片都会显示格式、尺寸和文件大小——转换前后皆可查看。',
      },
      {
        title: '只分享你需要的',
        body: '所有转换后的图片默认全部选中。轻点即可排除部分图片，然后一起分享其余图片。',
      },
      {
        title: '直达目的地',
        body: '存储到“照片”或“文件”，通过“信息”或“邮件”发送，或分享到任意 App——使用你熟悉的共享表单。',
      },
      {
        title: '拖放',
        body: '在 iPad 上，将其他 App 中的图片直接拖放到 ImgZen 中。',
      },
      {
        title: '轻点一下，重新开始',
        body: '“全部清除”会清空列表。你在“照片”和“文件”中的原始图片不会受到影响。',
      },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: '为你的图片留出更多空间。',
    lede: '在 iPad 上，图片铺满屏幕，输出格式始终显示在旁边——无需打开菜单即可更改。',
    alt: 'iPad 上的 ImgZen：左侧是六张照片组成的网格，右侧是输出格式列表，已选 JPEG，“图片质量”为“高”，底部是“转换”和“添加”。',
    points: [
      '<strong>格式就在图片旁边</strong>——始终只需轻点一下。',
      '<strong>使用 ⌘ Return 转换</strong>，适用于实体键盘。',
      '<strong>拖放</strong>其他 App 中的图片。',
    ],
  },

  privacy: {
    eyebrow: '隐私',
    title: '你的照片只属于你。',
    lede: 'ImgZen 在你的设备上完成所有转换。不上传任何内容，不收集任何数据，也不需要账户。',
    pillars: [
      { title: '在你的设备上', body: '每一次转换都在你的 iPhone 或 iPad 上进行。你的图片绝不会离开设备。' },
      { title: '只看你选的', body: 'ImgZen 不会请求访问你的照片图库，只能看到你选择的图片。' },
      { title: '无需账户，没有跟踪', body: '无需注册，没有分析，没有广告。打开 App 即可转换。' },
    ],
    link: '阅读隐私政策',
  },

  icons: {
    eyebrow: 'App 图标',
    title: '打造你的专属风格。',
    lede: '从八款 App 图标中任选其一——ImgZen 会采用所选图标的配色，从标志到背景都随之改变。',
    label: 'App 图标',
    names: { classic: '经典', amethyst: '紫晶', blush: '粉晕', ember: '余烬', glacier: '冰川', lagoon: '潟湖', midnightGold: '午夜金', noir: '墨黑' },
    note: 'ImgZen 完全免费：所有功能和所有图标，人人可用。没有 App 内购买。',
  },

  cta: {
    iconAlt: 'ImgZen App 图标',
    title: '你需要的格式，<br />几秒即得。',
    lede: 'ImgZen 可在 App Store 免费下载，适用于 iPhone 和 iPad。',
    meta: '支持 11 种语言',
  },

  footer: {
    label: '法律信息与联系方式',
    versions: '版本历史',
    privacy: '隐私政策',
    imprint: '法律声明',
    terms: '使用条款',
    feedback: '发送反馈',
    source: '开源',
    disclaimer:
      'Apple、Apple 标志、iPad、iPhone 和 App Store 是 Apple Inc. 在美国和其他国家和地区注册的商标。',
  },

  versions: {
    title: '版本历史',
    lede: 'App Store 上 ImgZen 每个版本的新功能。',
    description: 'App Store 上 ImgZen 的每一个版本及其带来的新功能——适用于 iPhone 和 iPad 的图片转换。',
    version: '版本',
  },

  legal: {
    effective: '生效日期',
    lastUpdated: '生效日期',
    contents: '目录',
    otherLanguages: '其他语言版本',
    backHome: '返回 ImgZen',
    privacyTitle: '隐私政策',
    privacyDescription: 'ImgZen 如何处理你的数据：不收集任何个人数据，图片在你的设备上转换。',
    termsTitle: '使用条款',
    termsDescription: 'ImgZen App 的使用条款：Apple 标准最终用户许可协议，外加几条简短的补充条款——责任。',
    imprintTitle: '法律声明（Impressum）',
    imprintDescription: 'ImgZen 的法律声明（Impressum）：依据德国《数字服务法》（DDG）第 5 条提供的服务提供者信息。',
    redirecting: '正在跳转…',
  },
};
