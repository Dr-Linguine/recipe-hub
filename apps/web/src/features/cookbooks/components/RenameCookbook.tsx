import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { Cookbook } from '../../../types'
import styles from './RenameCookbook.module.css'

type RenameCookbookProps = {
  cookbook: Cookbook
  onRename: (name: string) => void
  onCancel: () => void
}

export default function RenameCookbook({ cookbook, onRename, onCancel }: RenameCookbookProps) {
  const [name, setName] = useState(cookbook.name)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.select()
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextName = name.trim()

    if (!nextName) {
      setError('Please enter a cookbook name.')
      return
    }

    onRename(nextName)
  }

  return (
    <div className={styles.backdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel() }}>
      <form className={styles.dialog} onSubmit={handleSubmit} role="dialog" aria-modal="true" aria-labelledby="rename-cookbook-title">
        <p className="eyebrow section-eyebrow">COOKBOOK SETTINGS</p>
        <h2 id="rename-cookbook-title">Rename cookbook</h2>
        <label className={styles.field}>
          Cookbook name
          <input
            ref={inputRef}
            value={name}
            onChange={(event) => { setName(event.target.value); setError('') }}
            maxLength={50}
            required
          />
        </label>
        {error && <p className={styles.error} role="alert">{error}</p>}
        <div className={styles.actions}>
          <button className={styles.cancel} type="button" onClick={onCancel}>Cancel</button>
          <button className={styles.save} type="submit">Save name</button>
        </div>
      </form>
    </div>
  )
}
