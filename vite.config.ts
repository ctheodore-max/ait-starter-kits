import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and generates static GitHub Pages entrypoints
      // (/kit/ch00/index.html .. /kit/ch10/index.html, /starter-kit/index.html, /404.html)
      // so every custom-domain route resolves cleanly with HTTP 200 and zero backend server.
      {
        name: 'copy-unbundled-src-assets-and-static-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const indexPath = path.join(distDir, 'index.html');
          if (fs.existsSync(indexPath)) {
            const baseHtml = fs.readFileSync(indexPath, 'utf8');

            // GitHub Pages SPA fallback
            fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf8');

            // Master Starter Kit portal landing (/starter-kit and /starter-kit/index.html)
            const starterDir = path.join(distDir, 'starter-kit');
            fs.mkdirSync(starterDir, {recursive: true});
            const starterHtml = baseHtml.replace(
              /<title>[\s\S]*?<\/title>/i,
              '<title>Official Starter Kit Portal — Administrative Information Technology (AIT)</title>'
            );
            fs.writeFileSync(path.join(starterDir, 'index.html'), starterHtml, 'utf8');

            // Chapter-locked direct routes (/kit/ch00/index.html .. /kit/ch10/index.html)
            for (let ch = 0; ch <= 10; ch += 1) {
              const slug = `ch${String(ch).padStart(2, '0')}`;
              const chDir = path.join(distDir, 'kit', slug);
              fs.mkdirSync(chDir, {recursive: true});
              const chHtml = baseHtml.replace(
                /<title>[\s\S]*?<\/title>/i,
                `<title>Chapter ${ch} Starter Kit — Administrative Information Technology (AIT)</title>`
              );
              fs.writeFileSync(path.join(chDir, 'index.html'), chHtml, 'utf8');
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
