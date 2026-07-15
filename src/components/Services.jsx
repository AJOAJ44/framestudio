import { services } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="py-16 lg:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="reveal font-mono text-xs uppercase tracking-widest text-ember mb-3">What We Do</p>
            <h2 className="reveal font-display text-[clamp(3rem,7vw,6rem)] leading-none tracking-widest text-ink">
              OUR<br />SERVICES
            </h2>
          </div>
          <p className="reveal sm:max-w-xs text-ink/60 leading-relaxed">
            From raw uploads to ready-to-publish content. We handle every pixel.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-ink">
          {services.map((s, i) => (
            <div key={i}
              className={`reveal group ${s.color} ${s.text} border-r-2 last:border-r-0 border-ink p-6 sm:p-8 flex flex-col justify-between min-h-[280px] sm:min-h-[340px] transition-all duration-300 hover:scale-[1.02] hover:z-10 hover:shadow-[6px_6px_0px_#0D0D0D]`}
              style={{ transitionDelay: `${i * 80}ms` }}>
              <div>
                <span className="font-mono text-xs opacity-60 tracking-widest">{s.num}</span>
                <h3 className="font-display text-2xl sm:text-3xl tracking-wider mt-3 leading-tight">{s.title}</h3>
              </div>
              <p className="text-sm leading-relaxed opacity-80 mt-6">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
