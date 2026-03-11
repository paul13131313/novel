import { useFadeIn } from '../hooks/useFadeIn'

export default function ReadLink() {
  const ref = useFadeIn<HTMLElement>()

  return (
    <section ref={ref} className="fade-in bg-primary py-24 md:py-32 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <p className="font-body text-secondary/60 text-sm mb-8">
          全31章＋終章・約11万字
        </p>
        <a
          href="https://note.com/door13/n/nb61e017dabb7"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 bg-accent text-primary font-display font-bold text-sm uppercase tracking-wide hover:bg-secondary transition-colors duration-200"
          style={{ borderRadius: '2px' }}
        >
          「Synchronization」を読む
        </a>
      </div>
    </section>
  )
}
