import { useTheme } from '../theme/useTheme'
import styles from './ThemeSwitcher.module.css'

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type='button'
      role='switch'
      aria-checked={theme === 'dark'}
      className={styles.switch}
      onClick={toggleTheme}>
      <span className={styles.track} aria-hidden='true'>
        <span className={styles.thumb} />
      </span>
      Mørkt tema
    </button>
  )
}