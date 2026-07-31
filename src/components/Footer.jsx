import { useState } from 'react'
import { Link } from 'react-router-dom'

function LeafLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 26C6 14 14 6 26 6C26 18 18 26 6 26Z" fill="#5fa838" />
      <path d="M6 26C10 20 14 16 22 10" stroke="#f1f9ec" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email) return
    setSent(true)
    setEmail('')
  }

  return (
    <footer className="bg-brand-100/60 mt-10">
      <div className="max-w-[1100px] mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <LeafLogo />
            <span className="font-display text-xl font-semibold text-ink-900">mealsy</span>
          </Link>
        </div>

        <div>
          <h4 className="text-[14px] font-semibold text-ink-900 mb-3">Присоединяйтесь</h4>
          <p className="text-[13px] text-ink-700 mb-3">Наши социальные сети:</p>
          <div className="flex gap-2 mb-4">
            <a
              href="#"
              aria-label="Telegram"
              className="w-7 h-7 rounded-full bg-brand-500 text-white flex items-center justify-center hover:bg-brand-600 transition-colors"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.9 3.6 2.6 11.2c-1 .4-1 1.3.1 1.6l4.9 1.5 1.9 6c.2.6 1 .8 1.5.4l2.7-2.3 4.9 3.6c.7.5 1.6.1 1.8-.7l3.4-16.1c.2-1-.7-1.9-1.9-1.6Z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-7 h-7 rounded-full bg-brand-500 text-white flex items-center justify-center hover:bg-brand-600 transition-colors"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>

          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <label className="text-[13px] text-ink-700">Подпишитесь на рассылку:</label>
            <input
              type="email"
              placeholder="Ваш Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-3 py-2 rounded-lg border border-ink-900/10 text-[13px] outline-none focus:border-brand-500 bg-white"
            />
            <button
              type="submit"
              className="bg-brand-500 hover:bg-brand-600 transition-colors text-white text-[13px] font-medium px-4 py-2 rounded-full w-fit"
            >
              {sent ? 'Спасибо!' : 'Подписаться'}
            </button>
          </form>
        </div>

        <div>
          <h4 className="text-[14px] font-semibold text-ink-900 mb-3">Находите</h4>
          <ul className="space-y-2 text-[13px] text-ink-700">
            <li>
              <Link to="/" className="hover:text-brand-600 transition-colors">
                Главная
              </Link>
            </li>
            <li>
              <Link to="/catalog" className="hover:text-brand-600 transition-colors">
                Рецепты
              </Link>
            </li>
            <li>
              <Link to="/catalog" className="hover:text-brand-600 transition-colors">
                Справочник
              </Link>
            </li>
            <li>
              <Link to="/profile" className="hover:text-brand-600 transition-colors">
                Мой профиль
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[14px] font-semibold text-ink-900 mb-3">Обратная связь</h4>
          <p className="text-[13px] text-ink-700 mb-2">
            Помогите нам стать лучше! Оставьте свои пожелания по улучшению сервиса. Мы стараемся для вас!
          </p>
          <a href="#" className="text-[13px] text-brand-600 underline underline-offset-2">
            Написать нам
          </a>
        </div>
      </div>

      <div className="border-t border-ink-900/5 py-4 text-center text-[12px] text-ink-500">
        © {new Date().getFullYear()} mealsy. Все права защищены.
      </div>
    </footer>
  )
}
