import type { Metadata } from 'next';
import { Header,Footer } from '@/components/Shell';
import { site } from '@/lib/profile';
import { metadata as pageMetadata } from '@/lib/seo';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';
export const metadata: Metadata = {metadataBase:new URL(site.url),...pageMetadata(site.name,site.description,'/')};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" suppressHydrationWarning><body><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/>{process.env.NEXT_PUBLIC_ANALYTICS_ENABLED==='true'&&<Analytics/>}</body></html>;
}
