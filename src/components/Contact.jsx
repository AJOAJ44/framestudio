import { useForm } from 'react-hook-form'
import { useState } from 'react'

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyNmXcrEHXNUHzRbdxQEvOtjW0AAaSwqN1Jjj-SPD_EpS5ODP1kLLh6yMuUfzN16pmKDQ/exec'

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [status, setStatus] = useState('idle')

  const onSubmit = async (data) => {
    setStatus('submitting')
    const date = new Date().toLocaleString('en-GB', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
    })
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, date }),
      })
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-16 lg:py-20 bg-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        {/* Left info */}
        <div>
          <p className="reveal font-mono text-xs uppercase tracking-widest text-ember mb-3">Let's Work Together</p>
          <h2 className="reveal font-display text-[clamp(3rem,7vw,6rem)] leading-none tracking-widest text-cream mb-8">
            START YOUR<br /><span className="text-ember">PROJECT</span>
          </h2>

          <p className="reveal text-cream/60 leading-relaxed max-w-md mb-10">
            Send us your raw photos or footage and we'll transform them into stunning restaurant-quality visuals. No studio required on your end.
          </p>

          <div className="reveal space-y-6">
            {[
              { icon: '✉️', label: 'Email', val: 'studioframepixel@gmail.com', href: 'mailto:studioframepixel@gmail.com', color: 'text-ember' },
              { icon: '📷', label: 'Instagram', val: '@studioframepixel', href: 'https://www.instagram.com/studioframepixel/' },
              { icon: '⏱', label: 'Turnaround', val: '3 to 7 business days' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <span className={`text-2xl mt-0.5 ${item.color || ''}`}>{item.icon}</span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ember">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-cream/70 text-sm mt-0.5 hover:text-ember transition-colors">{item.val}</a>
                  ) : (
                    <div className="text-cream/70 text-sm mt-0.5">{item.val}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right form */}
        <div className="reveal border-2 border-cream/10 p-6 sm:p-10 shadow-[8px_8px_0px_#FF4D00]">
          <h3 className="font-display text-3xl tracking-wider text-cream mb-8">GET A FREE QUOTE</h3>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-cream/60 mb-1 block">Your Name *</label>
                <input {...register('name', { required: true })}
                  placeholder="John Smith"
                  className="w-full bg-cream border-2 border-cream/30 focus:border-ember outline-none py-3 px-4 text-ink placeholder-gray-500 font-body text-base rounded-sm leading-[0.8]" />
                {errors.name && <span className="text-ember text-xs mt-1 block">Required</span>}
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-cream/60 mb-1 block">Restaurant / Brand *</label>
                <input {...register('brand', { required: true })}
                  placeholder="My Restaurant"
                  className="w-full bg-cream border-2 border-cream/30 focus:border-ember outline-none py-3 px-4 text-ink placeholder-gray-500 font-body text-base rounded-sm" />
                {errors.brand && <span className="text-ember text-xs mt-1 block">Required</span>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-cream/60 mb-1 block">Email *</label>
                <input {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                  placeholder="you@email.com" type="email"
                  className="w-full bg-cream border-2 border-cream/30 focus:border-ember outline-none py-3 px-4 text-ink placeholder-gray-500 font-body text-base rounded-sm" />
                {errors.email && <span className="text-ember text-xs mt-1 block">Valid email required</span>}
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-cream/60 mb-1 block">WhatsApp / Phone</label>
                <input {...register('phone')}
                  placeholder="+971 50 000 0000"
                  className="w-full bg-cream border-2 border-cream/30 focus:border-ember outline-none py-3 px-4 text-ink placeholder-gray-500 font-body text-base rounded-sm" />
              </div>
            </div>

            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-cream/60 mb-1 block">Service Needed *</label>
              <select {...register('service', { required: true })}
                className="w-full bg-cream border-2 border-cream/30 focus:border-ember outline-none py-3 px-4 text-ink font-body text-base rounded-sm">
                <option value="">— Select a service —</option>
                <option>Raw Photo Edit</option>
                <option>Design Website</option>
                <option>Videography</option>
                <option>Other</option>
              </select>
              {errors.service && <span className="text-ember text-xs mt-1 block">Please select a service</span>}
            </div>

            <div>
              <label className="font-mono text-[10px] uppercase tracking-widest text-cream/60 mb-1 block">Tell Us More</label>
              <textarea {...register('message')} placeholder="Describe your vision..." rows={4}
                className="w-full bg-cream border-2 border-cream/30 focus:border-ember outline-none py-3 px-4 text-ink placeholder-gray-500 font-body text-base rounded-sm resize-none" />
            </div>

            <button type="submit" disabled={status === 'submitting'}
              className="w-full bg-ember text-cream font-mono font-bold text-sm py-4 border-2 border-cream/20 shadow-[5px_5px_0px_#FF4D00] hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-x-0 disabled:translate-y-0 disabled:shadow-none">
              {status === 'submitting' ? 'Sending...' : 'Send My Project Brief →'}
            </button>

            {status === 'success' && (
              <p className="text-green-400 font-mono text-sm text-center">
                ✓ Received! We'll be in touch within 24 hours.
              </p>
            )}
            {status === 'error' && (
              <p className="text-ember font-mono text-sm text-center">
                Something went wrong. Please email us directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}