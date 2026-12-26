import type { Cookbook } from '../../../types'
import OverflowMenu from '../../../components/ui/OverflowMenu'
import styles from './CookbookSelector.module.css'

type CookbookSelectorProps = {
  cookbooks: Cookbook[]
  selectedCookbookId: string
  maxCookbooks: number
  onSelect: (cookbookId: string) => void
  onCreate: () => void
  onRename: (cookbook: Cookbook) => void
  onDelete: (cookbook: Cookbook) => void
}

export default function CookbookSelector({ cookbooks, selectedCookbookId, maxCookbooks, onSelect, onCreate, onRename, onDelete }: CookbookSelectorProps) {
  const atLimit = cookbooks.length >= maxCookbooks

  return (
    <section className={styles.cookbookPicker} aria-labelledby="cookbook-picker-title">
      <div className={styles.cookbookPickerHeading}>
        <div>
          <p className="eyebrow section-eyebrow">YOUR COLLECTIONS</p>
          <h1 className={styles.cookbookPickerTitle} id="cookbook-picker-title">Choose a cookbook</h1>
        </div>
        <span className={styles.cookbookLimit}>{cookbooks.length} of {maxCookbooks}</span>
      </div>
      <div className={styles.cookbookOptions} role="group" aria-label="Select a cookbook">
        {cookbooks.map((cookbook, index) => (
          <div className={`${styles.cookbookOption} ${selectedCookbookId === cookbook.id ? styles.selected : ''}`} key={cookbook.id}>
            <button
              className={styles.selectCookbook}
              type="button"
              aria-pressed={selectedCookbookId === cookbook.id}
              onClick={() => onSelect(cookbook.id)}
            >
              <span className={`${styles.cookbookOptionIcon} ${index === 1 ? styles.cookbookIcon2 : index === 2 ? styles.cookbookIcon3 : ''}`} aria-hidden="true">{index === 0 ? '✳' : index === 1 ? '✿' : '❋'}</span>
              <span className={styles.cookbookOptionCopy}>
                <strong>{cookbook.name}</strong>
                <span>{cookbook.description || 'A little collection of good things.'}</span>
                <small>{cookbook.recipes.length} {cookbook.recipes.length === 1 ? 'recipe' : 'recipes'}</small>
              </span>
              <span className={styles.cookbookOptionCheck} aria-hidden="true">{selectedCookbookId === cookbook.id ? '✓' : '↗'}</span>
            </button>
            <OverflowMenu
              label={`${cookbook.name} cookbook`}
              updateLabel="Rename cookbook"
              deleteLabel="Delete cookbook"
              placement="centerRight"
              onRename={() => onRename(cookbook)}
              onDelete={() => onDelete(cookbook)}
            />
          </div>
        ))}
        <button className={`${styles.cookbookOption} ${styles.createOption}`} type="button" onClick={onCreate} disabled={atLimit}>
          <span className={styles.cookbookOptionIcon} aria-hidden="true">＋</span>
          <span className={styles.cookbookOptionCopy}>
            <strong>{atLimit ? 'Cookbook limit reached' : 'Create a cookbook'}</strong>
            <span>{atLimit ? `You can create up to ${maxCookbooks} cookbooks.` : 'Start a fresh collection for another kind of favorite.'}</span>
            <small>{atLimit ? 'Maximum reached' : `${maxCookbooks - cookbooks.length} ${maxCookbooks - cookbooks.length === 1 ? 'spot' : 'spots'} available`}</small>
          </span>
          <span className={styles.cookbookOptionCheck} aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  )
}
