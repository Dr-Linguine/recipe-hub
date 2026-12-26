import { useEffect, useRef, useState } from 'react'
import styles from './OverflowMenu.module.css'

type OverflowMenuProps = {
  label: string
  updateLabel?: string
  deleteLabel?: string
  placement?: 'inline' | 'centerRight'
  onRename?: () => void
  onDelete: () => void
}

export default function OverflowMenu({ label, updateLabel = 'Update', deleteLabel = 'Delete', placement = 'inline', onRename, onDelete }: OverflowMenuProps) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setOpen(false)
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div className={`${styles.menu} ${placement === 'centerRight' ? styles.centerRight : ''}`} ref={menuRef}>
      <button
        className={styles.trigger}
        type="button"
        aria-label={`More actions for ${label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((isOpen) => !isOpen)}
        ref={triggerRef}
      >
        <span className={styles.dotRow} aria-hidden="true"><i /><i /><i /></span>
      </button>
      {open && (
        <div className={styles.popover} role="menu">
          {onRename && (
            <button className={styles.action} type="button" role="menuitem" onClick={() => { setOpen(false); onRename() }}>
              <span aria-hidden="true">✎</span> {updateLabel}
            </button>
          )}
          <button className={`${styles.action} ${styles.deleteAction}`} type="button" role="menuitem" onClick={() => { setOpen(false); onDelete() }}>
            <span aria-hidden="true">⌫</span> {deleteLabel}
          </button>
        </div>
      )}
    </div>
  )
}
