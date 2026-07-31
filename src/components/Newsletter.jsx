import { useState } from 'react'

export default function Newsletter() {
  const [form, setForm] = useState({ name: '', email: '', consent: false })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.consent) return
    // Wire this up to your mailing-list provider.
    setSubmitted(true)
  }

  return (
    <section className="max-w-[1100px] mx-auto px-6 pb-10">
      <div className="bg-white rounded-xl2 shadow-card overflow-hidden grid md:grid-cols-2 items-center">
        <div className="p-8 md:p-10">
          <h2 className="text-[22px] font-semibold text-ink-900 mb-5">
            Каждую неделю подборка новых рецептов у вас на почте!
          </h2>

          {submitted ? (
            <p className="text-brand-600 text-[14px] font-medium">
              Готово — подтверждение отправлено на {form.email}.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Ваше имя"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-ink-900/10 text-[14px] placeholder:text-ink-500 focus:border-brand-500 outline-none transition-colors"
              />
              <input
                type="email"
                placeholder="Ваш Email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-ink-900/10 text-[14px] placeholder:text-ink-500 focus:border-brand-500 outline-none transition-colors"
              />
              <label className="flex items-start gap-2 text-[13px] text-ink-700">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
                  className="mt-0.5 accent-brand-500"
                />
                Я подтверждаю согласие на{' '}
                <a href="#" className="text-brand-600 underline underline-offset-2">
                  обработку персональных данных
                </a>
              </label>
              <button
                type="submit"
                className="bg-brand-500 hover:bg-brand-600 transition-colors text-white text-[14px] font-medium px-7 py-3 rounded-full"
              >
                Подписаться
              </button>
            </form>
          )}
        </div>

        <div className="h-56 md:h-full">
          <img
            src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=70"
            alt="Паста с томатами и зеленью"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
