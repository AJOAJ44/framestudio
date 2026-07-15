import { testimonials } from '../data/content'
import { motion } from 'framer-motion'

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-20 bg-forest overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-14">
          <p className="reveal font-mono text-xs uppercase tracking-widest text-gold mb-3">Social Proof</p>
          <h2 className="reveal font-display text-[clamp(3rem,7vw,6rem)] leading-none tracking-widest text-cream">
            CLIENTS<br /><span className="text-gold">LOVE US</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border-2 border-cream/20">
          {testimonials.map((t, i) => (
            <div key={i} className="reveal border-r-2 last:border-r-0 border-cream/20 p-6 sm:p-8 flex flex-col justify-between"
              style={{ transitionDelay: `${i * 120}ms` }}>
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-gold text-lg">★</span>
                  ))}
                </div>
                <p className="text-cream/80 text-sm sm:text-base leading-relaxed italic">"{t.quote}"</p>
              </div>
              <div className="mt-8 border-t border-cream/10 pt-4">
                <div className="font-mono font-bold text-cream text-sm">{t.name}</div>
                <div className="font-mono text-xs text-gold/70 mt-0.5 uppercase tracking-widest">{t.restaurant}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
