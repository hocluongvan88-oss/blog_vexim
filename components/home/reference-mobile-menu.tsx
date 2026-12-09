"use client"

import { useState, type MouseEvent, type ReactNode } from "react"

/** The reference menu is a compact disclosure and closes after a destination is selected. */
export function ReferenceMobileMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  function handleClick(event: MouseEvent<HTMLDetailsElement>) {
    const target = event.target
    if (target instanceof HTMLElement && target.closest("a")) setOpen(false)
  }

  return (
    <details className="mobile-menu" open={open} onClick={handleClick}>
      <summary
        className="menu-toggle"
        onClick={(event) => {
          event.preventDefault()
          setOpen((value) => !value)
        }}
      >
        Menu
      </summary>
      {children}
    </details>
  )
}
