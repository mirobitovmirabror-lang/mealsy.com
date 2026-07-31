import RecipeSection from '../components/RecipeSection'
import Newsletter from '../components/Newsletter'
import { allRecipes } from '../data/recipes'

export default function CatalogPage() {
  return (
    <>
      <RecipeSection title="Каталог рецептов" recipes={allRecipes} />
      <Newsletter />
    </>
  )
}
