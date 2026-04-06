import { type ReactElement } from 'react';

import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import Website from '@/layouts/Website';

/**
 * Root layout component that wraps all pages with consistent header and footer
 *
 * This component provides a centralized layout structure for the entire application,
 * ensuring consistent navigation and footer across all pages. It uses the Website
 * layout component and includes Header and Footer components.
 *
 * To customize the header or footer, directly edit the Header.tsx and Footer.tsx files
 * in the layouts/parts directory.
 *
 * @param children - Child routes to render (typically <Outlet /> from react-router-dom)
 *
 * @example
 * ```tsx
 * <RootLayout>
 *   <Outlet />
 * </RootLayout>
 * ```
 */
interface RootLayoutProps {
  children: ReactElement;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <Website>
      {/* Global SEO defaults — individual pages override these */}
      <title>The Salted Olive | Delhi's Finest Italian-Fusion Fine Dining Restaurant</title>
      <meta
        name="description"
        content="Experience luxury Italian-Fusion dining at The Salted Olive, Delhi. Award-winning cuisine by Chef Marco Rossi. Book your table at DLF Emporio, Vasant Kunj. Reservations: +91 11 4567 8900"
      />
      <meta
        name="keywords"
        content="best italian restaurant delhi, fine dining delhi, luxury restaurant vasant kunj, italian fusion food, private dining delhi, romantic restaurant delhi, the salted olive, DLF emporio restaurant"
      />
      <meta property="og:title" content="The Salted Olive - Italian Fusion Fine Dining" />
      <meta
        property="og:description"
        content="Experience luxury Italian-Fusion dining at The Salted Olive, Delhi. Award-winning cuisine by Chef Marco Rossi."
      />
      <meta property="og:image" content="/airo-assets/images/pages/about/hero" />
      <meta property="og:type" content="restaurant" />
      <meta name="twitter:card" content="summary_large_image" />
      <Header />
      {children}
      <Footer />
    </Website>
  );
}
