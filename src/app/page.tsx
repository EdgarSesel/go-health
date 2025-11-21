import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/features/landing/Hero';
import { Intro } from '@/features/landing/Intro';
import { ProductsSection } from '@/features/landing/ProductsSection';
import { Testimonials } from '@/features/landing/Testimonials';
import { Team } from '@/features/landing/Team';
import { CareerCTA } from '@/features/landing/CareerCTA';
import { DragCursor } from '@/components/ui/DragCursor';
import { ReadyToMeetText } from '@/features/landing/ReadyToMeetText';
import { ContactDrawer } from '@/components/layout/ContactDrawer';

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-orange-100 pb-8">
      <DragCursor />
      <ContactDrawer />
      <Header />
      
      <Hero />
      
      {/* These sections are self-contained "Cards" */}
      <Intro />
      <ProductsSection />
      <Testimonials />
      <ReadyToMeetText />
      <Team />
      <CareerCTA />
      
      <Footer />
    </main>
  );
}