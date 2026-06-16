import { useState } from 'react'
import { LOGO, NAV_LINKS } from '../../data/content'
import { Icon } from '../ui/Icon'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b-2 border-primary-fixed bg-surface">
      <div className="mx-auto flex w-full max-w-container-max items-center justify-between px-lg py-md">
        <a href="#" className="flex items-center gap-2 text-headline-md font-black text-primary-fixed">
          <img alt="רק היום - כל יום לוגו" className="h-10 w-10 rounded-full object-contain" src={LOGO} />
          <span>רק היום - כל יום</span>
        </a>

        <div className="hidden gap-lg md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-label-bold font-bold text-on-surface transition-colors duration-200 hover:text-primary-fixed"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="text-primary-fixed md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'סגור תפריט' : 'פתח תפריט'}
          aria-expanded={open}
        >
          <Icon name={open ? 'close' : 'menu'} className="text-3xl" />
        </button>
      </div>

      {open && (
        <div className="border-t-2 border-outline-variant bg-surface-container md:hidden">
          <div className="flex flex-col gap-1 px-lg py-md">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-md py-sm text-label-bold font-bold text-on-surface transition-colors hover:text-primary-fixed"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
