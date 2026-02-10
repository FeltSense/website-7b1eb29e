'use client'

import { useState } from 'react'
import { Check, Shield, Users } from 'lucide-react'

export default function Pricing() {
  const [isLoading, setIsLoading] = useState(false)

  const handlePreOrder = async () => {
    setIsLoading(true)
    try {
      const priceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_ID
      if (!priceId) {
        alert('Stripe not configured. Please contact support.')
        setIsLoading(false)
        return
      }

      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId })
      })

      const { url, error } = await response.json()
      
      if (error) {
        alert('Payment system error. Please try again.')
        console.error(error)
        setIsLoading(false)
        return
      }

      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Unable to process. Please try again.')
      setIsLoading(false)
    }
  }

  const benefits = [
    'Priority scheduling for new patients',
    'Complimentary smile assessment ($250 value)',
    'Lifetime access to our patient wellness portal',
    'Exclusive health education resources',
    '10% discount on cosmetic procedures'
  ]

  return (
    <section id="pricing" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Reserve Your Spot
          </h2>
          <p className="text-lg text-gray-600 font-light">
            Join Pearland's highest-rated dental practice and experience exceptional care from day one
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="relative bg-gradient-to-b from-primary-50 to-white border-2 border-primary-500 rounded-3xl p-8 lg:p-12 shadow-lg">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center gap-2 px-6 py-2 bg-accent-500 text-white text-sm font-medium rounded-full shadow-md">
                <Users className="w-4 h-4" />
                Limited Early Access
              </span>
            </div>

            <div className="text-center mb-8 mt-4">
              <div className="flex items-baseline justify-center gap-2 mb-2">
                <span className="text-6xl font-light text-gray-900">$29</span>
              </div>
              <p className="text-gray-600 font-light">One-time founding member fee</p>
            </div>

            <div className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-gray-700 font-light">{benefit}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handlePreOrder}
              disabled={isLoading}
              className="block w-full py-4 px-6 bg-primary-500 hover:bg-primary-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium rounded-full text-center transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
            >
              {isLoading ? 'Processing...' : 'Pre-Order for $29'}
            </button>

            <div className="mt-6 text-center space-y-2">
              <p className="text-sm text-gray-600 font-light flex items-center justify-center gap-2">
                <Users className="w-4 h-4 text-primary-500" />
                Join 150+ founding members already enrolled
              </p>
              <p className="text-xs text-gray-500 font-light flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" />
                Secure payment powered by Stripe
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 font-light">
              Questions? Call us at{' '}
              <a href="tel:555-0123" className="text-primary-500 hover:text-primary-600 font-normal">
                (555) 123-4567
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}