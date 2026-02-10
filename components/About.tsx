'use client';

import Image from 'next/image';
import { Award, Heart, Users, Shield } from 'lucide-react';

export default function About() {
  const stats = [
    { number: '5.0', label: 'Star Rating', icon: Award },
    { number: '327+', label: 'Happy Patients', icon: Heart },
    { number: '15+', label: 'Years Experience', icon: Shield },
    { number: '100%', label: 'Patient Focused', icon: Users },
  ];

  const values = [
    {
      title: 'Patient-Centered Care',
      description: 'We listen to your concerns and tailor treatments to your unique needs and comfort level.',
    },
    {
      title: 'Clinical Excellence',
      description: 'Our team stays current with the latest dental techniques and technology to deliver superior results.',
    },
    {
      title: 'Transparent Communication',
      description: 'No surprises. We explain every procedure in clear terms and discuss all your options upfront.',
    },
    {
      title: 'Comfortable Environment',
      description: 'From the moment you walk in, our welcoming space and caring staff help ease dental anxiety.',
    },
  ];

  return (
    <section id="about" className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Where exceptional care meets{' '}
            <span className="font-semibold text-primary-500">genuine compassion</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            At Asset Dental, we believe dental care should be more than just clinical excellence—it should be
            a comfortable, reassuring experience that puts you first.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Story</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded in Pearland with a simple mission: to create a dental practice where patients feel
                heard, valued, and comfortable. We understand that visiting the dentist can be stressful,
                which is why we've built our practice around your peace of mind.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Every member of our team is dedicated to making your visit as pleasant as possible. We take
                the time to explain procedures, answer questions, and ensure you're comfortable every step of
                the way. Our 5.0-star rating from over 327 patients reflects this commitment to exceptional
                care.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Whether you're here for a routine cleaning, cosmetic enhancement, or complex restoration,
                you'll receive the same attentive, personalized care that's made us Pearland's highest-rated
                dental practice.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-6 hover:border-primary-500 transition-colors duration-300"
                  >
                    <Icon className="w-6 h-6 text-primary-500 mb-3" />
                    <div className="text-3xl font-semibold text-gray-900 mb-1">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="relative lg:sticky lg:top-32 h-[600px] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/cta-appointment-background-1770693842934.png"
              alt="Asset Dental team and modern dental office"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent" />
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-3xl font-semibold text-gray-900 mb-4 text-center">What Sets Us Apart</h3>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-16">
            Our values guide everything we do, from your first call to your final follow-up.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 hover:bg-primary-50 transition-colors duration-300"
              >
                <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-3 bg-secondary-50 rounded-full px-8 py-4">
            <Award className="w-6 h-6 text-secondary-500" />
            <span className="text-gray-900 font-medium">Pearland's Highest-Rated Dental Practice</span>
            <span className="text-secondary-500 font-semibold">★ 5.0/5.0</span>
          </div>
        </div>
      </div>
    </section>
  );
}