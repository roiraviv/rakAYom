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
    <section id="contact" className="bg-dark-marble py-24">
      <div className="container mx-auto px-6">
        <div className="gold-border relative mx-auto max-w-3xl bg-black/60 p-12">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-white">צרו קשר</h2>
            <p className="text-gray-400">יש לכם שאלה? מעוניינים להזמין? השאירו פרטים ונחזור אליכם.</p>
          </div>

          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-2">
                <label className="block text-sm text-gray-400" htmlFor="name">
                  שם מלא
                </label>
                <input className="input-gold" id="name" name="name" type="text" required />
              </div>
              <div className="space-y-2">
                <label className="block text-sm text-gray-400" htmlFor="email">
                  דוא&quot;ל
                </label>
                <input className="input-gold" id="email" name="email" type="email" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm text-gray-400" htmlFor="phone">
                טלפון
              </label>
              <input className="input-gold" id="phone" name="phone" type="tel" required />
            </div>

            <div className="pt-6">
              <button
                className="btn-gold w-full py-4 text-xl font-bold tracking-widest uppercase"
                type="submit"
                disabled={submitted}
              >
                {submitted ? 'נשלח בהצלחה!' : 'שלח הודעה'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
