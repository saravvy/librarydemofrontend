import ThemeImage from '../components/ThemeImage'
import logoLight from '../assets/ek-library-light.svg'
import logoDark from '../assets/ek-library-dark.svg'
import ui from '../styles/UI.module.css'
import { Link } from 'react-router'

export default function HomePage() {
  return (
    <section className={ui.panel}>
      <ThemeImage lightSrc={logoLight} darkSrc={logoDark} alt="EK Library" />
      <h2>Velkommen til det lille bibliotek</h2>
      <p>Find din næste bog, eller få overblik over dine lån.</p>
      <Link to='/books'>Se bøgerne</Link>
    </section>
  )
}