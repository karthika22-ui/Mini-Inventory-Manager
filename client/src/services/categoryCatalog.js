export const OTHER_CATEGORY = 'Other / Unclassified';

export const CATEGORIES = [
  {
    name: 'Electronics',
    description: 'Computers, peripherals, chargers, and accessories',
    accent: '#2563EB',
    softBg: '#EFF6FF',
    softBorder: '#BFDBFE',
  },
  {
    name: 'Stationery',
    description: 'Writing tools, notebooks, paper, and desk supplies',
    accent: '#4338CA',
    softBg: '#EEF2FF',
    softBorder: '#C7D2FE',
  },
  {
    name: 'Grocery',
    description: 'Grains, cooking staples, spices, and pantry items',
    accent: '#059669',
    softBg: '#ECFDF5',
    softBorder: '#A7F3D0',
  },
  {
    name: 'Food & Bakery',
    description: 'Baked goods, snacks, breads, and confectionery',
    accent: '#D97706',
    softBg: '#FFFBEB',
    softBorder: '#FDE68A',
  },
  {
    name: 'Dairy & Beverages',
    description: 'Milk, dairy products, juices, and drinks',
    accent: '#0891B2',
    softBg: '#ECFEFF',
    softBorder: '#A5F3FC',
  },
  {
    name: 'Personal Care',
    description: 'Bath, hair, oral care, and hygiene essentials',
    accent: '#7C3AED',
    softBg: '#F5F3FF',
    softBorder: '#DDD6FE',
  },
  {
    name: 'Clothing & Accessories',
    description: 'Apparel, footwear, bags, and everyday wear',
    accent: '#DB2777',
    softBg: '#FDF2F8',
    softBorder: '#FBCFE8',
  },
  {
    name: 'Home & Kitchen',
    description: 'Cookware, tableware, cleaning, and home goods',
    accent: '#0D9488',
    softBg: '#F0FDFA',
    softBorder: '#99F6E4',
  },
  {
    name: 'Sports & Fitness',
    description: 'Workout gear, sports equipment, and active items',
    accent: '#EA580C',
    softBg: '#FFF7ED',
    softBorder: '#FED7AA',
  },
  {
    name: OTHER_CATEGORY,
    description: 'Items not yet assigned to a specific category',
    accent: '#475569',
    softBg: '#F8FAFC',
    softBorder: '#CBD5E1',
  },
];

const CATEGORY_META_MAP = new Map(CATEGORIES.map((c) => [c.name, c]));

export function getCategoryTheme(categoryName) {
  return (
    CATEGORY_META_MAP.get(categoryName) || {
      name: categoryName || OTHER_CATEGORY,
      description: 'Custom inventory category',
      accent: '#2563EB',
      softBg: '#EFF6FF',
      softBorder: '#BFDBFE',
    }
  );
}

