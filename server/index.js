const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock recipes data
const recipes = [
  {
    id: '1',
    name: 'Spaghetti Carbonara',
    restaurantName: 'Bella Italia',
    cuisine: 'Italian',
    rating: 4.8,
    cookTime: 20,
    servings: 2,
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&h=500&fit=crop',
    description: 'Classic Roman pasta dish with eggs, cheese, and guanciale',
    ingredients: ['Spaghetti', 'Eggs', 'Guanciale', 'Pecorino Romano', 'Black Pepper'],
    instructions: ['Cook pasta', 'Mix eggs and cheese', 'Combine with pasta', 'Serve hot']
  },
  {
    id: '2',
    name: 'Pad Thai',
    restaurantName: 'Thai Garden',
    cuisine: 'Thai',
    rating: 4.6,
    cookTime: 15,
    servings: 1,
    difficulty: 'Medium',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&h=500&fit=crop',
    description: 'Stir-fried noodles with shrimp, vegetables, and peanut sauce',
    ingredients: ['Rice Noodles', 'Shrimp', 'Bean Sprouts', 'Peanuts', 'Tamarind'],
    instructions: ['Cook noodles', 'Stir-fry ingredients', 'Add sauce', 'Serve with lime']
  },
  {
    id: '3',
    name: 'Margherita Pizza',
    restaurantName: 'Pizzeria Napoli',
    cuisine: 'Italian',
    rating: 4.7,
    cookTime: 25,
    servings: 4,
    difficulty: 'Medium',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&h=500&fit=crop',
    description: 'Traditional pizza with fresh mozzarella, basil, and tomato',
    ingredients: ['Pizza Dough', 'Tomato Sauce', 'Mozzarella', 'Fresh Basil', 'Olive Oil'],
    instructions: ['Prepare dough', 'Add sauce and cheese', 'Bake at 450°F', 'Top with basil']
  },
  {
    id: '4',
    name: 'Beef Tacos',
    restaurantName: 'Taco Fiesta',
    cuisine: 'Mexican',
    rating: 4.5,
    cookTime: 18,
    servings: 3,
    difficulty: 'Easy',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&h=500&fit=crop',
    description: 'Seasoned beef tacos with fresh toppings',
    ingredients: ['Ground Beef', 'Taco Shells', 'Lettuce', 'Tomato', 'Cheese', 'Salsa'],
    instructions: ['Brown beef', 'Season with spices', 'Warm shells', 'Assemble tacos']
  },
  {
    id: '5',
    name: 'Salmon Teriyaki',
    restaurantName: 'Sakura Sushi',
    cuisine: 'Japanese',
    rating: 4.9,
    cookTime: 22,
    servings: 2,
    difficulty: 'Medium',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop',
    description: 'Glazed salmon with teriyaki sauce and sesame seeds',
    ingredients: ['Salmon', 'Soy Sauce', 'Mirin', 'Ginger', 'Sesame Seeds'],
    instructions: ['Prepare glaze', 'Pan-fry salmon', 'Glaze and cook', 'Garnish with sesame']
  },
  {
    id: '6',
    name: 'Butter Chicken',
    restaurantName: 'Curry House',
    cuisine: 'Indian',
    rating: 4.7,
    cookTime: 35,
    servings: 4,
    difficulty: 'Hard',
    image: 'https://images.unsplash.com/photo-1565937307806-d1d8f1d49c89?w=500&h=500&fit=crop',
    description: 'Tender chicken in rich, creamy tomato sauce',
    ingredients: ['Chicken', 'Yogurt', 'Tomato Sauce', 'Cream', 'Garam Masala'],
    instructions: ['Marinate chicken', 'Cook in sauce', 'Add cream', 'Simmer to perfection']
  }
];

// Routes
app.get('/api/recipes', (req, res) => {
  res.json(recipes);
});

app.post('/api/recipes', (req, res) => {
  const newRecipe = req.body;
  const maxId = Math.max(...recipes.map(r => parseInt(r.id)));
  newRecipe.id = (maxId + 1).toString();
  recipes.push(newRecipe);
  res.status(201).json(newRecipe);
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});