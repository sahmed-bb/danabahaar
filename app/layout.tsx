import type {Metadata} from 'next';
import { Inter, Lora } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'Dana Al Bahar Medical Equipment & Ambulance Solutions',
  description: 'Specialized respiratory & emergency medical products, premium hospital furniture, custom ambulance manufacturing, conversions and rentals in Kuwait.',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
  },
  openGraph: {
    title: 'Dana Al Bahar Medical Equipment & Ambulance Solutions',
    description: 'Specialized respiratory & emergency medical products, premium hospital furniture, custom ambulance manufacturing, conversions and rentals in Kuwait.',
    images: ['/logo.png'],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="bg-[#f8fafc] text-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
