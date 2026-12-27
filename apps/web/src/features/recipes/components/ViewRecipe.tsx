import { useEffect } from 'react'
import type { Recipe } from '../../../types'
import styles from './ViewRecipe.module.css'

type ViewRecipeProps = {
  recipe: Recipe
  onClose: () => void
  onDelete: () => void
  hideDelete?: boolean
  onAdd?: () => void
}

export default function ViewRecipe({ recipe, onClose, onDelete, hideDelete = false, onAdd }: ViewRecipeProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className={styles.backdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <article className={styles.recipeDialog} role="dialog" aria-modal="true" aria-labelledby="view-recipe-title">
        <div className={`${styles.art} ${styles[recipe.art] ?? ''}`} aria-hidden="true">
          <span>{recipe.symbol}</span>
          <button className={styles.close} type="button" aria-label="Close recipe" onClick={onClose}>×</button>
        </div>
        <div className={styles.content}>
          <div className={styles.meta}><span>{recipe.category}</span><span>·</span><span>{recipe.minutes} min</span></div>
          <h2 id="view-recipe-title">{recipe.title}</h2>
          <p className={styles.description}>{recipe.description}</p>
          {recipe.creatorName && <p className={styles.creator}>Shared by {recipe.creatorName}</p>}
          <div className={styles.recipeBody}>
            <section>
              <h3>Ingredients</h3>
              <ul>{recipe.ingredients.map((ingredient, index) => <li key={`${recipe.id}-view-ingredient-${index}`}>{ingredient}</li>)}</ul>
            </section>
            <section>
              <h3>Method</h3>
              <ol>{recipe.method.map((step, index) => <li key={`${recipe.id}-view-step-${index}`}>{step}</li>)}</ol>
            </section>
          </div>
          <div className={styles.footer}>
            {!hideDelete && <button className={styles.deleteButton} type="button" onClick={onDelete}>Delete recipe</button>}
            {onAdd && <button className="add-button" type="button" onClick={onAdd}>Add to cookbook</button>}
            <button className="add-button" type="button" onClick={onClose}>Done</button>
          </div>
        </div>
      </article>
    </div>
  )
}
