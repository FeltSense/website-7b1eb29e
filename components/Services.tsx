'use client'

import Image from 'next/image'
import { CheckCircle2, Calendar, Shield, Clock, Users, Sparkles } from 'lucide-react'
import { useState } from 'react'

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('general')

  const services = {
    general: [
      { name: 'Routine Cleanings & Exams', description: 'Preventive care to keep your smile healthy' },
      { name: 'Digital X-Rays', description: 'Safe, precise diagnostic imaging' },
      { name: 'Oral Cancer Screening', description: 'Early detection saves lives' },
      { name: 'Fluoride Treatment', description: 'Strengthen and protect tooth enamel' },
    ],
    cosmetic: [
      { name: 'Teeth Whitening', description: 'Professional-grade brightening' },
      { name: 'Porcelain Veneers', description: 'Transform your smile with custom veneers' },
      { name: 'Dental Bonding', description: 'Repair chips and gaps seamlessly' },
      { name: 'Smile Makeovers', description: 'Complete aesthetic transformations' },
    ],
    restorative: [
      { name: 'Dental Crowns', description: 'Restore strength and appearance' },
      { name: 'Bridges & Implants', description: 'Replace missing teeth permanently' },
      { name: 'Root Canal Therapy', description: 'Pain-free treatment to save your tooth' },
      { name: 'Dentures', description: 'Natural-looking tooth replacement' },
    ],
  }

  const categories = [
    { id: 'general', label: 'General Dentistry' },
    { id: 'cosmetic', label: 'Cosmetic Services' },
    { id: 'restorative', label: 'Restorative Care' },
  ]

  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <div className="inline-flex items-center gap-2 text-primary-600 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Comprehensive Care</span>
          </div>
          <h2 className="text-5xl font-light text-gray-900 mb-6">
            Services designed around <span className="font-semibold">your comfort</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            From routine cleanings to complete smile transformations, our experienced team delivers exceptional care with the latest technology and a gentle touch.
          </p>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">5.0 Star Rating</h3>
              <p className="text-sm text-gray-600 font-light">327 patients trust us with their smiles</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary-50 flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6 text-secondary-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Same-Day Appointments</h3>
              <p className="text-sm text-gray-600 font-light">Emergency care when you need it most</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent-50 flex items-center justify-center flex-shrink-0">
              <Users className="w-6 h-6 text-accent-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Family-Friendly</h3>
              <p className="text-sm text-gray-600 font-light">Care for patients of all ages</p>
            </div>
          </div>
        </div>

        {/* Services Grid with Images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-32">
          {/* Image 1 */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
            <Image
              src="/images/services-overview-feature-1770693834703.png"
              alt="Modern dental treatment room with advanced equipment"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Content Block 1 */}
          <div className="lg:pt-12">
            <h3 className="text-3xl font-light text-gray-900 mb-6">
              Advanced technology for <span className="font-semibold">better outcomes</span>
            </h3>
            <p className="text-gray-600 font-light leading-relaxed mb-8">
              We invest in the latest dental technology to ensure precise diagnoses, comfortable treatments, and faster recovery times. From digital impressions to 3D imaging, every tool serves your comfort and care.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-light">Digital X-rays with 90% less radiation</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-light">Intraoral cameras for clear communication</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-light">Laser dentistry for gentle procedures</span>
              </li>
            </ul>
          </div>

          {/* Content Block 2 */}
          <div className="lg:pt-12 order-last lg:order-none">
            <h3 className="text-3xl font-light text-gray-900 mb-6">
              Sedation options for <span className="font-semibold">complete relaxation</span>
            </h3>
            <p className="text-gray-600 font-light leading-relaxed mb-8">
              Dental anxiety is common, and we take it seriously. Choose from multiple sedation options to ensure you feel calm and comfortable throughout your visit. Many patients tell us they didn't feel a thing.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-secondary-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-light">Nitrous oxide (laughing gas) available</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-secondary-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-light">Oral conscious sedation for deeper relaxation</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-secondary-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-light">Gentle chairside manner from our entire team</span>
              </li>
            </ul>
          </div>

          {/* Image 2 */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md order-last">
            <Image
              src="/images/services-overview-feature-1770693834957.png"
              alt="Patient receiving comfortable dental care"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Service Categories */}
        <div className="bg-gray-50 rounded-3xl p-8 lg:p-12">
          <h3 className="text-3xl font-light text-gray-900 mb-12 text-center">
            Explore our <span className="font-semibold">full range of services</span>
          </h3>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Service List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {services[activeCategory as keyof typeof services].map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{service.name}</h4>
                <p className="text-sm text-gray-600 font-light">{service.description}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-full font-medium hover:bg-primary-700 transition-colors shadow-sm"
            >
              <Calendar className="w-5 h-5" />
              Schedule Your Visit
            </a>
            <p className="text-sm text-gray-600 font-light mt-4">
              Most insurance plans accepted • Flexible payment options available
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}