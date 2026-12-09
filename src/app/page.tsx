import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Skills } from '@/components/Skills';
import { SelectedWork } from '@/components/SelectedWork';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />
      <Hero />
      <Skills />
      <SelectedWork />
    </main>
  );
}
