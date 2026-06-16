import { STORY_ITEMS } from '../../data/content'
import { SvgIcon } from '../ui/SvgIcon'

export function Story() {
  return (
    <section id="story" className="bg-white/5 py-24 backdrop-blur-sm">
      <div className="container mx-auto px-6 text-center">
        <h2 className="mb-16 text-4xl font-bold text-brand-gold">למה לחכות למשלוח? תריחו ותטעמו!</h2>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {STORY_ITEMS.map((item) => (
            <div key={item.title} className="flex flex-col items-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-brand-gold">
                <SvgIcon name={item.icon} className="h-10 w-10 text-brand-gold" />
              </div>
              <h3 className="mb-4 text-xl font-bold">{item.title}</h3>
              <p className="text-gray-400">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
