import { useFadeIn } from '../hooks/useFadeIn'

export default function Intro() {
  const ref = useFadeIn<HTMLElement>()

  return (
    <section ref={ref} className="fade-in bg-secondary py-24 md:py-32 px-6">
      <div className="max-w-2xl mx-auto">
        <p className="font-body text-primary/90 text-base md:text-lg leading-relaxed">
          「Synchronization」は、全31章＋終章・約11万字のSF群像劇です。
        </p>
        <p className="font-body text-primary/70 text-base md:text-lg leading-relaxed mt-6">
          人間がプロットとキャラクターと文体を決め、<br />
          AIが本文を生成し、<br />
          別のAIが編集・校正・構造整理を行いました。
        </p>
        <p className="font-body text-primary/70 text-base md:text-lg leading-relaxed mt-6">
          このページは、その制作過程の記録です。
        </p>
      </div>
    </section>
  )
}
