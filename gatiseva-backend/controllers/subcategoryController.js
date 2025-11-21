import Subcategory from '../models/Subcategory.js';
import Category from '../models/Category.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinary.js';

// @desc    Get all subcategories
// @route   GET /api/subcategories
// @access  Public
export const getSubcategories = async (req, res) => {
  try {
    const subcategories = await Subcategory.find({ isActive: true })
      .populate('category', 'name slug')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: subcategories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single subcategory by ID
// @route   GET /api/subcategories/:id
// @access  Public
export const getSubcategoryById = async (req, res) => {
  try {
    const subcategory = await Subcategory.findById(req.params.id)
      .populate('category', 'name slug');

    if (!subcategory || !subcategory.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Subcategory not found'
      });
    }

    res.json({
      success: true,
      data: subcategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get subcategories by category ID
// @route   GET /api/subcategories/category/:categoryId
// @access  Public
export const getSubcategoriesByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    const subcategories = await Subcategory.find({
      category: categoryId,
      isActive: true
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: subcategories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Create subcategory
// @route   POST /api/subcategories
// @access  Private/Admin
export const createSubcategory = async (req, res) => {
  try {
    const { name, description, category } = req.body;

    // Check if subcategory already exists in the category
    const existingSubcategory = await Subcategory.findOne({
      name,
      category
    });
    if (existingSubcategory) {
      return res.status(400).json({
        success: false,
        message: 'Subcategory with this name already exists in the category'
      });
    }

    // Verify category exists
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Upload image to Cloudinary
    let imageUrl = '';
    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.path, 'subcategories');
      imageUrl = uploadResult.url;
    }

    const subcategory = await Subcategory.create({
      name,
      description,
      category,
      image: imageUrl
    });

    // Add subcategory to category's subcategories array
    categoryExists.subcategories.push(subcategory._id);
    await categoryExists.save();

    await subcategory.populate('category', 'name slug');

    res.status(201).json({
      success: true,
      message: 'Subcategory created successfully',
      data: subcategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update subcategory
// @route   PUT /api/subcategories/:id
// @access  Private/Admin
export const updateSubcategory = async (req, res) => {
  try {
    const subcategory = await Subcategory.findById(req.params.id);

    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: 'Subcategory not found'
      });
    }

    const { name, description, category, isActive } = req.body;

    // Check if name is being changed and if it conflicts
    if (name && name !== subcategory.name) {
      const existingSubcategory = await Subcategory.findOne({
        name,
        category: category || subcategory.category,
        _id: { $ne: subcategory._id }
      });
      if (existingSubcategory) {
        return res.status(400).json({
          success: false,
          message: 'Subcategory with this name already exists in the category'
        });
      }
    }

    // If category is being changed, update both categories
    if (category && category !== subcategory.category.toString()) {
      // Remove from old category
      await Category.findByIdAndUpdate(subcategory.category, {
        $pull: { subcategories: subcategory._id }
      });

      // Add to new category
      const newCategory = await Category.findById(category);
      if (!newCategory) {
        return res.status(404).json({
          success: false,
          message: 'New category not found'
        });
      }
      newCategory.subcategories.push(subcategory._id);
      await newCategory.save();
    }

    // Handle new image
    let imageUrl = subcategory.image;
    if (req.file) {
      // Delete old image
      if (subcategory.image) {
        const publicId = subcategory.image.split('/').pop().split('.')[0];
        await deleteFromCloudinary(`subcategories/${publicId}`);
      }
      // Upload new image
      const uploadResult = await uploadToCloudinary(req.file.path, 'subcategories');
      imageUrl = uploadResult.url;
    }

    subcategory.name = name || subcategory.name;
    subcategory.description = description || subcategory.description;
    subcategory.category = category || subcategory.category;
    subcategory.image = imageUrl;
    subcategory.isActive = isActive !== undefined ? isActive : subcategory.isActive;

    await subcategory.save();
    await subcategory.populate('category', 'name slug');

    res.json({
      success: true,
      message: 'Subcategory updated successfully',
      data: subcategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete subcategory
// @route   DELETE /api/subcategories/:id
// @access  Private/Admin
export const deleteSubcategory = async (req, res) => {
  try {
    const subcategory = await Subcategory.findById(req.params.id);

    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: 'Subcategory not found'
      });
    }

    // Remove subcategory from category's subcategories array
    await Category.findByIdAndUpdate(subcategory.category, {
      $pull: { subcategories: subcategory._id }
    });

    // Delete image from Cloudinary
    if (subcategory.image) {
      const publicId = subcategory.image.split('/').pop().split('.')[0];
      await deleteFromCloudinary(`subcategories/${publicId}`);
    }

    await subcategory.deleteOne();

    res.json({
      success: true,
      message: 'Subcategory deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
