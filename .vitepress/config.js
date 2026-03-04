import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'QA Workspace',
  description: 'Рабочая среда QA-инженера — Unity Game Dev',
  lang: 'ru-RU',

  themeConfig: {
    logo: '🎮',
    siteTitle: 'QA Workspace',

    nav: [
      { text: 'Главная', link: '/' },
      { text: 'Test Plans', link: '/test-plans/' },
      { text: 'Test Cases', link: '/test-cases/' },
      { text: 'Bug Reports', link: '/bug-reports/' },
      { text: 'Specs', link: '/specs/' },
      { text: 'Releases', link: '/releases/' },
    ],

    sidebar: [
      {
        text: '🏠 Обзор',
        items: [
          { text: 'Главная', link: '/' },
        ]
      },
      {
        text: '📋 Test Plans',
        collapsed: false,
        items: [
          { text: 'Все тест-планы', link: '/test-plans/' },
          { text: '📄 Шаблон', link: '/test-plans/_template' },
        ]
      },
      {
        text: '✅ Test Cases',
        collapsed: false,
        items: [
          { text: 'Все тест-кейсы', link: '/test-cases/' },
          { text: '📄 Шаблон', link: '/test-cases/_template' },
        ]
      },
      {
        text: '🐛 Bug Reports',
        collapsed: false,
        items: [
          { text: 'Все баг-репорты', link: '/bug-reports/' },
          { text: '📄 Шаблон', link: '/bug-reports/_template' },
        ]
      },
      {
        text: '📁 Specs & Docs',
        collapsed: true,
        items: [
          { text: 'Все спецификации', link: '/specs/' },
          { text: '📄 Шаблон', link: '/specs/_template' },
        ]
      },
      {
        text: '🚀 Releases',
        collapsed: true,
        items: [
          { text: 'История релизов', link: '/releases/' },
          { text: '📄 Шаблон', link: '/releases/_template' },
        ]
      },
      {
        text: '🖼️ Media',
        items: [
          { text: 'Скриншоты и медиа', link: '/media/' },
        ]
      },
    ],

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Поиск',
                buttonAriaLabel: 'Поиск по документации'
              },
              modal: {
                noResultsText: 'Ничего не найдено',
                resetButtonTitle: 'Сбросить',
                footer: {
                  selectText: 'выбрать',
                  navigateText: 'навигация',
                  closeText: 'закрыть'
                }
              }
            }
          }
        }
      }
    },

    editLink: {
      pattern: ({ filePath }) => `vscode://file/${process.cwd()}/${filePath}`,
      text: 'Открыть в VS Code'
    },

    footer: {
      message: 'QA Workspace — Unity Game Dev',
      copyright: `Обновлено ${new Date().getFullYear()}`
    },

    outline: {
      label: 'На этой странице',
      level: [2, 3]
    },

    docFooter: {
      prev: 'Предыдущая',
      next: 'Следующая'
    },

    lastUpdated: {
      text: 'Обновлено',
    },
  },

  lastUpdated: true,
})
