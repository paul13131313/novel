import { useFadeIn } from '../hooks/useFadeIn'

const stats = [
  { value: '31+1', label: '章' },
  { value: '110,000', label: '文字' },
  { value: '32', label: 'キャラクター' },
  { value: '4', label: 'Phase で編集' },
  { value: '37', label: '「雑」を分散' },
  { value: '14→10', label: '関西弁抑制' },
  { value: '189', label: '物語内の残り日数' },
]

export default function Numbers() {
  const ref = useFadeIn<HTMLElement>()

  return (
    <section ref={ref} className="fade-in bg-primary py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <h2
          className="font-display font-black text-secondary text-2xl md:text-3xl uppercase mb-16 text-center"
          style={{ letterSpacing: '-0.02em' }}
        >
          Numbers
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p
                className="font-display font-black text-accent leading-none"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
              >
                {s.value}
              </p>
              <p className="font-body text-secondary/70 text-sm mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
