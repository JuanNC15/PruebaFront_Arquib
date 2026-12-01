import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { Providers } from './providers';
import './globals.css';

const bodyFont = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const displayFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Archivo Galáctico | Personajes de Star Wars',
    template: '%s | Archivo Galáctico',
  },
  description: 'Explora los personajes de Star Wars, las películas en las que aparecen, sus directores y planetas.',
};

export const viewport: Viewport = {
  themeColor: '#0e090c',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <AntdRegistry>
          <Providers>
            <a href="#contenido" className="skip-link">
              Saltar al contenido
            </a>
            <SiteHeader />
            <div id="contenido" className="page">
              {children}
            </div>
            <SiteFooter />
          </Providers>
        </AntdRegistry>
      </body>
    </html>
  );
}
