import AdmZip from 'adm-zip';

export const extractImagesFromZip = (buffer) => {
  try {
    const zip = new AdmZip(buffer);
    const zipEntries = zip.getEntries();
    const images = [];

    for (const entry of zipEntries) {
      // Skip directories
      if (entry.isDirectory) continue;

      const fileName = entry.entryName;
      const fileBuffer = entry.getData();

      // Check if it's an image file
      if (isImageFile(fileName)) {
        images.push({
          fileName,
          buffer: fileBuffer
        });
      }
    }

    return images;
  } catch (error) {
    console.error('Error extracting images from ZIP:', error);
    throw new Error('Failed to extract images from ZIP file');
  }
};

export const validateImageFile = (fileName, buffer) => {
  try {
    // Check file extension
    const validExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
    const fileExt = fileName.toLowerCase().substring(fileName.lastIndexOf('.'));

    if (!validExtensions.includes(fileExt)) {
      return {
        valid: false,
        error: `Invalid file type: ${fileExt}. Only JPG, PNG, WebP, and GIF are allowed.`
      };
    }

    // Check file size (10MB limit per image)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (buffer.length > maxSize) {
      return {
        valid: false,
        error: `File too large: ${fileName}. Maximum size is 10MB.`
      };
    }

    // Basic image validation by checking magic bytes
    const magicBytes = buffer.slice(0, 4);
    const isValidImage = validateImageMagicBytes(magicBytes, fileExt);

    if (!isValidImage) {
      return {
        valid: false,
        error: `Invalid image file: ${fileName}. File appears to be corrupted or not a valid image.`
      };
    }

    return { valid: true };
  } catch (error) {
    return {
      valid: false,
      error: `Error validating file ${fileName}: ${error.message}`
    };
  }
};

export const processFileNameForMatching = (fileName) => {
  // Extract filename from path (remove directory path)
  const fileNameOnly = fileName.split('/').pop().split('\\').pop();

  // Remove file extension
  const nameWithoutExt = fileNameOnly.replace(/\.[^/.]+$/, "");

  // Remove common prefixes like "photos-gatiseva-", "images-", etc.
  let processed = nameWithoutExt
    .toLowerCase()
    .trim()
    .replace(/^(photos-gatiseva-|images-|product-|img-)/, '') // Remove common prefixes
    .replace(/[-_\s]*\d+$/, ''); // Remove trailing numbers with optional separators

  return processed;
};

export const generateSlugFromName = (name) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const normalizeForMatching = (str) => {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
};

const isImageFile = (fileName) => {
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp', '.tiff'];
  const fileExt = fileName.toLowerCase().substring(fileName.lastIndexOf('.'));
  return imageExtensions.includes(fileExt);
};

const validateImageMagicBytes = (bytes, extension) => {
  // Convert bytes to hex string for comparison
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');

  switch (extension.toLowerCase()) {
    case '.jpg':
    case '.jpeg':
      return hex.startsWith('ffd8ff');
    case '.png':
      return hex.startsWith('89504e47');
    case '.webp':
      return hex.startsWith('52494646') && bytes.slice(8, 12).toString() === 'WEBP';
    case '.gif':
      return hex.startsWith('47494638');
    case '.bmp':
      return hex.startsWith('424d');
    case '.tiff':
      return hex.startsWith('49492a00') || hex.startsWith('4d4d002a');
    default:
      return false;
  }
};
