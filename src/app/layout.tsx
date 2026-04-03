import type { Metadata } from 'next';
import { Playfair_Display, Poppins } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const poppins = Poppins({ weight: ['300', '400', '600', '800'], subsets: ['latin'], variable: '--font-poppins' });

export const metadata: Metadata = {
  title: 'Surprise from Ajay ❤️',
  description: 'A magical romantic proposal',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable} h-full antialiased`}>
      <body className="font-poppins min-h-full flex flex-col">{children}</body>
    </html>
  );
}
