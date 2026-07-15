import { process } from '../data/content'

export default function Process() {
  return (
    <section id="process" className="py-16 lg:py-20 bg-blush">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-14">
          <p className="reveal font-mono text-xs uppercase tracking-widest text-ember mb-3">How It Works</p>
          <h2 className="reveal font-display text-[clamp(3rem,7vw,6rem)] leading-none tracking-widest text-ink">
            FROM RAW<br />TO RADIANT
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-ink">
          {process.map((p, i) => (
            <div key={i} className="reveal border-r-2 last:border-r-0 border-ink p-6 sm:p-8 relative overflow-hidden group"
              style={{ transitionDelay: `${i * 100}ms` }}>
              {/* Big step number watermark */}
              <span className="absolute -bottom-4 -right-2 font-display text-[7rem] text-ink/5 leading-none select-none group-hover:text-ember/10 transition-colors duration-500">
                {p.step}
              </span>
              <span className="font-mono text-xs text-ember tracking-widest">{p.step}</span>
              <h3 className="font-display text-2xl sm:text-3xl tracking-wider mt-3 mb-4 text-ink leading-tight">{p.title}</h3>
              <p className="text-sm text-ink/60 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Before / After visual hint */}
        <div className="mt-12 reveal grid sm:grid-cols-2 gap-0 border-2 border-ink overflow-hidden">
          <div className="relative h-52 sm:h-64 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80" alt="before"
              className="w-full h-full object-cover grayscale" />
            <div className="absolute inset-0 bg-ink/40 flex items-center justify-center">
              <span className="font-display text-4xl text-cream/80 tracking-widest">BEFORE</span>
            </div>
          </div>
          <div className="relative h-52 sm:h-64 overflow-hidden border-t-2 sm:border-t-0 sm:border-l-2 border-ink">
            <img src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80" alt="after"
              className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-ember/20 flex items-center justify-center">
              <span className="font-display text-4xl text-cream tracking-widest drop-shadow">AFTER</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
