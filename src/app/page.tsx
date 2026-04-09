import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BrandsMarquee from '@/components/BrandsMarquee';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import SocialShowcase from '@/components/SocialShowcase';
import Services from '@/components/Services';
import FaqSection from '@/components/FaqSection';
import ContactLocation from '@/components/ContactLocation';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50">
      <Navbar />
      <Hero />
      <BrandsMarquee />
      <About />
      <Gallery />
      <Services />
      <SocialShowcase />
      <FaqSection />
      <ContactLocation />
      <Footer />
    </main>
  );
}
