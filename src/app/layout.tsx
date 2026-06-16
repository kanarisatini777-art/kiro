import type {Metadata} from 'next';
import {Analytics} from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'KiroVision',
  description: 'Immersive cinematic cyber aesthetic personal website',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Space+Grotesk:wght@300;400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen" suppressHydrationWarning>
        <div className="grain-overlay" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
