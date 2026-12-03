import { defineConfig } from 'vite';
import { createReadStream, statSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'motozone-apk-download',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const pathname = new URL(req.url || '/', 'http://vite.local').pathname;
          if (!pathname.endsWith('/downloads/MotoZone.apk')) return next();
          const apkPath = resolve(process.cwd(), 'public/downloads/MotoZone.apk');
          let size;
          try {
            size = statSync(apkPath).size;
          } catch (error) {
            if (error.code === 'ENOENT') return next();
            return next(error);
          }
          if (req.method !== 'GET' && req.method !== 'HEAD') {
            res.statusCode = 405;
            return res.end();
          }
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/vnd.android.package-archive');
          res.setHeader('Content-Disposition', 'attachment; filename="MotoZone.apk"');
          res.setHeader('Content-Length', size);
          if (req.method === 'HEAD') return res.end();
          createReadStream(apkPath).on('error', next).pipe(res);
        });
      },
    },
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
