import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

dotenv.config();

const start = async () => {
  await connectDB();

  const categories = [
    { name: 'Fruits', slug: 'fruits', description: 'Fresh and seasonal fruits', image: 'https://example.com/fruits.jpg' },
    { name: 'Vegetables', slug: 'vegetables', description: 'Fresh vegetables and greens', image: 'https://example.com/vegetables.jpg' },
    { name: 'Dairy', slug: 'dairy', description: 'Milk, cheese, butter and dairy products', image: 'https://example.com/dairy.jpg' },
    { name: 'Snacks', slug: 'snacks', description: 'Chips, cookies, and snack items', image: 'https://example.com/snacks.jpg' },
    { name: 'Paan', slug: 'paan', description: 'Betel leaves and paan products', image: 'https://example.com/paan.jpg' },
  ];

  const products = [
    {
      name: 'Apple',
      slug: 'apple',
      description: 'Fresh red apples, rich in vitamins',
      price: 120,
      originalPrice: 150,
      category: null,
      images: [{ url: 'https://example.com/apple1.jpg', public_id: 'apple1', is_primary: true }, { url: 'https://example.com/apple2.jpg', public_id: 'apple2', is_primary: false }],
      stock: 100,
      unit: 'kg',
      weight: 1,
      tags: ['fruit', 'healthy', 'vitamin-c']
    },
    {
      name: 'Banana',
      slug: 'banana',
      description: 'Sweet and ripe bananas',
      price: 40,
      originalPrice: 50,
      category: null,
      images: [{ url: 'https://example.com/banana1.jpg', public_id: 'banana1', is_primary: true }],
      stock: 200,
      unit: 'dozen',
      weight: 1,
      tags: ['fruit', 'energy', 'potassium']
    },
    {
      name: 'Tomato',
      slug: 'tomato',
      description: 'Fresh red tomatoes',
      price: 30,
      originalPrice: 40,
      category: null,
      images: [{ url: 'https://example.com/tomato1.jpg', public_id: 'tomato1', is_primary: true }],
      stock: 150,
      unit: 'kg',
      weight: 1,
      tags: ['vegetable', 'cooking', 'salad']
    },
    {
      name: 'Potato',
      slug: 'potato',
      description: 'Fresh potatoes for cooking',
      price: 25,
      originalPrice: 30,
      category: null,
      images: [{ url: 'https://example.com/potato1.jpg', public_id: 'potato1', is_primary: true }],
      stock: 300,
      unit: 'kg',
      weight: 2,
      tags: ['vegetable', 'cooking', 'starch']
    },
    {
      name: 'Milk',
      slug: 'milk',
      description: 'Fresh cow milk, 1 liter pack',
      price: 65,
      originalPrice: 70,
      category: null,
      images: [{ url: 'https://example.com/milk1.jpg', public_id: 'milk1', is_primary: true }],
      stock: 50,
      unit: 'l',
      weight: 1,
      tags: ['dairy', 'protein', 'calcium']
    },
    {
      name: 'Cheese',
      slug: 'cheese',
      description: 'Processed cheese slices, 200g pack',
      price: 85,
      originalPrice: 100,
      category: null,
      images: [{ url: 'https://example.com/cheese1.jpg', public_id: 'cheese1', is_primary: true }],
      stock: 30,
      unit: 'pack',
      weight: 0.2,
      tags: ['dairy', 'protein', 'snack']
    },
    {
      name: 'Lays Chips',
      slug: 'lays-chips',
      description: 'Crispy potato chips, salted flavor',
      price: 20,
      originalPrice: 25,
      category: null,
      images: [{ url: 'https://example.com/chips1.jpg', public_id: 'chips1', is_primary: true }],
      stock: 100,
      unit: 'pack',
      weight: 0.1,
      tags: ['snack', 'chips', 'crispy']
    },
    {
      name: 'Oreo Cookies',
      slug: 'oreo-cookies',
      description: 'Chocolate cream cookies',
      price: 45,
      originalPrice: 50,
      category: null,
      images: [{ url: 'https://example.com/oreo1.jpg', public_id: 'oreo1', is_primary: true }],
      stock: 80,
      unit: 'pack',
      weight: 0.12,
      tags: ['snack', 'cookies', 'chocolate']
    },
    {
      name: 'Paan Leaves',
      slug: 'paan-leaves',
      description: 'Fresh betel leaves for paan',
      price: 15,
      originalPrice: 20,
      category: null,
      images: [{ url: 'https://example.com/paan1.jpg', public_id: 'paan1', is_primary: true }],
      stock: 25,
      unit: 'pack',
      weight: 0.05,
      tags: ['paan', 'traditional', 'leaves']
    },
    {
      name: 'Supari',
      slug: 'supari',
      description: 'Betel nuts for paan',
      price: 35,
      originalPrice: 45,
      category: null,
      images: [{ url: 'https://example.com/supari1.jpg', public_id: 'supari1', is_primary: true }],
      stock: 40,
      unit: 'pack',
      weight: 0.1,
      tags: ['paan', 'traditional', 'nuts']
    }
  ];

  try {
    // Create categories if not exist
    for (const category of categories) {
      await Category.updateOne({ name: category.name }, category, { upsert: true });
    }

    console.log('Categories created/updated');

    const allCategories = await Category.find();
    const categoryMap = {};
    allCategories.forEach(c => categoryMap[c.name.toLowerCase()] = c._id);

    // assign category IDs
    products.forEach(p => {
      const cat = p.name.includes('Apple') || p.name.includes('Banana')
        ? 'fruits'
        : p.name.includes('Tomato') || p.name.includes('Potato')
        ? 'vegetables'
        : p.name.includes('Milk') || p.name.includes('Cheese')
        ? 'dairy'
        : p.name.includes('Lays') || p.name.includes('Oreo')
        ? 'snacks'
        : 'paan';

      p.category = categoryMap[cat];
    });

    // Create products
    for (const product of products) {
      await Product.updateOne({ name: product.name }, product, { upsert: true });
    }

    console.log('Products seeded');

    // Create admin
    const adminExists = await User.findOne({ email: 'admin@gatiseva.com' });

    if (!adminExists) {
      await User.create({
        name: 'Super Admin',
        email: 'admin@gatiseva.com',
        password: 'admin123',
        phone: '9999999999',
        role: 'admin'
      });
    }

    console.log('Admin ready');

    process.exit();
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

start();
