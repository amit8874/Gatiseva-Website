import { uploadToCloudinary } from './utils/cloudinary.js';
import fs from 'fs';

console.log('Testing Cloudinary upload with file path...');

try {
  // Create a temporary file for testing
  const testImagePath = './test-image.png';
  const testBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');

  fs.writeFileSync(testImagePath, testBuffer);

  const result = await uploadToCloudinary(testImagePath, 'products');
  console.log('Upload successful!');
  console.log('Public ID:', result.public_id);
  console.log('URL:', result.url);
  console.log('Should be in folder:', result.public_id.startsWith('products/'));

  // Clean up
  fs.unlinkSync(testImagePath);
} catch (error) {
  console.error('Upload failed:', error.message);
}
