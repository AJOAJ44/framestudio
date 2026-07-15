import { useEffect, useRef } from 'react'
import useReveal from './hooks/useReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import CaseStudies from './components/CaseStudies'
import Process from './components/Process'
import Team from './components/Team'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function CursorBlob() {
  const blobRef = useRef(null)

  useEffect(() => {
    const move = (e) => {
      if (blobRef.current) {
        blobRef.current.style.left = e.clientX + 'px'
        blobRef.current.style.top  = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return <div ref={blobRef} className="cursor-blob hidden lg:block" />
}

export default function App() {
  useReveal()

  return (
    <>
      <CursorBlob />
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <CaseStudies />
      <Process />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}
