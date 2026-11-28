import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { PwaRegister } from '@/components/PwaRegister';

const poppins = localFont({
  src: [
    { path: '../../public/fonts/poppins-400.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/poppins-500.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/poppins-600.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/poppins-700.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/poppins-800.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
});

const lora = localFont({
  src: [
    { path: '../../public/fonts/lora-normal.woff2', weight: '500 700', style: 'normal' },
    { path: '../../public/fonts/lora-italic.woff2', weight: '500 700', style: 'italic' },
  ],
  variable: '--font-lora',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'iHEAL — Healthy. Safe. Empowered.',
    template: '%s · iHEAL',
  },
  description:
    "Sierra Leone Women's Health, Safety, Rights & Empowerment Platform. Trusted information, confidential support and verified services.",
  applicationName: 'iHEAL',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'iHEAL',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
};

export const viewport: Viewport = {
  themeColor: '#3c1f8e',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${lora.variable} font-sans`}>
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
