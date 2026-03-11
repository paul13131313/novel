import { useFadeIn } from '../hooks/useFadeIn'

interface RoleBox {
  name: string
  subtitle: string
  tasks: string[]
}

const roles: RoleBox[] = [
  {
    name: '人間',
    subtitle: 'Paul',
    tasks: ['プロット設計', 'キャラ造形', '文体方針', '方向転換判断', 'タイトル決定', '最終確認', 'note公開'],
  },
  {
    name: 'GPT 5.4',
    subtitle: '執筆AI',
    tasks: ['本文生成', '章立て提案', '31章＋終章'],
  },
  {
    name: 'Claude',
    subtitle: '編集AI',
    tasks: ['FMT作成', '用語統一', '描写強化', '文体調整', 'フォーマット'],
  },
]

export default function Roles() {
  const ref = useFadeIn<HTMLElement>()

  return (
    <section ref={ref} className="fade-in bg-primary py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <h2
          className="font-display font-black text-secondary text-2xl md:text-3xl uppercase mb-16 text-center"
          style={{ letterSpacing: '-0.02em' }}
        >
          Roles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map((role, i) => (
            <div
              key={i}
              className="border border-[#333] bg-[#111] p-6"
              style={{ borderRadius: '2px' }}
            >
              <h3 className="font-display font-bold text-secondary text-lg">
                {role.name}
              </h3>
              <p className="font-body text-secondary/50 text-xs mt-1">{role.subtitle}</p>
              <ul className="mt-4 space-y-2">
                {role.tasks.map((task, j) => (
                  <li key={j} className="font-body text-secondary/80 text-sm flex items-start gap-2">
                    <span className="text-accent mt-0.5">—</span>
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Flow arrows */}
        <div className="hidden md:flex items-center justify-center gap-4 mt-8">
          <span className="font-body text-secondary/50 text-xs">人間</span>
          <span className="text-accent">→</span>
          <span className="font-body text-secondary/50 text-xs">GPT 5.4</span>
          <span className="text-accent">→</span>
          <span className="font-body text-secondary/50 text-xs">Claude</span>
          <span className="text-accent">→</span>
          <span className="font-body text-secondary/50 text-xs">人間（最終確認）</span>
        </div>
      </div>
    </section>
  )
}
