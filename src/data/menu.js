export const CATEGORIES = [
  { id: 'all', name: 'All Items', icon: 'Utensils' },
  { id: 'breakfast', name: 'Morning Fuel', icon: 'Coffee' },
  { id: 'lunch', name: 'Power Lunch', icon: 'Soup' },
  { id: 'snacks', name: 'Quick Bites', icon: 'Pizza' },
  { id: 'beverages', name: 'Coolers & Brews', icon: 'Wine' },
  { id: 'desserts', name: 'Sweet Tooth', icon: 'IceCream' },
  { id: 'specials', name: "Chef's Special", icon: 'Sparkles' }
];

export const MENU_ITEMS = [
  {
    id: 'item-1',
    name: 'Triple Cheese Crunch Burger',
    description: 'Crispy herb patty loaded with molten cheddar, mozzarella, caramelized onions & secret canteen house sauce.',
    price: 120,
    originalPrice: 150,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    spicyLevel: 2,
    preparationTime: '8-10 mins',
    rating: 4.9,
    reviewsCount: 342,
    calories: '480 kcal',
    isTrending: true,
    isBestSeller: true,
    customOptions: [
      { name: 'Extra Patty', price: 40 },
      { name: 'Double Cheese Slice', price: 25 },
      { name: 'Peri Peri Fries Addon', price: 45 },
      { name: 'Jalapeño Blast', price: 15 }
    ]
  },
  {
    id: 'item-2',
    name: 'Schezwan Paneer Loaded Roll',
    description: 'Grilled cottage cheese cubes tossed in fire-cracker schezwan sauce wrapped in a flaky whole-wheat paratha.',
    price: 95,
    originalPrice: 110,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    spicyLevel: 3,
    preparationTime: '6-8 mins',
    rating: 4.8,
    reviewsCount: 215,
    calories: '390 kcal',
    isTrending: true,
    customOptions: [
      { name: 'Extra Schezwan Sauce', price: 15 },
      { name: 'Grated Cheese Topping', price: 20 },
      { name: 'Mint Chutney Dip', price: 10 }
    ]
  },
  {
    id: 'item-3',
    name: 'Special Masala Dosa & Chutney Duo',
    description: 'Golden crispy fermented crepe brushed with spiced potato masala & Served with coconut & tomato chutneys.',
    price: 70,
    originalPrice: 85,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    spicyLevel: 1,
    preparationTime: '5-7 mins',
    rating: 4.9,
    reviewsCount: 512,
    calories: '310 kcal',
    isBestSeller: true,
    customOptions: [
      { name: 'Ghee Roast Upgrade', price: 20 },
      { name: 'Extra Sambhar Bowl', price: 15 },
      { name: 'Cheese Dosa Upgrade', price: 30 }
    ]
  },
  {
    id: 'item-4',
    name: 'Wok-Tossed Chili Garlic Noodles',
    description: 'High-flame wok tossed Hakka noodles with bell peppers, spring onion, crushed garlic & spicy chili paste.',
    price: 110,
    originalPrice: 130,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    spicyLevel: 3,
    preparationTime: '10-12 mins',
    rating: 4.7,
    reviewsCount: 189,
    calories: '420 kcal',
    isTrending: false,
    customOptions: [
      { name: 'Add Fried Tofu', price: 35 },
      { name: 'Extra Spicy Fire Oil', price: 10 },
      { name: 'Manchurian Gravy Side', price: 40 }
    ]
  },
  {
    id: 'item-5',
    name: 'Iced Hazelnut Cold Coffee',
    description: 'Slow-brewed dark espresso blended with rich hazelnut syrup, creamy milk & topped with chocolate drizzle.',
    price: 80,
    originalPrice: 95,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    spicyLevel: 0,
    preparationTime: '3-4 mins',
    rating: 4.95,
    reviewsCount: 620,
    calories: '220 kcal',
    isTrending: true,
    isBestSeller: true,
    customOptions: [
      { name: 'Vanilla Ice Cream Scoop', price: 25 },
      { name: 'Oat Milk Alternative', price: 20 },
      { name: 'Extra Shot Espresso', price: 20 },
      { name: 'Boba Pearls', price: 30 }
    ]
  },
  {
    id: 'item-6',
    name: 'Fresh Dragon Berry Smoothie',
    description: 'Chilled blend of wild dragonfruit, strawberries, Greek yogurt, and a touch of organic honey.',
    price: 90,
    originalPrice: 105,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    spicyLevel: 0,
    preparationTime: '4-5 mins',
    rating: 4.85,
    reviewsCount: 144,
    calories: '180 kcal',
    customOptions: [
      { name: 'Chia Seeds Boost', price: 15 },
      { name: 'Whey Protein Scoop', price: 45 }
    ]
  },
  {
    id: 'item-7',
    name: 'North Indian Thali Platter',
    description: 'Complete wholesome lunch featuring Paneer Butter Masala, Dal Tadka, Jeera Rice, 2 Butter Phulkas & Gulab Jamun.',
    price: 160,
    originalPrice: 190,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    spicyLevel: 2,
    preparationTime: '12-15 mins',
    rating: 4.9,
    reviewsCount: 430,
    calories: '650 kcal',
    isTrending: true,
    customOptions: [
      { name: 'Extra Butter Naan', price: 25 },
      { name: 'Sweet Lassi Glass', price: 35 },
      { name: 'Extra Gulab Jamun (2 pcs)', price: 30 }
    ]
  },
  {
    id: 'item-8',
    name: 'Belgian Chocolate Overload Waffle',
    description: 'Warm freshly baked waffle drenched in dark Belgian chocolate ganache, white chocolate shavings & oreo crumbs.',
    price: 110,
    originalPrice: 130,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    spicyLevel: 0,
    preparationTime: '7-9 mins',
    rating: 4.92,
    reviewsCount: 310,
    calories: '520 kcal',
    isTrending: true,
    customOptions: [
      { name: 'Vanilla Bean Ice Cream', price: 25 },
      { name: 'Sliced Fresh Bananas', price: 15 },
      { name: 'Nutella Drizzle', price: 30 }
    ]
  },
  {
    id: 'item-9',
    name: 'Volcanic Peri-Peri Cheesy Fries',
    description: 'Crispy skin-on golden potato fries tossed in fiery African peri-peri spice & smothered in warm cheese sauce.',
    price: 85,
    originalPrice: 100,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    spicyLevel: 3,
    preparationTime: '5-7 mins',
    rating: 4.88,
    reviewsCount: 560,
    calories: '380 kcal',
    isBestSeller: true,
    customOptions: [
      { name: 'Crumbled Bacon / Veg Bits', price: 25 },
      { name: 'Chipotle Mayo Dip', price: 15 }
    ]
  },
  {
    id: 'item-10',
    name: 'Chef Special Sizzler Plate',
    description: 'Sizzling hot plate with grilled veggie steak, herb rice, buttered vegetables, crispy wedges & smoky pepper sauce.',
    price: 199,
    originalPrice: 240,
    category: 'specials',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    spicyLevel: 2,
    preparationTime: '15-18 mins',
    rating: 4.98,
    reviewsCount: 205,
    calories: '610 kcal',
    isTrending: true,
    customOptions: [
      { name: 'Double Veggie Patty', price: 45 },
      { name: 'Extra Garlic Bread Slices', price: 30 }
    ]
  }
];

