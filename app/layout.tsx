import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'City Bridge Contracting LLC | Premium Dubai Contractor',
  description:
    'City Bridge Contracting LLC is a Dubai-based contractor established in 2004, delivering general contracting, building, and MEP services with precision and trust.',
  keywords: ['Dubai contractor', 'MEP contractor UAE', 'City Bridge Contracting LLC', 'construction Dubai']
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
