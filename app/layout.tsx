import type { Metadata } from 'next';
import './globals.css';
import './enhancements.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import FloatingActions from '@/components/FloatingActions';
import ScrollMotion from '@/components/ScrollMotion';

export const metadata: Metadata = {
  title: { default: 'Konjit Beauty & Makeup School | Addis Ababa', template: '%s | Konjit Beauty School' },
  description: 'Explore makeup artistry training, Habesha bridal beauty, and creative education at Konjit Beauty & Makeup School in Bole, Addis Ababa.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader/>{children}<SiteFooter/><FloatingActions/><ScrollMotion/></body></html>;
}
