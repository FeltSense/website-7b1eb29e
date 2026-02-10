'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Dr. Martinez and the team at Asset Dental made my root canal completely painless. I was anxious going in, but their gentle approach and clear explanations put me at ease. Best dental experience I've ever had!",
      name: "Sarah Johnson",
      role: "Patient since 2022",
      image: "/images/testimonial-testimonials-patients-0-1770693817728.jpg",
      rating: 5
    },
    {
      quote: "After years of avoiding the dentist, I finally found a practice that understands dental anxiety. The staff is incredibly patient and caring. My smile has never looked better, and I actually look forward to my appointments now.",
      name: "Michael Chen",
      role: "Patient since 2021",
      image: "/images/testimonial-testimonials-patients-0-1770693818741.jpg",
      rating: 5
    },
    {
      quote: "From routine cleanings to cosmetic work, Asset Dental has transformed my confidence. They take time to explain every procedure and make sure you're comfortable. The investment in my dental health has been absolutely worth it.",
      name: "Emily Rodriguez",
      role: "Patient since 2020",
      image: "/images/testimonial-testimonials-patients-0-1770693819222.jpg",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-20">
          <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 font-light">
            Real stories from real patients who trust us with their smiles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent-500 text-accent-500"
                  />
                ))}
              </div>

              <blockquote className="text-gray-700 font-light leading-relaxed mb-8 flex-grow">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600 font-light">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-primary-50 px-6 py-4 rounded-full">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-primary-500 text-primary-500"
                />
              ))}
            </div>
            <span className="text-gray-900 font-semibold">5.0 stars</span>
            <span className="text-gray-600 font-light">from 327 patients</span>
          </div>
        </div>
      </div>
    </section>
  )
}