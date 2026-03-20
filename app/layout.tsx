import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ABC Coaching Classes | Best Coaching in Gurgaon for IIT-JEE, NEET & Class 8–12',
  description:
    'ABC Coaching Classes in Gurgaon — Expert coaching for Class 8–12, IIT-JEE & NEET. 500+ students trained, 95% success rate. Book your free demo class today!',
  keywords:
    'coaching classes Gurgaon, IIT-JEE coaching, NEET coaching, class 11 12 coaching, best coaching institute Gurgaon',
  openGraph: {
    title: 'ABC Coaching Classes — Gurgaon',
    description: 'Top-rated coaching institute for IIT-JEE, NEET, and Class 8–12 in Gurgaon.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-gray-900 antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
