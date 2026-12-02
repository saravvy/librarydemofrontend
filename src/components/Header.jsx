import styles from './Header.module.css'
import ui from '../styles/UI.module.css'
import { Link } from 'react-router'
import { useAuth } from '../auth/useAuth'
import ThemeSwitcher from './ThemeSwitcher'


function Header() {
  const { member, checking, logout } = useAuth()
  return (
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>React · Library demo</p>
        <h1>Det lille bibliotek</h1>
      </div>
      <div className={styles.actions}>
        <ThemeSwitcher />
        {!checking &&
          (member ? (
            <div className={styles.account}>
              <p>
                Logget ind som <strong>{member.name}</strong>
              </p>
              <button className={ui.secondary} onClick={logout}>
                Log ud
              </button>
            </div>
          ) : (
            <Link to='/login'>Log ind</Link>
          ))}
      </div>
    </header>
  )
}

export default Header