export const PRODUCT_CATALOG = [
  // Electronics
  { name: 'Mouse', category: 'Electronics', keywords: ['wireless mouse', 'gaming mouse', 'optical mouse', 'mice'] },
  { name: 'Keyboard', category: 'Electronics', keywords: ['mechanical keyboard', 'wireless keyboard'] },
  { name: 'Laptop', category: 'Electronics', keywords: ['notebook computer', 'ultrabook', 'macbook'] },
  { name: 'Mobile Charger', category: 'Electronics', keywords: ['phone charger', 'usb charger', 'fast charger', 'adapter'] },
  { name: 'Headphones', category: 'Electronics', keywords: ['earphones', 'earbuds', 'headset'] },
  { name: 'USB Cable', category: 'Electronics', keywords: ['type-c cable', 'hdmi cable', 'charging cable'] },
  { name: 'Monitor', category: 'Electronics', keywords: ['display', 'led monitor', 'screen'] },
  { name: 'Power Bank', category: 'Electronics', keywords: ['portable charger', 'battery pack'] },
  { name: 'Webcam', category: 'Electronics', keywords: ['camera', 'usb webcam'] },
  { name: 'Bluetooth Speaker', category: 'Electronics', keywords: ['speaker', 'smart speaker'] },

  // Stationery
  { name: 'Notebook', category: 'Stationery', keywords: ['spiral notebook', 'exercise book', 'notepad', 'journal', 'diary'] },
  { name: 'Pen', category: 'Stationery', keywords: ['ballpoint pen', 'gel pen', 'fountain pen'] },
  { name: 'Pencil', category: 'Stationery', keywords: ['mechanical pencil', 'graphite pencil', 'colored pencil'] },
  { name: 'Eraser', category: 'Stationery', keywords: ['rubber eraser'] },
  { name: 'Highlighter', category: 'Stationery', keywords: ['marker', 'permanent marker', 'whiteboard marker'] },
  { name: 'Stapler', category: 'Stationery', keywords: ['staples', 'desk stapler'] },
  { name: 'Sticky Notes', category: 'Stationery', keywords: ['post-it', 'memo pad'] },
  { name: 'File Folder', category: 'Stationery', keywords: ['binder', 'folder', 'clipboard'] },
  { name: 'Scissors', category: 'Stationery', keywords: ['craft scissors', 'tape', 'glue stick'] },

  // Grocery
  { name: 'Rice', category: 'Grocery', keywords: ['basmati rice', 'brown rice', 'jasmine rice'] },
  { name: 'Sugar', category: 'Grocery', keywords: ['brown sugar', 'cane sugar', 'powdered sugar'] },
  { name: 'Wheat', category: 'Grocery', keywords: ['whole wheat', 'wheat flour', 'atta', 'flour'] },
  { name: 'Cooking Oil', category: 'Grocery', keywords: ['olive oil', 'sunflower oil', 'vegetable oil', 'mustard oil'] },
  { name: 'Salt', category: 'Grocery', keywords: ['sea salt', 'table salt', 'rock salt'] },
  { name: 'Pasta', category: 'Grocery', keywords: ['spaghetti', 'macaroni', 'noodles'] },
  { name: 'Lentils', category: 'Grocery', keywords: ['dal', 'pulses', 'chickpeas', 'beans'] },
  { name: 'Oats', category: 'Grocery', keywords: ['rolled oats', 'cereal', 'cornflakes'] },
  { name: 'Coffee Powder', category: 'Grocery', keywords: ['instant coffee', 'tea leaves', 'green tea'] },
  { name: 'Honey', category: 'Grocery', keywords: ['jam', 'peanut butter', 'spices'] },

  // Food & Bakery
  { name: 'Donut', category: 'Food & Bakery', keywords: ['doughnut', 'glazed donut', 'chocolate donut'] },
  { name: 'Cake', category: 'Food & Bakery', keywords: ['chocolate cake', 'sponge cake', 'cupcake', 'pastry'] },
  { name: 'Bread', category: 'Food & Bakery', keywords: ['white bread', 'whole wheat bread', 'loaf', 'toast'] },
  { name: 'Croissant', category: 'Food & Bakery', keywords: ['butter croissant', 'bun', 'bagel'] },
  { name: 'Muffin', category: 'Food & Bakery', keywords: ['blueberry muffin', 'brownie'] },
  { name: 'Cookies', category: 'Food & Bakery', keywords: ['biscuits', 'chocolate chip cookies', 'crackers'] },
  { name: 'Chocolate Bar', category: 'Food & Bakery', keywords: ['dark chocolate', 'candy', 'chips'] },

  // Dairy & Beverages
  { name: 'Milk', category: 'Dairy & Beverages', keywords: ['whole milk', 'skim milk', 'almond milk', 'soy milk'] },
  { name: 'Juice', category: 'Dairy & Beverages', keywords: ['orange juice', 'apple juice', 'mango juice', 'fruit juice'] },
  { name: 'Yogurt', category: 'Dairy & Beverages', keywords: ['greek yogurt', 'curd', 'lassi'] },
  { name: 'Butter', category: 'Dairy & Beverages', keywords: ['salted butter', 'cheese', 'paneer', 'cream'] },
  { name: 'Mineral Water', category: 'Dairy & Beverages', keywords: ['bottled water', 'sparkling water'] },
  { name: 'Soft Drink', category: 'Dairy & Beverages', keywords: ['soda', 'cola', 'lemonade', 'energy drink', 'iced tea'] },

  // Personal Care
  { name: 'Soap', category: 'Personal Care', keywords: ['bath soap', 'hand wash', 'body wash', 'soap bar'] },
  { name: 'Shampoo', category: 'Personal Care', keywords: ['anti-dandruff shampoo', 'conditioner', 'hair oil'] },
  { name: 'Toothpaste', category: 'Personal Care', keywords: ['toothbrush', 'mouthwash', 'dental floss'] },
  { name: 'Face Wash', category: 'Personal Care', keywords: ['cleanser', 'moisturizer', 'lotion', 'sunscreen'] },
  { name: 'Hand Sanitizer', category: 'Personal Care', keywords: ['sanitizer', 'deodorant', 'perfume', 'razor'] },

  // Clothing & Accessories
  { name: 'T-Shirt', category: 'Clothing & Accessories', keywords: ['cotton t-shirt', 'polo shirt', 'shirt'] },
  { name: 'Jeans', category: 'Clothing & Accessories', keywords: ['denim jeans', 'trousers', 'pants'] },
  { name: 'Jacket', category: 'Clothing & Accessories', keywords: ['hoodie', 'sweater', 'coat'] },
  { name: 'Sneakers', category: 'Clothing & Accessories', keywords: ['running shoes', 'shoes', 'socks', 'sandals'] },
  { name: 'Backpack', category: 'Clothing & Accessories', keywords: ['wallet', 'belt', 'cap', 'sunglasses', 'watch'] },

  // Home & Kitchen
  { name: 'Frying Pan', category: 'Home & Kitchen', keywords: ['non-stick pan', 'saucepan', 'cookware', 'pot'] },
  { name: 'Coffee Mug', category: 'Home & Kitchen', keywords: ['ceramic mug', 'cup', 'plate', 'bowl', 'spoon'] },
  { name: 'Electric Kettle', category: 'Home & Kitchen', keywords: ['kettle', 'blender', 'toaster', 'water bottle'] },
  { name: 'Dish Soap', category: 'Home & Kitchen', keywords: ['dishwashing liquid', 'detergent', 'cleaner', 'mop', 'broom'] },
  { name: 'Bath Towel', category: 'Home & Kitchen', keywords: ['towel', 'bedsheet', 'pillow', 'storage container'] },

  // Sports & Fitness
  { name: 'Yoga Mat', category: 'Sports & Fitness', keywords: ['exercise mat', 'fitness mat'] },
  { name: 'Dumbbell', category: 'Sports & Fitness', keywords: ['dumbbells', 'kettlebell', 'weights', 'resistance band'] },
  { name: 'Jump Rope', category: 'Sports & Fitness', keywords: ['skipping rope', 'gym bag', 'sports bottle'] },
  { name: 'Football', category: 'Sports & Fitness', keywords: ['soccer ball', 'basketball', 'cricket bat', 'tennis ball', 'badminton racket'] },
];

