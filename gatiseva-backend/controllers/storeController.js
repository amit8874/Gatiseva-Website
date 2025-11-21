import Store from '../models/Store.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinary.js';

// @desc    Get all stores
// @route   GET /api/stores
// @access  Public
export const getAllStores = async (req, res) => {
  try {
    const stores = await Store.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: stores
    });
  } catch (error) {
    console.error('Error getting stores:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

export const getStoreById = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);

    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found',
      });
    }

    res.json({
      success: true,
      data: store
    });

  } catch (error) {
    console.error('Error getting store by ID:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};


// @desc    Create store
// @route   POST /api/stores
// @access  Private/Admin
export const createStore = async (req, res) => {
  try {
    console.log('=== CREATE STORE REQUEST ===');
    console.log('Body:', req.body);
    console.log('File:', req.file);

    const {
      storeId,
      storeName,
      address,
      city,
      state,
      zipCode,
      country,
      phoneNumber,
      email,
      managerName,
      managerPhone,
      openTime,
      closeTime,
      radiusKm,
      status
    } = req.body;

    // Validation
    if (!storeId || !storeName || !address || !city || !state || !zipCode || !country ||
        !phoneNumber || !email || !managerName || !managerPhone || !openTime || !closeTime) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    // Check if storeId already exists
    const existingStore = await Store.findOne({ storeId });
    if (existingStore) {
      return res.status(400).json({
        success: false,
        message: 'Store with this Store ID already exists'
      });
    }

    // Handle logo upload
    let logo = { url: null, public_id: null };
    if (req.file) {
      try {
        const uploadResult = await uploadToCloudinary(req.file, 'stores');
        logo = {
          url: uploadResult.url,
          public_id: uploadResult.public_id
        };
        console.log('Logo uploaded:', logo);
      } catch (uploadError) {
        console.error('Cloudinary upload error:', uploadError);
        return res.status(500).json({
          success: false,
          message: 'Failed to upload logo to Cloudinary',
          error: uploadError.message
        });
      }
    }

    // Prepare store data
    const storeData = {
      storeId,
      storeName,
      address,
      city,
      state,
      zipCode,
      country,
      phoneNumber,
      email,
      managerName,
      managerPhone,
      openTime,
      closeTime,
      radiusKm: radiusKm ? parseFloat(radiusKm) : 3,
      status: status || 'active',
      logo
    };

    console.log('Creating store with data:', storeData);

    const store = await Store.create(storeData);

    console.log('Store created successfully:', store._id);

    res.status(201).json({
      success: true,
      message: 'Store created successfully',
      data: store
    });
  } catch (error) {
    console.error('Error creating store:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      body: req.body,
      file: req.file
    });
    res.status(500).json({
      success: false,
      message: 'Server error creating store',
      error: error.message
    });
  }
};

// @desc    Update store
// @route   PUT /api/stores/:id
// @access  Private/Admin
export const updateStore = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);

    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    const {
      storeId,
      storeName,
      address,
      city,
      state,
      zipCode,
      country,
      phoneNumber,
      email,
      managerName,
      managerPhone,
      openTime,
      closeTime,
      radiusKm,
      status
    } = req.body;

    // Check if storeId is being changed and if it conflicts
    if (storeId && storeId !== store.storeId) {
      const existingStore = await Store.findOne({ storeId });
      if (existingStore) {
        return res.status(400).json({
          success: false,
          message: 'Store with this Store ID already exists'
        });
      }
    }

    // Handle logo update
    let logo = store.logo;
    if (req.file) {
      try {
        // Delete old logo if exists
        if (store.logo && store.logo.public_id) {
          await deleteFromCloudinary(store.logo.public_id);
        }

        // Upload new logo
        const uploadResult = await uploadToCloudinary(req.file, 'stores');
        logo = {
          url: uploadResult.url,
          public_id: uploadResult.public_id
        };
      } catch (uploadError) {
        console.error('Cloudinary upload error:', uploadError);
        return res.status(500).json({
          success: false,
          message: 'Failed to upload logo to Cloudinary',
          error: uploadError.message
        });
      }
    }

    // Update store fields
    store.storeId = storeId || store.storeId;
    store.storeName = storeName || store.storeName;
    store.address = address || store.address;
    store.city = city || store.city;
    store.state = state || store.state;
    store.zipCode = zipCode || store.zipCode;
    store.country = country || store.country;
    store.phoneNumber = phoneNumber || store.phoneNumber;
    store.email = email || store.email;
    store.managerName = managerName || store.managerName;
    store.managerPhone = managerPhone || store.managerPhone;
    store.openTime = openTime || store.openTime;
    store.closeTime = closeTime || store.closeTime;
    store.radiusKm = radiusKm !== undefined ? parseFloat(radiusKm) : store.radiusKm;
    store.status = status || store.status;
    store.logo = logo;

    await store.save();

    res.json({
      success: true,
      message: 'Store updated successfully',
      data: store
    });
  } catch (error) {
    console.error('Error updating store:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating store',
      error: error.message
    });
  }
};

// @desc    Delete store
// @route   DELETE /api/stores/:id
// @access  Private/Admin
export const deleteStore = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);

    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    // Delete logo from Cloudinary if exists
    if (store.logo && store.logo.public_id) {
      try {
        await deleteFromCloudinary(store.logo.public_id);
      } catch (deleteError) {
        console.error('Error deleting logo from Cloudinary:', deleteError);
        // Continue with deletion even if logo deletion fails
      }
    }

    await store.deleteOne();

    res.json({
      success: true,
      message: 'Store deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting store:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting store',
      error: error.message
    });
  }
};

// @desc    Toggle store status
// @route   PUT /api/stores/:id/status
// @access  Private/Admin
export const toggleStoreStatus = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);

    if (!store) {
      return res.status(404).json({
        success: false,
        message: 'Store not found'
      });
    }

    const { status } = req.body;

    if (status && (status === 'active' || status === 'inactive')) {
      store.status = status;
    } else {
      // Toggle current status
      store.status = store.status === 'active' ? 'inactive' : 'active';
    }

    await store.save();

    res.json({
      success: true,
      message: 'Store status updated successfully',
      data: store
    });
  } catch (error) {
    console.error('Error toggling store status:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating store status',
      error: error.message
    });
  }
};
