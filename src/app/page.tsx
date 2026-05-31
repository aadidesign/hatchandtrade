import Hero from '@/components/home/Hero';
import Problem from '@/components/home/Problem';
import System from '@/components/home/System';
import Included from '@/components/home/Included';
import Products from '@/components/home/Products';
import Approach from '@/components/home/Approach';
import AboutTeaser from '@/components/home/AboutTeaser';
import CTA from '@/components/home/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <System />
      <Products />
      <Included />
      <Approach />
      <AboutTeaser />
      <CTA />
    </>
  );
}
