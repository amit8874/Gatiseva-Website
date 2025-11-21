import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Subcategory from '../models/Subcategory.js';
import { uploadToCloudinary, deleteFromCloudinary, uploadMultipleToCloudinary } from '../utils/cloudinary.js';
import { v2 as cloudinary } from 'cloudinary';

// @desc    Get all products
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const { category, subcategory, search, minPrice, maxPrice, sort } = req.query;

    // Build filter object
    let filter = { isActive: true };

    if (category) {
      // Find category by name (case insensitive)
      const cat = await Category.findOne({ name: new RegExp(`^${category}$`, 'i') });
      if (cat) {
        filter.category = cat._id;
      } else {
        // If no category found, return empty results
        return res.json({
          success: true,
          data: {
            products: [],
            pagination: {
              currentPage: page,
              totalPages: 0,
              totalProducts: 0,
              hasNext: false,
              hasPrev: false
            }
          }
        });
      }
    }

    if (subcategory) {
      // Find subcategory by name (case insensitive)
      const subcat = await Subcategory.findOne({ name: new RegExp(`^${subcategory}$`, 'i') });
      if (subcat) {
        filter.subcategory = subcat._id;
      } else {
        // If no subcategory found, return empty results
        return res.json({
          success: true,
          data: {
            products: [],
            pagination: {
              currentPage: page,
              totalPages: 0,
              totalProducts: 0,
              hasNext: false,
              hasPrev: false
            }
          }
        });
      }
    }

    if (search) {
      filter.$text = { $search: search };
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    // Build sort object
    let sortOption = {};
    if (sort) {
      switch (sort) {
        case 'price_asc':
          sortOption = { price: 1 };
          break;
        case 'price_desc':
          sortOption = { price: -1 };
          break;
        case 'rating':
          sortOption = { rating: -1 };
          break;
        case 'newest':
          sortOption = { createdAt: -1 };
          break;
        default:
          sortOption = { createdAt: -1 };
      }
    } else {
      sortOption = { createdAt: -1 };
    }

    const products = await Product.find(filter)
      .populate('category', 'name slug')
      .populate('subcategory', 'name')
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(filter);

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
    console.error('Error getting products:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// @desc    Get single product by ID (for backward compatibility)
// @route   GET /api/products/id/:id
// @access  Public
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name slug')
      .populate('subcategory', 'name description');

    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single product by slug or ID (backward compatibility)
// @route   GET /api/products/:slug
// @access  Public
export const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    // Check if the parameter looks like a MongoDB ObjectId (24 hex characters)
    const isObjectId = /^[a-f\d]{24}$/i.test(slug);

    let product;
    if (isObjectId) {
      // If it looks like an ObjectId, try to find by ID first
      product = await Product.findById(slug)
        .populate('category', 'name slug')
        .populate('subcategory', 'name description');
    }

    // If not found by ID or not an ObjectId, try by slug
    if (!product) {
      product = await Product.findOne({ slug, isActive: true })
        .populate('category', 'name slug')
        .populate('subcategory', 'name description');
    }

    if (!product || (!isObjectId && !product.isActive)) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Create product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res) => {
  try {
    console.log('=== CREATE PRODUCT REQUEST ===');
    console.log('Body:', req.body);
    console.log('Files:', req.files);
    console.log('File:', req.file);

    const { name, description, price, originalPrice, category, subcategory, stock, unit, weight, tags, isActive, isFeatured, exchangeable, refundable, manufacturingDate, expiryDate } = req.body;

    // Validation
    if (!name || !description || !price || !category) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: name, description, price, category'
      });
    }

    // Check if product already exists
    const existingProduct = await Product.findOne({ name });
    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: 'Product with this name already exists'
      });
    }

    // Generate slug
    const baseSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    let slug = baseSlug;
    let counter = 1;

    // Ensure slug uniqueness
    while (await Product.findOne({ slug })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    console.log('Generated slug:', slug);

    // Upload images to Cloudinary
    let imageUrls = [];
    try {
      // Handle multiple images
      if (req.files && req.files.images && req.files.images.length > 0) {
        console.log('Uploading multiple images:', req.files.images.length);
        const uploadPromises = req.files.images.map(async (file, index) => {
          const publicId = `${slug}_${index + 1}`; // Use slug with index for unique public_id
          return await uploadToCloudinary(file, 'products', null, publicId);
        });
        const uploadResults = await Promise.all(uploadPromises);
        imageUrls = uploadResults.map(result => ({
          url: result.url,
          public_id: result.public_id,
          is_primary: false
        }));
        console.log('Multiple images uploaded:', imageUrls.length);
      }

      // Handle thumbnail
      if (req.files && req.files.thumbnail && req.files.thumbnail.length > 0) {
        console.log('Uploading thumbnail');
        const thumbnailResult = await uploadToCloudinary(req.files.thumbnail[0], 'products', null, slug);
        const thumbnailObj = {
          url: thumbnailResult.url,
          public_id: thumbnailResult.public_id,
          is_primary: true
        };
        // Add thumbnail as the first image
        imageUrls.unshift(thumbnailObj);
        console.log('Thumbnail uploaded');
      }
    } catch (uploadError) {
      console.error('Cloudinary upload error:', uploadError);
      return res.status(500).json({
        success: false,
        message: 'Failed to upload images to Cloudinary',
        error: uploadError.message
      });
    }

    console.log('Final image URLs:', imageUrls);

    // Prepare product data
    const productData = {
      name,
      description,
      price: parseFloat(price),
      originalPrice: originalPrice ? parseFloat(originalPrice) : undefined,
      category,
      subcategory: subcategory || undefined,
      images: imageUrls,
      stock: stock ? parseInt(stock) : 1,
      unit: unit || 'pcs',
      weight: weight ? parseFloat(weight) : undefined,
      slug,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      isActive: isActive !== undefined ? isActive === 'true' : true,
      isFeatured: isFeatured !== undefined ? isFeatured === 'true' : false,
      exchangeable: exchangeable !== undefined ? exchangeable === 'true' : false,
      refundable: refundable !== undefined ? refundable === 'true' : false
    };

    // Add dates if provided
    if (manufacturingDate) {
      productData.manufacturingDate = new Date(manufacturingDate);
    }
    if (expiryDate) {
      productData.expiryDate = new Date(expiryDate);
    }

    console.log('Creating product with data:', productData);

    const product = await Product.create(productData);

    await product.populate('category', 'name slug');
    await product.populate('subcategory', 'name');

    console.log('Product created successfully:', product._id);

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    console.error('Error creating product:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      body: req.body,
      files: req.files
    });
    res.status(500).json({
      success: false,
      message: 'Server error creating product',
      error: error.message
    });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const { name, description, price, originalPrice, category, subcategory, stock, unit, weight, tags, isActive, isFeatured } = req.body;

    // Check if name is being changed and if it conflicts
    if (name && name !== product.name) {
      const existingProduct = await Product.findOne({ name });
      if (existingProduct) {
        return res.status(400).json({
          success: false,
          message: 'Product with this name already exists'
        });
      }
    }

    // Generate new slug if name changed
    let slug = product.slug;
    if (name && name !== product.name) {
      const baseSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
      slug = baseSlug;
      let counter = 1;

      // Ensure slug uniqueness
      while (await Product.findOne({ slug, _id: { $ne: product._id } })) {
        slug = `${baseSlug}-${counter}`;
        counter++;
      }
    }

    // Handle new images
    let imageUrls = product.images;
    if (req.files && req.files.images && req.files.images.length > 0) {
      const uploadPromises = req.files.images.map(async (file, index) => {
        const publicId = `${product.slug}_${Date.now()}_${index + 1}`; // Use slug with timestamp and index for unique public_id
        return await uploadToCloudinary(file, 'products', null, publicId);
      });
      const uploadResults = await Promise.all(uploadPromises);
      imageUrls = [...imageUrls, ...uploadResults.map(result => ({
        url: result.url,
        public_id: result.public_id
      }))];
    }

    product.name = name || product.name;
    product.slug = slug;
    product.description = description || product.description;
    product.price = price || product.price;
    product.originalPrice = originalPrice !== undefined ? originalPrice : product.originalPrice;
    product.category = category || product.category;
    product.subcategory = subcategory || product.subcategory;
    product.images = imageUrls;
    product.stock = stock !== undefined ? stock : product.stock;
    product.unit = unit || product.unit;
    product.weight = weight !== undefined ? weight : product.weight;
    product.tags = tags ? tags.split(',').map(tag => tag.trim()) : product.tags;
    product.isActive = isActive !== undefined ? isActive : product.isActive;
    product.isFeatured = isFeatured !== undefined ? isFeatured : product.isFeatured;

    await product.save();
    await product.populate('category', 'name slug');
    await product.populate('subcategory', 'name');

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Delete images from Cloudinary
    if (product.images && product.images.length > 0) {
      for (const image of product.images) {
        // Handle both old format (string URLs) and new format (objects with public_id)
        if (typeof image === 'string') {
          // For old format, try to extract public_id from URL or skip
          console.warn('Skipping image deletion for legacy format:', image);
          continue;
        } else if (image.public_id) {
          await deleteFromCloudinary(image.public_id);
        }
      }
    }

    await product.deleteOne();

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get products by category
// @route   GET /api/products/category/:categoryId
// @access  Public
export const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const products = await Product.find({
      category: categoryId,
      isActive: true
    })
      .populate('category', 'name slug')
      .populate('subcategory', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments({
      category: categoryId,
      isActive: true
    });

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

// @desc    Get products by category name
// @route   GET /api/products/category/:categoryName
// @access  Public
export const getProductsByCategoryName = async (req, res) => {
  try {
    const { categoryName } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20; // Larger limit for category pages
    const skip = (page - 1) * limit;

    // Find category by name (case insensitive)
    const category = await Category.findOne({
      name: new RegExp(`^${categoryName}$`, 'i')
    });

    if (!category) {
      return res.json({
        success: true,
        data: {
          products: [],
          category: null,
          pagination: {
            currentPage: page,
            totalPages: 0,
            totalProducts: 0,
            hasNext: false,
            hasPrev: false
          }
        }
      });
    }

    const products = await Product.find({
      category: category._id,
      isActive: true
    })
      .populate('category', 'name slug')
      .populate('subcategory', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments({
      category: category._id,
      isActive: true
    });

    res.json({
      success: true,
      data: {
        products,
        category: {
          _id: category._id,
          name: category.name,
          slug: category.slug,
          description: category.description
        },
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

// @desc    Get products by category slug
// @route   GET /api/products/category/slug/:slug
// @access  Public
export const getProductsByCategorySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20; // Larger limit for category pages
    const skip = (page - 1) * limit;

    // Find category by slug
    const category = await Category.findOne({ slug });

    if (!category || !category.isActive) {
      return res.json({
        success: true,
        data: {
          products: [],
          category: null,
          pagination: {
            currentPage: page,
            totalPages: 0,
            totalProducts: 0,
            hasNext: false,
            hasPrev: false
          }
        }
      });
    }

    const products = await Product.find({
      category: category._id,
      isActive: true
    })
      .populate('category', 'name slug')
      .populate('subcategory', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments({
      category: category._id,
      isActive: true
    });

    res.json({
      success: true,
      data: {
        products,
        category: {
          _id: category._id,
          name: category.name,
          slug: category.slug,
          description: category.description
        },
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

// @desc    Search products
// @route   GET /api/products/search
// @access  Public
export const searchProducts = async (req, res) => {
  try {
    const { query: searchQuery } = req.query;

    if (!searchQuery || !searchQuery.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    // Use regex search on name field with case-insensitive option
    const products = await Product.find({
      name: { $regex: searchQuery.trim(), $options: "i" },
      isActive: true
    })
    .select('name price slug images')
    .limit(15);

    // Transform the results to include only the first image URL
    const results = products.map(product => ({
      _id: product._id,
      name: product.name,
      price: product.price,
      slug: product.slug,
      image: product.images && product.images.length > 0 ? product.images[0].url : null
    }));

    res.json({
      success: true,
      results
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// @desc    Bulk upload product images from ZIP
// @route   POST /api/admin/products/bulk-upload-images
// @access  Private/Admin
export const bulkUploadImages = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No ZIP file uploaded'
      });
    }

    const { extractImagesFromZip, validateImageFile, processFileNameForMatching, normalizeForMatching, generateSlugFromName } = await import('../utils/zipUtils.js');

    // Extract images from ZIP
    const extractedImages = extractImagesFromZip(req.file.buffer);

    if (extractedImages.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid images found in ZIP file'
      });
    }

    // Validate all images
    const validImages = [];
    const invalidFiles = [];

    for (const image of extractedImages) {
      const validation = validateImageFile(image.fileName, image.buffer);
      if (validation.valid) {
        validImages.push(image);
      } else {
        invalidFiles.push({
          fileName: image.fileName,
          error: validation.error
        });
      }
    }

    if (validImages.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid images found',
        invalidFiles
      });
    }

    // Upload images to Cloudinary
    const uploadPromises = validImages.map(async (image) => {
      try {
        // Generate slug from filename for consistent naming
        const slug = image.fileName.replace(/\.[^/.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        const result = await uploadToCloudinary(image.buffer, 'products', null, slug);
        return {
          fileName: image.fileName,
          url: result.url,
          public_id: result.public_id,
          success: true
        };
      } catch (error) {
        return {
          fileName: image.fileName,
          error: error.message,
          success: false
        };
      }
    });

    const uploadResults = await Promise.all(uploadPromises);
    const successfulUploads = uploadResults.filter(result => result.success);
    const failedUploads = uploadResults.filter(result => !result.success);

    // Auto-match and update products
    const matchedProducts = [];
    const unmatchedFiles = [];

    for (const upload of successfulUploads) {
      const processedFileName = processFileNameForMatching(upload.fileName);
      const normalizedFileName = normalizeForMatching(processedFileName);

      // Try multiple matching strategies
      let product = null;

      // 1. Exact match with slug
      product = await Product.findOne({ slug: processedFileName });

      // 2. If not found, try normalized match with slug
      if (!product) {
        product = await Product.findOne({ slug: normalizedFileName });
      }

      // 3. If not found, try match with image_code
      if (!product) {
        product = await Product.findOne({ image_code: processedFileName });
      }

      // 4. If not found, try normalized match with image_code
      if (!product) {
        product = await Product.findOne({ image_code: normalizedFileName });
      }

      // 5. If still not found, try direct match with product name (case insensitive)
      if (!product) {
        product = await Product.findOne({
          name: { $regex: `^${processedFileName}$`, $options: 'i' }
        });
      }

      // 6. If still not found, try normalized match with product name
      if (!product) {
        const normalizedProductName = normalizeForMatching(processedFileName);
        product = await Product.findOne({
          name: { $regex: normalizedProductName, $options: 'i' }
        });
      }

      // 7. If still not found, try to match against product names by generating slugs
      if (!product) {
        const allProducts = await Product.find({}).select('name slug');
        for (const prod of allProducts) {
          const productSlug = generateSlugFromName(prod.name);
          if (productSlug === processedFileName || productSlug === normalizedFileName) {
            // Fetch the full product document
            product = await Product.findById(prod._id);
            break;
          }
        }
      }

      if (product) {
        // Add image to product (set first as primary, others as secondary)
        const isPrimary = product.images.length === 0;

        // Use product slug as the public_id for better organization
        const slugBasedPublicId = `products/${product.slug}_${Date.now()}`;

        // Update the image in Cloudinary with the slug-based public_id
        try {
          const renameResult = await cloudinary.uploader.rename(upload.public_id, slugBasedPublicId);
          upload.public_id = renameResult.public_id;
          upload.url = renameResult.secure_url;
        } catch (renameError) {
          console.warn(`Could not rename image to slug-based ID: ${renameError.message}`);
        }

        product.images.push({
          url: upload.url,
          public_id: upload.public_id,
          is_primary: isPrimary
        });

        // Ensure required fields are present before saving
        if (!product.description || product.description.trim() === '') {
          product.description = `Product: ${product.name}`;
        }
        if (!product.stock && product.stock !== 0) {
          product.stock = 1;
        }
        if (!product.unit) {
          product.unit = 'pcs';
        }

        try {
          await product.save();
        } catch (saveError) {
          console.error(`Error saving product ${product.name}:`, saveError);
          // Continue with next upload instead of failing the entire batch
          continue;
        }
        matchedProducts.push({
          productId: product._id,
          productName: product.name,
          fileName: upload.fileName,
          url: upload.url
        });
      } else {
        unmatchedFiles.push(upload.fileName);
      }
    }

    res.json({
      success: true,
      message: `Bulk image upload completed`,
      data: {
        uploaded: validImages.length,
        successfulUploads: successfulUploads.length,
        failedUploads: failedUploads.length,
        matched: matchedProducts.length,
        unmatched: unmatchedFiles.length,
        updatedProducts: matchedProducts,
        unmatchedFiles: [...unmatchedFiles, ...failedUploads.map(f => f.fileName)],
        uploadErrors: failedUploads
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
