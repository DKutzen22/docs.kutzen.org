import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMermaid from './src/plugins/remark-mermaid.mjs';

export default defineConfig({
  site: 'https://docs.kutzen.org',
  output: 'static',
  markdown: {
    remarkPlugins: [remarkMermaid],
  },
  integrations: [
    starlight({
      title: 'Dalton Kutzen',
      titleDelimiter: '-',
      description: 'Unified technical documentation for PHANTOM, Pharos, and Synapse.',
      favicon: '/favicon.svg',
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        Footer: './src/components/Footer.astro',
      },
      customCss: ['./src/styles/custom.css'],
      head: [
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.googleapis.com',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.gstatic.com',
            crossorigin: true,
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Nunito:wght@400;600;700&family=Raleway:wght@500;600;700&display=swap',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://www.kutzen.org/assets/kutzen-brand.css',
          },
        },
      ],
      social: {
        github: 'https://github.com/dkutzen22',
      },
      sidebar: [
        {
          label: 'PHANTOM',
          autogenerate: { directory: 'phantom' },
        },
        {
          label: 'Pharos',
          autogenerate: { directory: 'pharos' },
        },
        {
          label: 'Synapse',
          autogenerate: { directory: 'synapse' },
        },
      ],
    }),
  ],
});
