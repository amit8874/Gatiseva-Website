import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Category from '../models/Category.js';
import Subcategory from '../models/Subcategory.js';

dotenv.config();

const categoriesData = [
  {
    "category": "Chicken, Meat & Fish",
    "subcategories": [
      "Exotic Meat",
      "Fish & Seafood",
      "Chicken",
      "Mutton",
      "Sausage, Salami & Ham"
    ]
  },
  {
    "category": "Pet Care",
    "subcategories": [
      "Dog Food & Treats",
      "Cat Food & Treats",
      "Pet Grooming & Accessories",
      "Cat Treats",
      "Accessories & Other Supplies",
      "Dog Treat",
      "Other Pet Supplies",
      "Pet Health & Supplements",
      "Pet Litter",
      "Pet Toys"
    ]
  },
  {
    "category": "Baby Care",
    "subcategories": [
      "Baby Diapers",
      "Baby Feeding Needs",
      "Baby Wipes",
      "Hygiene",
      "Baby's Health & Safety Tools",
      "Oral & Nasal Care",
      "Baby Gift Hampers",
      "Diapers & Wipes",
      "Baby Bathing Needs",
      "Baby Skin & Hair Care",
      "Baby Food",
      "Mom Care",
      "Other Diapering Needs",
      "Nursing"
    ]
  },
  {
    "category": "Magazines",
    "subcategories": [
      "Current Affairs & Business",
      "Business Books",
      "Current Affairs Books",
      "Children's Books",
      "Lifestyle Books",
      "Hobby Books",
      "Architecture Books"
    ]
  },
  {
    "category": "Sweet Tooth",
    "subcategories": [
      "Flavoured Yogurts",
      "Ice Cream & Frozen Dessert",
      "Indian Sweets",
      "Chocolates",
      "Chocolate Packs",
      "Chocolate Syrup",
      "Candies & Gum",
      "Mouth Fresheners",
      "Cakes and Rolls",
      "Chocolate Bars",
      "Filled Bars",
      "Wafer Chocolates",
      "Syrups"
    ]
  },
  {
    "category": "Tea, Coffee & Health Drinks",
    "subcategories": [
      "Vegan Drinks",
      "Tea",
      "Health Drinks",
      "Herbal Drinks",
      "Milk Drinks",
      "Coffee",
      "Leaf & Dust Tea",
      "Black Tea",
      "Vegan Milk",
      "Hot Chocolate Drink",
      "Health Drinks & Supplements",
      "Chocolate Health Drinks",
      "Exotic & Flavoured Tea",
      "Green Tea",
      "Roasted & Ground Coffee",
      "Instant Coffee",
      "Filter Coffee",
      "Coffee Bags"
    ]
  },
  {
    "category": "Beauty & Cosmetics",
    "subcategories": [
      "Hair Care",
      "Beauty and Makeup",
      "Eyeliner",
      "Mascara",
      "Lipstick",
      "BB & CC cream",
      "Makeup brushes",
      "Compact",
      "Foundation",
      "Nail color remover",
      "After shave",
      "Hair color",
      "Nail color/paints",
      "Primer",
      "Hair tools & accessories",
      "Eye accessories",
      "Nail accessories",
      "Body accessories",
      "Face Accessories",
      "Hair Serum",
      "Hair Oil",
      "Hair Mask",
      "Women's Razors & Trimmers",
      "Hair Removal",
      "Facial Kit",
      "Lip Scrubs, Masks & Serums",
      "Lip Balm",
      "Eye Creams & Masks",
      "Lip Tint",
      "Lip Primer",
      "Lip Liner",
      "Lip Gloss",
      "Shampoo",
      "Hair Spray, Gel & Wax",
      "Hair Oil, Masks & Serums",
      "Conditioners",
      "Fragrance Gift Sets",
      "Women's Fragrance",
      "Men's Fragrance",
      "Makeup Fixer",
      "Contour & Bronzer",
      "Concealer",
      "Toners & Mists",
      "Face Cream & Gel"
    ]
  },
  {
    "category": "Dairy, Bread & Eggs",
    "subcategories": [
      "Cheese",
      "Curd & Yogurt",
      "Condensed Milk",
      "Gourmet Cheese",
      "Buns & Pav",
      "Milk",
      "Paneer & Tofu",
      "Butter & More",
      "Bread",
      "Cream & Whitener",
      "Oats",
      "Granola",
      "Muesli",
      "Kids Cereals",
      "Flakes",
      "Curd",
      "Yogurt",
      "Eggs",
      "Peanut Butter",
      "Poha",
      "Chocolate Spreads",
      "Honey"
    ]
  },
  {
    "category": "Breakfast & Instant Food",
    "subcategories": [
      "Energy Bars",
      "Breakfast Cereal",
      "Noodles",
      "Soup",
      "Instant Mixes",
      "Pasta",
      "Plant Based Meat",
      "Vermicelli",
      "Ready to Eat",
      "Frozen Non-Veg Snacks",
      "Frozen Veg Snacks",
      "Batter",
      "Herbs & Seasoning"
    ]
  },
  {
    "category": "Atta, Rice & Dal",
    "subcategories": [
      "Moong & Masoor",
      "Rice",
      "Besan, Sooji & Maida",
      "Poha, Daliya & Other Grains",
      "Rajma, Chhole & Others",
      "Urad",
      "Pesticide-Free Pulses",
      "Chana",
      "Toor",
      "Arhar",
      "Sonamasuri & Kolam Rice",
      "Ponni Rice",
      "Basmati Rice",
      "Soya",
      "Rajma",
      "Flours",
      "Moong",
      "Sooji",
      "Maida",
      "Besan",
      "Atta",
      "Kabuli Chana",
      "Dried Peas"
    ]
  },
  {
    "category": "Cleaning Essentials",
    "subcategories": [
      "Shoe Polish & Brush",
      "Detergent Powder & Bars",
      "Laundry Additives",
      "Toilet Cleaners & More",
      "Liquid Detergents",
      "Cleaning Tools",
      "Disinfectant & More",
      "Garbage Bags",
      "Car Fresheners",
      "Air Fresheners",
      "Floor Cleaners & More",
      "Multi-Purpose Disinfectants",
      "Dishwashing Gels & Powders",
      "Dishwashing Bars",
      "Scrubbers & Cleaning Aids",
      "Dishwashing Accessories",
      "Detergent Bars",
      "Detergent Powder & Bars",
      "Brooms & Mops",
      "Wipers"
    ]
  },
  {
    "category": "Digital Goods",
    "subcategories": [
      "Antivirus",
      "System Utilities"
    ]
  },
  {
    "category": "Personal Care",
    "subcategories": [
      "Shampoo & Conditioner",
      "Body Moisturizers & More",
      "Hair Colour & More",
      "Men's Grooming",
      "Cosmetics",
      "Soaps",
      "Hand & Foot Care",
      "Handwash",
      "Hair Oil & Serum",
      "Bath & Body Kits",
      "Oral Care",
      "Feminine Care",
      "Shower Gels & Scrubs",
      "Deodorants & Powders",
      "Facial Care",
      "Women's Grooming"
    ]
  },
  {
    "category": "Jewellery",
    "subcategories": []
  },
  {
    "category": "Organic & Gourmet",
    "subcategories": [
      "Baby Food",
      "Snacks & Munchies",
      "Breakfast & More",
      "Healthy Proteins",
      "Beverages",
      "Oil & Ghee",
      "Pulses & Millets",
      "Flour",
      "Spices & Vinegar",
      "Dairy Products",
      "Veggies and Fruits",
      "Cookies & Wafers",
      "Cooking Essentials",
      "Chocolates & Candies",
      "Sauces & Spreads",
      "Noodles & Pasta",
      "Tea & Coffee",
      "Rice & Rice Products",
      "Organic Salt",
      "Dry Fruits, Nuts & Seeds"
    ]
  },
  {
    "category": "Paan Corner",
    "subcategories": [
      "Hookah Needs",
      "Paan",
      "Cigarettes & Tobacco",
      "Smoking Needs"
    ]
  },
  {
    "category": "Pharma & Wellness",
    "subcategories": [
      "Healthcare Devices",
      "Cough & Cold",
      "Adult Nutritional Drinks",
      "Personal Body Massagers",
      "Lubricants and Enhancers",
      "Wound Care And Pain Relief",
      "Everyday Medicines",
      "Skin Treatment",
      "Vitamins & Daily Nutrition",
      "Smoking Cessation",
      "Digestive Care",
      "Supplements",
      "Adult Diapers",
      "Condoms",
      "Other Pharma",
      "Beauty Supplements",
      "Antiseptic Liquid",
      "Masks & Sanitizers",
      "Pre & Post Workout",
      "Sexual Wellness"
    ]
  },
  {
    "category": "Cold Drinks & Juices",
    "subcategories": [
      "Energy Drinks",
      "Coldpress",
      "Coconut Water",
      "Concentrates & Syrups",
      "Sharbat",
      "Mango Drink",
      "Flavored Milk",
      "Lassi",
      "Specialty Milk",
      "Soda",
      "Cold Drink in Bottles",
      "Cocktail Mixers/Tonic Waters",
      "Cold Drink in a Can",
      "Ice Cubes",
      "Mineral Water",
      "Non-Alcoholic Drinks",
      "Glucose Energy Drink",
      "Water & Ice Cubes",
      "Fruit Juices",
      "Cold Coffee",
      "Iced Tea",
      "100% Juice",
      "Soft Drinks",
      "Soda & Mixers"
    ]
  },
  {
    "category": "Ice Cream & Frozen Desserts",
    "subcategories": [
      "Tubs",
      "Sticks",
      "Sandwiches, Cakes, and Other",
      "Cups",
      "Cones"
    ]
  },
  {
    "category": "Bakery & Biscuits",
    "subcategories": [
      "Cookies",
      "Cream Biscuits",
      "Rusks & Wafers",
      "Sweet & Salty",
      "Glucose & Marie",
      "Healthy & Digestive",
      "Baking Ingredients & Mixes",
      "Gourmet Bakery",
      "Specialty Breads",
      "Milk & White Breads",
      "Fresh Muffins & Cake",
      "Fresh Bakery",
      "Buns, Pavs & Pizza Base",
      "Brown & Multigrain Breads"
    ]
  },
  {
    "category": "Sauces & Spreads",
    "subcategories": [
      "Cooking Sauces & Paste",
      "Dips & Spreads",
      "Jams",
      "Honey",
      "Chocolate Spreads",
      "Chutney & Pickle",
      "Asian Sauces",
      "Tomato & Chilli Ketchups",
      "Chyawanprash",
      "Salad Dressings",
      "Peanut Butter"
    ]
  },
  {
    "category": "Munchies",
    "subcategories": [
      "Namkeen Snacks",
      "Papad & Fryums",
      "Popcorn",
      "Nachos",
      "Healthy Snacks",
      "Chips & Crisps",
      "Bhujia & Mixtures"
    ]
  },
  {
    "category": "Home & Office",
    "subcategories": [
      "Soft Toys & Greeting Cards",
      "Games",
      "Collectible Toy Guns & Accessories",
      "DIY and Learning",
      "Bags",
      "Party Essentials",
      "Kids Toys & More",
      "Repellents",
      "Bathroom Essentials",
      "Pooja Needs",
      "Stationery Needs",
      "Kitchen & Dining Needs",
      "Tissues & Disposables",
      "Fresheners",
      "Electrical Accessories",
      "Electronic Accessories",
      "Home Decor & Storage",
      "Festive & Occasion Needs",
      "Clothing, Footwear & Accessories",
      "Home & Kitchen Appliances",
      "Books",
      "Sports, Fitness & Outdoors",
      "Trimmers",
      "Hair Dryer",
      "Weighing Machines & Massagers",
      "Mixer Grinders",
      "Fans",
      "Electric Kettles",
      "Choppers",
      "Iron",
      "Toasters",
      "Clocks & Calculators"
    ]
  },
  {
    "category": "Vegetables & Fruits",
    "subcategories": [
      "Exotics & Premium",
      "Freshly Cut & Sprouts",
      "Gourmet Mushroom",
      "Organic & Hydroponic",
      "Combo Offer",
      "Fruits",
      "Flowers & Leaves",
      "Fresh Juice & Dips",
      "Frozen Indian Breads",
      "Frozen Veg",
      "Fresh Vegetables",
      "Frozen Peas & Corn",
      "Frozen Potato Snacks",
      "Other Frozen Vegetables",
      "Hydroponics",
      "Leafies & Herbs",
      "Other Frozen Snacks"
    ]
  },
  {
    "category": "Masala, Oil & More",
    "subcategories": [
      "Powdered Masala",
      "Dates & Seeds",
      "Oil",
      "Whole Spices",
      "Salt, Sugar & Jaggery",
      "Ghee & Vanaspati",
      "Dry Fruits"
    ]
  },
  {
    "category": "Toys & Games",
    "subcategories": [
      "Rattles",
      "Light & Musical Toys",
      "Tents & Pools",
      "Sports Toys",
      "Teddy Bears",
      "Cartoon Characters",
      "Animal Toys",
      "Novelty Toys",
      "Writing Pad Toys, Laptop Toys & Tablet Toys",
      "Science Project Kits",
      "Learning Toys",
      "Building & Block Toys",
      "Dolls & Accessories",
      "Puzzles",
      "Games for Adults",
      "Cube Games",
      "Card Games",
      "Board Games",
      "Slime",
      "Clay & Dough",
      "Art & Craft Kits",
      "Remote Control Toys",
      "Model Toy Vehicles",
      "Battle Toys",
      "Action Figures",
      "Toddler & Baby Toys",
      "Soft Toys",
      "Learning & Education Toys",
      "Dolls & Play Sets",
      "Cards, Puzzles & Board Games",
      "Art & Craft Games",
      "Action Toys & Toy Vehicles"
    ]
  },
  {
    "category": "Books",
    "subcategories": [
      "Travel & Tourism Books",
      "Subject Reference & Learning Books",
      "Sports Books",
      "Society & Social Sciences Books",
      "Self Help Books",
      "Science & Technology Books",
      "Religion & Spirituality Books",
      "Political Books",
      "Poetry Books",
      "History Books",
      "Health, Fitness & Nutrition Books",
      "Cook Books",
      "Business, Economics & Finance Books",
      "Analysis & Strategy Books",
      "Activity Books for Adults",
      "Short Stories Books",
      "Science Fiction Books",
      "Romance Books",
      "Mystery & Thriller Books",
      "Literature / Classics Books",
      "Humour Books",
      "Horror Books",
      "Historical & Mythological Books",
      "Fantasy Books",
      "Contemporary Books",
      "Action & Adventure Books",
      "Children's Activity Books",
      "Non Fiction Books",
      "Manga & Graphic Novels",
      "Fiction Books",
      "Children's Books",
      "Biographies & Memoirs"
    ]
  },
  {
    "category": "Stores",
    "subcategories": [
      "Print Store",
      "Rakhi Gifts",
      "E-Cards",
      "E-Gift Cards"
    ]
  }
];

