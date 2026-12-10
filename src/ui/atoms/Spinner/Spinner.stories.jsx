import Spinner from './Spinner.jsx'

const meta = {
  title: 'Дизайн-система/Атоми/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Індикатор завантаження. Контракт props: label (текст під ротацією). ' +
          'Ротація та колірна смуга задані через токени, тому індикатор однаковий у застосунку.',
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
  },
}

export default meta

export function Default() {
  return <Spinner />
}

export function CustomLabel() {
  return <Spinner label="Завантаження даних…" />
}