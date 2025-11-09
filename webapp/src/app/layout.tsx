import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FreeFire Legends Arena',
  description: 'Conquiste uma conta Free Fire disputando minigames e subindo no ranking diário.',
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="bg-night">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
