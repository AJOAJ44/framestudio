import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useAnimate } from 'framer-motion'

const photos = [
  '/assets/photos/edited/SALMON.png',
  '/assets/photos/edited/bowl.png',
  '/assets/photos/edited/PLATE IMAGE.png',
  '/assets/photos/edited/DESSERTS.png',
  '/assets/photos/edited/SLICERS.png',
  '/assets/photos/edited/SIZ.png',
  '/assets/photos/edited/WHITE.png',
  '/assets/photos/edited/CENTRE FOCUSED.png',
  '/assets/photos/edited/STARTERE.png',
]

const video = '/assets/video/Fooditem (1).mp4'

function getRandomPhotos(arr, n) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, n)
}

function AnimatedHeading({ text, className, delayIndex = 0 }) {
  const [scope, animate] = useAnimate()

  useEffect(() => {
    const timer = setTimeout(() => {
      animate(
        '.letter',
        { y: 0, opacity: 1 },
        { duration: 0.4, delay: (i) => i * 0.03, ease: 'easeOut' }
      )
    }, delayIndex * 200)
    return () => clearTimeout(timer)
  }, [animate, delayIndex])

  return (
    <span ref={scope} className={`inline-block ${className}`}>
      {text.split('').map((letter, i) => (
        <span
          key={i}
          className="letter inline-block"
          style={{ y: 80, opacity: 0 }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const [images, setImages] = useState(() => getRandomPhotos(photos, 3))
  const intervals = useRef([])
  
  const mobileTrackRef = useRef(null)
  const mobileAnimRef = useRef(null)
  const [isMobileScrolling, setIsMobileScrolling] = useState(true)
  const isMobilePausedRef = useRef(false)
  const mobileScrollPosRef = useRef(0)
  const mobileCardWidth = 256
  const mobileSingleWidth = mobileCardWidth + 12
  const mobileOneSetWidth = mobileSingleWidth * (1 + images.length)
  const mobileTotalWidth = mobileOneSetWidth

  const animateMobile = useCallback(() => {
    if (!isMobilePausedRef.current && mobileTrackRef.current) {
      mobileScrollPosRef.current += 0.6
      if (mobileScrollPosRef.current >= mobileOneSetWidth) {
        mobileScrollPosRef.current = mobileScrollPosRef.current - mobileOneSetWidth
      }
      mobileTrackRef.current.style.transform = `translateX(-${mobileScrollPosRef.current}px)`
    }
    mobileAnimRef.current = requestAnimationFrame(animateMobile)
  }, [mobileOneSetWidth])

  useEffect(() => {
    mobileAnimRef.current = requestAnimationFrame(animateMobile)
    return () => {
      if (mobileAnimRef.current) cancelAnimationFrame(mobileAnimRef.current)
    }
  }, [animateMobile])

  const pauseMobileScroll = useCallback(() => {
    isMobilePausedRef.current = true
    setIsMobileScrolling(false)
  }, [])

  const resumeMobileScroll = useCallback(() => {
    isMobilePausedRef.current = false
    setIsMobileScrolling(true)
  }, [])

  useEffect(() => {
    intervals.current = [
      setInterval(() => {
        setImages(prev => {
          const newImages = [...prev]
          newImages[0] = photos[Math.floor(Math.random() * photos.length)]
          return newImages
        })
      }, 3000),
      setInterval(() => {
        setImages(prev => {
          const newImages = [...prev]
          newImages[1] = photos[Math.floor(Math.random() * photos.length)]
          return newImages
        })
      }, 4000),
      setInterval(() => {
        setImages(prev => {
          const newImages = [...prev]
          newImages[2] = photos[Math.floor(Math.random() * photos.length)]
          return newImages
        })
      }, 5000),
    ]

    return () => {
      intervals.current.forEach(clearInterval)
    }
  }, [])
  return (
    <section id="hero" className="min-h-[85vh] bg-cream flex flex-col justify-center relative overflow-hidden pt-12 lg:pt-16">
      {/* Background grid lines */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(#0D0D0D11 1px,transparent 1px),linear-gradient(90deg,#0D0D0D11 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Top badge */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
        className="absolute top-16 sm:top-20 left-4 sm:left-8 bg-gold border-2 border-ink px-3 py-1 font-mono text-xs font-bold tracking-widest shadow-[3px_3px_0px_#0D0D0D] rotate-[-2deg]">
        RAW → RESTAURANT QUALITY ✦
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-8 lg:py-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Left text */}
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="font-mono text-sm uppercase text-ember mb-2 lg:mb-4">
            Food Photography & Videography
          </motion.p>

          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }}
            className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] text-ink mb-1 overflow-hidden">
            <AnimatedHeading text="YOUR FOOD" delayIndex={0} />
          </motion.h1>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.7 }}
            className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] text-ember mb-1 overflow-hidden">
            <AnimatedHeading text="DESERVES" delayIndex={1} />
          </motion.h1>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.7 }}
            className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] text-ink mb-4 lg:mb-8 overflow-hidden">
            <AnimatedHeading text="THE FRAME" delayIndex={2} />
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
            className="text-base lg:text-lg text-ink/70 max-w-md mb-6 lg:mb-10 leading-relaxed">
            Send us your raw shots. We transform them into restaurant-grade professional photography and cinematic video — in days, not weeks.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }}
            className="flex flex-wrap gap-3 lg:gap-4">
            <a href="#contact"
              className="bg-ember text-cream font-mono font-bold text-sm px-6 lg:px-8 py-3 lg:py-4 border-2 border-ink shadow-[5px_5px_0px_#0D0D0D] hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all uppercase tracking-widest">
              Start Your Project →
            </a>
            <a href="#work"
              className="bg-cream text-ink font-mono font-bold text-sm px-6 lg:px-8 py-3 lg:py-4 border-2 border-ink shadow-[5px_5px_0px_#0D0D0D] hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all uppercase tracking-widest">
              See Our Work
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
            className="mt-6 lg:mt-10 flex flex-wrap gap-4 lg:gap-8">
            {[['70+', 'Dishes Shot'], ['3–7', 'Day Delivery'], ['100%', 'Client Satisfaction']].map(([val, label]) => (
              <div key={label}>
                <div className="font-display text-3xl lg:text-4xl text-ember tracking-widest">{val}</div>
                <div className="font-mono text-xs uppercase tracking-widest text-ink/60 mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right image collage */}
        <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.9 }}
          className="relative hidden lg:block 2xl:h-[480px] h-[360px]">
          {/* Main large video */}
          <div className="absolute top-0 right-0 w-[58%] h-[58%] border-4 border-ink shadow-[8px_8px_0px_#0D0D0D] overflow-hidden">
            <video src={video} autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
          {/* Bottom-left image */}
          <div className="absolute bottom-0 left-0 w-[48%] h-[48%] border-4 border-ink shadow-[8px_8px_0px_#0D0D0D] overflow-hidden">
            <img src={images[1]} alt="food" className="w-full h-full object-cover" />
          </div>
          {/* Middle overlapping image */}
          <div className="absolute top-[38%] left-[22%] w-[40%] h-[34%] border-4 border-ink shadow-[8px_8px_0px_#0D0D0D] overflow-hidden z-10">
            <img src={images[2]} alt="food" className="w-full h-full object-cover" />
          </div>
          {/* Sticker */}
          <div className="absolute top-[52%] right-[-10px] bg-gold border-2 border-ink px-3 py-1 font-mono text-xs font-bold rotate-6 shadow-[3px_3px_0px_#0D0D0D] z-20 whitespace-nowrap">
            RAW → PRO ✦
          </div>
          {/* Bottom right accent block */}
          <div className="absolute bottom-0 right-0 w-[36%] h-[36%] bg-ember border-4 border-ink flex items-center justify-center">
            <span className="font-display text-cream text-5xl tracking-widest rotate-[-8deg]">EAT.</span>
          </div>
        </motion.div>
      </div>

      {/* Mobile image strip with infinite auto-scroll */}
      <div 
        className="lg:hidden overflow-hidden px-0 pb-8"
        onMouseEnter={pauseMobileScroll}
        onMouseLeave={resumeMobileScroll}
      >
        <div className="overflow-hidden">
          <div 
            ref={mobileTrackRef}
            className="flex gap-3 will-change-transform"
          >
            <div className="flex-shrink-0 w-60 h-44 border-2 border-ink shadow-[4px_4px_0px_#0D0D0D] overflow-hidden">
              <video src={video} autoPlay loop muted playsInline className="w-full h-full object-cover" />
            </div>
            {images.map((src, i) => (
              <div key={`orig-${i}`} className="flex-shrink-0 w-60 h-44 border-2 border-ink shadow-[4px_4px_0px_#0D0D0D] overflow-hidden">
                <img src={src} alt="food" className="w-full h-full object-cover" />
              </div>
            ))}
            <div className="flex-shrink-0 w-60 h-44 border-2 border-ink shadow-[4px_4px_0px_#0D0D0D] overflow-hidden">
              <video src={video} autoPlay loop muted playsInline className="w-full h-full object-cover" />
            </div>
            {images.map((src, i) => (
              <div key={`dup-${i}`} className="flex-shrink-0 w-60 h-44 border-2 border-ink shadow-[4px_4px_0px_#0D0D0D] overflow-hidden">
                <img src={src} alt="food" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}