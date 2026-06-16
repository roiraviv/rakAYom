import { BRANCHES } from '../../data/content'
import { Icon } from '../ui/Icon'

export function Branches() {
  return (
    <section
      id="branches"
      className="mx-auto max-w-container-max border-b-2 border-outline-variant px-md py-24 md:px-lg"
    >
      <h2 className="mb-xl border-b-2 border-outline pb-sm text-headline-lg font-black uppercase text-primary-fixed">
        הסניפים שלנו
      </h2>

      <div className="grid grid-cols-1 gap-lg lg:grid-cols-2">
        {BRANCHES.map((branch) => (
          <div
            key={branch.name}
            className="flex flex-col gap-md border-2 border-outline-variant bg-surface-container-high p-lg transition-colors hover:border-primary-fixed md:flex-row"
          >
            <div className="flex-1">
              <h3 className="mb-xs text-headline-md font-bold text-primary">{branch.name}</h3>
              <p className="mb-md text-body-lg text-on-surface-variant">{branch.address}</p>

              <div className="mb-lg space-y-sm">
                {branch.hours.map((line) => (
                  <div key={line} className="flex items-center gap-2 text-sm text-on-surface">
                    <Icon name="schedule" className="text-sm text-primary-fixed" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-sm">
                <a
                  href={branch.waze}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1 border-2 border-primary-fixed py-2 text-label-bold font-bold text-primary-fixed transition-colors hover:bg-primary-fixed hover:text-espresso-black"
                >
                  <Icon name="directions_car" className="text-sm" />
                  Waze
                </a>
                <a
                  href={branch.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1 border-2 border-primary py-2 text-label-bold font-bold text-primary transition-colors hover:bg-primary hover:text-espresso-black"
                >
                  <Icon name="map" className="text-sm" />
                  Maps
                </a>
              </div>
            </div>

            <div className="relative h-48 w-full overflow-hidden border border-outline-variant bg-surface md:w-48">
              <img
                alt={`מפת ${branch.name}`}
                className="h-full w-full object-cover opacity-50 grayscale"
                src={branch.mapImage}
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <Icon name="location_on" className="text-4xl text-primary-fixed drop-shadow-md" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
