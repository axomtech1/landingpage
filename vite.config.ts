import { defineConfig, normalizePath } from 'vite';
import react from '@vitejs/plugin-react';

// Vite injects the config directory when bundling this file.
declare const __dirname: string;

function contactHtml(html: string) {
  const title = 'Contact Us | AxomTech';
  const description = 'Contact AxomTech in Assam, India to request an education ERP demo or discuss a digital engineering project.';
  return html
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/((?:rel="canonical" href|property="og:url" content)=")[^"]+"/g, '$1https://axomtech.co.in/contact"')
    .replace(/("(?:og|twitter):title" content=")[^"]+"/g, `$1${title}"`)
    .replace(/("(?:og:|twitter:)?description" content=")[^"]+"/g, `$1${description}"`);
}

export default defineConfig({
  plugins: [react(), {
    name: 'contact-page',
    transformIndexHtml(html, ctx) {
      if (ctx.originalUrl && /^\/contact(?:\/index\.html|\/)?(?:\?|$)/.test(ctx.originalUrl)) return contactHtml(html);
    },
    // Serve direct visits on static hosts without requiring an SPA rewrite.
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const entry = bundle['index.html'];
        if (entry?.type !== 'asset' || typeof entry.source !== 'string') this.error('Missing homepage HTML');
        this.emitFile({ type: 'asset', fileName: 'contact/index.html', source: contactHtml(entry.source) });
      },
    },
  }],
  resolve: {
    alias: {
      '@': normalizePath(`${__dirname}/src`),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});
