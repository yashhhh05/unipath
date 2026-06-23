import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'UniPath - Campus Compass',
  description: 'Discover engineering institutions, compare options side-by-side, predict college matching, and track applications.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
