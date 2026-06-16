import { HERO_BG, LOGO } from '../../data/content'
import { Icon } from '../ui/Icon'

export function Hero() {
  return (
    <header className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden border-b-2 border-outline-variant text-center">
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          alt="תבלינים ואגוזים מתעופפים באוויר מעל קערת עץ על רקע כהה"
          className="h-full w-full object-cover"
          src={HERO_BG}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-black via-transparent to-espresso-black" />
      </div>

      <div className="relative z-10 mx-auto mt-xl flex max-w-4xl flex-col items-center gap-lg px-md">
        <img
          alt="לוגו גדול רק היום"
          className="mb-md h-48 w-48 rounded-full border-4 border-market-yellow object-contain shadow-[0_0_30px_rgba(255,225,0,0.3)] md:h-64 md:w-64"
          src={LOGO}
        />
        <h1 className="font-display text-display-lg font-black leading-tight text-primary-fixed drop-shadow-2xl md:text-[80px]">
          הַחֲוָיָה הַחוּשִׁית שֶׁל רַק הַיּוֹם,
          <br />
          עַכְשָׁיו כָּל יוֹם.
        </h1>
        <p className="max-w-2xl border border-outline-variant bg-espresso-black/80 p-4 text-body-lg font-semibold text-on-surface md:text-2xl">
          בית קלייה פרימיום, פיצוחים טריים, שוקולדים בוטיק, תבלינים נדירים, תה פרימיום, אלכוהול
          משובח, ועוד.
        </p>
        <a
          href="#branches"
          className="group mt-lg inline-flex items-center justify-center border-2 border-market-yellow bg-market-yellow px-xl py-md text-headline-md font-bold text-espresso-black transition-all duration-300 hover:bg-espresso-black hover:text-market-yellow"
        >
          <span>בואו לבקר אותנו בסניפים</span>
          <Icon name="storefront" className="mr-sm transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </header>
  )
}
