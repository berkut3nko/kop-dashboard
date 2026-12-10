import './Badge.css'

// Атом Badge: невеликий значок стану (тренд, континент, мітка).
// Варіанти через props tone: neutral, success, danger.
function Badge({ tone = 'neutral', size = 'md', children }) {
  return (
    <span className={`ui-badge ui-badge--${tone} ui-badge--${size}`}>{children}</span>
  )
}

export default Badge