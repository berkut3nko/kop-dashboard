import { useState } from 'react'
import './Counter.css'

function Counter({ title, initialValue = 0 }) {
  const [value, setValue] = useState(initialValue)

  const decrease = () => setValue((current) => current - 1)
  const increase = () => setValue((current) => current + 1)
  const reset = () => setValue(initialValue)

  return (
    <div className="counter">
      <h3 className="counter-title">{title}</h3>
      <div className="counter-controls">
        <button
          type="button"
          className="counter-button"
          aria-label="Зменшити"
          onClick={decrease}
        >
          −
        </button>
        <output className="counter-value" aria-live="polite">
          {value}
        </output>
        <button
          type="button"
          className="counter-button"
          aria-label="Збільшити"
          onClick={increase}
        >
          +
        </button>
        <button
          type="button"
          className="counter-button counter-button--reset"
          aria-label="Скинути"
          onClick={reset}
        >
          Скинути
        </button>
      </div>
    </div>
  )
}

export default Counter
