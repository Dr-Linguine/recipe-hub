import { useState } from 'react'
import CookbookLibrary from '../features/cookbooks/CookbookLibrary'
import RecipeStore from '../features/recipes/components/RecipeStore'
import styles from './App.module.css'

type Page = 'home' | 'cookbook' | 'store'

function App() {
  const [page, setPage] = useState<Page>('home')

  function openCookbook() {
    setPage('cookbook')
  }

  return (
    <main className={styles.appShell}>
      <header className={styles.topbar}>
        <button className={styles.brand} type="button" onClick={() => setPage('home')} aria-label="Recipe Hub home">
          <span className={styles.brandMark} aria-hidden="true">r.</span>
          <span>recipe<span className={styles.brandLight}>hub</span></span>
        </button>
        <nav className={styles.mainNav} aria-label="Main navigation">
          <button className={page === 'home' ? styles.navCurrent : ''} type="button" onClick={() => setPage('home')}>Home</button>
          <button className={page === 'cookbook' ? styles.navCurrent : ''} type="button" onClick={openCookbook}>My cookbook</button>
          <button className={page === 'store' ? styles.navCurrent : ''} type="button" onClick={() => setPage('store')}>Recipe Store</button>
        </nav>
      </header>

      {page === 'home' ? (
        <section className={styles.welcome} id="home" aria-labelledby="welcome-title">
          <div className={styles.welcomeCopy}>
            <p className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL COOKBOOK</p>
            <h1 id="welcome-title">A place for<br />your <em>keep-for-later</em><br />kind of recipes.</h1>
            <p className={styles.welcomeDescription}>All the dishes you love, collected in one cozy corner of the internet. Add a recipe, make it yours, and come back hungry.</p>
            <button className={styles.primaryLink} type="button" onClick={openCookbook}>Wander through your recipes <span aria-hidden="true">↓</span></button>
            <div className={styles.welcomeFootnote}><span className={styles.footnoteLine} /> A little archive of good things</div>
          </div>

          <div className={styles.welcomeArt} aria-label="Illustration of a bowl of fresh ingredients" role="img">
            <svg className={styles.lemon} viewBox="0 0 240 160" aria-hidden="true">
              <defs>
                <linearGradient id="lemon-peel" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff39a" />
                  <stop offset=".48" stopColor="#ffdc51" />
                  <stop offset="1" stopColor="#efb82f" />
                </linearGradient>
              </defs>
              <path className={styles.lemonBody} d="M18 82C38 73 47 50 89 38c43-13 91 1 133 44-42 43-90 57-133 44-42-12-51-35-71-44Z" />
              <path className={styles.lemonHighlight} d="M53 72c24-22 60-33 94-30" />
              <path className={styles.lemonSpeckle} d="M69 92h.1m17 17h.1m22-13h.1m29 19h.1m25-21h.1m17 12h.1m-83-56h.1m39 1h.1" />
            </svg>
            <div className={styles.artCaption}><span>01</span> MADE, SAVED, SHARED</div>
            <div className={`${styles.ingredient} ${styles.ingredientOne}`}>✳</div>
            <div className={`${styles.ingredient} ${styles.ingredientTwo}`}>✦</div>
            <div className={`${styles.ingredient} ${styles.ingredientThree}`}>●</div>
            <div className={styles.bowlShadow} />
            <div className={styles.bowl}>
              <div className={styles.bowlRimBack} />
              <div className={styles.bowlFill}>
                <span className={`${styles.leaf} ${styles.leafOne}`} />
                <span className={`${styles.leaf} ${styles.leafTwo}`} />
                <span className={`${styles.leaf} ${styles.leafThree}`} />
                <span className={`${styles.tomato} ${styles.tomatoOne}`} />
                <span className={`${styles.tomato} ${styles.tomatoTwo}`} />
                <span className={`${styles.herb} ${styles.herbOne}`}>✳</span>
                <span className={`${styles.herb} ${styles.herbTwo}`}>✳</span>
              </div>
              <div className={styles.bowlRimFront} />
            </div>
            <div className={styles.artStamp}><span>TASTY<br />FOOD<br /><i>RECIPES</i></span></div>
            <div className={styles.artNote}>a collection<br />of favorites</div>
          </div>

          <footer className={`welcome-strip ${styles.homeFooter}`}>
            <p><span className="strip-star">✳</span> A fresh start for your favorite things</p>
            <span className="strip-detail">MADE WITH A PINCH OF LOVE</span>
          </footer>
        </section>
      ) : page === 'cookbook' ? (
        <CookbookLibrary />
      ) : (
        <RecipeStore />
      )}
    </main>
  )
}

export default App
