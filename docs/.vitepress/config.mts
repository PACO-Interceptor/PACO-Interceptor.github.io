import { defineConfig } from 'vitepress'

const repo = 'https://github.com/PACO-Interceptor/PACO-Interceptor.github.io'

export default defineConfig({
  lang: 'en-US',
  title: 'PACO Interceptor',
  description: 'Guidance, vision and hardware for a multirotor that intercepts other drones.',
  cleanUrls: true,
  lastUpdated: true,
  appearance: 'dark',

  markdown: {
    math: true
  },

  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Space+Grotesk:wght@400;500;600;700&display=swap'
    }]
  ],

  themeConfig: {
    nav: [
      { text: 'Overview', link: '/overview/mission', activeMatch: '/overview/' },
      { text: 'Subsystems', link: '/subsystems/guidance', activeMatch: '/subsystems/' },
      { text: 'Software', link: '/software/simulation', activeMatch: '/software/' }
    ],

    sidebar: [
      {
        text: 'Overview',
        items: [
          { text: 'Mission and CONOPS', link: '/overview/mission' },
          { text: 'Requirements', link: '/overview/requirements' }
        ]
      },
      {
        text: 'Subsystems',
        items: [
          { text: 'Hardware', link: '/subsystems/hardware' },
          { text: 'Guidance', link: '/subsystems/guidance' },
          { text: 'Vision', link: '/subsystems/vision' },
          { text: 'Control', link: '/subsystems/control' }
        ]
      },
      {
        text: 'Software',
        items: [
          { text: 'Run the simulation', link: '/software/simulation' },
          { text: 'Repositories', link: '/software/repositories' }
        ]
      }
    ],

    outline: { level: [2, 3] },
    search: { provider: 'local' },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/PACO-Interceptor' }
    ],

    editLink: {
      pattern: `${repo}/edit/main/docs/:path`,
      text: 'Edit this page on GitHub'
    },

    footer: {
      message: 'PACO Interceptor'
    }
  }
})
