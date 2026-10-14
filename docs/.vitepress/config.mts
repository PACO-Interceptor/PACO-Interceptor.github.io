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
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#061219' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&family=Saira+Semi+Condensed:wght@500;600;700&display=swap'
    }]
  ],

  themeConfig: {
    logo: { light: '/logo-light.svg', dark: '/logo-dark.svg', alt: 'PACO Interceptor logo' },

    nav: [
      { text: 'Overview', link: '/overview/mission', activeMatch: '/overview/' },
      { text: 'Subsystems', link: '/subsystems/guidance', activeMatch: '/subsystems/' },
      { text: 'Software', link: '/software/simulation', activeMatch: '/software/' },
      { text: 'Diary', link: '/diary/', activeMatch: '/diary/' }
    ],

    sidebar: [
      {
        text: 'Overview',
        items: [
          { text: 'Mission and CONOPS', link: '/overview/mission' },
          { text: 'Requirements', link: '/overview/requirements' },
          { text: 'Test plan', link: '/overview/testing' }
        ]
      },
      {
        text: 'Subsystems',
        items: [
          { text: 'Hardware', link: '/subsystems/hardware' },
          { text: 'Guidance', link: '/subsystems/guidance' },
          { text: 'Vision', link: '/subsystems/vision' },
          { text: 'Control', link: '/subsystems/control' },
          {
            text: 'Datalink',
            link: '/subsystems/datalink/',
            collapsed: false,
            items: [
              { text: 'Video pipeline', link: '/subsystems/datalink/pipeline' },
              { text: 'RubyFPV fork', link: '/subsystems/datalink/rubyfpv' },
              { text: 'Configuration', link: '/subsystems/datalink/configuration' }
            ]
          }
        ]
      },
      {
        text: 'Software',
        items: [
          { text: 'Run the simulation', link: '/software/simulation' },
          { text: 'Repositories', link: '/software/repositories' }
        ]
      },
      {
        text: 'Diary',
        items: [
          { text: 'Project diary', link: '/diary/' }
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
