import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';
import HomePage from './pages/index';
import ReservationsPage from './pages/reservations';
import AboutPage from './pages/about';
import GalleryPage from './pages/gallery';
import ContactPage from './pages/contact';

// Lazy load components for code splitting (except HomePage for instant loading)

const NotFoundPage = lazy(() => import('./pages/_404'));

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/reservations',
    element: <ReservationsPage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/gallery',
    element: <GalleryPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

// Types for type-safe navigation
export type Path = '/' | '/reservations' | '/about' | '/gallery' | '/contact';

export type Params = Record<string, string | undefined>;
