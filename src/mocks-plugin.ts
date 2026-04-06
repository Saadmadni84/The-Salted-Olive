import type { Plugin } from 'vite';

export function mockImagesPlugin(): Plugin {
  return {
    name: 'mock-images',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.startsWith('/airo-assets/')) {
          res.setHeader('Content-Type', 'image/svg+xml');
          res.end('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="100%" height="100%" fill="#1a1a1a"/><text x="50%" y="50%" fill="#D4AF37" font-family="sans-serif" font-size="24" text-anchor="middle" dominant-baseline="middle">Placeholder Image</text></svg>');
          return;
        }
        next();
      });
    },
  };
}
