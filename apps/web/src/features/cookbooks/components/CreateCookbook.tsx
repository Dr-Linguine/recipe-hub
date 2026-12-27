import { useState, type FormEvent } from 'react'
import styles from './CreateCookbook.module.css'

type CreateCookbookProps = {
  onCreate: (name: string, description: string) => void
  onCancel: () => void
}

export default function CreateCookbook({ onCreate, onCancel }: CreateCookbookProps) {
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name')).trim()
    const description = String(formData.get('description')).trim()

    if (!name) {
      setError('Please enter a name for this cookbook.')
      return
    }

    onCreate(name, description)
  }

  return (
    <form className={`recipe-form ${styles.createCookbookForm}`} onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow section-eyebrow">A NEW COLLECTION</p>
          <h2>Create a cookbook</h2>
        </div>
        <button className="close-button" type="button" aria-label="Cancel creating cookbook" onClick={onCancel}>×</button>
      </div>
      <div className="form-grid">
        <label className="field field-wide">
          Cookbook name
          <input name="name" placeholder="Weeknight favorites" required maxLength={50} autoFocus />
        </label>
        <label className="field field-wide">
          What will you collect here? <span>Optional</span>
          <textarea name="description" placeholder="Quick dinners, family recipes, sweet treats..." rows={3} maxLength={140} />
        </label>
      </div>
      {error && <p className={styles.formError} role="alert">{error}</p>}
      <div className="form-actions">
        <p>This cookbook is saved to your recipe collection.</p>
        <div className={styles.formButtonGroup}>
          <button className={styles.cancelButton} type="button" onClick={onCancel}>Cancel</button>
          <button className="add-button" type="submit">Create cookbook <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </form>
  )
}
