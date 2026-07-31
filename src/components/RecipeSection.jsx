import RecipeCard from './RecipeCard'

export default function RecipeSection({ title, recipes, showMoreLink }) {
  return (
    <section className="max-w-[1100px] mx-auto px-6 py-10">
      {title && <h2 className="text-[28px] font-semibold text-ink-900 mb-6">{title}</h2>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {showMoreLink && (
        <div className="mt-8 flex justify-center">
          <a
            href={showMoreLink}
            className="bg-brand-500 hover:bg-brand-600 transition-colors text-white text-[14px] font-medium px-6 py-3 rounded-full"
          >
            Смотреть все рецепты
          </a>
        </div>
      )}
    </section>
  )
}
