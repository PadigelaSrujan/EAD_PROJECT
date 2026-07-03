// Rule-based chatbot for health queries

const knowledgeBase = [
  { keywords: ['bmi', 'body mass index', 'what is bmi'], response: 'BMI (Body Mass Index) is a measure of body fat based on height and weight. BMI = weight(kg) / height(m)². A normal BMI ranges from 18.5 to 24.9. Below 18.5 is underweight, 25-29.9 is overweight, and 30+ is obese.' },
  { keywords: ['bmr', 'basal metabolic rate', 'what is bmr'], response: 'BMR (Basal Metabolic Rate) is the number of calories your body needs to perform basic life-sustaining functions like breathing, circulation, and cell production. It represents the minimum calories you need at complete rest.' },
  { keywords: ['lose weight', 'weight loss', 'how to lose', 'reduce weight'], response: 'To lose weight effectively: 1) Maintain a calorie deficit of 300-500 calories, 2) Eat high-protein, low-calorie foods, 3) Exercise regularly (mix of cardio and strength training), 4) Stay hydrated, 5) Get 7-8 hours of sleep, 6) Avoid processed foods and sugary drinks.' },
  { keywords: ['gain weight', 'weight gain', 'how to gain', 'increase weight'], response: 'To gain weight healthily: 1) Eat calorie-dense foods (nuts, rice, bananas, milk), 2) Consume more protein (eggs, chicken, paneer, lentils), 3) Eat 5-6 small meals daily, 4) Add healthy fats (ghee, olive oil, avocados), 5) Do strength training to build muscle, 6) Have protein shakes post-workout.' },
  { keywords: ['calories', 'calorie intake', 'how many calories'], response: 'Daily calorie needs depend on your age, gender, weight, height, and activity level. Generally: sedentary adults need ~1800-2200 calories, moderately active need ~2200-2600, and very active individuals need ~2600-3200 calories per day. Use our Health Calculator for personalized calculations!' },
  { keywords: ['protein', 'how much protein'], response: 'Protein needs: Sedentary adults need ~0.8g per kg of body weight. Active individuals need 1.2-1.6g/kg, and those building muscle need 1.6-2.2g/kg. Good sources: chicken, eggs, fish, paneer, lentils, Greek yogurt, whey protein.' },
  { keywords: ['water', 'how much water', 'hydration'], response: 'You should drink approximately 33ml of water per kg of body weight daily. For a 70kg person, that is about 2.3 liters. Increase intake during exercise, hot weather, or illness. Signs of dehydration: dark urine, fatigue, headaches.' },
  { keywords: ['sleep', 'how much sleep', 'insomnia', 'sleep better'], response: 'Adults need 7-9 hours of quality sleep. Tips for better sleep: 1) Maintain a consistent schedule, 2) Avoid screens 1 hour before bed, 3) Keep your room cool and dark, 4) Avoid caffeine after 2 PM, 5) Exercise regularly but not too close to bedtime, 6) Try relaxation techniques.' },
  { keywords: ['exercise', 'workout', 'how to start'], response: 'Start with 30 minutes of moderate activity, 3-4 times per week. Beginners: walking, bodyweight squats, wall push-ups. Intermediate: jogging, push-ups, lunges. Advanced: HIIT, weight training, deadlifts. Always warm up and cool down!' },
  { keywords: ['diet plan', 'meal plan', 'what to eat'], response: 'A balanced diet includes: 50% carbs (whole grains, vegetables), 30% protein (lean meats, legumes), 20% healthy fats (nuts, olive oil). Eat 3 main meals and 2 snacks. Visit our Diet Planner page for a personalized meal plan!' },
  { keywords: ['stress', 'anxiety', 'mental health'], response: 'Managing stress is crucial for health: 1) Practice deep breathing or meditation, 2) Exercise regularly, 3) Maintain social connections, 4) Get adequate sleep, 5) Limit caffeine and alcohol, 6) Take breaks from screens, 7) Consider professional help if needed.' },
  { keywords: ['heart', 'heart health', 'cardiovascular'], response: 'For heart health: 1) Exercise 150+ minutes per week, 2) Eat a diet rich in fruits, vegetables, and whole grains, 3) Limit saturated fats and sodium, 4) Maintain a healthy weight, 5) Don\'t smoke, 6) Manage stress, 7) Get regular health checkups.' },
  { keywords: ['diabetes', 'blood sugar', 'sugar'], response: 'To manage or prevent diabetes: 1) Maintain a healthy weight, 2) Exercise regularly, 3) Eat complex carbs instead of simple sugars, 4) Monitor portion sizes, 5) Include fiber-rich foods, 6) Limit processed foods, 7) Get regular blood sugar tests.' },
  { keywords: ['vitamin', 'supplements', 'nutrients'], response: 'Essential vitamins: Vitamin D (sunlight, fish), Vitamin C (citrus, peppers), Vitamin B12 (meat, dairy), Iron (spinach, lentils), Calcium (milk, yogurt), Omega-3 (fish, walnuts). Try to get nutrients from whole foods first before supplements.' },
  { keywords: ['yoga', 'meditation', 'mindfulness'], response: 'Yoga benefits: improved flexibility, stress reduction, better posture, and mindfulness. Start with: Surya Namaskar, Tree Pose, Warrior Pose, Child\'s Pose. Meditate for 10-15 minutes daily for mental clarity and reduced anxiety.' },
  { keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening'], response: 'Hello! 👋 I\'m your Health Assistant. I can help you with questions about BMI, diet plans, workout routines, sleep, hydration, and more. What would you like to know?' },
  { keywords: ['thanks', 'thank you', 'helpful'], response: 'You\'re welcome! 😊 I\'m glad I could help. If you have any more health-related questions, feel free to ask anytime!' },
  { keywords: ['health score', 'my score', 'fitness score'], response: 'Your Health Score is a custom metric (0-100) calculated from your BMI, sleep quality, water intake, and activity level. A score above 75 is excellent, 50-74 is good, 25-49 needs improvement, and below 25 needs attention. Check your Dashboard for your current score!' }
];

// @desc    Process chatbot query
// @route   POST /api/chatbot/query
exports.processQuery = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ message: 'Please provide a message' });
    }

    const lowerMessage = message.toLowerCase().trim();

    // Find best matching response
    let bestMatch = null;
    let maxScore = 0;

    for (const entry of knowledgeBase) {
      let score = 0;
      for (const keyword of entry.keywords) {
        if (lowerMessage.includes(keyword)) {
          score += keyword.split(' ').length; // Longer matches score higher
        }
      }
      if (score > maxScore) {
        maxScore = score;
        bestMatch = entry;
      }
    }

    if (bestMatch && maxScore > 0) {
      return res.json({ success: true, response: bestMatch.response });
    }

    // Default fallback
    res.json({
      success: true,
      response: 'I\'m sorry, I didn\'t quite understand that. I can help with questions about BMI, diet plans, workouts, sleep, water intake, calories, and general health tips. Try asking something like "How to lose weight?" or "What is BMI?"'
    });
  } catch (error) {
    res.status(500).json({ message: 'Chatbot error', error: error.message });
  }
};
