import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Holocrón | Personajes de Star Wars',
  description: 'Explora los personajes de Star Wars, sus películas, directores y planetas.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