// Phrase rules checked before single-word rules so compound names resolve accurately.
const PHRASE_RULES = [
  { phrase: 'dish soap', category: 'Home & Kitchen' },
  { phrase: 'dishwashing', category: 'Home & Kitchen' },
  { phrase: 'laundry detergent', category: 'Home & Kitchen' },
  { phrase: 'water bottle', category: 'Home & Kitchen' },
  { phrase: 'coffee mug', category: 'Home & Kitchen' },
  { phrase: 'frying pan', category: 'Home & Kitchen' },
  { phrase: 'electric kettle', category: 'Home & Kitchen' },
  { phrase: 'hair oil', category: 'Personal Care' },
  { phrase: 'face wash', category: 'Personal Care' },
  { phrase: 'hand wash', category: 'Personal Care' },
  { phrase: 'body wash', category: 'Personal Care' },
  { phrase: 'hand sanitizer', category: 'Personal Care' },
  { phrase: 'cooking oil', category: 'Grocery' },
  { phrase: 'olive oil', category: 'Grocery' },
  { phrase: 'sunflower oil', category: 'Grocery' },
  { phrase: 'vegetable oil', category: 'Grocery' },
  { phrase: 'mustard oil', category: 'Grocery' },
  { phrase: 'peanut butter', category: 'Grocery' },
  { phrase: 'coffee powder', category: 'Grocery' },
  { phrase: 'green tea', category: 'Grocery' },
  { phrase: 'iced tea', category: 'Dairy & Beverages' },
  { phrase: 'cold coffee', category: 'Dairy & Beverages' },
  { phrase: 'energy drink', category: 'Dairy & Beverages' },
  { phrase: 'soft drink', category: 'Dairy & Beverages' },
  { phrase: 'mineral water', category: 'Dairy & Beverages' },
  { phrase: 'mobile charger', category: 'Electronics' },
  { phrase: 'phone charger', category: 'Electronics' },
  { phrase: 'laptop charger', category: 'Electronics' },
  { phrase: 'power bank', category: 'Electronics' },
  { phrase: 'usb cable', category: 'Electronics' },
  { phrase: 'flash drive', category: 'Electronics' },
  { phrase: 'hard drive', category: 'Electronics' },
  { phrase: 'smart watch', category: 'Electronics' },
  { phrase: 'sticky notes', category: 'Stationery' },
  { phrase: 'file folder', category: 'Stationery' },
  { phrase: 'yoga mat', category: 'Sports & Fitness' },
  { phrase: 'jump rope', category: 'Sports & Fitness' },
  { phrase: 'skipping rope', category: 'Sports & Fitness' },
  { phrase: 'resistance band', category: 'Sports & Fitness' },
  { phrase: 'gym bag', category: 'Sports & Fitness' },
  { phrase: 'sports bottle', category: 'Sports & Fitness' },
  { phrase: 'cricket bat', category: 'Sports & Fitness' },
  { phrase: 'badminton racket', category: 'Sports & Fitness' },
  { phrase: 'tennis ball', category: 'Sports & Fitness' },
  { phrase: 't shirt', category: 'Clothing & Accessories' },
  { phrase: 'running shoes', category: 'Clothing & Accessories' },
];

