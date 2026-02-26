import { useContext } from "react"
import { LocaleContext, ThemeContext } from "../App"
import styles from './Recipe.module.css';

const Recipe = ({data}) => {
  const {lang} = useContext(LocaleContext)
  const {theme} = useContext(ThemeContext)

  const title = data[lang].title
  const ingres = data[lang].ingredients
  const recipe = data[lang].recipe

  const ingres_list = ingres.map((el, id) => <li key={id}>{el}</li>)

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{title}</h2>
      <ul>{ingres_list}</ul>
      <p>{recipe}</p>
    </div>
  )
}

export default Recipe;