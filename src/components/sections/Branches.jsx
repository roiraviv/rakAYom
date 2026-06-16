import { BRANCHES } from '../../data/content'
import { SvgIcon } from '../ui/SvgIcon'

export function Branches() {
  return (
    <section id="branches" className="container mx-auto px-6 py-24">
      <h2 className="section-title-line mb-12 text-left text-4xl font-bold text-brand-gold">הסניפים שלנו</h2>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {BRANCHES.map((branch) => (
          <div
            key={branch.name}
            className="gold-border flex flex-col items-center gap-8 bg-black/40 p-8 md:flex-row"
          >
            <div className="flex h-48 w-32 shrink-0 items-center justify-center rounded-lg bg-gray-800">
              <SvgIcon name="location" className="mx-auto h-12 w-12 text-brand-gold" />
            </div>

            <div className="grow text-center md:text-right">
              <h3 className="mb-2 text-3xl font-bold text-brand-gold">{branch.name}</h3>
              <p className="mb-6 text-gray-400">{branch.address}</p>

              <div className="flex flex-wrap justify-center gap-4 md:justify-start">
                <a
                  href={branch.waze}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-brand-gold px-6 py-2 font-bold text-brand-gold transition hover:bg-brand-gold hover:text-black"
                >
                  ניווט ב-Waze
                </a>
                <a
                  href={branch.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-brand-gold px-6 py-2 font-bold text-brand-gold transition hover:bg-brand-gold hover:text-black"
                >
                  מפה
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
