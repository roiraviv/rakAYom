import { MENU_ITEMS } from '../../data/content'

export function SensoryMenu() {
  return (
    <section
      id="menu"
      className="mx-auto max-w-container-max border-b-2 border-outline-variant px-md py-24 md:px-lg"
    >
      <div className="mb-xl flex flex-col items-end justify-between border-b-2 border-outline pb-sm md:flex-row">
        <h2 className="text-headline-lg font-black uppercase text-primary-fixed">תפריט חושי</h2>
        <p className="mt-sm max-w-md text-body-md text-on-surface-variant md:mt-0">
          מבחר מוקפד של מוצרי פרימיום, נבחרים בקפידה לאיכות בלתי מתפשרת.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-lg md:grid-cols-2 lg:grid-cols-3">
        {MENU_ITEMS.map((item) => (
          <article
            key={item.title}
            className="group relative aspect-square overflow-hidden border-2 border-outline-variant bg-surface-container-high transition-colors hover:border-primary-fixed md:aspect-[4/3]"
          >
            <img
              alt={item.alt}
              className="h-full w-full object-cover opacity-70 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
              src={item.image}
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-espresso-black to-transparent p-lg">
              <h3 className="text-headline-md font-bold text-primary drop-shadow-md transition-colors group-hover:text-primary-fixed">
                {item.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
