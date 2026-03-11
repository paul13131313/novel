import { useFadeIn } from '../hooks/useFadeIn'

const lessons = [
  {
    title: 'AIは書ける。でも、編集は別のAIがやったほうがいい。',
    body: '書いた本人に校正させると自分の癖に気づかない。これは人間の出版社と同じ構造だった。',
  },
  {
    title: '10万字は、AIのコンテキスト窓に入らない。',
    body: 'だからFMT（編集仕様書）と全章サマリーを作った。分割しても整合性を保つ設計。AIの限界を、設計で超える。',
  },
  {
    title: '「雑」を37回使っていたことに、書いている側は気づかない。',
    body: '人間もAIも、自分の癖は見えにくい。だから編集者が要る。',
  },
  {
    title: '人間の仕事は「判断」だった。',
    body: '「全員静かすぎる→POPにしろ」「愚かな人間も入れろ」「タイトルはSynchronizationにしよう」。生成はAIがやったが、方向を決めたのは人間だった。',
  },
]

function LessonCard({ title, body }: { title: string; body: string }) {
  const ref = useFadeIn<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className="fade-in border-l-[3px] border-accent pl-6"
    >
      <h3 className="font-body font-medium text-primary text-base md:text-lg leading-snug">
        {title}
      </h3>
      <p className="font-body text-primary/60 text-sm md:text-base leading-relaxed mt-3">
        {body}
      </p>
    </div>
  )
}

export default function Lessons() {
  return (
    <section className="bg-secondary py-24 md:py-32 px-6">
      <div className="max-w-2xl mx-auto">
        <h2
          className="font-display font-black text-primary text-2xl md:text-3xl uppercase mb-16 text-center"
          style={{ letterSpacing: '-0.02em' }}
        >
          Lessons
        </h2>
        <div className="space-y-12">
          {lessons.map((item, i) => (
            <LessonCard key={i} title={item.title} body={item.body} />
          ))}
        </div>
      </div>
    </section>
  )
}
