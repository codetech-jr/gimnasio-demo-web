import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Charallave Fitness VIP — Pase Gratis de 1 Día',
  description:
    'Obtén tu Pase VIP de prueba gratuito. Entrena en el mejor gimnasio de Charallave. Inscríbete hoy.',
  openGraph: {
    title: 'Charallave Fitness VIP',
    description: 'Obtén tu Pase de Prueba Gratis de 1 Día',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#f97316',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="antialiased bg-zinc-950 min-h-screen">
        {children}
      </body>
    </html>
  );
}
