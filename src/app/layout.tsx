import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import '@/styles/animations.scss';
import '@/styles/apps.scss';
import { Header } from '@/components/organisms/Header';
import { CustomCursor } from '@/components/organisms/CustomCursor';
import { Providers } from './providers';
import { pageMetadata } from '@/lib/metadata';
import { THEME_INIT_SCRIPT } from '@/lib/theme';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const TITLE = 'Kévin Nguyen — Développeur front-end orienté produit';
const DESCRIPTION =
  "Développeur front-end spécialisé en création d'interfaces scalables et performantes (React / Vue). Expérience dans la mise en place de design systems et l'amélioration des workflows d'équipe.";

export const metadata: Metadata = {
  // Absolute URLs in the metadata (og:image, canonical…) are built from this
  // base, and Next doesn't add the basePath to them: it belongs here.
  metadataBase: new URL(`https://lukey99.github.io${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/`),
  keywords: ['développeur front-end', 'React', 'Vue', 'TypeScript', 'Next.js', 'design system'],
  authors: [{ name: 'Kévin Nguyen' }],
  ...pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/' }),
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#060609' },
    { media: '(prefers-color-scheme: light)', color: '#f2f0ff' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={inter.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Anti-flash: apply the saved or system theme before React hydrates */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>
        <Providers>
          <CustomCursor />
          <Header />
          <main id="main-content" tabIndex={-1} style={{ outline: 'none' }}>
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
