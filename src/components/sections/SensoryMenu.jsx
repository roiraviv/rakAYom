import { MENU_ITEMS } from '../../data/content'

export function SensoryMenu() {
  return (
    <section id="menu" className="container mx-auto px-6 py-24">
      <div className="mb-12 flex items-end justify-between">
        <h2 className="section-title-line text-4xl font-bold text-brand-gold">תפריט חושי</h2>
        <p className="hidden text-sm text-gray-400 md:block">מגוון רחב של טעמים וניחוחות המיוצרים בעבודת יד</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MENU_ITEMS.map((item) => (
          <div key={item.title} className="menu-card gold-border">
            <img alt={item.alt} className="h-full w-full object-cover" src={item.image} loading="lazy" />
            <div className="menu-card-overlay absolute inset-0 flex items-end p-6">
              <h3 className="text-2xl font-bold">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
