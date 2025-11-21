import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Create folder if it doesn't exist
export const createFolder = async (folderName) => {
  try {
    await cloudinary.api.create_folder(folderName);
    console.log(`Folder '${folderName}' created or already exists in Cloudinary`);
  } catch (error) {
    // Folder might already exist, which is fine
    if (error.error && error.error.message.includes('already exists')) {
      console.log(`Folder '${folderName}' already exists`);
    } else {
      console.warn(`Could not create folder '${folderName}':`, error.message);
    }
  }
};

// Upload image to Cloudinary
export const uploadToCloudinary = async (file, folder = 'products', mimetype = null, publicId = null) => {
  try {
    await createFolder(folder);

    let buffer, mimeType;

    // Handle different input types
    if (Buffer.isBuffer(file)) {
      // Raw buffer input (from ZIP extraction)
      buffer = file;
      mimeType = mimetype || 'image/jpeg'; // Default fallback
    } else if (file && file.buffer) {
      // Multer file object
      buffer = file.buffer;
      mimeType = file.mimetype || mimetype || 'image/jpeg';
    } else {
      throw new Error('Invalid file input: expected buffer or file object');
    }

    // Convert buffer to base64
    const base64 = `data:${mimeType};base64,${buffer.toString('base64')}`;

    const uploadOptions = {
      folder,
      resource_type: 'auto',
      quality: 'auto',
      fetch_format: 'auto'
    };

    // If publicId is provided, use it to control the filename
    if (publicId) {
      uploadOptions.public_id = publicId;
    }

    const result = await cloudinary.uploader.upload(base64, uploadOptions);

    return {
      public_id: result.public_id,
      url: result.secure_url
    };
  } catch (error) {
    throw new Error(`Cloudinary upload failed: ${error.message}`);
  }
};


// Delete image from Cloudinary
export const deleteFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    throw new Error(`Cloudinary delete failed: ${error.message}`);
  }
};

// Upload multiple images
export const uploadMultipleToCloudinary = async (files, folder = 'products') => {
  try {
    // Ensure folder exists
    await createFolder(folder);

    const uploadPromises = files.map(file => uploadToCloudinary(file, folder));
    const results = await Promise.all(uploadPromises);
    return results;
  } catch (error) {
    throw new Error(`Multiple upload failed: ${error.message}`);
  }
};

export default cloudinary;
