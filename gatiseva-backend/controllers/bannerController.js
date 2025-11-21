import Banner from '../models/Banner.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinary.js';

// @desc    Get all banners
// @route   GET /api/banners
// @access  Public
export const getBanners = async (req, res) => {
  try {
    const { position } = req.query;

    let filter = { isActive: true };

    // Filter by current date
    const now = new Date();
    filter.startDate = { $lte: now };
    filter.$or = [
      { endDate: { $exists: false } },
      { endDate: null },
      { endDate: { $gte: now } }
    ];

    if (position) {
      filter.position = position;
    }

    const banners = await Banner.find(filter)
      .sort({ order: 1, createdAt: -1 });

    res.json({
      success: true,
      data: banners
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single banner
// @route   GET /api/banners/:id
// @access  Public
export const getBannerById = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found'
      });
    }

    res.json({
      success: true,
      data: banner
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Create banner
// @route   POST /api/banners
// @access  Private/Admin
export const createBanner = async (req, res) => {
  try {
    const { title, description, link, position, order, startDate, endDate } = req.body;

    // Upload image to Cloudinary
    let imageUrl = '';
    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.path, 'banners');
      imageUrl = uploadResult.url;
    }

    const banner = await Banner.create({
      title,
      description,
      image: imageUrl,
      link,
      position,
      order: order || 0,
      startDate: startDate ? new Date(startDate) : new Date(),
      endDate: endDate ? new Date(endDate) : null
    });

    res.status(201).json({
      success: true,
      message: 'Banner created successfully',
      data: banner
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update banner
// @route   PUT /api/banners/:id
// @access  Private/Admin
export const updateBanner = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found'
      });
    }

    const { title, description, link, position, order, isActive, startDate, endDate } = req.body;

    // Handle new image
    let imageUrl = banner.image;
    if (req.file) {
      // Delete old image
      if (banner.image) {
        const publicId = banner.image.split('/').pop().split('.')[0];
        await deleteFromCloudinary(`banners/${publicId}`);
      }
      // Upload new image
      const uploadResult = await uploadToCloudinary(req.file.path, 'banners');
      imageUrl = uploadResult.url;
    }

    banner.title = title || banner.title;
    banner.description = description || banner.description;
    banner.image = imageUrl;
    banner.link = link !== undefined ? link : banner.link;
    banner.position = position || banner.position;
    banner.order = order !== undefined ? order : banner.order;
    banner.isActive = isActive !== undefined ? isActive : banner.isActive;
    banner.startDate = startDate ? new Date(startDate) : banner.startDate;
    banner.endDate = endDate ? new Date(endDate) : banner.endDate;

    await banner.save();

    res.json({
      success: true,
      message: 'Banner updated successfully',
      data: banner
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete banner
// @route   DELETE /api/banners/:id
// @access  Private/Admin
export const deleteBanner = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: 'Banner not found'
      });
    }

    // Delete image from Cloudinary
    if (banner.image) {
      const publicId = banner.image.split('/').pop().split('.')[0];
      await deleteFromCloudinary(`banners/${publicId}`);
    }

    await banner.deleteOne();

    res.json({
      success: true,
      message: 'Banner deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
