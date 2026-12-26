import { useEffect, useState } from 'react'
import CookbookSelector from '../features/cookbooks/components/CookbookSelector'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import CreateCookbook from '../features/cookbooks/components/CreateCookbook'
import RenameCookbook from '../features/cookbooks/components/RenameCookbook'
import RecipeBook from '../features/recipes/components/RecipeBook'
import { defaultCookbook, loadCookbooks } from '../data/cookbooks'
import type { Cookbook, Recipe } from '../types'
import styles from './App.module.css'

type Page = 'home' | 'cookbook'

function App() {
  const [page, setPage] = useState<Page>('home')
  const [formOpen, setFormOpen] = useState(false)
  const [cookbooks, setCookbooks] = useState<Cookbook[]>(loadCookbooks)
  const [selectedCookbookId, setSelectedCookbookId] = useState(() => cookbooks[0]?.id ?? defaultCookbook.id)
  const [createCookbookOpen, setCreateCookbookOpen] = useState(false)
  const [cookbookNotice, setCookbookNotice] = useState('')
  const [cookbookPendingRename, setCookbookPendingRename] = useState<Cookbook | null>(null)
  const [cookbookPendingDelete, setCookbookPendingDelete] = useState<Cookbook | null>(null)
  const selectedCookbook = cookbooks.find((cookbook) => cookbook.id === selectedCookbookId) ?? cookbooks[0]

  useEffect(() => {
    try {
      window.sessionStorage.setItem('recipe-hub-cookbooks', JSON.stringify(cookbooks))
    } catch {
      setCookbookNotice('Your browser could not save cookbooks for this session.')
    }
  }, [cookbooks])

  function openCookbook() {
    setPage('cookbook')
    setFormOpen(false)
  }

  function createCookbook(name: string, description: string) {
    if (cookbooks.length >= 3) {
      setCookbookNotice('You can create up to 3 cookbooks in this session.')
      return
    }

    if (cookbooks.some((cookbook) => cookbook.name.toLowerCase() === name.toLowerCase())) {
      setCookbookNotice('A cookbook with that name already exists.')
      return
    }

    const newCookbook: Cookbook = {
      id: globalThis.crypto?.randomUUID?.() ?? `cookbook-${Date.now()}`,
      name,
      description,
      recipes: [],
      createdAt: new Date().toISOString(),
    }

    setCookbooks((currentCookbooks) => [...currentCookbooks, newCookbook])
    setSelectedCookbookId(newCookbook.id)
    setCreateCookbookOpen(false)
    setFormOpen(false)
    setCookbookNotice(`“${name}” cookbook created.`)
  }

  function updateCookbookRecipes(recipes: Recipe[]) {
    if (!selectedCookbook) return
    setCookbooks((currentCookbooks) => currentCookbooks.map((cookbook) => (
      cookbook.id === selectedCookbook.id ? { ...cookbook, recipes } : cookbook
    )))
  }

  function deleteCookbook() {
    if (!cookbookPendingDelete) return
    const remainingCookbooks = cookbooks.filter((cookbook) => cookbook.id !== cookbookPendingDelete.id)
    setCookbooks(remainingCookbooks)
    if (selectedCookbookId === cookbookPendingDelete.id) {
      setSelectedCookbookId(remainingCookbooks[0]?.id ?? '')
    }
    setCookbookNotice(`“${cookbookPendingDelete.name}” cookbook deleted.`)
    setCookbookPendingDelete(null)
    setFormOpen(false)
    setCreateCookbookOpen(false)
  }

  function renameCookbook(nextName: string) {
    if (!cookbookPendingRename) return

    const duplicateName = cookbooks.some((cookbook) => (
      cookbook.id !== cookbookPendingRename.id && cookbook.name.toLowerCase() === nextName.toLowerCase()
    ))

    if (duplicateName) {
      setCookbookNotice('A cookbook with that name already exists.')
      setCookbookPendingRename(null)
      return
    }

    setCookbooks((currentCookbooks) => currentCookbooks.map((cookbook) => (
      cookbook.id === cookbookPendingRename.id ? { ...cookbook, name: nextName } : cookbook
    )))
    setCookbookNotice(`Cookbook renamed to “${nextName}”.`)
    setCookbookPendingRename(null)
  }

  return (
    <main className={styles.appShell}>
      <header className={styles.topbar}>
        <button className={styles.brand} type="button" onClick={() => { setPage('home'); setFormOpen(false) }} aria-label="Recipe Hub home">
          <span className={styles.brandMark} aria-hidden="true">r.</span>
          <span>recipe<span className={styles.brandLight}>hub</span></span>
        </button>
        <nav className={styles.mainNav} aria-label="Main navigation">
          <button className={page === 'home' ? styles.navCurrent : ''} type="button" onClick={() => { setPage('home'); setFormOpen(false) }}>Home</button>
          <button className={page === 'cookbook' ? styles.navCurrent : ''} type="button" onClick={openCookbook}>My cookbook</button>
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
            <div className={styles.sunDisc} />
            <div className={styles.artCaption}><span>01</span> MADE, SAVED, SHARED</div>
            <div className={`${styles.ingredient} ${styles.ingredientOne}`}>✳</div>
            <div className={`${styles.ingredient} ${styles.ingredientTwo}`}>✦</div>
            <div className={`${styles.ingredient} ${styles.ingredientThree}`}>●</div>
            <div className={styles.bowlShadow} />
            <div className={styles.bowl}>
              <div className={styles.bowlRim} />
              <div className={styles.bowlFill}>
                <span className={`${styles.leaf} ${styles.leafOne}`} />
                <span className={`${styles.leaf} ${styles.leafTwo}`} />
                <span className={`${styles.leaf} ${styles.leafThree}`} />
                <span className={`${styles.tomato} ${styles.tomatoOne}`} />
                <span className={`${styles.tomato} ${styles.tomatoTwo}`} />
                <span className={`${styles.herb} ${styles.herbOne}`}>✳</span>
                <span className={`${styles.herb} ${styles.herbTwo}`}>✳</span>
              </div>
            </div>
            <div className={styles.artStamp}><span>GOOD<br />THINGS<br /><i>GROW</i></span></div>
            <div className={styles.artNote}>a collection<br />of favorites</div>
          </div>

          <footer className={`welcome-strip ${styles.homeFooter}`}>
            <p><span className="strip-star">✳</span> A fresh start for your favorite things</p>
            <span className="strip-detail">MADE WITH A PINCH OF LOVE</span>
          </footer>
        </section>
      ) : (
        <>
          <CookbookSelector
            cookbooks={cookbooks}
            selectedCookbookId={selectedCookbook?.id ?? ''}
            maxCookbooks={3}
            onSelect={(cookbookId) => {
              setSelectedCookbookId(cookbookId)
              setFormOpen(false)
              setCreateCookbookOpen(false)
              setCookbookNotice('')
            }}
            onCreate={() => { setCookbookNotice(''); setCreateCookbookOpen(true) }}
            onRename={(cookbook) => setCookbookPendingRename(cookbook)}
            onDelete={(cookbook) => setCookbookPendingDelete(cookbook)}
          />
          {cookbookNotice && <p className="success-notice cookbook-notice" role="status">✳ {cookbookNotice}</p>}
          {createCookbookOpen && <CreateCookbook onCreate={createCookbook} onCancel={() => setCreateCookbookOpen(false)} />}
          {selectedCookbook && <RecipeBook
            key={selectedCookbook.id}
            cookbook={selectedCookbook}
            onRecipesChange={updateCookbookRecipes}
            formOpen={formOpen}
            onFormOpenChange={setFormOpen}
          />}
          {cookbookPendingDelete && <ConfirmDialog
            title="Delete this cookbook?"
            message={`“${cookbookPendingDelete.name}” and all ${cookbookPendingDelete.recipes.length} ${cookbookPendingDelete.recipes.length === 1 ? 'recipe' : 'recipes'} in it will be removed for this session.`}
            confirmLabel="Delete cookbook"
            onConfirm={deleteCookbook}
            onCancel={() => setCookbookPendingDelete(null)}
          />}
          {cookbookPendingRename && <RenameCookbook
            cookbook={cookbookPendingRename}
            onRename={renameCookbook}
            onCancel={() => setCookbookPendingRename(null)}
          />}
        </>
      )}
    </main>
  )
}

export default App
