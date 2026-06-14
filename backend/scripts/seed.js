import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Recipe from '../models/Recipe.js';

dotenv.config();

const recipes = [
  {
    title: 'Mediterranean Chickpea Salad',
    description: 'A refreshing, protein-packed salad tossed in a lemon-olive oil dressing.',
    servings: 2,
    prepTime: 5,
    cookTime: 12,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '1 can (400 g) chickpeas, drained & rinsed',
      '1 small cucumber, diced',
      '1 cup cherry tomatoes, halved',
      '1/2 red bell pepper, sliced',
      '1/4 red onion, finely chopped',
      '2 Tbsp fresh parsley, chopped',
      '2 Tbsp extra-virgin olive oil',
      '1 Tbsp fresh lemon juice',
      'Sea salt & black pepper to taste',
    ],
    instructions: [
      'In a large bowl, combine chickpeas, cucumber, tomatoes, bell pepper, red onion and parsley.',
      'Drizzle with olive oil and lemon juice.',
      'Season with salt and pepper; toss to coat.',
      'Serve immediately or chill up to 2 days.',
    ],
  },
  {
    title: 'Avocado & Tomato Wholegrain Toast',
    description: 'Creamy avocado spread over toasted wholegrain bread, topped with juicy tomatoes.',
    servings: 1,
    prepTime: 5,
    cookTime: 5,
    image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '2 slices wholegrain bread',
      '1 ripe avocado',
      '1 medium tomato, sliced',
      '1 Tbsp extra-virgin olive oil',
      'Juice of 1/2 lemon',
      'Sea salt & black pepper to taste',
      'Red pepper flakes (optional)',
    ],
    instructions: [
      'Toast the wholegrain bread until golden and crisp.',
      'Halve the avocado, remove the pit, and scoop the flesh into a bowl. Mash with a fork.',
      'Stir in lemon juice, salt, and pepper.',
      'Spread the avocado mixture onto the toast.',
      'Top with tomato slices, drizzle with olive oil, and sprinkle red pepper flakes if desired.',
    ],
  },
  {
    title: 'One-Pan Lemon Garlic Salmon with Asparagus',
    description: 'A 15-minute weeknight dinner of flaky salmon and tender asparagus.',
    servings: 2,
    prepTime: 5,
    cookTime: 12,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '2 salmon fillets (about 150 g each)',
      '1 bunch asparagus, trimmed',
      '2 cloves garlic, minced',
      '2 Tbsp olive oil',
      'Juice of 1 lemon',
      '1 tsp dried dill',
      'Sea salt & black pepper to taste',
    ],
    instructions: [
      'Preheat oven to 200°C (400°F). Line a baking sheet with parchment paper.',
      'Place salmon fillets and asparagus on the baking sheet.',
      'In a small bowl, mix olive oil, minced garlic, lemon juice, dill, salt, and pepper.',
      'Drizzle the mixture over salmon and asparagus.',
      'Bake for 12 minutes, or until salmon flakes easily with a fork.',
      'Serve immediately with extra lemon wedges.',
    ],
  },
  {
    title: 'Quinoa Veggie Power Bowl',
    description: 'A balanced bowl of fluffy quinoa, roasted veggies and healthy fats.',
    servings: 2,
    prepTime: 10,
    cookTime: 15,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '1 cup quinoa, rinsed',
      '2 cups water',
      '1 sweet potato, cubed',
      '1 red bell pepper, sliced',
      '1 cup broccoli florets',
      '2 Tbsp olive oil',
      '1 avocado, sliced',
      'Juice of 1 lemon',
      'Sea salt & black pepper to taste',
    ],
    instructions: [
      'Cook quinoa in water according to package directions (about 15 minutes). Fluff with a fork.',
      'Toss sweet potato, bell pepper, and broccoli with olive oil, salt, and pepper.',
      'Roast at 200°C (400°F) for 15 minutes until tender.',
      'Divide quinoa between bowls and top with roasted vegetables.',
      'Add sliced avocado, drizzle with lemon juice, and serve.',
    ],
  },
  {
    title: 'Sweet Potato Black Bean Tacos',
    description: 'Smoky roasted sweet potatoes and black beans tucked into warm tortillas.',
    servings: 3,
    prepTime: 10,
    cookTime: 15,
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '2 medium sweet potatoes, cubed',
      '1 can (400 g) black beans, drained & rinsed',
      '1 tsp smoked paprika',
      '1 tsp cumin',
      '6 small corn tortillas',
      '2 Tbsp olive oil',
      '1 avocado, sliced',
      'Fresh cilantro',
      'Sea salt to taste',
    ],
    instructions: [
      'Toss sweet potato cubes with olive oil, smoked paprika, cumin, and salt.',
      'Roast at 200°C (400°F) for 15 minutes until golden and tender.',
      'Warm black beans in a small saucepan over medium heat.',
      'Warm tortillas in a dry pan or directly over a gas flame.',
      'Assemble tacos: fill tortillas with roasted sweet potato and black beans.',
      'Top with avocado slices and fresh cilantro.',
    ],
  },
  {
    title: 'Greek Yogurt Berry Parfait',
    description: 'Layers of creamy yogurt, fresh berries and crunchy oats for a high-protein snack.',
    servings: 1,
    prepTime: 5,
    cookTime: 0,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '1 cup Greek yogurt',
      '1/2 cup mixed berries (strawberries, blueberries, raspberries)',
      '1/4 cup granola or rolled oats',
      '1 tsp honey or maple syrup',
    ],
    instructions: [
      'Layer half the yogurt in a glass or bowl.',
      'Add half the berries and half the granola.',
      'Repeat with remaining yogurt, berries, and granola.',
      'Drizzle with honey or maple syrup and serve immediately.',
    ],
  },
  {
    title: 'Lentil & Spinach Soup',
    description: 'A hearty 30-minute soup rich in plant protein and iron.',
    servings: 4,
    prepTime: 10,
    cookTime: 20,
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '1 cup red lentils, rinsed',
      '1 onion, diced',
      '2 carrots, diced',
      '2 cloves garlic, minced',
      '4 cups vegetable broth',
      '2 cups fresh spinach',
      '1 tsp cumin',
      '1 Tbsp olive oil',
      'Sea salt & black pepper to taste',
    ],
    instructions: [
      'Heat olive oil in a large pot over medium heat. Cook onion and carrots for 5 minutes.',
      'Add garlic and cumin; cook 1 minute until fragrant.',
      'Add lentils and vegetable broth. Bring to a boil, then simmer for 15 minutes.',
      'Stir in spinach and cook until wilted, about 2 minutes.',
      'Season with salt and pepper. Serve hot.',
    ],
  },
  {
    title: 'Banana Oat Pancakes',
    description: 'Flour-free pancakes sweetened naturally with ripe bananas.',
    servings: 2,
    prepTime: 5,
    cookTime: 10,
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80',
    ingredients: [
      '2 ripe bananas',
      '2 eggs',
      '1/2 cup rolled oats',
      '1 tsp baking powder',
      '1/2 tsp cinnamon',
      '1 Tbsp coconut oil (for cooking)',
      'Maple syrup to serve',
    ],
    instructions: [
      'Mash bananas in a bowl until smooth.',
      'Add eggs, oats, baking powder, and cinnamon. Mix until well combined.',
      'Heat coconut oil in a non-stick pan over medium heat.',
      'Pour small rounds of batter into the pan. Cook 2-3 minutes per side until golden.',
      'Serve with maple syrup and fresh fruit if desired.',
    ],
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');

    await Recipe.deleteMany({});
    console.log('Cleared existing recipes');

    await Recipe.insertMany(recipes);
    console.log(`Seeded ${recipes.length} recipes`);

    await mongoose.disconnect();
    console.log('Done');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seed();
