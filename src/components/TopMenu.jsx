import styles from './TopMenu.module.css'

import { NavLink } from 'react-router'

import { useAuth } from '../auth/useAuth'

const linkClass = ({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`

function TopMenu() {
  const { member, isAdmin } = useAuth()
  return (
    <nav className={styles.nav} aria-label='Hovedmenu'>
      <NavLink className={linkClass} to='/' end>
        Forside
      </NavLink>
      <NavLink className={linkClass} to='/books' end>
        Bøger
      </NavLink>
      {member && <NavLink className={linkClass} to='/loans'>Mine lån</NavLink>}
      {isAdmin && <NavLink className={linkClass} to='/books/new'>Tilføj bog</NavLink>}
    </nav>
  )
}

export default TopMenu