import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from 'vite'
import path from 'path'
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// https://vite.dev/config/
function preloadGeistFontPlugin() {
  return {
    name: 'preload-geist-font',
    generateBundle(_, bundle) {
      for (const [fileName, asset] of Object.entries(bundle)) {
        if (asset.type === 'asset' && fileName.endsWith('.css')) {
          let css = typeof asset.source === 'string'
            ? asset.source
            : Buffer.from(asset.source).toString('utf8');
          css = css
            .replace(/color-mix\(in oklab,/g, 'color-mix(in srgb,')
            .replace(/okl(?:ab|ch)\([^)]*\)/g, (fn) =>
              fn
                .replace(/-?\d+(?:\.\d+)?e-\d+/gi, '0')
                .replace(/\bnone\b/g, '0')
            );
          asset.source = css;
        }
      }
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const fontFile = Object.keys(ctx.bundle).find((key) =>
          key.includes('geist-latin-wght-normal') && key.endsWith('.woff2')
        );
        if (!fontFile) return html;
        const href = fontFile.startsWith('/') ? fontFile : `/${fontFile}`;
        return html.replace(
          '</head>',
          `  <link rel="preload" as="font" type="font/woff2" href="${href}" crossorigin />\n  </head>`
        );
      },
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    preloadGeistFontPlugin(),
  ],
  
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
