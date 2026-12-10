// Токени дизайну як об'єкт-джерело: значення нижче збігаються зі змінними у src/ui/tokens.css.
// CSS-змінні працюють у застосунку (тема змінюється класом theme-dark на <html>), а цей об'єкт
// читає JS там, де значення потрібне в скрипті: наприклад, кольори осей Recharts, які неможливо
// задати через CSS-клас. Один об'єкт на дві теми робить світлу й темну версію однаковими за формою.

export const lightTokens = {
  color: {
    text: '#374151',
    textStrong: '#111827',
    bg: '#f3f5f7',
    surface: '#ffffff',
    border: '#e2e6ea',
    primary: '#0d7d9b',
    onPrimary: '#ffffff',
    danger: '#b3261e',
    success: '#0f7a44',
  },
  font: {
    size: { xs: '0.78rem', sm: '0.85rem', md: '0.9rem', lg: '1.15rem', xl: '1.75rem', '2xl': '2rem' },
    weight: { medium: 500, semibold: 600, bold: 700 },
  },
  space: { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40 },
  radius: { sm: 6, md: 8, lg: 12, pill: 999 },
}

export const darkTokens = {
  color: {
    text: '#9ca3af',
    textStrong: '#e5e7eb',
    bg: '#0f1419',
    surface: '#1a1f26',
    border: '#2a3138',
    primary: '#0891b2',
    onPrimary: '#ffffff',
    danger: '#ef4444',
    success: '#10b981',
  },
  font: lightTokens.font,
  space: lightTokens.space,
  radius: lightTokens.radius,
}

// Вибір теми для коду: тема дашборду приходить пропом або зі селектора менеджера стану.
export function getTokens(theme = 'light') {
  return theme === 'dark' ? darkTokens : lightTokens
}