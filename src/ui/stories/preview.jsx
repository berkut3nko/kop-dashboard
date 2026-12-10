import { useEffect } from 'react'
import { MemoryRouter } from 'react-router'
// Токени палітри приїздять із застосунку: у документі їх імпортує src/main.jsx,
// тому Storybook показує ті самі значення, що й дашборд.
import '../../index.css'
import './preview.css'

// Декоратор маршрутизації: посилання всередині компонентів (DataTable) мають
// контекст маршрутизації навіть у Storybook, поза застосунком.
function withRouter(Story) {
  return (
    <MemoryRouter initialEntries={['/']}>
      <Story />
    </MemoryRouter>
  )
}

// Хук теми: тема приходить із панелі Storybook (globalTypes.theme) і
// ставиться класом на кореневий елемент, тому токени перемикаються так само,
// як у застосунку, де клас ставить src/store/theme.js.
function useTheme(theme) {
  const isDark = theme === 'dark'

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dark', isDark)
    return () => document.documentElement.classList.remove('theme-dark')
  }, [isDark])
}

const THEME_ITEMS = [
  { value: 'light', title: 'Світла', right: '☀️' },
  { value: 'dark', title: 'Темна', right: '🌙' },
]

export const preview = {
  decorators: [
    withRouter,
    (Story, context) => {
      useTheme(context.globals.theme)
      return <Story />
    },
  ],
  globalTypes: {
    theme: {
      description: 'Тема оформлення: перемикає токени палітри',
      toolbar: {
        title: 'Тема',
        icon: 'paintbrush',
        items: THEME_ITEMS,
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview