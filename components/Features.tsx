'use client'

import { Star, Users, Clock, CreditCard, MapPin, Heart, Shield, Sparkles } from 'lucide-react'
import Image from 'next/image'

export default function Features() {
  const features = [
    {
      icon: Star,
      title: 'Perfect 5.0 Rating',
      description: '327 verified patient reviews praising our exceptional care and service.',
      highlight: true
    },
    {
      icon: Users,
      title: 'Family-Focused Care',
      description: 'Comprehensive dental services for every member of your family, from kids to seniors.',
      image: '/images/services-overview-feature-1770693824160.png'
    },
    {
      icon: Sparkles,
      title: 'Advanced Technology',
      description: 'State-of-the-art equipment ensures comfortable, pain-free procedures every visit.',
      image: '/images/services-overview-feature-1770693824445.png'
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Same-day emergency appointments available. We work around your busy life.',
    },
    {
      icon: CreditCard,
      title: 'Insurance & Payment Options',
      description: 'Accept most insurance plans with flexible payment solutions to fit any budget.',
    },
    {
      icon: MapPin,
      title: 'Convenient Location',
      description: 'Proudly serving Pearland and all of Texas with easy access and ample parking.',
    },
    {
      icon: Shield,
      title: 'Experienced Professionals',
      description: 'Our caring dental team brings years of expertise to every treatment.',
    },
    {
      icon: Heart,
      title: 'Anxiety-Free Environment',
      description: 'Welcoming atmosphere designed to help patients of all ages feel comfortable and relaxed.',
    }
  ]

  return (
    <section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-light text-slate-900 mb-6">
            Why Choose Asset Dental
          </h2>
          <p className="text-lg text-slate-600 font-light">
            Join hundreds of satisfied patients who trust us with their smiles. Experience dental care that combines expertise with genuine compassion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className={`group relative bg-white border border-slate-200 rounded-lg p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                  feature.highlight ? 'lg:col-span-2 bg-gradient-to-br from-primary-50 to-white border-primary-200' : ''
                }`}
              >
                {feature.image && (
                  <div className="relative w-full h-48 mb-6 rounded-md overflow-hidden bg-slate-100">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                )}
                
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-6 transition-colors duration-300 ${
                  feature.highlight 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-primary-100 text-primary-600 group-hover:bg-primary-500 group-hover:text-white'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 font-light leading-relaxed">
                  {feature.description}
                </p>

                {feature.highlight && (
                  <div className="mt-6 flex items-center gap-2 text-primary-600">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-sm font-medium">Verified Reviews</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-3 bg-slate-50 rounded-full px-8 py-4 border border-slate-200">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 rounded-full bg-primary-200 border-2 border-white" />
              <div className="w-10 h-10 rounded-full bg-secondary-200 border-2 border-white" />
              <div className="w-10 h-10 rounded-full bg-accent-200 border-2 border-white" />
            </div>
            <p className="text-slate-700 font-light">
              Trusted by <span className="font-semibold text-slate-900">327+ families</span> in Pearland
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}