export const CAMPUS_BUILDINGS = [
  {
    id: 'tech-hub',
    name: 'Tech Hub & CS Building',
    code: 'TH',
    icon: 'Cpu',
    floors: ['Ground Floor (Labs 01-05)', '1st Floor (CS Classrooms 101-112)', '2nd Floor (AI & Robotics Wing)', '3rd Floor (Auditorium & Research Labs)']
  },
  {
    id: 'science-block',
    name: 'Science & Bio-Tech Block',
    code: 'SB',
    icon: 'FlaskConical',
    floors: ['Ground Floor (Physics Labs)', '1st Floor (Chemistry & Bio Labs)', '2nd Floor (Lecture Halls 201-208)']
  },
  {
    id: 'management-wing',
    name: 'Business & Management Wing',
    code: 'MW',
    icon: 'Briefcase',
    floors: ['1st Floor (MBA Block 101-108)', '2nd Floor (Finance & Econ Labs)', '3rd Floor (Seminar Halls)']
  },
  {
    id: 'library-complex',
    name: 'Central Library & Learning Hub',
    code: 'CL',
    icon: 'BookOpen',
    floors: ['Ground Floor (Silent Reading Zone)', '1st Floor (Digital Resource Center)', '2nd Floor (Group Study Pods)']
  }
];

export const DELIVERY_SLOTS = [
  { id: 'slot-1', label: '10:45 AM - Morning Short Break', time: '10:45 AM', type: 'Instant Express' },
  { id: 'slot-2', label: '01:15 PM - Lunch Break Slot 1', time: '01:15 PM', type: 'Popular' },
  { id: 'slot-3', label: '02:00 PM - Lunch Break Slot 2', time: '02:00 PM', type: 'Standard' },
  { id: 'slot-4', label: '04:15 PM - Evening Tea & Snack Break', time: '04:15 PM', type: 'Afternoon Special' }
];

export const CANTEEN_TABLES = [
  { id: 'T1', name: 'Table 01', type: 'Booth', capacity: 4, isOccupied: false, location: 'Near Garden View' },
  { id: 'T2', name: 'Table 02', type: 'High Top', capacity: 2, isOccupied: true, location: 'Window Counter' },
  { id: 'T3', name: 'Table 03', type: 'Standard', capacity: 6, isOccupied: false, location: 'Main Dining Area' },
  { id: 'T4', name: 'Table 04', type: 'Booth', capacity: 4, isOccupied: false, location: 'Cozy Corner' },
  { id: 'T5', name: 'Table 05', type: 'Group Bench', capacity: 8, isOccupied: true, location: 'Center Hall' },
  { id: 'T6', name: 'Table 06', type: 'High Top', capacity: 2, isOccupied: false, location: 'Coffee Lounge' },
  { id: 'T7', name: 'Table 07', type: 'Standard', capacity: 4, isOccupied: false, location: 'Main Dining Area' },
  { id: 'T8', name: 'Table 08', type: 'Outdoor', capacity: 6, isOccupied: false, location: 'Patio Deck' }
];

export const STUDENT_PROFILE = {
  name: 'Alex Rivera',
  idNumber: 'SNPSU-2026-8849',
  department: 'SNPSU Computer Science & Engineering',
  year: '3rd Year (B.Tech)',
  balance: 450.00,
  rewardPoints: 320,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
};
