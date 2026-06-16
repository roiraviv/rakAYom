import { useState } from 'react'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      e.target.reset()
    }, 3000)
  }

  return (
    <section id="contact" className="mx-auto max-w-3xl px-md py-24 md:px-lg">
      <div className="border-2 border-outline-variant bg-surface-container p-xl">
        <h2 className="mb-md inline-block border-b-2 border-primary-fixed pb-sm text-headline-lg font-black text-primary">
          צרו קשר
        </h2>
        <p className="mb-lg text-body-md text-on-surface-variant">
          יש לכם שאלה? הזמנה מיוחדת לאירוע? דברו איתנו.
        </p>

        <form className="space-y-md" onSubmit={handleSubmit}>
          <div>
            <label className="sr-only" htmlFor="name">
              שם מלא
            </label>
            <input className="input-field" id="name" name="name" placeholder="שם מלא" type="text" required />
          </div>
          <div>
            <label className="sr-only" htmlFor="phone">
              טלפון
            </label>
            <input className="input-field" id="phone" name="phone" placeholder="מספר טלפון" type="tel" required />
          </div>
          <div>
            <label className="sr-only" htmlFor="message">
              הודעה
            </label>
            <textarea
              className="input-field resize-none"
              id="message"
              name="message"
              placeholder="איך נוכל לעזור?"
              rows={4}
            />
          </div>
          <button
            className="mt-md w-full border-2 border-primary py-sm text-headline-md font-bold uppercase text-primary transition-all duration-300 hover:bg-primary hover:text-espresso-black disabled:cursor-default disabled:bg-primary disabled:text-espresso-black"
            type="submit"
            disabled={submitted}
          >
            {submitted ? 'נשלח בהצלחה!' : 'שלח הודעה'}
          </button>
        </form>
      </div>
    </section>
  )
}
