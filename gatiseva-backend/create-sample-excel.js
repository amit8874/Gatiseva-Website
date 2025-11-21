import XLSX from "xlsx";

// Create sample data
const sampleData = [
  ['name', 'category', 'subcategory', 'price', 'mrp', 'unit', 'quantity', 'image', 'description'],
  ['Organic Tomatoes', 'Vegetables', 'Fresh Produce', '50', '60', 'kg', '100', 'https://example.com/tomato.jpg', 'Fresh organic tomatoes'],
  ['Fresh Milk', 'Dairy', 'Milk Products', '30', '35', 'l', '50', 'https://example.com/milk.jpg', 'Fresh cow milk'],
  ['Whole Wheat Bread', 'Bakery', 'Breads', '25', '30', 'pcs', '20', 'https://example.com/bread.jpg', 'Whole wheat bread'],
  ['Green Apples', 'Fruits', 'Seasonal Fruits', '80', '90', 'kg', '75', 'https://example.com/apple.jpg', 'Fresh green apples']
];

// Create workbook
const wb = XLSX.utils.book_new();
const ws = XLSX.utils.aoa_to_sheet(sampleData);
XLSX.utils.book_append_sheet(wb, ws, 'Products');

// Write to file
XLSX.writeFile(wb, 'sample_products.xlsx');
console.log('Sample Excel file created: sample_products.xlsx');
console.log('\nExcel columns (in order):');
console.log('1. name - Product name');
console.log('2. category - Category name');
console.log('3. subcategory - Subcategory name (optional)');
console.log('4. price - Selling price');
console.log('5. mrp - Maximum Retail Price (optional)');
console.log('6. unit - Unit of measurement (kg, liter, pcs, etc.)');
console.log('7. quantity - Stock quantity');
console.log('8. image - Image URL (optional)');
console.log('9. description - Product description (optional)');
