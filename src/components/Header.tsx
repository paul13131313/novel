import { useFadeIn } from '../hooks/useFadeIn'

export default function Header() {
  const ref = useFadeIn<HTMLDivElement>()

  return (
    <header className="bg-primary min-h-screen flex items-center justify-center px-6">
      <div ref={ref} className="fade-in max-w-4xl text-center">
        <h1
          className="font-display font-black text-secondary uppercase leading-none"
          style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', letterSpacing: '-0.04em' }}
        >
          Synchronization
        </h1>
        <div className="w-24 h-[2px] bg-accent mx-auto mt-6 mb-6" />
        <p className="font-body text-secondary/80 text-base md:text-lg tracking-wide">
          制作記録
        </p>
        <p className="font-body text-secondary/60 text-sm md:text-base mt-2">
          AI × 人間の長編小説はこうして生まれた
        </p>
      </div>
    </header>
  )
}
