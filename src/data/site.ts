export type RecommendItem = {
  text: string;
};

export type LearnItem = {
  text: string;
};

export type FlowStep = {
  step: string;
  text: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SiteContent = {
  schoolName: string;
  pageTitle: string;
  pageDescription: string;
  catchCopy: {
    main: string;
    sub: string;
  };
  consultButtonLabel: string;
  sampleNotice: string;
  header: {
    logoLabel: string;
  };
  hero: {
    consultTargetId: string;
  };
  recommend: {
    title: string;
    items: readonly [RecommendItem, RecommendItem, RecommendItem];
  };
  learn: {
    title: string;
    items: readonly [LearnItem, LearnItem, LearnItem];
  };
  flow: {
    title: string;
    steps: readonly [FlowStep, FlowStep, FlowStep];
  };
  faq: {
    title: string;
    items: readonly [FaqItem, FaqItem];
  };
  finalCta: {
    id: string;
    noticeId: string;
  };
  footer: {
    notice: string;
    copyright: string;
  };
};

export const site = {
  schoolName: 'Code Start',
  pageTitle: 'Code Start',
  pageDescription: '未経験からでも、コードを書く楽しさに出会える場所。',
  catchCopy: {
    main: 'はじめの一歩を、いっしょに。',
    sub: '未経験からでも、コードを書く楽しさに出会える場所。',
  },
  consultButtonLabel: '無料相談に申し込む',
  sampleNotice: 'このサイトは架空のスクールのサンプルです',
  header: {
    logoLabel: 'Code Start',
  },
  hero: {
    consultTargetId: 'final-cta',
  },
  recommend: {
    title: 'こんな人におすすめ',
    items: [
      { text: '何から始めればいいかわからない人' },
      { text: '独学で挫折した経験がある人' },
      { text: '自分の手で Web サイトを作ってみたい人' },
    ],
  },
  learn: {
    title: '学べること',
    items: [
      { text: 'HTML と CSS で、Web ページの見た目を作る基本' },
      { text: 'JavaScript で、ページに動きをつける方法' },
      { text: 'Git と GitHub で、作ったものを管理して公開する方法' },
    ],
  },
  flow: {
    title: '受講の流れ',
    steps: [
      { step: 'STEP1', text: '無料相談に申し込む' },
      { step: 'STEP2', text: 'あなたに合った学習プランを一緒に決める' },
      { step: 'STEP3', text: '学習スタート。つまずいたら講師に質問できる' },
    ],
  },
  faq: {
    title: 'よくある質問',
    items: [
      {
        question: 'まったくの未経験でも大丈夫ですか？',
        answer: 'はい。最初の一行から丁寧に進めます。',
      },
      {
        question: '仕事や学校と両立できますか？',
        answer: '自分のペースで進められるプランを一緒に考えます。',
      },
    ],
  },
  finalCta: {
    id: 'final-cta',
    noticeId: 'consult-notice',
  },
  footer: {
    notice: 'このサイトは架空のスクールのサンプルです',
    copyright: '© Code Start',
  },
} as const satisfies SiteContent;
