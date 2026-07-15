import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Work', 'Services', 'Process', 'Team', 'Contact']

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-cream border-b-2 border-ink shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center">
          <img src="/assets/photos/logo/logo.png" alt="FrameStudio" className="h-12 sm:h-14" />
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 font-mono text-sm font-bold tracking-widest">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="text-ink hover:text-ember transition-colors uppercase">
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="#contact" className="hidden md:inline-flex items-center gap-2 bg-ember text-cream font-mono font-bold text-sm px-5 py-2.5 border-2 border-ink shadow-[3px_3px_0px_#0D0D0D] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all uppercase tracking-widest">
          Get a Quote
        </a>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1.5 p-2">
          <span className={`block w-6 h-0.5 bg-ink transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-ink transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-ink transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-cream border-t-2 border-ink px-6 py-6 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              className="font-mono font-bold text-xl uppercase tracking-widest text-ink hover:text-ember transition-colors">
              {l}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
            className="mt-2 inline-flex justify-center bg-ember text-cream font-mono font-bold py-3 border-2 border-ink shadow-[3px_3px_0px_#0D0D0D] uppercase tracking-widest">
            Get a Quote
          </a>
        </div>
      )}
    </nav>
  )
}
