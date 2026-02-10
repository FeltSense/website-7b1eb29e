'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Phone, ArrowRight, Star } from 'lucide-react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-main-hero-1770693826032.png"
          alt="Modern dental office with comfortable patient care"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 sm:py-40">
        <div className="max-w-3xl">
          {/* Rating Badge */}
          <div
            className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-accent-500 text-accent-500" />
              ))}
            </div>
            <span className="text-white font-medium">5.0</span>
            <span className="text-white/80 text-sm">· 327 satisfied patients</span>
          </div>

          {/* Main Headline */}
          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Experience exceptional dental care with{' '}
            <span className="font-semibold text-primary-400">Pearland's highest-rated</span> dental
            practice
          </h1>

          {/* Subheadline */}
          <p
            className={`text-xl sm:text-2xl text-white/90 font-light mb-10 leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Trust your smile to a team that combines advanced dental technology with compassionate,
            personalized care. Join hundreds of families who've discovered anxiety-free dentistry.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Link
              href="tel:2815068669"
              className="inline-flex items-center justify-center gap-3 bg-accent-500 text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-accent-600 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Phone className="w-5 h-5" />
              Call Now: (281) 506-8669
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-lg font-medium text-lg hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              Learn More
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div
            className={`mt-12 flex flex-wrap items-center gap-8 text-white/80 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-primary-400" />
              <span className="text-sm font-light">Same-day appointments</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-primary-400" />
              <span className="text-sm font-light">Most insurance accepted</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-primary-400" />
              <span className="text-sm font-light">Flexible payment plans</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-[5]" />
    </section>
  )
}