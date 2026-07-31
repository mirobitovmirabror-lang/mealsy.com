// Mock content standing in for the real CMS/API data.
// Replace `image` with real photography or a CMS-driven URL in production.

export const newRecipes = [
  {
    id: 'apple-crumble-jar',
    title: 'Яблочная крошка в стакане',
    time: 40,
    likes: 222,
    image:
      'https://images.unsplash.com/photo-1541599468348-e96984315921?auto=format&fit=crop&w=600&q=70',
  },
  {
    id: 'berry-waffles',
    title: 'Вафли с ягодным вареньем',
    time: 40,
    likes: 32,
    image:
      'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=70',
  },
  {
    id: 'coconut-rice-pudding',
    title: 'Кокосовый рисовый пудинг с манговым соусом',
    time: 40,
    likes: 222,
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=70',
  },
  {
    id: 'pumpkin-blueberry-pancakes',
    title: 'Безглютеновые тыквенно-черничные блинчики',
    time: 40,
    likes: 222,
    image:
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=70',
  },
]

export const popularRecipes = [
  {
    id: 'peanut-butter-cookies',
    title: 'Печенье с арахисовым маслом и шоколадной крошкой без муки',
    time: 40,
    likes: 222,
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=70',
  },
  {
    id: 'salted-chocolate-caramel-cookies',
    title: 'Соленое шоколадное печенье с карамелью',
    time: 40,
    likes: 222,
    image:
      'https://images.unsplash.com/photo-1499636136210-2c0d5c2e4e2a?auto=format&fit=crop&w=600&q=70',
  },
  {
    id: 'raspberry-choc-muffins',
    title: 'Малиновые кексы с расплавленным шоколадом',
    time: 40,
    likes: 222,
    image:
      'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=70',
  },
  {
    id: 'lemon-blueberry-pie',
    title: 'Лимонный пирог с черникой',
    time: 40,
    likes: 222,
    image:
      'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=600&q=70',
  },
]

// Full catalog = new + popular, kept as one flat list for the catalog page.
export const allRecipes = [...newRecipes, ...popularRecipes]

export const recipeOfTheWeek = {
  id: 'lemon-blueberry-pie',
  title: 'Лимонный пирог с черникой',
  image:
    'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=400&q=70',
}

// Mega-menu columns shown under "Рецепты" in the header.
export const menuColumns = [
  {
    title: 'ПО ВРЕМЕНИ ПРИЁМА',
    items: ['Завтрак', 'Обед', 'Ужин', 'Закуски'],
    extra: {
      title: 'ПО ДИЕТЕ',
      items: ['С низким содержанием углеводов', 'Вегетарианские блюда', 'Веганские блюда'],
    },
  },
  {
    title: 'КУХНИ МИРА',
    items: [
      'Азиатская кухня',
      'Британская кухня',
      'Китайская кухня',
      'Русская кухня',
      'Французская кухня',
      'Немецкая кухня',
      'Греческая кухня',
      'Индийская кухня',
      'Итальянская кухня',
      'Японская кухня',
      'Мексиканская кухня',
      'Испанская кухня',
      'Турецкая кухня',
    ],
  },
  {
    title: 'ПО ТИПУ БЛЮДА',
    items: ['Мясные блюда', 'Блюда из рыбы', 'Пицца и паста', 'Супы и рагу', 'Салаты', 'Десерты', 'Гарниры'],
  },
  {
    title: 'ПО ТИПУ РЕЦЕПТА',
    items: [
      'Лёгкие рецепты',
      'Быстрые рецепты',
      'Рецепты для детей',
      'Пасхальные рецепты',
      'Рецепты для вечеринок',
      'Рождественские рецепты',
      'Летние рецепты',
      'Рецепты со спаржей',
    ],
  },
  {
    title: 'ВЫПЕЧКА',
    items: ['Хлеб', 'Печенье', 'Торты', 'Бесквитные торты', 'Слоёные торты'],
  },
  {
    title: 'НАПИТКИ',
    items: ['Смузи', 'Соки', 'Лимонады', 'Коктейли', 'Аперетивы', 'Лонг-дринк'],
  },
]

// Ingredients that can be excluded in the recipe constructor.
export const excludableIngredients = [
  { id: 'milk', label: 'МОЛОКО', emoji: '🥛' },
  { id: 'eggs', label: 'ЯЙЦА', emoji: '🥚' },
  { id: 'onion', label: 'ЛУК', emoji: '🧅' },
  { id: 'pork', label: 'СВИНИНА', emoji: '🥩' },
  { id: 'fish', label: 'РЫБА', emoji: '🐟' },
  { id: 'alcohol', label: 'АЛКОГОЛЬ', emoji: '🍷' },
]

export const cookingTimeOptions = [
  { value: 20, label: 'ДО 20 МИНУТ' },
  { value: 30, label: 'ДО 30 МИНУТ' },
  { value: 60, label: 'ДО 60 МИНУТ' },
  { value: 999, label: 'БОЛЕЕ 1 ЧАСА' },
]
