export default function Footer() {
  return (
    <footer className="bg-ink border-t-4 border-ember py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <a href="#hero" className="flex items-center">
          <img src="/assets/photos/logo/logo.png" alt="FrameStudio" className="h-10" />
        </a>
        <p className="font-mono text-xs text-cream/30 uppercase tracking-widest text-center">
          © {new Date().getFullYear()} FrameStudio. All rights reserved.
        </p>
        <div className="flex gap-6 font-mono text-xs uppercase tracking-widest text-cream/50">
          {['Work', 'Services', 'Process', 'Contact'].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-ember transition-colors">{l}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
