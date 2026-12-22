import { Fragment } from "react";

type Node = { name: string; role: string };
type Stage = { label: string; nodes: Node[] };

// 実際のリソース名・接続先・数値は載せず、役割だけを示す
const STAGES: Stage[] = [
  {
    label: "取得元",
    nodes: [
      { name: "Clerk API", role: "ログインの活動" },
      { name: "HTTP JSON / PostgreSQL", role: "Clerk 以外のアプリ" },
      { name: "アプリの記録・ログ", role: "操作ごとの利用" },
    ],
  },
  {
    label: "収集",
    nodes: [
      { name: "EventBridge", role: "毎日の定期実行" },
      { name: "Lambda", role: "取得・ハッシュ化・集計" },
      { name: "Secrets Manager", role: "認証情報とアプリ登録" },
    ],
  },
  {
    label: "蓄積・集計",
    nodes: [
      { name: "S3", role: "日付ごとの JSON Lines" },
      { name: "Athena", role: "重複除外と集計のビュー" },
    ],
  },
  {
    label: "可視化",
    nodes: [{ name: "QuickSight", role: "アプリ横断・アプリ別" }],
  },
];

const MONITORING = [
  "Lambda のエラー",
  "CloudWatch Alarm",
  "SNS",
  "Slack に通知",
];

function NodeBox({ name, role }: Node) {
  return (
    <li className="rounded-lg border border-line-soft bg-ink-2 px-3 py-2">
      <div className="text-sm font-medium text-paper">{name}</div>
      <div className="text-xs leading-5 text-paper-dim">{role}</div>
    </li>
  );
}

// lighthouse の構成図（スマホ幅では縦、PC 幅では横に流れる）
export default function LighthouseDiagram() {
  return (
    <div>
      <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
        {STAGES.map((stage, i) => (
          <Fragment key={stage.label}>
            {i > 0 && (
              <div
                aria-hidden="true"
                className="flex items-center justify-center text-lg text-paper"
              >
                <span className="rotate-90 lg:rotate-0">→</span>
              </div>
            )}
            <section className="min-w-0 flex-1 rounded-xl border border-line p-4">
              <h3 className="mb-3 text-sm tracking-widest text-muted">
                {stage.label}
              </h3>
              <ul className="grid gap-2">
                {stage.nodes.map((node) => (
                  <NodeBox key={node.name} {...node} />
                ))}
              </ul>
            </section>
          </Fragment>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-dashed border-line px-4 py-3 text-sm text-paper-dim">
        <span className="tracking-widest text-muted">監視</span>
        {MONITORING.map((step, i) => (
          <Fragment key={step}>
            {i > 0 && <span aria-hidden="true">→</span>}
            <span>{step}</span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
