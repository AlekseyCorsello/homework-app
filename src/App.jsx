import { useState } from 'react'
import { createContext } from 'react'
import Switches from './components/Switches'
import Recipe from './components/Recipe'
import './App.css'

const DATA = {
  'ru': {
    'title': 'Рецепт чизкейка',
    'ingredients': [
      'Печенье - 150г',
      'Сыр творожный/сливочный - 400г',
      'Сметана 15-20% - 200г',
      'Сливки 33% - 150мл',
      'Яйцо куриное - 2 штуки',
      'Масло сливочное - 60г',
      'Сахар - 100г',
      'Ванилин - 1 пакетик',
    ],
    'recipe': `Измельчите 150 г печенья, смешайте с 60 г растопленного масла,
     утрамбуйте в форме и запекайте 10 минут при 180°C. Для начинки аккуратно 
     перемешайте (не взбивая) 400 г сыра, 100 г сахара, ванилин, 2 яйца, 200 г 
     сметаны и 150 мл сливок до однородности. Вылейте массу на основу и выпекайте 
     при 130°C около 90 минут (желательно с миской воды на нижнем ярусе духовки). 
     Остудите готовый десерт в духовке, а затем оставьте в холодильнике на 8 часов 
     до полной стабилизации.`,
  },
  'en': {
    'title': 'Cheesecake recipe',
    'ingredients': [
      'Biscuits / Graham crackers - 150g',
      'Cream cheese - 400g',
      'Sour cream (15-20% fat) - 200g',
      'Heavy cream (33% fat) - 150ml',
      'Eggs - 2 pcs',
      'Butter - 60g',
      'Sugar - 100g',
      'Vanillin - 1 sachet',
    ],
    'recipe': `Crush 150g of biscuits, mix with 60g of melted butter, 
    press the mixture into a baking tin, and bake for 10 minutes at 180°C. 
    For the filling, gently stir (do not whisk) 400g of cream cheese, 100g 
    of sugar, vanillin, 2 eggs, 200g of sour cream, and 150ml of heavy cream 
    until smooth. Pour the mixture over the crust and bake at 130°C for about 
    90 minutes (ideally with a bowl of water on the bottom rack). Let the 
    cheesecake cool in the oven, then refrigerate for 8 hours until fully set.`,
  },
}

export const LocaleContext = createContext('ru')
export const ThemeContext = createContext('light')

export default function App() {
  const [lang, setLang] = useState('ru')
  const [theme, setTheme] = useState('light')

  return (
    <ThemeContext.Provider value={{theme, setTheme}}>
      <LocaleContext.Provider value={{lang, setLang}}>
        <div className={`app ${theme == 'dark' ? 'dark' : ''}`}>
          <Switches />
          <Recipe data={DATA} />
        </div>
      </LocaleContext.Provider>
    </ThemeContext.Provider>
  )
}