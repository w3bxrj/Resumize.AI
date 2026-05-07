import './globals.css';
import { Instrument_Serif, Barlow } from 'next/font/google';

const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-instrument-serif',
});

const barlow = Barlow({
  weight: ['400', '600'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-barlow',
});

export const metadata = {
  title: 'Resumize.AI',
  description: 'Zero-Prompt Resume Helper',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${instrumentSerif.variable} ${barlow.variable}`}>
      <head>
        <link rel="icon" href="/logo.png" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body-md text-on-surface bg-background antialiased">
        {children}
      </body>
    </html>
  );
}
