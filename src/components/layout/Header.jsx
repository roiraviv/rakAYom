import { useState } from 'react'
import { NAV_LINKS } from '../../data/content'
import { SvgIcon } from '../ui/SvgIcon'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <nav className="container mx-auto flex items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-gold">
            <span className="text-[10px] font-bold text-black">RJ</span>
          </div>
          <span className="hidden text-lg font-bold sm:inline">רק היום - כל יום</span>
        </a>

        <ul className="hidden gap-6 text-sm font-medium text-gray-300 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-brand-gold">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="text-brand-gold md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'סגור תפריט' : 'פתח תפריט'}
          aria-expanded={open}
        >
          <SvgIcon name={open ? 'close' : 'menu'} className="h-7 w-7" />
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-black/95 md:hidden">
          <ul className="flex flex-col gap-1 px-6 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm font-medium text-gray-300 transition hover:text-brand-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
