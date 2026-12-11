import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: '/portfolioo/',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-and-fix-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');

          // 1. Salin folder src/assets ke dalam dist/src/assets
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }

          // 2. Perbaiki path /src/assets/ menjadi /portfolioo/src/assets/ di semua file hasil build
          const fixPathsInDir = (dir: string) => {
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
              const fullPath = path.join(dir, entry.name);
              if (entry.isDirectory()) {
                fixPathsInDir(fullPath);
              } else if (/\.(js|html|css)$/.test(entry.name)) {
                const content = fs.readFileSync(fullPath, 'utf8');
                if (content.includes('/src/assets/')) {
                  fs.writeFileSync(
                    fullPath,
                    content.replaceAll('"/src/assets/', '"/portfolioo/src/assets/').replaceAll("'/src/assets/", "'/portfolioo/src/assets/"),
                    'utf8'
                  );
                }
              }
            }
          };

          if (fs.existsSync(distDir)) {
            fixPathsInDir(distDir);
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
      dedupe: ['react', 'react-dom'],
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'motion/react', 'lucide-react'],
    },
  };
});
