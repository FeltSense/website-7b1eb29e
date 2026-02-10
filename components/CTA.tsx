'use client'

import { Phone } from 'lucide-react'

export default function CTA() {
  return (
    <section id="cta" className="relative bg-primary-500 py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-600 opacity-90" />
      
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
          Ready to Experience Premium Dental Care?
        </h2>
        
        <p className="mx-auto mt-6 max-w-2xl text-lg font-light text-white/90 md:text-xl">
          Join 327 satisfied patients who trust us with their smiles. 
          Schedule your appointment today and discover why we're Pearland's highest-rated practice.
        </p>
        
        <a 
          href="tel:+12815068669"
          className="group mt-10 inline-flex items-center gap-3 rounded-full bg-white px-10 py-5 text-lg font-semibold text-primary-600 shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl md:text-xl"
        >
          <Phone className="h-6 w-6 transition-transform duration-200 group-hover:rotate-12" />
          Call Now: (281) 506-8669
        </a>
        
        <p className="mt-6 text-sm font-light text-white/75">
          New patients welcome • Same-day appointments available
        </p>
      </div>
    </section>
  )
}