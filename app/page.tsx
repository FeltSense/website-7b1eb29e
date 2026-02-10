import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import About from '@/components/About';
import Pricing from '@/components/Pricing';
import CTA from '@/components/CTA';
import Features from '@/components/Features';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Services />
      <Testimonials />
      <About />
      <Pricing />
      <CTA />
      <Features />
      <Contact />
      <Footer />
    </main>
  );
}
