// アプリカタログ（機能ページから「実装したアプリ」として参照）

// Media パネルのスライド1枚分（画像 / 動画 / 音声）
export type MediaSlide = {
  type: "image" | "video" | "audio";
  src: string;
  alt?: string;
  /** 動画・音声のサムネイル画像（音声は背景として表示） */
  poster?: string;
  /** 音声スライドに表示するタイトル */
  label?: string;
};

export type App = {
  id: string;
  title: string;
  tech: string[];
  /** 概要文：1要素＝1行として <br /> 区切りで表示する */
  overview?: string[];
  /** 主な機能・取り組み（概要の下に箇条書きで表示する） */
  highlights?: string[];
  /** 構成図（画面を載せられないアプリで、MEDIA の代わりに表示する） */
  diagram?: "lighthouse";
  url?: string;
  media?: {
    /** スライド表示するメディア（1枚ずつ表示） */
    slides?: MediaSlide[];
    screenshot?: string;
    capture?: string;
    alt?: string;
  };
  wip?: boolean;
};

export const OWNER = {
  name: "Miwa Takase",
  email: "miwa.takase@gmail.com",
};

export const APPS: App[] = [
  {
    id: "reomni",
    title: "Re:Omni",
    tech: [
      "Next.js 16",
      "FastAPI",
      "Claude",
      "ElevenLabs",
      "pyannoteAI",
      "ffmpeg",
      "Clerk",
      "ECS Fargate",
      "S3",
      "CloudFront",
      "DynamoDB",
    ],
    overview: [
      "動画の文字起こし・翻訳・字幕編集・書き出しをひとつの画面で完結",
      "AIが字幕の下書きを作り、人の手で仕上げる",
    ],
    highlights: [
      "6言語の音声を話者ごとに文字起こしし、人名や曲名などの固有名詞も反映",
      "15言語への一括翻訳と、訳文の確認・修正",
      "AIがフィラーや言い直しを削って読みやすく整え、大事な語の強調や感情に合わせた演出を提案",
      "タイムライン上で、字幕の表示時間・分割・話者を調整",
      "話者・行・文字単位のスタイル設定と、使い回せるマイスタイル",
      "話している語を、声に合わせてハイライト",
      "字幕付き動画（横・縦）と、SRTファイルの書き出し",
    ],
    url: "https://reomni.proto.edgetech.jp",
    media: {
      slides: [
        {
          type: "video",
          src: "/media/reomni-digest.mp4",
          poster: "/media/reomni-digest-poster.jpg",
          alt: "Re:Omni の紹介（一覧・編集・ハイライト・AI自動字幕・翻訳・書き出し）",
        },
        {
          type: "video",
          src: "/media/reomni-ai-subtitle.mp4",
          poster: "/media/reomni-ai-subtitle-poster.jpg",
          alt: "AI自動字幕で字幕を整え、強調と感情に合わせた演出を付ける操作",
        },
      ],
    },
  },
  {
    id: "brownies",
    title: "brownies",
    tech: ["Next.js", "Clerk", "Fluent UI", "Python"],
    overview: [
      "ExcelやスクショからUIモックをAIで生成",
      "ExcelやPNGで出力し、要件定義・実装を支援",
    ],
    url: "https://brownies.proto.edgetech.jp",
    media: {
      slides: [
        {
          type: "video",
          src: "/media/brownies-capture.mp4",
          poster: "/media/brownies-capture-poster.jpg",
          alt: "操作キャプチャ",
        },
        {
          type: "image",
          src: "/media/brownies-mock-lead.png",
          alt: "生成したUIモック（リード登録フォーム）",
        },
      ],
    },
  },
  {
    id: "gentle",
    title: "ゆるやかなカーブ",
    tech: ["FastAPI", "PostgreSQL", "React", "TailwindCSS"],
    overview: [
      "ポッドキャストの台本作成・エピソード生成・分析までAIで一元化",
      "定期的なニュースの収集業務などを楽しく支援",
    ],
    url: "https://gentle-curve.proto.edgetech.jp",
    media: {
      slides: [
        {
          type: "audio",
          src: "/media/gentle-episode-sample.mp3",
          label:
            "AIで [King Gnu] のSNSバズ投稿を週次集計 → 台本作成 → 音声生成",
        },
      ],
    },
  },
  {
    id: "lighthouse",
    title: "lighthouse",
    tech: [
      "Python",
      "AWS CDK",
      "Lambda",
      "EventBridge",
      "S3",
      "Athena",
      "QuickSight",
      "Secrets Manager",
    ],
    overview: [
      "社内の複数アプリの利用状況を、毎日自動で集めて可視化",
      "「開いた人」と「実際に使った人」を分け、改善の判断を支援",
    ],
    highlights: [
      "アプリ横断で DAU / WAU / MAU を集計し、ひとつのダッシュボードに集約",
      "アプリごとに「使った」とみなす操作を定義し、利用者・件数・利用率・継続率を算出",
      "メールアドレスは保存せずハッシュだけを残し、アプリをまたぐ重複を除外",
      "コマンド1回でアプリを登録でき、翌日にはグラフの色も含めて自動で反映",
      "AWS の構成からダッシュボードの定義まで、すべてコードで管理",
    ],
    diagram: "lighthouse",
  },
  {
    id: "links",
    title: "link-parfait",
    tech: ["FastAPI", "React 19", "MySQL", "Gemini", "MUI"],
    overview: [
      "音楽・イベント・チケットの公開URLを1ページで一元管理",
      "マーケティング材料の収集などを支援",
    ],
    wip: true,
  },
];

export const APPS_BY_ID: Record<string, App> = Object.fromEntries(
  APPS.map((a) => [a.id, a]),
);

export function canTryApp(app: App): boolean {
  return !app.wip;
}

// 概要文の行一覧（未入力ならプレースホルダ1行）
export function overviewLines(app: App): string[] {
  return app.overview?.length ? app.overview : ["概要文が未入力です"];
}

// Media パネルに表示するスライド一覧
// （slides 未指定なら従来の screenshot / capture から組み立てる）
export function appSlides(app: App): MediaSlide[] {
  const media = app.media;
  if (!media) return [];
  if (media.slides?.length) return media.slides;

  const slides: MediaSlide[] = [];
  if (media.screenshot)
    slides.push({ type: "image", src: media.screenshot, alt: media.alt });
  if (media.capture)
    slides.push({ type: "video", src: media.capture, alt: media.alt });
  return slides;
}

// WIP のアプリは URL を入力しても公開しない
export function publicUrl(app: App): string | undefined {
  return app.wip ? undefined : app.url;
}
