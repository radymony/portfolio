import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { profile } from '../data';
import './globals.css';

const geist = localFont({
  src: '../../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2',
  display: 'swap', weight: '100 900',
});
const title = profile.name + ' | Web & Mobile Development Portfolio';
const description = profile.introduction;

export const metadata: Metadata = {
  title, description,
  openGraph: { title, description, type: 'website' },
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/lotus-mark.svg' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={geist.className}>{children}</body></html>;
}
