import { caseStudies } from '../data/content'

export default function CaseStudies() {
  return (
    <section id="work" className="py-16 lg:py-20 bg-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-14">
          <p className="reveal font-mono text-xs uppercase tracking-widest text-ember mb-3">Case Studies</p>
          <h2 className="reveal font-display text-[clamp(3rem,7vw,6rem)] leading-none tracking-widest text-cream">
            OUR WORK<br /><span className="text-ember">IN ACTION</span>
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          {caseStudies.map((cs, i) => (
            <div key={cs.id}
              className={`reveal group grid md:grid-cols-2 border-2 border-cream/20 hover:border-ember transition-all duration-300`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              {/* Image — alternates side */}
              <div className={`relative overflow-hidden h-56 sm:h-72 md:h-auto ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <img src={cs.img} alt={cs.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className={`absolute inset-0 ${cs.bg} opacity-30 mix-blend-multiply`} />
                <span className="absolute top-4 left-4 font-mono text-xs bg-cream text-ink px-2 py-1 border border-ink font-bold uppercase tracking-widest">
                  {cs.tag}
                </span>
              </div>

              {/* Content */}
              <div className={`p-8 sm:p-10 flex flex-col justify-between ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl tracking-wider text-cream leading-tight mb-4 whitespace-pre-line">
                    {cs.title}
                  </h3>
                  <p className="text-cream/60 leading-relaxed text-sm sm:text-base">{cs.desc}</p>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-cream/10 pt-6">
                  {cs.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="font-display text-2xl sm:text-3xl text-ember tracking-widest">{stat.val}</div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-cream/50 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