const KEYWORD_TO_CATEGORY = new Map([
  // Electronics
  ['mouse', 'Electronics'],
  ['mice', 'Electronics'],
  ['keyboard', 'Electronics'],
  ['laptop', 'Electronics'],
  ['charger', 'Electronics'],
  ['adapter', 'Electronics'],
  ['headphone', 'Electronics'],
  ['earphone', 'Electronics'],
  ['earbud', 'Electronics'],
  ['headset', 'Electronics'],
  ['monitor', 'Electronics'],
  ['webcam', 'Electronics'],
  ['speaker', 'Electronics'],
  ['router', 'Electronics'],
  ['tablet', 'Electronics'],
  ['printer', 'Electronics'],
  ['ssd', 'Electronics'],
  ['cable', 'Electronics'],
  ['bluetooth', 'Electronics'],

  // Stationery
  ['notebook', 'Stationery'],
  ['notepad', 'Stationery'],
  ['journal', 'Stationery'],
  ['diary', 'Stationery'],
  ['pen', 'Stationery'],
  ['pencil', 'Stationery'],
  ['eraser', 'Stationery'],
  ['sharpener', 'Stationery'],
  ['highlighter', 'Stationery'],
  ['marker', 'Stationery'],
  ['stapler', 'Stationery'],
  ['staple', 'Stationery'],
  ['folder', 'Stationery'],
  ['binder', 'Stationery'],
  ['ruler', 'Stationery'],
  ['scissor', 'Stationery'],
  ['scissors', 'Stationery'],
  ['tape', 'Stationery'],
  ['glue', 'Stationery'],
  ['envelope', 'Stationery'],
  ['clipboard', 'Stationery'],

  // Grocery
  ['rice', 'Grocery'],
  ['sugar', 'Grocery'],
  ['wheat', 'Grocery'],
  ['atta', 'Grocery'],
  ['flour', 'Grocery'],
  ['salt', 'Grocery'],
  ['pasta', 'Grocery'],
  ['spaghetti', 'Grocery'],
  ['macaroni', 'Grocery'],
  ['noodle', 'Grocery'],
  ['lentil', 'Grocery'],
  ['dal', 'Grocery'],
  ['pulse', 'Grocery'],
  ['oat', 'Grocery'],
  ['cereal', 'Grocery'],
  ['cornflake', 'Grocery'],
  ['spice', 'Grocery'],
  ['vinegar', 'Grocery'],
  ['honey', 'Grocery'],
  ['bean', 'Grocery'],
  ['chickpea', 'Grocery'],
  ['tea', 'Grocery'],
  ['coffee', 'Grocery'],

  // Food & Bakery
  ['donut', 'Food & Bakery'],
  ['doughnut', 'Food & Bakery'],
  ['cake', 'Food & Bakery'],
  ['cupcake', 'Food & Bakery'],
  ['bread', 'Food & Bakery'],
  ['croissant', 'Food & Bakery'],
  ['muffin', 'Food & Bakery'],
  ['biscuit', 'Food & Bakery'],
  ['cookie', 'Food & Bakery'],
  ['pastry', 'Food & Bakery'],
  ['pastries', 'Food & Bakery'],
  ['bun', 'Food & Bakery'],
  ['bagel', 'Food & Bakery'],
  ['brownie', 'Food & Bakery'],
  ['pie', 'Food & Bakery'],
  ['toast', 'Food & Bakery'],
  ['chocolate', 'Food & Bakery'],
  ['candy', 'Food & Bakery'],
  ['chip', 'Food & Bakery'],
  ['chips', 'Food & Bakery'],
  ['cracker', 'Food & Bakery'],
  ['sandwich', 'Food & Bakery'],

  // Dairy & Beverages
  ['milk', 'Dairy & Beverages'],
  ['juice', 'Dairy & Beverages'],
  ['yogurt', 'Dairy & Beverages'],
  ['yoghurt', 'Dairy & Beverages'],
  ['curd', 'Dairy & Beverages'],
  ['cheese', 'Dairy & Beverages'],
  ['paneer', 'Dairy & Beverages'],
  ['butter', 'Dairy & Beverages'],
  ['cream', 'Dairy & Beverages'],
  ['lassi', 'Dairy & Beverages'],
  ['soda', 'Dairy & Beverages'],
  ['cola', 'Dairy & Beverages'],
  ['lemonade', 'Dairy & Beverages'],
  ['smoothie', 'Dairy & Beverages'],
  ['beverage', 'Dairy & Beverages'],

  // Personal Care
  ['soap', 'Personal Care'],
  ['shampoo', 'Personal Care'],
  ['conditioner', 'Personal Care'],
  ['toothpaste', 'Personal Care'],
  ['toothbrush', 'Personal Care'],
  ['mouthwash', 'Personal Care'],
  ['lotion', 'Personal Care'],
  ['moisturizer', 'Personal Care'],
  ['cleanser', 'Personal Care'],
  ['deodorant', 'Personal Care'],
  ['perfume', 'Personal Care'],
  ['sanitizer', 'Personal Care'],
  ['sunscreen', 'Personal Care'],
  ['razor', 'Personal Care'],
  ['tissue', 'Personal Care'],

  // Clothing & Accessories
  ['shirt', 'Clothing & Accessories'],
  ['tshirt', 'Clothing & Accessories'],
  ['jean', 'Clothing & Accessories'],
  ['jeans', 'Clothing & Accessories'],
  ['trouser', 'Clothing & Accessories'],
  ['pant', 'Clothing & Accessories'],
  ['pants', 'Clothing & Accessories'],
  ['jacket', 'Clothing & Accessories'],
  ['hoodie', 'Clothing & Accessories'],
  ['sweater', 'Clothing & Accessories'],
  ['coat', 'Clothing & Accessories'],
  ['sock', 'Clothing & Accessories'],
  ['shoe', 'Clothing & Accessories'],
  ['sneaker', 'Clothing & Accessories'],
  ['sandal', 'Clothing & Accessories'],
  ['cap', 'Clothing & Accessories'],
  ['hat', 'Clothing & Accessories'],
  ['belt', 'Clothing & Accessories'],
  ['scarf', 'Clothing & Accessories'],
  ['sunglass', 'Clothing & Accessories'],
  ['sunglasses', 'Clothing & Accessories'],
  ['backpack', 'Clothing & Accessories'],
  ['wallet', 'Clothing & Accessories'],
  ['watch', 'Clothing & Accessories'],
  ['glove', 'Clothing & Accessories'],

  // Home & Kitchen
  ['pan', 'Home & Kitchen'],
  ['saucepan', 'Home & Kitchen'],
  ['cookware', 'Home & Kitchen'],
  ['plate', 'Home & Kitchen'],
  ['bowl', 'Home & Kitchen'],
  ['mug', 'Home & Kitchen'],
  ['kettle', 'Home & Kitchen'],
  ['blender', 'Home & Kitchen'],
  ['toaster', 'Home & Kitchen'],
  ['broom', 'Home & Kitchen'],
  ['mop', 'Home & Kitchen'],
  ['towel', 'Home & Kitchen'],
  ['bedsheet', 'Home & Kitchen'],
  ['pillow', 'Home & Kitchen'],
  ['detergent', 'Home & Kitchen'],
  ['spoon', 'Home & Kitchen'],
  ['knife', 'Home & Kitchen'],
  ['knives', 'Home & Kitchen'],
  ['container', 'Home & Kitchen'],

  // Sports & Fitness
  ['dumbbell', 'Sports & Fitness'],
  ['kettlebell', 'Sports & Fitness'],
  ['yoga', 'Sports & Fitness'],
  ['football', 'Sports & Fitness'],
  ['basketball', 'Sports & Fitness'],
  ['cricket', 'Sports & Fitness'],
  ['badminton', 'Sports & Fitness'],
  ['tennis', 'Sports & Fitness'],
  ['racket', 'Sports & Fitness'],
  ['fitness', 'Sports & Fitness'],
]);

