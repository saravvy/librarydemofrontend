import { useTheme } from '../theme/useTheme'
import styles from './ThemeImage.module.css'

export default function ThemeImage({ lightSrc, darkSrc, alt }) {
  const { theme } = useTheme()

  return (
    <img
      className={styles.image}
      src={theme === 'dark' ? darkSrc : lightSrc}
      alt={alt}
      width='560'
      height='180'
    />
  )
}