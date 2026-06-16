import { LOGO, SOCIAL_LINKS } from '../../data/content'

export function Footer() {
  return (
    <footer className="w-full border-t-2 border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto flex w-full max-w-container-max flex-col items-center justify-between gap-md px-lg py-xl md:flex-row">
        <div className="flex items-center gap-2 text-headline-md font-black text-primary-fixed">
          <img alt="לוגו קטן" className="h-8 w-8 rounded-full object-contain grayscale" src={LOGO} />
          <span>רק היום - כל יום</span>
        </div>

        <p className="text-center text-body-md text-on-surface-variant md:text-right">
          © {new Date().getFullYear()} רק היום - כל יום. כל הזכויות שמורות.
        </p>

        <div className="flex gap-md">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-label-sm font-medium uppercase tracking-wider text-on-surface-variant transition-colors hover:text-primary-fixed"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
