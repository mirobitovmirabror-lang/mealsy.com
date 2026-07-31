import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { menuColumns, recipeOfTheWeek } from '../data/recipes'

function LeafLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 26C6 14 14 6 26 6C26 18 18 26 6 26Z" fill="#5fa838" />
      <path d="M6 26C10 20 14 16 22 10" stroke="#f1f9ec" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const wrapperRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-ink-900/5">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="flex items-center justify-between h-20 gap-6">
          <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => setMenuOpen(false)}>
            <LeafLogo />
            <span className="font-display text-2xl font-semibold tracking-tight text-ink-900">
              mealsy
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-[15px] text-ink-700 relative" ref={wrapperRef}>
            <button
              type="button"
              className="flex items-center gap-1 hover:text-brand-600 transition-colors"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
            >
              Рецепты
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                className={`transition-transform ${menuOpen ? 'rotate-180' : ''}`}
              >
                <path d="M1 3L5 7L9 3" stroke="currentColor" strokeWidth="1.4" fill="none" />
              </svg>
            </button>
            <Link to="/catalog" className="hover:text-brand-600 transition-colors">
              Справочник
            </Link>

            {menuOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+20px)] w-[min(90vw,980px)] bg-white shadow-pop border border-ink-900/5 rounded-xl2 p-8 grid grid-cols-6 gap-6 text-left z-50">
                {menuColumns.map((col) => (
                  <div key={col.title}>
                    <h4 className="text-[12px] font-semibold tracking-wide text-ink-900 mb-3">
                      {col.title}
                    </h4>
                    <ul className="space-y-2">
                      {col.items.map((item) => (
                        <li key={item}>
                          <Link
                            to="/catalog"
                            className="text-[13px] text-ink-700 hover:text-brand-600 transition-colors"
                            onClick={() => setMenuOpen(false)}
                          >
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {col.extra && (
                      <div className="mt-5">
                        <h4 className="text-[12px] font-semibold tracking-wide text-ink-900 mb-3">
                          {col.extra.title}
                        </h4>
                        <ul className="space-y-2">
                          {col.extra.items.map((item) => (
                            <li key={item}>
                              <Link
                                to="/catalog"
                                className="text-[13px] text-ink-700 hover:text-brand-600 transition-colors"
                                onClick={() => setMenuOpen(false)}
                              >
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}

                <div>
                  <h4 className="text-[12px] font-semibold tracking-wide text-ink-900 mb-3">
                    РЕЦЕПТ ЭТОЙ НЕДЕЛИ
                  </h4>
                  <Link
                    to={`/recipe/${recipeOfTheWeek.id}`}
                    className="block group"
                    onClick={() => setMenuOpen(false)}
                  >
                    <div className="rounded-xl2 overflow-hidden aspect-square">
                      <img
                        src={recipeOfTheWeek.image}
                        alt={recipeOfTheWeek.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="text-[13px] mt-2 text-ink-700 group-hover:text-brand-600 transition-colors">
                      {recipeOfTheWeek.title}
                    </p>
                  </Link>
                </div>
              </div>
            )}
          </nav>

          <div className="hidden lg:flex items-center flex-1 max-w-[340px]">
            <div className="relative w-full">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500"
                fill="none"
              >
                <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M11.2 11.2L14.5 14.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                placeholder="Поиск рецептов"
                className="w-full pl-9 pr-3 py-2.5 rounded-full border border-ink-900/10 text-[14px] placeholder:text-ink-500 focus:border-brand-500 outline-none transition-colors"
              />
            </div>
          </div>

          <button
            type="button"
            className="shrink-0 bg-brand-500 hover:bg-brand-600 transition-colors text-white text-[14px] font-medium px-5 py-2.5 rounded-full"
          >
            Выйти
          </button>
        </div>
      </div>
    </header>
  )
}
