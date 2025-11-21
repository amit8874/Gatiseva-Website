import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Subcategory from '../models/Subcategory.js';
import Banner from '../models/Banner.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import { uploadMultipleToCloudinary } from '../utils/cloudinary.js';
import * as XLSX from 'xlsx';

// @desc    Get dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalProducts,
      totalCategories,
      totalOrders,
      totalUsers,
      pendingOrders,
      totalRevenue
    ] = await Promise.all([
      Product.countDocuments({ isActive: true }),
      Category.countDocuments({ isActive: true }),
      Order.countDocuments(),
      User.countDocuments({ isActive: true }),
      Order.countDocuments({ status: 'pending' }),
      Order.aggregate([
        { $match: { paymentStatus: 'paid' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ])
    ]);

    const revenue = totalRevenue.length > 0 ? totalRevenue[0].total : 0;

    res.json({
      success: true,
      data: {
        totalProducts,
        totalCategories,
        totalOrders,
        totalUsers,
        pendingOrders,
        totalRevenue: revenue
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Bulk upload products via Excel
// @route   POST /api/admin/products/bulk-upload
// @access  Private/Admin
export const bulkUploadProducts = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an Excel file'
      });
    }

    const products = [];
    const errors = [];
    let inserted = 0;
    let updated = 0;
    let failed = 0;

    // Parse Excel file
    const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    // Parse Excel file - use header-based parsing for better reliability
    let rows;
    let columnIndices = {};
    try {
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      if (jsonData.length > 0) {
        const firstRow = jsonData[0];
        const looksLikeHeaders = firstRow && firstRow.some(cell =>
          cell && typeof cell === 'string' &&
          ['name', 'product', 'item', 'category', 'type', 'price', 'cost', 'unit', 'quantity', 'stock', 'image', 'description'].some(keyword =>
            cell.toString().toLowerCase().includes(keyword.toLowerCase())
          )
        );

        if (looksLikeHeaders) {
          // Find column indices based on headers
          const headers = firstRow.map(h => h ? h.toString().toLowerCase().trim() : '');
          columnIndices.name = headers.findIndex(h => h.includes('name') || h.includes('product') || h.includes('item'));
          columnIndices.category = headers.findIndex(h => h.includes('category') || h.includes('type'));
          columnIndices.subcategory = headers.findIndex(h => h.includes('subcategory') || h.includes('sub'));
          columnIndices.price = headers.findIndex(h => h.includes('price') || h.includes('cost'));
          columnIndices.mrp = headers.findIndex(h => h.includes('mrp') || h.includes('original'));
          columnIndices.unit = headers.findIndex(h => h.includes('unit') || h.includes('measure'));
          columnIndices.quantity = headers.findIndex(h => h.includes('quantity') || h.includes('stock') || h.includes('qty'));
          columnIndices.image = headers.findIndex(h => h.includes('image') || h.includes('img'));
          columnIndices.description = headers.findIndex(h => h.includes('description') || h.includes('desc'));

          // Skip header row
          rows = jsonData.slice(1);
        } else {
          // No headers, assume standard order
          columnIndices = {
            name: 0,
            category: 1,
            subcategory: 2,
            price: 3,
            mrp: 4,
            unit: 5,
            quantity: 6,
            image: 7,
            description: 8
          };
          rows = jsonData;
        }
      } else {
        rows = [];
      }
    } catch (error) {
      console.error('Excel parsing error:', error);
      rows = [];
    }

    for (let i = 0; i < rows.length; i++) {
      try {
        const row = rows[i];

        // Extract values using column indices
        const name = row[columnIndices.name];
        const categoryName = row[columnIndices.category];
        const subcategoryName = row[columnIndices.subcategory];
        const price = row[columnIndices.price];
        const mrp = row[columnIndices.mrp];
        const unit = row[columnIndices.unit];
        const quantity = row[columnIndices.quantity];
        const image = row[columnIndices.image];
        const description = row[columnIndices.description];

        // Validate empty rows - skip if all required fields are empty or undefined
        if ((!name || name.toString().trim() === '') &&
            (!categoryName || categoryName.toString().trim() === '') &&
            (!price || price.toString().trim() === '') &&
            (!quantity || quantity.toString().trim() === '')) {
          continue; // Skip empty rows
        }

        // Validate required fields with better handling
        const trimmedName = name?.toString().trim();
        const trimmedCategory = categoryName?.toString().trim();
        const trimmedPrice = price?.toString().trim();
        const trimmedQuantity = quantity !== undefined && quantity !== null ? quantity.toString().trim() : '';

        // Allow quantity to be 0 or empty string, but not undefined/null for required validation
        if (!trimmedName || !trimmedCategory || !trimmedPrice) {
          errors.push(`Row ${i + 2}: Missing required fields (name: '${trimmedName}', category: '${trimmedCategory}', price: '${trimmedPrice}')`);
          failed++;
          continue;
        }

        // Set default quantity if empty
        const finalQuantity = trimmedQuantity === '' ? '0' : trimmedQuantity;

        // Validate and convert price to number
        const parsedPrice = parseFloat(price);
        if (isNaN(parsedPrice) || parsedPrice < 0) {
          errors.push(`Row ${i + 2}: Invalid price value '${price}' - must be a positive number`);
          failed++;
          continue;
        }

        // Validate unit - extract unit from strings like "1 kg" or "2 dozen"
        const validUnits = ['kg', 'g', 'l', 'ml', 'pcs', 'pack', 'dozen'];
        let trimmedUnit = unit?.toString().trim() || 'pcs';

        // Extract unit from strings that might contain quantities (e.g., "1 kg" -> "kg")
        const lowerUnit = trimmedUnit.toLowerCase();
        const foundUnit = validUnits.find(validUnit => lowerUnit.includes(validUnit));
        if (foundUnit) {
          trimmedUnit = foundUnit;
        }

        if (!validUnits.includes(trimmedUnit)) {
          errors.push(`Row ${i + 2}: Invalid unit '${unit}' - must be one of: ${validUnits.join(', ')}`);
          failed++;
          continue;
        }

        // Find or create category
        let category = await Category.findOne({ name: categoryName.trim() });
        if (!category) {
          const baseSlug = categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
          let slug = baseSlug;
          let counter = 1;

          // Ensure slug uniqueness
          while (await Category.findOne({ slug })) {
            slug = `${baseSlug}-${counter}`;
            counter++;
          }

          category = await Category.create({
            name: categoryName.trim(),
            slug,
            description: `${categoryName.trim()} category`,
            image: 'https://placehold.co/200x200/cccccc/333?text=' + encodeURIComponent(categoryName.trim()) // Default placeholder image
          });
        }

        // Find or create subcategory if provided
        let subcategory = null;
        if (subcategoryName && typeof subcategoryName === 'string' && subcategoryName.trim()) {
          subcategory = await Subcategory.findOne({ name: subcategoryName.trim(), category: category._id });
          if (!subcategory) {
            subcategory = await Subcategory.create({
              name: subcategoryName.trim(),
              category: category._id,
              description: `${subcategoryName.trim()} subcategory`,
              image: 'https://placehold.co/200x200/cccccc/333?text=' + encodeURIComponent(subcategoryName.trim()) // Default placeholder image
            });
          }
        }

        // Check if product already exists
        const existingProduct = await Product.findOne({ name: name.trim() });

        // Generate unique slug
        const baseSlug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        let slug = baseSlug;
        let counter = 1;

        // Ensure slug uniqueness
        while (await Product.findOne({ slug })) {
          slug = `${baseSlug}-${counter}`;
          counter++;
        }

        const productData = {
          name: name.trim(),
          description: description?.trim() || '',
          price: parseFloat(price),
          originalPrice: mrp ? parseFloat(mrp) : parseFloat(price),
          category: category._id,
          subcategory: subcategory ? subcategory._id : null,
          images: image ? [{
            url: image.trim(),
            public_id: 'excel-upload-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
            is_primary: true
          }] : [],
          stock: parseInt(quantity),
          unit: trimmedUnit,
          slug,
          isActive: true
        };

        if (existingProduct) {
          // Update existing product
          await Product.findByIdAndUpdate(existingProduct._id, productData);
          updated++;
        } else {
          // Create new product
          await Product.create(productData);
          inserted++;
        }
      } catch (error) {
        errors.push(`Row ${i + 2}: ${error.message}`);
        failed++;
      }
    }

    res.json({
      success: true,
      message: `Upload completed. Inserted: ${inserted}, Updated: ${updated}, Failed: ${failed}`,
      data: {
        inserted,
        updated,
        failed,
        errorDetails: errors.slice(0, 10) // Show first 10 errors
      }
    });
  } catch (error) {
    console.error('Bulk upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during bulk upload'
    });
  }
};

// @desc    Get all products for admin
// @route   GET /api/admin/products
// @access  Private/Admin
export const getAdminProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const products = await Product.find()
      .populate('category', 'name')
      .populate('subcategory', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments();

    res.json({
      success: true,
      data: {
        products,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalProducts: total,
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all categories for admin
// @route   GET /api/admin/categories
// @access  Private/Admin
export const getAdminCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .populate('subcategories', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all orders for admin
// @route   GET /api/admin/orders
// @access  Private/Admin
export const getAdminOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const orders = await Order.find()
      .populate('user', 'name email phone')
      .populate('deliveryAddress')
      .populate('items.product', 'name price unit')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Order.countDocuments();

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalOrders: total,
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all users for admin
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAdminUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments();

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalUsers: total,
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