function normalizeText(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function singularize(token) {
  if (token.endsWith('ies') && token.length > 4) {
    return `${token.slice(0, -3)}y`;
  }
  if (token.endsWith('es') && token.length > 3) {
    return token.slice(0, -2);
  }
  if (token.endsWith('s') && token.length > 3) {
    return token.slice(0, -1);
  }
  return token;
}

/**
 * Automatically detects the most suitable category for a product name
 * using the local catalog and keyword-matching rules (no external AI API).
 */
export function detectCategory(productName) {
  const normalized = normalizeText(productName);
  if (!normalized) {
    return {
      category: '',
      matched: false,
      source: 'empty',
    };
  }

  // 1. Exact catalog item match
  for (const item of PRODUCT_CATALOG) {
    const itemNorm = normalizeText(item.name);
    if (
      normalized === itemNorm ||
      singularize(normalized) === singularize(itemNorm)
    ) {
      return {
        category: item.category,
        matched: true,
        source: 'catalog',
      };
    }
  }

  // 2. Multi-word phrase rules (checked longest/most specific first)
  for (const rule of PHRASE_RULES) {
    if (normalized.includes(rule.phrase)) {
      return {
        category: rule.category,
        matched: true,
        source: 'phrase',
      };
    }
  }

  // 3. Token-level keyword matching (handles variations like "Wireless Mouse" or "Gel Pens")
  const tokens = normalized.split(' ');
  for (let i = tokens.length - 1; i >= 0; i -= 1) {
    const token = tokens[i];
    const direct = KEYWORD_TO_CATEGORY.get(token);
    if (direct) {
      return {
        category: direct,
        matched: true,
        source: 'keyword',
      };
    }
    const singular = singularize(token);
    const fromSingular = KEYWORD_TO_CATEGORY.get(singular);
    if (fromSingular) {
      return {
        category: fromSingular,
        matched: true,
        source: 'keyword',
      };
    }
  }

  return {
    category: OTHER_CATEGORY,
    matched: false,
    source: 'fallback',
  };
}

/**
 * Returns searchable product suggestions with their suggested categories.
 * Supports typing new products not present in the catalog.
 */
export function getProductSuggestions(query, limit = 7) {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return [];
  }

  const scored = [];
  for (const item of PRODUCT_CATALOG) {
    const nameNorm = normalizeText(item.name);
    const keywordNorms = (item.keywords || []).map(normalizeText);

    let score = 0;
    if (nameNorm === normalizedQuery) {
      score = 100;
    } else if (nameNorm.startsWith(normalizedQuery)) {
      score = 80;
    } else if (nameNorm.includes(normalizedQuery)) {
      score = 60;
    } else if (keywordNorms.some((kw) => kw.startsWith(normalizedQuery))) {
      score = 45;
    } else if (keywordNorms.some((kw) => kw.includes(normalizedQuery))) {
      score = 30;
    }

    if (score > 0) {
      scored.push({
        name: item.name,
        category: item.category,
        score,
      });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  return scored.slice(0, limit).map(({ name, category }) => ({ name, category }));
}
