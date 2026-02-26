import { useContext } from "react"
import { LocaleContext, ThemeContext } from "../App"
import styles from './Switches.module.css'

const Switches = () => {
  const {lang, setLang} = useContext(LocaleContext)
  const {theme, setTheme} = useContext(ThemeContext)

  return (
    <div className={styles.container}>
      <button onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}>
        {lang}
      </button>

      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        {theme}
      </button>
    </div>
  )
}

export default Switches;