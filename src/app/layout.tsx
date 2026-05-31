import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans, Space_Mono } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/lib/cart';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});
const mono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Hatch & Trade, Etsy SEO Services for Sellers | Listing Optimization & Growth',
  description:
    'Boost your Etsy shop with smarter SEO. AI-powered visibility tools for Etsy sellers who want real growth, not guesswork. Get Found. Get Clicks. Get Sales.',
  metadataBase: new URL('https://www.hatchandtrade.com'),
  openGraph: {
    title: 'Hatch & Trade, Boost your Etsy shop with smarter SEO',
    description: 'AI-powered visibility tools for Etsy sellers who want real growth, not guesswork.',
    images: ['/assets/hero-etsy.png'],
  },
  icons: { icon: '/assets/logo.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable} ${mono.variable}`}>
      <body className="font-sans bg-cream text-ink antialiased grain">
        <CartProvider>
          <SmoothScroll />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <Chatbot />
        </CartProvider>
      </body>
    </html>
  );
}
