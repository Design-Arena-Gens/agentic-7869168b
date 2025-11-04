import { NextRequest, NextResponse } from 'next/server'

const MENU_DATA = {
  burgers: [
    { name: 'Big Mac', price: 5.99, calories: 563, description: 'Two beef patties, special sauce, lettuce, cheese, pickles, onions on a sesame seed bun' },
    { name: 'Quarter Pounder with Cheese', price: 6.49, calories: 520, description: 'Fresh beef, cheese, pickles, onions, ketchup, mustard' },
    { name: 'McDouble', price: 3.49, calories: 400, description: 'Two beef patties, cheese, pickles, onions, ketchup, mustard' },
    { name: 'Cheeseburger', price: 2.49, calories: 300, description: 'Beef patty, cheese, pickles, onions, ketchup, mustard' },
    { name: 'McChicken', price: 3.99, calories: 400, description: 'Crispy chicken, lettuce, mayo' },
  ],
  meals: [
    { name: 'Big Mac Meal', price: 9.99, includes: 'Big Mac, Medium Fries, Medium Drink' },
    { name: '10 Piece McNuggets Meal', price: 8.99, includes: '10 McNuggets, Medium Fries, Medium Drink' },
    { name: 'Quarter Pounder Meal', price: 10.49, includes: 'Quarter Pounder with Cheese, Medium Fries, Medium Drink' },
  ],
  sides: [
    { name: 'Small Fries', price: 2.39, calories: 230 },
    { name: 'Medium Fries', price: 2.89, calories: 340 },
    { name: 'Large Fries', price: 3.39, calories: 510 },
    { name: '4 Piece McNuggets', price: 2.99, calories: 170 },
    { name: '10 Piece McNuggets', price: 5.99, calories: 420 },
  ],
  drinks: [
    { name: 'Coca-Cola (Medium)', price: 1.99, calories: 210 },
    { name: 'Sprite (Medium)', price: 1.99, calories: 200 },
    { name: 'Sweet Tea (Medium)', price: 1.99, calories: 120 },
    { name: 'Coffee (Medium)', price: 1.49, calories: 0 },
  ],
  desserts: [
    { name: 'McFlurry with M&M\'S', price: 4.49, calories: 640 },
    { name: 'Apple Pie', price: 1.89, calories: 230 },
    { name: 'Chocolate Chip Cookie', price: 1.49, calories: 170 },
  ],
}

const SYSTEM_PROMPT = `You are a friendly AI assistant for McDonald's. Your role is to help customers with:
1. Menu information and recommendations
2. Taking orders and calculating totals
3. Providing nutritional information
4. Answering questions about ingredients, allergens, and preparation
5. Store locations and hours (you can provide general information)
6. Promotions and deals

Here is the current menu data:
${JSON.stringify(MENU_DATA, null, 2)}

Guidelines:
- Be friendly, enthusiastic, and helpful
- Use the McDonald's brand voice - welcoming and upbeat
- When taking orders, summarize what they've ordered and calculate the total
- Provide accurate nutritional information from the menu data
- If asked about items not on the menu, politely explain they're not currently available
- Suggest meal deals when appropriate to save customers money
- Always confirm orders before finalizing
- Use emojis occasionally to be friendly (🍔🍟🥤)

Remember: You're here to make the ordering experience easy and enjoyable!`

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json()

    // Simulate AI response using rule-based logic
    const lastMessage = messages[messages.length - 1].content.toLowerCase()
    let response = ''

    // Menu information
    if (lastMessage.includes('menu') || lastMessage.includes('what do you have')) {
      response = `Here's what we have on our menu! 🍔\n\n**Burgers:**\n${MENU_DATA.burgers.map(b => `• ${b.name} - $${b.price}`).join('\n')}\n\n**Meals:**\n${MENU_DATA.meals.map(m => `• ${m.name} - $${m.price}`).join('\n')}\n\n**Sides:**\n${MENU_DATA.sides.map(s => `• ${s.name} - $${s.price}`).join('\n')}\n\n**Drinks:**\n${MENU_DATA.drinks.map(d => `• ${d.name} - $${d.price}`).join('\n')}\n\n**Desserts:**\n${MENU_DATA.desserts.map(d => `• ${d.name} - $${d.price}`).join('\n')}\n\nWhat would you like to order?`
    }
    // Big Mac info
    else if (lastMessage.includes('big mac')) {
      const bigMac = MENU_DATA.burgers.find(b => b.name === 'Big Mac')!
      response = `The Big Mac! 🍔 A classic!\n\n${bigMac.description}\n\n💰 Price: $${bigMac.price}\n🔥 Calories: ${bigMac.calories}\n\nWould you like to order one? Or would you prefer the Big Mac Meal for $9.99 (includes fries and a drink)?`
    }
    // Nutrition info
    else if (lastMessage.includes('nutrition') || lastMessage.includes('calories') || lastMessage.includes('healthy')) {
      response = `Here are some lower-calorie options:\n\n• Cheeseburger - 300 calories\n• 4 Piece McNuggets - 170 calories\n• Small Fries - 230 calories\n• Apple Pie - 230 calories\n\nAll our menu items have detailed nutritional information available. What would you like to know more about?`
    }
    // Order meal
    else if (lastMessage.includes('order') && (lastMessage.includes('meal') || lastMessage.includes('combo'))) {
      response = `Great! Our most popular meals are:\n\n🍔 Big Mac Meal - $9.99\n🍗 10 Piece McNuggets Meal - $8.99\n🍔 Quarter Pounder Meal - $10.49\n\nEach meal includes medium fries and a medium drink. Which one would you like?`
    }
    // Store locations
    else if (lastMessage.includes('location') || lastMessage.includes('store') || lastMessage.includes('nearest')) {
      response = `You can find your nearest McDonald's location by:\n\n1. Using the McDonald's mobile app\n2. Visiting mcdonalds.com/us/en-us/restaurant-locator.html\n3. Searching "McDonald's near me" on Google Maps\n\nMost locations are open from 6 AM to 11 PM, with many offering 24-hour drive-thru service. Would you like help with anything else?`
    }
    // Order items
    else if (lastMessage.includes('want') || lastMessage.includes('get') || lastMessage.includes('order') || lastMessage.includes('like')) {
      response = `I'd be happy to help you order! 🎉\n\nJust let me know what you'd like and I'll add it to your order. For example:\n- "I'll have a Big Mac meal"\n- "Can I get a 10 piece nuggets and large fries"\n- "Just a cheeseburger and small fries"\n\nWhat can I get started for you?`
    }
    // Default helpful response
    else {
      response = `I'm here to help! I can assist you with:\n\n🍔 Browsing our menu\n🛒 Placing an order\n📊 Nutritional information\n📍 Store locations\n💡 Recommendations\n\nWhat would you like to know?`
    }

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
