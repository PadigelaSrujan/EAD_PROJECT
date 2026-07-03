// Predefined diet plans based on user goal — with images

const dietPlans = {
  lose: {
    breakfast: [
      { name: 'Oatmeal with Berries', calories: 280, protein: 8, carbs: 45, fat: 6, description: 'Steel-cut oats topped with fresh blueberries and a drizzle of honey', image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=400&h=300&fit=crop' },
      { name: 'Greek Yogurt Parfait', calories: 250, protein: 15, carbs: 30, fat: 8, description: 'Low-fat Greek yogurt with granola and mixed fruits', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop' },
      { name: 'Egg White Omelette', calories: 220, protein: 20, carbs: 5, fat: 12, description: 'Egg whites with spinach, tomatoes, and mushrooms', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop' },
      { name: 'Smoothie Bowl', calories: 300, protein: 12, carbs: 48, fat: 5, description: 'Blended banana, spinach, protein powder topped with chia seeds', image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop' },
      { name: 'Avocado Toast', calories: 260, protein: 7, carbs: 28, fat: 14, description: 'Toasted whole grain bread with mashed avocado and cherry tomatoes', image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop' }
    ],
    lunch: [
      { name: 'Grilled Chicken Salad', calories: 350, protein: 35, carbs: 15, fat: 16, description: 'Mixed greens with grilled chicken breast, cucumbers, and vinaigrette', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop' },
      { name: 'Quinoa & Vegetable Bowl', calories: 380, protein: 14, carbs: 55, fat: 10, description: 'Quinoa with roasted vegetables, chickpeas, and lemon dressing', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
      { name: 'Lentil Soup (Dal)', calories: 300, protein: 18, carbs: 42, fat: 6, description: 'Hearty moong dal with vegetables and Indian spices', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop' },
      { name: 'Grilled Fish with Veggies', calories: 320, protein: 30, carbs: 12, fat: 16, description: 'Pan-seared fish fillet with steamed broccoli and asparagus', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop' },
      { name: 'Turkey Wrap', calories: 340, protein: 25, carbs: 35, fat: 10, description: 'Whole wheat wrap with turkey, lettuce, tomato, and mustard', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop' }
    ],
    dinner: [
      { name: 'Steamed Veggies with Tofu', calories: 280, protein: 18, carbs: 25, fat: 12, description: 'Mixed steamed vegetables with pan-fried tofu in soy sauce', image: 'https://images.unsplash.com/photo-1543339308-d595c3a4b1a4?w=400&h=300&fit=crop' },
      { name: 'Chicken Stir-Fry', calories: 320, protein: 28, carbs: 20, fat: 14, description: 'Lean chicken stir-fried with bell peppers, broccoli in minimal oil', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop' },
      { name: 'Vegetable Khichdi', calories: 290, protein: 12, carbs: 48, fat: 5, description: 'Light rice and moong dal porridge with vegetables', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop' },
      { name: 'Baked Salmon', calories: 350, protein: 34, carbs: 8, fat: 20, description: 'Oven-baked salmon with herbs, lemon, and roasted vegetables', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop' },
      { name: 'Mixed Vegetable Soup', calories: 180, protein: 8, carbs: 28, fat: 4, description: 'Hearty soup with carrots, celery, beans, and spices', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop' }
    ]
  },
  gain: {
    breakfast: [
      { name: 'Banana Peanut Butter Shake', calories: 550, protein: 22, carbs: 65, fat: 24, description: 'Full-fat milk blended with bananas, peanut butter, and oats', image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop' },
      { name: 'Paneer Paratha', calories: 480, protein: 18, carbs: 52, fat: 22, description: 'Stuffed whole wheat paratha with paneer, served with curd', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop' },
      { name: 'Eggs & Toast Combo', calories: 500, protein: 25, carbs: 45, fat: 24, description: '3 whole eggs with buttered toast and a glass of milk', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop' },
      { name: 'Masala Dosa with Chutney', calories: 450, protein: 10, carbs: 60, fat: 18, description: 'Crispy dosa with potato filling, coconut chutney, and sambar', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400&h=300&fit=crop' },
      { name: 'Dry Fruits & Nuts Mix', calories: 520, protein: 15, carbs: 40, fat: 35, description: 'Almonds, cashews, walnuts, dates, and raisins with warm milk', image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop' }
    ],
    lunch: [
      { name: 'Chicken Biryani', calories: 650, protein: 35, carbs: 75, fat: 22, description: 'Fragrant basmati rice with spiced chicken, served with raita', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop' },
      { name: 'Rice with Dal & Ghee', calories: 580, protein: 18, carbs: 85, fat: 18, description: 'Generous serving of rice with toor dal and a spoon of pure ghee', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop' },
      { name: 'Pasta with Meat Sauce', calories: 620, protein: 28, carbs: 70, fat: 24, description: 'Whole wheat pasta with rich bolognese sauce and parmesan', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop' },
      { name: 'Rajma Chawal', calories: 550, protein: 20, carbs: 82, fat: 12, description: 'Kidney bean curry with steamed basmati rice', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop' },
      { name: 'Egg Fried Rice', calories: 580, protein: 22, carbs: 72, fat: 20, description: 'Rice stir-fried with eggs, vegetables, soy sauce, and sesame oil', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop' }
    ],
    dinner: [
      { name: 'Butter Chicken with Naan', calories: 680, protein: 32, carbs: 55, fat: 36, description: 'Creamy butter chicken gravy with soft butter naan bread', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop' },
      { name: 'Paneer Tikka with Roti', calories: 550, protein: 24, carbs: 48, fat: 28, description: 'Grilled paneer tikka with whole wheat roti and mint chutney', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop' },
      { name: 'Steak with Mashed Potatoes', calories: 700, protein: 40, carbs: 45, fat: 38, description: 'Grilled steak with creamy mashed potatoes and gravy', image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop' },
      { name: 'Fish Curry with Rice', calories: 580, protein: 30, carbs: 68, fat: 18, description: 'Spicy fish curry with steamed rice and pickle', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop' },
      { name: 'Chole with Bhature', calories: 620, protein: 18, carbs: 72, fat: 28, description: 'Spicy chickpea curry with deep-fried bhature bread', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop' }
    ]
  },
  maintain: {
    breakfast: [
      { name: 'Idli Sambar', calories: 350, protein: 12, carbs: 55, fat: 8, description: 'Steamed rice cakes with lentil soup and coconut chutney', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop' },
      { name: 'Muesli with Milk', calories: 380, protein: 14, carbs: 52, fat: 12, description: 'Mixed muesli with fresh fruits and low-fat milk', image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=400&h=300&fit=crop' },
      { name: 'Vegetable Upma', calories: 320, protein: 10, carbs: 48, fat: 10, description: 'Semolina upma with mixed vegetables and curry leaves', image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400&h=300&fit=crop' },
      { name: 'Poha with Peanuts', calories: 340, protein: 8, carbs: 50, fat: 12, description: 'Flattened rice cooked with onions, peanuts, and turmeric', image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400&h=300&fit=crop' },
      { name: 'Scrambled Eggs & Toast', calories: 380, protein: 20, carbs: 30, fat: 18, description: '2 scrambled eggs on whole wheat toast with a side of fruit', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop' }
    ],
    lunch: [
      { name: 'Roti, Sabzi & Dal', calories: 450, protein: 16, carbs: 62, fat: 14, description: 'Whole wheat roti with mixed vegetable curry and dal', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop' },
      { name: 'Grilled Chicken Wrap', calories: 420, protein: 30, carbs: 38, fat: 16, description: 'Whole wheat wrap with grilled chicken, veggies, and hummus', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop' },
      { name: 'Vegetable Pulao', calories: 430, protein: 10, carbs: 65, fat: 14, description: 'Fragrant rice pilaf with mixed vegetables and spices', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop' },
      { name: 'Buddha Bowl', calories: 450, protein: 18, carbs: 55, fat: 16, description: 'Bowl with quinoa, roasted veggies, chickpeas, and tahini', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
      { name: 'South Indian Meals', calories: 480, protein: 14, carbs: 72, fat: 12, description: 'Rice with sambar, rasam, vegetable poriyal, and curd', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop' }
    ],
    dinner: [
      { name: 'Chapati with Paneer', calories: 420, protein: 20, carbs: 45, fat: 18, description: 'Whole wheat chapati with paneer bhurji and salad', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop' },
      { name: 'Grilled Fish & Salad', calories: 380, protein: 32, carbs: 15, fat: 20, description: 'Herb-grilled fish with a fresh garden salad', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop' },
      { name: 'Vegetable Biryani', calories: 440, protein: 12, carbs: 68, fat: 14, description: 'Aromatic vegetable biryani with raita', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop' },
      { name: 'Egg Curry with Rice', calories: 420, protein: 18, carbs: 55, fat: 14, description: 'Boiled egg curry with steamed rice', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop' },
      { name: 'Mushroom Spinach Pasta', calories: 400, protein: 15, carbs: 52, fat: 14, description: 'Whole wheat pasta with sautéed mushrooms and spinach', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop' }
    ]
  }
};

const getRecommendedFoods = (goal) => {
  if (goal === 'lose') {
    return {
      recommended: ['Leafy greens', 'Lean chicken', 'Fish', 'Eggs (whites)', 'Greek yogurt', 'Berries', 'Oats', 'Quinoa', 'Broccoli', 'Green tea'],
      avoid: ['Sugary drinks', 'Fried foods', 'White bread', 'Candy', 'Processed snacks', 'Ice cream', 'Alcohol', 'Fast food']
    };
  } else if (goal === 'gain') {
    return {
      recommended: ['Whole milk', 'Rice', 'Nuts & dry fruits', 'Peanut butter', 'Bananas', 'Eggs', 'Paneer', 'Chicken', 'Potatoes', 'Ghee'],
      avoid: ['Excessive junk food', 'Carbonated drinks', 'Trans fats']
    };
  }
  return {
    recommended: ['Balanced meals', 'Whole grains', 'Lean proteins', 'Fresh fruits', 'Vegetables', 'Nuts', 'Legumes', 'Dairy'],
    avoid: ['Excessive sugar', 'Processed foods', 'Excess sodium']
  };
};

module.exports = { dietPlans, getRecommendedFoods };
