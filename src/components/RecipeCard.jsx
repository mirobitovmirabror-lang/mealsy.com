import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function RecipeCard({ recipe }) {
  const [saved, setSaved] = useState(false)

  return (
    <div className="group">
      <div className="relative rounded-xl2 overflow-hidden aspect-[4/5] bg-ink-900/5">
        <Link to={`/recipe/${recipe.id}`}>
          <img
            src={recipe.image}
            alt={recipe.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <button
          type="button"
          aria-label={saved ? 'Убрать из сохранённых' : 'Сохранить рецепт'}
          onClick={() => setSaved((v) => !v)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/25 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/40 transition-colors"
        >
          <svg width="14" height="16" viewBox="0 0 14 16" fill={saved ? 'currentColor' : 'none'}>
            <path d="M1 1H13V15L7 11L1 15V1Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="absolute bottom-3 left-3 flex items-center gap-3 text-white text-[13px]">
          <span className="flex items-center gap-1">
            <svg width="14" height="13" viewBox="0 0 14 13" fill="currentColor">
              <path d="M7 12.3S1 8.6 1 4.4C1 2.2 2.7 1 4.4 1c1.1 0 2.1.6 2.6 1.5C7.5 1.6 8.5 1 9.6 1 11.3 1 13 2.2 13 4.4c0 4.2-6 7.9-6 7.9Z" />
            </svg>
            {recipe.likes}
          </span>
          <span className="flex items-center gap-1">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <circle cx="6.5" cy="6.5" r="5.7" stroke="currentColor" strokeWidth="1.2" />
              <path d="M6.5 3.3V6.7L8.7 8.1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            {recipe.time} мин
          </span>
        </div>
      </div>

      <Link to={`/recipe/${recipe.id}`}>
        <h3 className="mt-3 text-[15px] leading-snug text-ink-900 hover:text-brand-600 transition-colors">
          {recipe.title}
        </h3>
      </Link>
    </div>
  )
}
