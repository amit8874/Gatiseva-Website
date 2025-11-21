
import { uploadToCloudinary } from './utils/cloudinary.js';

console.log('Testing Cloudinary upload...');

try {
  const testBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
  const result = await uploadToCloudinary(testBuffer, 'products');
  console.log('Upload successful!');
  console.log('Public ID:', result.public_id);
  console.log('URL:', result.url);
  console.log('Should be in folder:', result.public_id.startsWith('products/'));
} catch (error) {
  console.error('Upload failed:', error.message);
}
