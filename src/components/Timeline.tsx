import { useFadeIn } from '../hooks/useFadeIn'
import { timelineData } from '../data/timeline'

function TimelineCard({ item, index }: { item: typeof timelineData[0]; index: number }) {
  const ref = useFadeIn<HTMLDivElement>()
  const isDark = index % 2 === 0

  return (
    <div className={isDark ? 'bg-primary' : 'bg-secondary'}>
      <div ref={ref} className="fade-in max-w-4xl mx-auto px-6 py-16 md:py-20">
        <div className="md:flex md:gap-12 items-start">
          {/* Left: Day + Tag */}
          <div className="md:w-48 flex-shrink-0 mb-4 md:mb-0">
            <span className="font-display font-bold text-accent text-sm tracking-wide">
              {item.date}
            </span>
            <div className="mt-2">
              <span
                className="inline-block px-2 py-0.5 text-xs font-display font-bold bg-accent text-primary"
                style={{ borderRadius: '2px' }}
              >
                {item.tag}
              </span>
            </div>
          </div>

          {/* Timeline line */}
          <div className="hidden md:flex flex-col items-center flex-shrink-0">
            <div className="w-[6px] h-[6px] rounded-full bg-accent" />
            <div className="w-[1px] bg-accent/30 flex-1 min-h-[80px]" />
          </div>

          {/* Content */}
          <div className="flex-1">
            <h3
              className={`font-display font-bold text-lg md:text-xl ${
                isDark ? 'text-secondary' : 'text-primary'
              }`}
            >
              {item.title}
            </h3>
            <p
              className={`font-body text-xs mt-1 ${
                isDark ? 'text-secondary/50' : 'text-primary/50'
              }`}
            >
              {item.tool} — {item.role}
            </p>
            <p
              className={`font-body text-sm md:text-base leading-relaxed mt-4 ${
                isDark ? 'text-secondary/80' : 'text-primary/80'
              }`}
            >
              {item.description}
            </p>
            {item.detail && (
              <p
                className={`font-body text-sm leading-relaxed mt-3 ${
                  isDark ? 'text-secondary/50' : 'text-primary/50'
                }`}
              >
                {item.detail}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Timeline() {
  return (
    <section>
      {timelineData.map((item, i) => (
        <TimelineCard key={i} item={item} index={i} />
      ))}
    </section>
  )
}
