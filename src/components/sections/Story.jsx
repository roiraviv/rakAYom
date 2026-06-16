import { STORY_ITEMS } from '../../data/content'
import { Icon } from '../ui/Icon'

export function Story() {
  return (
    <section id="story" className="border-b-2 border-outline-variant bg-surface-container-low py-24">
      <div className="mx-auto max-w-container-max px-md text-center md:px-lg">
        <h2 className="mb-xl text-headline-lg font-black uppercase text-primary-fixed md:text-[56px]">
          למה לחכות למשלוח? תריחו ותטעמו!
        </h2>

        <div className="mt-xl grid grid-cols-1 gap-xl md:grid-cols-3">
          {STORY_ITEMS.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col items-center border-2 border-outline-variant bg-espresso-black p-lg transition-colors hover:border-primary-fixed"
            >
              <div className="mb-md flex h-24 w-24 items-center justify-center rounded-full border-2 border-outline-variant bg-surface-container-high transition-colors group-hover:bg-primary-fixed group-hover:text-espresso-black">
                <Icon name={item.icon} className="text-4xl" />
              </div>
              <h3 className="mb-sm text-headline-md font-bold text-primary">{item.title}</h3>
              <p className="text-body-md text-on-surface-variant">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
