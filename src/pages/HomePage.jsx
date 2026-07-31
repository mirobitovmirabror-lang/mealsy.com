import ConstructorHero from '../components/ConstructorHero'
import RecipeSection from '../components/RecipeSection'
import Newsletter from '../components/Newsletter'
import { newRecipes, popularRecipes } from '../data/recipes'

export default function HomePage() {
  return (
    <>
      <ConstructorHero />

      <section className="max-w-[1100px] mx-auto px-6 pt-14 pb-2">
        <p className="max-w-3xl text-[15px] leading-relaxed text-ink-700">
          Mealsy собирает рецепты со всего мира и помогает найти то, что можно приготовить прямо
          сейчас — из продуктов, которые уже есть под рукой. Ниже — свежие добавления от наших
          авторов и рецепты, которые чаще всего сохраняют себе другие пользователи.
        </p>
      </section>

      <RecipeSection title="Новые рецепты" recipes={newRecipes} />
      <RecipeSection title="Популярные рецепты" recipes={popularRecipes} showMoreLink="/catalog" />

      <Newsletter />
    </>
  )
}
