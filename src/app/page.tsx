import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { CurrentlyFocusedOn } from '@/components/CurrentlyFocusedOn';
import { SelectedWork } from '@/components/SelectedWork';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="block min-h-screen w-full">
      <div className="mx-auto block w-full px-4 sm:px-6 md:px-[8%] lg:px-[8%] pb-12 md:pb-16 lg:pb-24">
        <Navigation />
        <Hero />
        <CurrentlyFocusedOn />
        <SelectedWork />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
