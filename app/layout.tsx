import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Asset Dental',
  description: 'Experience exceptional dental care with Pearland\'s highest-rated dental practice. 5.0 stars from 327 satisfied patients who trust us with their smiles.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
