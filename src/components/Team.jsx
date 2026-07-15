import { team } from '../data/content'

export default function Team() {
  return (
    <section id="team" className="py-16 lg:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-14">
          <p className="reveal font-mono text-xs uppercase tracking-widest text-ember mb-3">The Crew</p>
          <h2 className="reveal font-display text-[clamp(3rem,7vw,6rem)] leading-none tracking-widest text-ink">
            MEET THE<br /><span className="text-ember">CREATIVES</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <div key={i} className="reveal group border-2 border-ink overflow-hidden shadow-[5px_5px_0px_#0D0D0D] hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all duration-300"
              style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="relative overflow-hidden h-64 sm:h-72">
                <img src={member.img} alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                <div className={`absolute inset-0 ${member.color} opacity-20 group-hover:opacity-40 transition-opacity duration-300`} />
              </div>
              <div className="p-6 border-t-2 border-ink">
                <h3 className="font-display text-2xl tracking-wider text-ink">{member.name}</h3>
                <p className="font-mono text-xs text-ember uppercase tracking-widest mt-1">{member.role}</p>
                <p className="text-sm text-ink/50 mt-3 italic">"{member.fact}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
