import { useParams, Link } from 'react-router-dom'
import { allRecipes } from '../data/recipes'

export default function RecipePage() {
  const { id } = useParams()
  const recipe = allRecipes.find((r) => r.id === id)

  if (!recipe) {
    return (
      <section className="max-w-[1100px] mx-auto px-6 py-16 text-center">
        <h1 className="text-2xl font-semibold text-ink-900 mb-3">Рецепт не найден</h1>
        <p className="text-ink-700 mb-6">Возможно, он был удалён или ссылка устарела.</p>
        <Link to="/catalog" className="text-brand-600 underline underline-offset-2">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  return (
    <section className="max-w-[800px] mx-auto px-6 py-12">
      <Link to="/catalog" className="text-[13px] text-ink-500 hover:text-brand-600">
        ← Каталог рецептов
      </Link>
      <h1 className="text-[32px] font-semibold text-ink-900 mt-4 mb-6">{recipe.title}</h1>
      <div className="rounded-xl2 overflow-hidden mb-6">
        <img src={recipe.image} alt={recipe.title} className="w-full h-80 object-cover" />
      </div>
      <div className="flex items-center gap-4 text-[14px] text-ink-700">
        <span>❤ {recipe.likes}</span>
        <span>⏱ {recipe.time} мин</span>
      </div>
      <p className="mt-6 text-ink-700 leading-relaxed">
        Полное описание шагов приготовления для «{recipe.title}» появится здесь — подключите
        реальные данные рецепта из вашей CMS или API.
      </p>
    </section>
  )
}
