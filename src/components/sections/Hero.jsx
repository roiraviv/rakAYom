import { HERO_BG } from '../../data/content'
import { SvgIcon } from '../ui/SvgIcon'

export function Hero() {
  return (
    <section className="relative flex min-h-[921px] flex-col items-center justify-center overflow-hidden pt-32 pb-20 text-center">
      <div className="absolute inset-0 z-0 opacity-40">
        <img alt="" className="h-full w-full object-cover" src={HERO_BG} />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="glow-logo mx-auto mb-12 flex h-48 w-48 items-center justify-center rounded-full border-4 border-brand-gold bg-gold-light">
          <div className="text-center text-black">
            <div className="text-4xl leading-none font-black">רק היום</div>
            <div className="text-xs font-bold tracking-widest">כל יום</div>
          </div>
        </div>

        <h1 className="gold-gradient-text mb-6 text-5xl leading-tight font-black md:text-7xl">
          החוויה החושית של רק היום,
          <br />
          עכשיו כל יום.
        </h1>

        <div className="mx-auto mb-10 max-w-2xl border border-brand-gold/30 bg-black/40 p-6 backdrop-blur-sm">
          <p className="text-lg leading-relaxed text-gray-200">
            בואו ליהנות מאיכות, פרימיום ושירות ללא פשרות. שוקולדים בוטיק, ממרחים נדירים, תה
            פרימיום, אלכוהול משובח ועוד.
          </p>
        </div>

        <a
          href="#branches"
          className="btn-gold mx-auto flex items-center justify-center gap-3 rounded-sm px-10 py-4 text-xl font-bold"
        >
          <span>בואו לבקר אותנו בסניפים</span>
          <SvgIcon name="storefront" className="h-6 w-6" />
        </a>
      </div>
    </section>
  )
}
