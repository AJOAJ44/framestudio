import { marqueeItems } from '../data/content'

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div className="bg-ember border-y-4 border-ink py-4 overflow-hidden select-none">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} className="font-display text-2xl sm:text-3xl tracking-widest text-cream mx-4 sm:mx-6 whitespace-nowrap">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