const normalizeName = (name) => {
  return name.trim().replace(/\s+/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

const parseDataset = (data) => {
  const lines = data.trim().split('\n').map(line => line.trim()).filter(line => line);
  const categories = [];
  let currentCategory = null;

  for (const line of lines) {
    if (line === '') continue;
    if (!currentCategory || line.includes(',')) {
      // New category
      currentCategory = {
        name: normalizeName(line),
        subcategories: []
      };
      categories.push(currentCategory);
    } else {
      // Subcategory
      currentCategory.subcategories.push(normalizeName(line));
    }
  }

  return categories;
};

const start = async () => {
  await connectDB();

  const parsedCategories = categoriesData;

  try {
    // Clear existing categories and subcategories
    await Subcategory.deleteMany({});
    await Category.deleteMany({});
    console.log('Existing categories and subcategories cleared');
    for (const catData of parsedCategories) {
      // Create or update category
      let category = await Category.findOne({ name: catData.category });
      if (!category) {
        category = new Category({
          name: catData.category,
          slug: catData.category.toLowerCase().replace(/[^a-z0-9]/g, '-'),
          description: `Products under ${catData.category}`,
          image: 'https://example.com/default-category.jpg', // Placeholder image
          subcategories: []
        });
        await category.save();
      }

      // Create subcategories
      const subcategoryIds = [];
      for (const subName of catData.subcategories) {
        let subcategory = await Subcategory.findOne({ name: subName, category: category._id });
        if (!subcategory) {
          subcategory = new Subcategory({
            name: subName,
            description: `Subcategory under ${catData.category}`,
            category: category._id,
            image: 'https://example.com/default-subcategory.jpg' // Placeholder image
          });
          await subcategory.save();
        }
        subcategoryIds.push(subcategory._id);
      }

      // Update category with subcategories
      category.subcategories = subcategoryIds;
      await category.save();
    }

    console.log('Categories and subcategories seeded successfully');
    process.exit();
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

start();
