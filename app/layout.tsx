import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pasindu Elapatha | Software Engineer',
  description:
    'Software engineering projects, experience, and contact details for Pasindu Elapatha in Ambalangoda, Sri Lanka.',
  keywords: [
    'Pasindu Elapatha',
    'Software Engineer',
    'Full-Stack Developer',
    'Ambalangoda',
    '.NET',
    'React',
    'Flutter',
    'Sri Lanka',
    'Portfolio',
  ],
  authors: [{ name: 'Pasindu Elapatha' }],
  openGraph: {
    title: 'Pasindu Elapatha | Software Engineer',
    description:
      'Explore the portfolio of Pasindu Elapatha, a software engineer based in Ambalangoda, Sri Lanka.',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-space text-lightest-slate antialiased">
        {children}
      </body>
    </html>
  );
}
