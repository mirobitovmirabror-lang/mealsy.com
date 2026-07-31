import { useMemo, useState } from 'react'
import { cookingTimeOptions, excludableIngredients } from '../data/recipes'

const MAX_INGREDIENTS = 7

export default function ConstructorHero() {
  const [ingredients, setIngredients] = useState([])
  const [draft, setDraft] = useState('')
  const [timeIndex, setTimeIndex] = useState(1) // default "до 30 минут", matches design
  const [extraCount, setExtraCount] = useState(null)
  const [excluded, setExcluded] = useState(new Set())

  const canAddMore = ingredients.length < MAX_INGREDIENTS
  const fillPercent = useMemo(
    () => (timeIndex / (cookingTimeOptions.length - 1)) * 100,
    [timeIndex],
  )

  function addIngredient() {
    const value = draft.trim()
    if (!value || !canAddMore) return
    if (ingredients.some((i) => i.toLowerCase() === value.toLowerCase())) {
      setDraft('')
      return
    }
    setIngredients((prev) => [...prev, value])
    setDraft('')
  }

  function removeIngredient(name) {
    setIngredients((prev) => prev.filter((i) => i !== name))
  }

  function toggleExcluded(id) {
    setExcluded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function clearAll() {
    setIngredients([])
    setDraft('')
    setTimeIndex(1)
    setExtraCount(null)
    setExcluded(new Set())
  }

  function handleApply() {
    // Wire this up to your search/filter API.
    console.log('Constructor query:', {
      ingredients,
      maxTimeMinutes: cookingTimeOptions[timeIndex].value,
      extraIngredientsAllowed: extraCount,
      excluded: Array.from(excluded),
    })
  }

  return (
    <section className="max-w-[1100px] mx-auto px-6 pt-10">
      <div className="bg-white rounded-xl2 shadow-card p-8 md:p-10">
        <h1 className="text-[32px] md:text-[36px] font-semibold text-ink-900">
          Конструктор рецептов
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink-700">
          Выберите продукты, которые есть в вашем холодильнике. «Конструктор рецептов» подберёт
          рецепты на основе ваших ингредиентов. Максимальное количество продуктов {MAX_INGREDIENTS}.
        </p>

        <div className="mt-8 grid md:grid-cols-2 gap-10">
          {/* Left column */}
          <div>
            <h3 className="text-[14px] font-semibold text-ink-900 mb-3">
              Введите имеющиеся продукты:
            </h3>

            <div className="flex flex-wrap items-center gap-2 border border-brand-500/40 rounded-xl px-3 py-2 min-h-[52px] focus-within:border-brand-500 transition-colors">
              {ingredients.map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-1.5 bg-brand-50 text-brand-700 text-[13px] px-3 py-1.5 rounded-full"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => removeIngredient(item)}
                    aria-label={`Удалить ${item}`}
                    className="text-brand-600 hover:text-brand-800"
                  >
                    ×
                  </button>
                </span>
              ))}

              {canAddMore && (
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      addIngredient()
                    }
                  }}
                  placeholder={ingredients.length === 0 ? '+ Ингредиент' : 'Добавить ещё...'}
                  className="flex-1 min-w-[120px] outline-none text-[14px] placeholder:text-ink-500 py-1"
                />
              )}
            </div>
            <p className="mt-2 text-[12px] text-ink-500">
              {ingredients.length}/{MAX_INGREDIENTS} продуктов добавлено
            </p>

            <div className="mt-8">
              <h3 className="text-[14px] font-semibold text-ink-900 mb-1 flex items-center gap-2">
                Включить в рецепт дополнительные ингредиенты?
                <span
                  className="w-4 h-4 rounded-full bg-brand-500 text-white text-[11px] flex items-center justify-center"
                  title="Специи, соусы, сиропы и зелень не считаются основными ингредиентами"
                >
                  ?
                </span>
              </h3>
              <div className="flex items-center gap-3 mt-3">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setExtraCount((v) => (v === n ? null : n))}
                    className={`w-10 h-10 rounded-full border text-[14px] font-medium transition-colors ${
                      extraCount === n
                        ? 'bg-brand-500 border-brand-500 text-white'
                        : 'border-ink-900/15 text-ink-700 hover:border-brand-500'
                    }`}
                    aria-pressed={extraCount === n}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[12px] text-red-500 max-w-[280px] leading-snug">
                ! Специи, соусы, сиропы и зелень не являются основными ингредиентами
              </p>
            </div>
          </div>

          {/* Right column */}
          <div>
            <h3 className="text-[14px] font-semibold text-ink-900 mb-4">Время приготовления:</h3>
            <input
              type="range"
              min={0}
              max={cookingTimeOptions.length - 1}
              step={1}
              value={timeIndex}
              onChange={(e) => setTimeIndex(Number(e.target.value))}
              className="brand-range w-full"
              style={{ '--fill': `${fillPercent}%` }}
              aria-label="Время приготовления"
            />
            <div className="flex justify-between mt-2 text-[11px] text-ink-500 font-medium tracking-wide">
              {cookingTimeOptions.map((opt, idx) => (
                <span
                  key={opt.value}
                  className={`text-center ${idx === timeIndex ? 'text-brand-600' : ''}`}
                  style={{ width: `${100 / cookingTimeOptions.length}%` }}
                >
                  {opt.label}
                </span>
              ))}
            </div>

            <h3 className="text-[14px] font-semibold text-ink-900 mt-8 mb-4">Исключить из рецепта:</h3>
            <div className="flex flex-wrap gap-5">
              {excludableIngredients.map((ing) => {
                const isExcluded = excluded.has(ing.id)
                return (
                  <button
                    key={ing.id}
                    type="button"
                    onClick={() => toggleExcluded(ing.id)}
                    aria-pressed={isExcluded}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <span
                      className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl transition-all ${
                        isExcluded
                          ? 'bg-red-50 ring-2 ring-red-400 grayscale opacity-60'
                          : 'bg-brand-50 group-hover:ring-2 group-hover:ring-brand-400'
                      }`}
                    >
                      {ing.emoji}
                    </span>
                    <span
                      className={`text-[11px] font-medium tracking-wide ${
                        isExcluded ? 'text-red-500 line-through' : 'text-ink-700'
                      }`}
                    >
                      {ing.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleApply}
            className="bg-brand-500 hover:bg-brand-600 transition-colors text-white text-[14px] font-medium px-7 py-3 rounded-full"
          >
            Применить
          </button>
          <button
            type="button"
            onClick={clearAll}
            className="border border-ink-900/15 hover:border-ink-900/30 transition-colors text-ink-700 text-[14px] font-medium px-7 py-3 rounded-full"
          >
            Очистить всё
          </button>
        </div>
      </div>
    </section>
  )
}
