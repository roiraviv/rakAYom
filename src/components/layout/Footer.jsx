import { SOCIAL_LINKS } from '../../data/content'

export function Footer() {
  return (
    <footer className="border-t border-brand-gold/20 bg-black py-10">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gold">
            <span className="text-xs font-bold text-black">RJ</span>
          </div>
          <span className="text-xl font-bold">רק היום - כל יום</span>
        </div>

        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} כל הזכויות שמורות — רק היום - כל יום. הבוטיק הקולינרי שלך.
        </p>

        <div className="flex gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="text-gray-400 transition hover:text-brand-gold">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
