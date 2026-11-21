// Korean copy. Keys mirror en.js exactly (checked at build time).
// Neutral polite style (해요체, terse UI labels) as in Apple's Korean localization and the app; app UI names match the Korean app strings.

export default {
  meta: {
    title: 'ImgZen — iPhone 및 iPad용 이미지 변환기',
    alternateName: 'ImgZen: 이미지 변환기',
    description:
      'iPhone과 iPad에서 사진과 이미지를 JPEG, HEIC, WebP, PNG, TIFF, BMP로 변환하세요. 여러 이미지를 한 번에 변환하고, 품질을 선택하고, 결과를 공유할 수 있어요. 모든 작업은 기기에서 이루어져요. 무료이며 계정이 필요 없어요.',
    ogTitle: 'ImgZen — 이미지 변환기',
    ogDescription: 'iPhone과 iPad에서 이미지를 JPEG, HEIC, WebP, PNG, TIFF, BMP로 변환하세요 — 기기에서 바로.',
    ogImageAlt: 'ImgZen 앱 아이콘(보라색과 파란색 산 위로 떠오른 태양)과 함께 ‘ImgZen, 이미지 변환기’라는 문구.',
  },

  common: {
    skip: '본문으로 건너뛰기',
    backToTop: 'ImgZen, 맨 위로',
    sections: '섹션',
    download: '다운로드',
    appStoreBadge: 'App Store에서 다운로드하기',
    language: '언어',
    chooseLanguage: '언어 선택',
    home: '홈',
    themeToDark: '다크 모드로 전환',
    themeToLight: '라이트 모드로 전환',
  },

  nav: {
    formats: '포맷',
    how: '사용 방법',
    ipad: 'iPad',
    privacy: '개인정보 보호',
  },

  hero: {
    eyebrow: 'iPhone &amp; iPad용 ImgZen',
    title: '어떤 이미지든.<br /><span class="hero__title-glow">원하는 포맷으로.</span>',
    lede: 'HEIC 사진은 공유하기 좋은 JPEG로, 스크린샷은 PNG로, 사진은 웹용 작은 WebP 파일로 바꿔 보세요. 이미지를 고르고 포맷을 선택하면 한 번에 모두 변환돼요 — 기기에서 바로.',
    secondary: '포맷 비교하기',
    meta: '무료 · 계정 불필요 · 업로드 없음',
    phoneAlt: 'iPhone의 ImgZen: 변환할 준비가 된 사진 여섯 장, 상단의 ‘변환’ 버튼, 하단의 출력 포맷(JPEG, 품질 높음).',
  },

  glance: {
    label: 'ImgZen 한눈에 보기',
    formats: '가지 포맷, 손실 압축 및 무손실',
    qualities: '단계의 품질 수준 중 선택',
    uploads: '업로드 — 모든 것이 기기에 남아 있어요',
    accounts: '계정 또는 가입',
  },

  formats: {
    eyebrow: '포맷',
    title: '작은 파일 또는 모든 디테일.<br class="br-lg" /> 선택은 자유예요.',
    lede: '손실 압축 포맷은 파일을 더 작게 만들고, 디테일을 얼마나 유지할지 선택할 수 있어요. 무손실 포맷은 모든 픽셀을 유지하며 파일이 더 커져요. 품질 수준을 선택하면 한 장의 사진에서 어떤 차이가 나는지 볼 수 있어요.',
    ticks: [
      '<strong>6가지 포맷:</strong> 공간을 절약하는 JPEG, HEIC, WebP와 모든 디테일을 유지하는 PNG, TIFF, BMP.',
      '손실 압축 포맷을 위한 <strong>4단계 품질 수준</strong>: 가장 작은 파일을 위한 낮음부터 모든 디테일을 위한 최대까지. 높음을 권장해요.',
      '앱에서 <strong>모든 포맷에 짧은 설명</strong>이 있어 각 포맷이 어디에 가장 적합한지 알려 주므로, 세부 사항을 몰라도 괜찮아요.',
    ],
    sampleLabel: '예시 사진',
    sample: '1200만 화소 · iPhone 사진',
    qualityLabel: '품질',
    qualities: { low: '낮음', medium: '중간', high: '높음', maximum: '최대' },
    qualityHints: {
      low: '가장 작은 파일. 압축 흔적이 눈에 띄어요.',
      medium: '웹사이트와 메시지에 알맞은 작은 파일. 세밀한 디테일이 부드러워져요.',
      high: '권장. 원본처럼 보이면서 크기는 훨씬 작아요.',
      maximum: '모든 디테일을 유지해요. 파일 크기가 가장 커요.',
    },
    lossy: '손실 압축 포맷',
    lossless: '무손실 포맷 — 항상 원본 품질',
    subtitles: {
      jpeg: '어디서나 호환. 사진 공유에 가장 적합.',
      heic: '대개 JPEG보다 작음. Apple 기기에 가장 적합.',
      webp: '웹사이트용 작은 파일.',
      png: '선명한 그래픽과 스크린샷. 투명도 유지.',
      tiff: '인쇄 및 보관에 가장 적합.',
      bmp: '비압축. 오래된 소프트웨어용.',
    },
    fineprint:
      'ImgZen이 사용하는 것과 동일한 이미지 프레임워크로 1200만 화소 사진 한 장을 측정한 크기예요. 사진마다 다르며, 디테일이 많은 장면은 단순한 장면보다 더 많은 공간을 차지해요.',
  },

  how: {
    eyebrow: '사용 방법',
    title: '세 단계. 몇 초면 끝.',
    lede: '찾아 헤맬 설정도, 만들 계정도 없어요. ImgZen을 열고 바로 변환을 시작하세요.',
    steps: [
      {
        title: '이미지 추가',
        body: '보관함에서 사진을, 또는 파일 앱에서 파일을 원하는 만큼 선택하세요. ImgZen은 사용자가 선택한 이미지만 볼 수 있어요.',
        alt: '사진 여섯 장이 선택된 사진 선택 화면과 ImgZen이 선택한 항목에만 접근할 수 있다는 안내.',
      },
      {
        title: '포맷 선택',
        body: '필요한 포맷을 선택하고, 손실 압축 포맷이라면 품질도 선택하세요. 모든 옵션에 어디에 적합한지 짧은 설명이 있어요.',
        alt: 'JPEG, HEIC, WebP가 표시된 출력 포맷 시트. HEIC가 선택되어 있고 이미지 품질은 높음으로 설정됨.',
      },
      {
        title: '변환 및 공유',
        body: '‘변환’을 탭하세요. 이미지가 금세 준비돼요. 결과를 확인하고 원하는 이미지를 선택해 공유하거나 저장하세요.',
        alt: '공유 준비 완료: 모두 선택된 변환된 HEIC 사진 여섯 장과 하단의 ‘모두 선택 해제’ 및 ‘공유(6)’ 버튼.',
      },
    ],
  },

  details: {
    eyebrow: '세심한 디테일',
    title: '겉으로는 단순하게.<br class="br-lg" /> 속으로는 꼼꼼하게.',
    cards: [
      {
        title: '여러 이미지를 한 번에',
        body: '수십 장의 사진을 추가하고 한 번에 변환하세요. 진행 상황 카드에서 얼마나 진행됐는지 확인할 수 있고, 언제든지 취소할 수 있어요.',
      },
      {
        title: '크기와 해상도를 한눈에',
        body: '모든 이미지에 포맷, 해상도, 파일 크기가 변환 전과 후 모두 표시돼요.',
      },
      {
        title: '필요한 것만 공유',
        body: '변환된 이미지는 모두 선택된 상태로 시작해요. 탭하여 일부를 제외한 다음 나머지를 함께 공유하세요.',
      },
      {
        title: '원하는 곳으로 바로',
        body: '사진이나 파일에 저장하거나, 메시지나 Mail로 보내거나, 익숙한 공유 시트에서 어떤 앱과도 공유하세요.',
      },
      {
        title: '드래그 앤 드롭',
        body: 'iPad에서 다른 앱의 이미지를 ImgZen으로 바로 끌어다 놓으세요.',
      },
      {
        title: '탭 한 번으로 새로 시작',
        body: '‘모두 지우기’로 목록을 비울 수 있어요. 사진 및 파일에 있는 원본은 그대로 유지돼요.',
      },
    ],
  },

  ipad: {
    eyebrow: 'iPad',
    title: '이미지를 위한 더 넓은 공간.',
    lede: 'iPad에서는 이미지가 화면을 가득 채우고, 출력 포맷이 그 옆에 계속 표시돼요. 메뉴를 열지 않고도 바로 변경할 수 있어요.',
    alt: 'iPad의 ImgZen: 왼쪽에는 격자로 배열된 사진 여섯 장, 오른쪽에는 JPEG와 이미지 품질 높음이 선택된 출력 포맷 목록, 하단에는 ‘변환’과 ‘추가’ 버튼.',
    points: [
      '<strong>이미지 옆의 포맷</strong> — 언제나 탭 한 번이면 돼요.',
      '하드웨어 키보드에서 <strong>⌘ Return으로 변환</strong>.',
      '다른 앱의 이미지를 <strong>드래그 앤 드롭</strong>.',
    ],
  },

  privacy: {
    eyebrow: '개인정보 보호',
    title: '내 사진은 나만의 것.',
    lede: 'ImgZen은 모든 변환을 기기에서 처리해요. 아무것도 업로드하거나 수집하지 않으며, 계정도 없어요.',
    pillars: [
      { title: '기기에서 처리', body: '모든 변환은 iPhone 또는 iPad에서 이루어져요. 이미지는 기기를 벗어나지 않아요.' },
      { title: '선택한 것만', body: 'ImgZen은 사진 보관함 접근 권한을 요청하지 않아요. 사용자가 선택한 이미지만 볼 수 있어요.' },
      { title: '계정도, 추적도 없음', body: '가입, 분석, 광고가 없어요. 앱을 열고 변환하세요.' },
    ],
    link: '개인정보 처리방침 읽기',
  },

  icons: {
    eyebrow: '앱 아이콘',
    title: '나만의 스타일로.',
    lede: '8가지 앱 아이콘 중 원하는 것을 선택하세요. ImgZen은 로고부터 배경까지 선택한 아이콘의 색상으로 바뀌어요.',
    label: '앱 아이콘',
    names: { classic: '클래식', amethyst: '자수정', blush: '블러시', ember: '불씨', glacier: '빙하', lagoon: '라군', midnightGold: '미드나이트 골드', noir: '누아르' },
    note: 'ImgZen은 완전히 무료예요. 모든 기능과 모든 아이콘을 누구나 사용할 수 있어요. 앱 내 구입이 없어요.',
  },

  cta: {
    iconAlt: 'ImgZen 앱 아이콘',
    title: '원하는 포맷으로,<br />몇 초 만에.',
    lede: 'ImgZen은 iPhone 및 iPad용으로 App Store에서 무료로 제공돼요.',
    meta: '11개 언어 지원',
  },

  footer: {
    label: '법적 고지 및 연락처',
    versions: '버전 기록',
    privacy: '개인정보 처리방침',
    imprint: '법적 고지',
    terms: '이용 약관',
    feedback: '피드백 보내기',
    source: '오픈 소스',
    disclaimer:
      'Apple, Apple 로고, iPad, iPhone 및 App Store는 미국과 기타 국가에서 등록된 Apple Inc.의 상표예요.',
  },

  versions: {
    title: '버전 기록',
    lede: 'App Store에 출시된 ImgZen의 각 버전별 새로운 기능.',
    description: 'App Store에 출시된 모든 ImgZen 버전과 그 변경 사항 — iPhone 및 iPad용 이미지 변환.',
    version: '버전',
  },

  legal: {
    effective: '시행일',
    lastUpdated: '시행일',
    contents: '목차',
    otherLanguages: '다른 언어',
    backHome: 'ImgZen으로 돌아가기',
    privacyTitle: '개인정보 처리방침',
    privacyDescription: 'ImgZen의 데이터 처리 방식: 개인정보를 수집하지 않으며, 이미지는 기기에서 변환돼요.',
    termsTitle: '이용 약관',
    termsDescription: 'ImgZen 앱의 이용 약관: Apple 표준 EULA와 책임에 관한 몇 가지 짧은 추가 조항.',
    imprintTitle: '법적 고지(Impressum)',
    imprintDescription: 'ImgZen의 법적 고지(Impressum): 독일 디지털 서비스법(DDG) 제5조에 따른 제공자 정보.',
    redirecting: '이동 중…',
  },
};
