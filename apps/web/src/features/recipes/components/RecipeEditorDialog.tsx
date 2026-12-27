import { useEffect, type FormEvent } from 'react'
import type { Recipe } from '../../../types'
import styles from './RecipeEditorDialog.module.css'

type RecipeEditorDialogProps = {
  recipe: Recipe | null
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onClose: () => void
  saving?: boolean
}

export default function RecipeEditorDialog({ recipe, onSubmit, onClose, saving = false }: RecipeEditorDialogProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className={styles.backdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <form className={styles.dialog} onSubmit={onSubmit} role="dialog" aria-modal="true" aria-labelledby="recipe-editor-title">
        <div className={styles.heading}>
          <div>
            <p className="eyebrow section-eyebrow">{recipe ? 'UPDATE THIS PAGE' : 'A NEW PAGE IN YOUR COOKBOOK'}</p>
            <h2 id="recipe-editor-title">{recipe ? 'Edit recipe' : 'Add a recipe'}</h2>
          </div>
          <button className={styles.close} type="button" aria-label="Close recipe form" onClick={onClose}>×</button>
        </div>

        <div className={styles.formGrid}>
          <label className={`${styles.field} ${styles.fieldWide}`}>Recipe name<input name="title" defaultValue={recipe?.title ?? ''} placeholder="Grandma’s apple cake" required maxLength={80} /></label>
          <label className={styles.field}>Category<select name="category" defaultValue={recipe?.category ?? 'Dinner'}><option>Breakfast</option><option>Lunch</option><option>Dinner</option><option>Dessert</option></select></label>
          <label className={styles.field}>Prep time (minutes)<input name="minutes" type="number" min="1" max="1440" defaultValue={recipe?.minutes ?? ''} placeholder="30" required /></label>
          <label className={`${styles.field} ${styles.fieldWide}`}>A little about it<textarea name="description" defaultValue={recipe?.description ?? ''} placeholder="What makes this one special?" rows={2} required maxLength={180} /></label>
          <label className={styles.field}>Ingredients <span>One per line</span><textarea name="ingredients" defaultValue={recipe?.ingredients.join('\n') ?? ''} placeholder={'2 cups flour\n1 ripe banana'} rows={5} required /></label>
          <label className={styles.field}>Method <span>One step per line</span><textarea name="method" defaultValue={recipe?.method.join('\n') ?? ''} placeholder={'Preheat the oven.\nMix everything together.'} rows={5} required /></label>
        </div>

        <div className={styles.actions}>
          <p>{recipe ? 'Changes will update this recipe.' : 'Saved to this cookbook for this browser session.'}</p>
          <button className="add-button" type="submit" disabled={saving}>{saving ? 'Saving…' : recipe ? 'Save changes' : 'Save recipe'} <span aria-hidden="true">↗</span></button>
        </div>
      </form>
    </div>
  )
}
