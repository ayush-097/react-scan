import { defineConfig } from 'vite';
import { crx, defineManifest } from '@crxjs/vite-plugin';

const manifest = defineManifest({
  manifest_version: 3,
  name: "RenderScope",
  version: "0.1.0",
  description: "Live React performance scanner extension.",
  action: {
    default_title: "RenderScope"
  },
  content_scripts: [
    {
      matches: ["<all_urls>"],
      js: ["src/content.ts"],
      run_at: "document_idle"
    }
  ]
});

export default defineConfig({
  plugins: [crx({ manifest })],
});
