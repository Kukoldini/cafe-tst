import type { MenuData } from '@/types/menu'

export const mockMenuData: MenuData = {
  restaurant: {
    id: 1,
    slug: 'test-cafe',
    name: 'Test Cafe',
    description:
      'Уютное кафе с европейской кухней и авторскими блюдами. Мы используем только свежие фермерские продукты и готовим с любовью.',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800'
  },
  categories: [
    { id: 1, name: 'Завтраки', sortOrder: 1 },
    { id: 2, name: 'Салаты', sortOrder: 2 },
    { id: 3, name: 'Горячее', sortOrder: 3 },
    { id: 4, name: 'Напитки', sortOrder: 4 },
    { id: 5, name: 'Десерты', sortOrder: 5 },
    { id: 6, name: 'Закуски', sortOrder: 6 }
  ],
  items: [
    {
      id: 101,
      categoryId: 1,
      name: 'Омлет с сыром',
      description: 'Нежный омлет с зеленью и сыром чеддер',
      fullDescription:
        'Классический французский омлет из трёх яиц с добавлением свежего молока. Внутри — расплавленный сыр чеддер и ароматная зелень.',
      ingredients: 'Яйца, молоко, сыр чеддер, сливочное масло, зелень, соль',
      price: 280,
      weight: '220 г',
      calories: 340,
      image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=400',
      available: true
    },
    {
      id: 102,
      categoryId: 1,
      name: 'Панкейки с мёдом',
      description: 'Пушистые панкейки с кленовым сиропом',
      fullDescription:
        'Традиционные американские панкейки на молоке. Подаются стопкой из 5 штук с натуральным кленовым сиропом и свежими ягодами.',
      ingredients: 'Мука, молоко, яйца, сахар, разрыхлитель, кленовый сироп, ягоды',
      price: 320,
      weight: '300 г',
      calories: 450,
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400',
      available: true
    },
    {
      id: 103,
      categoryId: 1,
      name: 'Английский завтрак',
      description: 'Классический полный завтрак',
      fullDescription:
        'Традиционный английский завтрак: яичница глазунья, бекон, сосиски, фасоль в томатном соусе, шампиньоны, тост и половинка помидора.',
      ingredients: 'Яйца, бекон, сосиски, фасоль, шампиньоны, хлеб, помидор',
      price: 520,
      weight: '450 г',
      calories: 680,
      image: 'https://images.unsplash.com/photo-1533089862017-5614ec45e25a?w=400',
      available: true
    },
    {
      id: 201,
      categoryId: 2,
      name: 'Цезарь с курицей',
      description: 'Классический салат с соусом цезарь',
      fullDescription:
        'Свежие листья романа, хрустящие крутоны, пармезан и нежное куриное филе гриль. Поливаются фирменным соусом цезарь.',
      ingredients: 'Салат романо, куриное филе, пармезан, крутоны, соус цезарь',
      price: 390,
      weight: '280 г',
      calories: 320,
      image: 'https://images.unsplash.com/photo-1550304943-4f24f54dd1d9?w=400',
      available: true
    },
    {
      id: 202,
      categoryId: 2,
      name: 'Греческий салат',
      description: 'Свежие овощи с фетой и оливками',
      fullDescription:
        'Классический греческий салат: спелые томаты, хрустящие огурцы, красный лук, болгарский перец, сыр фета и маслины каламата.',
      ingredients: 'Томаты, огурцы, перец, лук, фета, маслины, оливковое масло, орегано',
      price: 350,
      weight: '250 г',
      calories: 220,
      image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
      available: true
    },
    {
      id: 203,
      categoryId: 2,
      name: 'Салат с тунцом',
      description: 'Лёгкий салат с тунцом и яйцом',
      fullDescription:
        'Свежий микс салата, консервированный тунец, варёное яйцо, черри, огурец. Заправляется лёгким йогуртовым соусом.',
      ingredients: 'Микс салата, тунец, яйцо, черри, огурец, йогуртовый соус',
      price: 420,
      weight: '260 г',
      calories: 280,
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
      available: false
    },
    {
      id: 301,
      categoryId: 3,
      name: 'Стейк Рибай',
      description: 'Сочный стейк из мраморной говядины',
      fullDescription:
        'Премиальный стейк рибай из мраморной говядины зернового откорма. Подаётся с перечным соусом и овощами гриль.',
      ingredients: 'Говядина рибай, соль, перец, розмарин, овощи гриль',
      price: 1890,
      weight: '350 г',
      calories: 520,
      image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400',
      available: true
    },
    {
      id: 302,
      categoryId: 3,
      name: 'Лосось на гриле',
      description: 'Филе лосося с лимоном и травами',
      fullDescription:
        'Свежее филе атлантического лосося, приготовленное на гриле. Подаётся с картофельным пюре и спаржей.',
      ingredients: 'Лосось, лимон, тимьян, картофель, спаржа, сливочное масло',
      price: 1250,
      weight: '300 г',
      calories: 420,
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400',
      available: true
    },
    {
      id: 303,
      categoryId: 3,
      name: 'Паста Карбонара',
      description: 'Классическая итальянская паста',
      fullDescription:
        'Традиционная карбонара с гуанчиале, яичным желтком, пармезаном и чёрным перцем. Без сливок — только классический рецепт.',
      ingredients: 'Спагетти, гуанчиале, яичный желток, пармезан, чёрный перец',
      price: 480,
      weight: '320 г',
      calories: 580,
      image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400',
      available: true
    },
    {
      id: 304,
      categoryId: 3,
      name: 'Бургер с говядиной',
      description: 'Сочный бургер с котлетой из говядины',
      fullDescription:
        'Домашняя булочка бриошь, котлета из мраморной говядины, чеддер, маринованные огурцы, лук, томаты и фирменный соус.',
      ingredients: 'Булка бриошь, говядина, чеддер, огурцы, лук, томаты, соус',
      price: 590,
      weight: '380 г',
      calories: 720,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
      available: true
    },
    {
      id: 401,
      categoryId: 4,
      name: 'Капучино',
      description: 'Классический кофе с молочной пенкой',
      fullDescription:
        'Эспрессо с добавлением вспененного молока. Идеальный баланс кофе и молока для мягкого вкуса.',
      ingredients: 'Эспрессо, молоко',
      price: 180,
      weight: '180 мл',
      calories: 120,
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
      available: true
    },
    {
      id: 402,
      categoryId: 4,
      name: 'Латте',
      description: 'Мягкий кофе с большим количеством молока',
      fullDescription:
        'Эспрессо с большим количеством горячего молока и тонким слоем пенки. Можно добавить сироп на выбор.',
      ingredients: 'Эспрессо, молоко, сироп (опционально)',
      price: 200,
      weight: '250 мл',
      calories: 150,
      image: 'https://images.unsplash.com/photo-1570968992193-96ab71c0072b?w=400',
      available: true
    },
    {
      id: 403,
      categoryId: 4,
      name: 'Свежевыжатый сок',
      description: 'Натуральный сок из свежих фруктов',
      fullDescription:
        'Свежевыжатый сок на выбор: апельсиновый, яблочный, морковный или микс. Без добавления сахара и консервантов.',
      ingredients: 'Свежие фрукты/овощи',
      price: 250,
      weight: '300 мл',
      calories: 140,
      image: 'https://images.unsplash.com/photo-1613478256448-3746c0b1c8c7?w=400',
      available: true
    },
    {
      id: 404,
      categoryId: 4,
      name: 'Лимонад домашний',
      description: 'Освежающий лимонад с мятой',
      fullDescription:
        'Домашний лимонад из свежих лимонов с добавлением мяты и имбиря. Отлично освежает в жаркий день.',
      ingredients: 'Лимон, мята, имбирь, вода, сахар',
      price: 220,
      weight: '400 мл',
      calories: 90,
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400',
      available: true
    },
    {
      id: 501,
      categoryId: 5,
      name: 'Чизкейк Нью-Йорк',
      description: 'Классический сливочный чизкейк',
      fullDescription:
        'Нежный сливочный чизкейк на песочной основе. Приготовлен по традиционному нью-йоркскому рецепту.',
      ingredients: 'Сливочный сыр, печенье, сливки, яйца, сахар, ваниль',
      price: 320,
      weight: '150 г',
      calories: 380,
      image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400',
      available: true
    },
    {
      id: 502,
      categoryId: 5,
      name: 'Тирамису',
      description: 'Итальянский десерт с маскарпоне',
      fullDescription:
        'Классическое тирамису: печенье савоярди, пропитанное эспрессо, и нежный крем маскарпоне. Посыпано какао.',
      ingredients: 'Маскарпоне, савоярди, эспрессо, яйца, сахар, какао',
      price: 350,
      weight: '140 г',
      calories: 420,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
      available: true
    },
    {
      id: 503,
      categoryId: 5,
      name: 'Шоколадный брауни',
      description: 'Тёплый брауни с шариком мороженого',
      fullDescription:
        'Плотный шоколадный брауни из бельгийского шоколада. Подаётся тёплым с шариком ванильного мороженого.',
      ingredients: 'Тёмный шоколад, масло, яйца, сахар, мука, мороженое',
      price: 290,
      weight: '180 г',
      calories: 520,
      image: '',
      available: false
    }
  ]
}

export const fetchMenuData = async (slug: string): Promise<MenuData> => {
  await new Promise(resolve => setTimeout(resolve, 800))

  if (mockMenuData.restaurant.slug !== slug) {
    throw new Error('Menu not found')
  }

  return mockMenuData
}
