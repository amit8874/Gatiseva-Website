import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { adminAPI, productAPI } from '../../services/api';
import * as XLSX from 'xlsx';

// Helper Component for the Status Badge to match specific colors
const StatusBadge = ({ status, darkMode = false }) => {
  let bgColor;
  let textColor;

  if (status === 'Pending') {
    bgColor = darkMode ? 'bg-pink-900/30' : 'bg-pink-100';
    textColor = darkMode ? 'text-pink-300' : 'text-pink-800';
    bgColor = '#FAE8E9';
    textColor = '#A53F43';
  } else if (status === 'Approved') {
    // Custom colors matching the pale mint background and deep green text
    bgColor = '#E6F5EC';
    textColor = '#389B48';
  }

  return (
    <span 
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bgColor} ${textColor} transition-colors duration-200`}
    >
      {status}
    </span>
  );
};

// Component for a single Table Row
const ProductRow = ({ product, darkMode = false, onView, onEdit, onDelete }) => {
  const categoryLinkStyle = { color: '#06C197' };

  // Common styles for action buttons
  const ActionButton = ({ icon, label, onClick, className }) => (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`p-1 ${darkMode ? 'text-gray-400 hover:text-indigo-400' : 'text-gray-500 hover:text-indigo-600'} transition duration-150 rounded-full ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'} ${className}`}
    >
      {icon}
    </button>
  );

  return (
    // UPDATED: Grid changed to 10 columns to insert subcategory column
    <div className={`grid grid-cols-10 items-center text-sm py-3 px-4 border-b ${darkMode ? 'border-gray-700 hover:bg-gray-700/50' : 'border-gray-100 hover:bg-gray-50'} transition-colors duration-200`}>
      {/* Product Image */}
      <div className="col-span-1 flex items-center space-x-4">
        <img
          className="h-12 w-12 object-cover rounded"
          src={product.image}
          alt={product.name}
          // Fallback image in case placeholder fails
          onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/50x50/cccccc/333?text=IMG"; }}
        />
      </div>

      {/* Product Name (col-span-2) */}
      <div className={`col-span-2 font-normal ${darkMode ? 'text-gray-200' : 'text-gray-700'} overflow-hidden text-ellipsis whitespace-nowrap`}>
        {product.name}
      </div>

      {/* Category (Teal link) */}
      <div className="col-span-1 font-normal">
        <a
          href="#"
          className={`${darkMode ? 'text-teal-400 hover:text-teal-300' : 'text-teal-600 hover:text-teal-700'} hover:underline transition-colors duration-200`}
        >
          {product.category}
        </a>
      </div>

      {/* Subcategory */}
      <div className={`col-span-1 font-normal ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        {product.subcategory}
      </div>

      {/* Current Qty */}
      <div className={`col-span-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-normal`}>
        {product.qty}
      </div>

      {/* Price (Bold) */}
      <div className={`col-span-1 ${darkMode ? 'text-white' : 'text-gray-800'} font-bold`}>
        {product.price}
      </div>

      {/* Status Badge */}
      <div className="col-span-1 flex justify-end">
        <StatusBadge status={product.status} darkMode={darkMode} />
      </div>

      {/* INTENTIONAL GAP (col-span-1) */}
      {/* This empty column pushes the Option buttons away from the Status badge */}
      <div className="col-span-1"></div>

      {/* Option Buttons (New Column) */}
      <div className="col-span-1 flex justify-start items-center space-x-2">
        {/* View Icon */}
        <ActionButton
          label="View Details"
          onClick={() => onView(product.id)}
          icon={(
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
            </svg>
          )}
        />

        {/* Edit Icon */}
        <ActionButton
          label="Edit Product"
          onClick={() => onEdit(product.id)}
          icon={(
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793-2.828 2.828zm-5.646 5.646l.793.793 2.828-2.828-.793-.793-2.828 2.828zm-4.243-4.243l7.07-7.07a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-7.07 7.07-4.243-4.243z" />
            </svg>
          )}
        />

        {/* Delete Icon */}
        <ActionButton
          label="Delete Product"
          onClick={() => onDelete(product.id)}
          className={darkMode ? 'hover:text-red-400' : 'hover:text-red-600'}
          icon={(
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          )}
        />
      </div>
    </div>
  );
};

// Main App Component
const Product = () => {
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // State to track if the search input is focused
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewData, setPreviewData] = useState([]);
  const [showViewModal, setShowViewModal] = useState(false);
  const [productToView, setProductToView] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // Calculate pagination
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = products.slice(startIndex, endIndex);

  // Pagination handlers
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Fetch products on component mount
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAdminProducts();
      if (response.data.success) {
        // Transform data to match component expectations
        const transformedProducts = response.data.data.products.map(product => ({
          id: product._id,
          image: product.images?.[0]?.url || product.images?.[0] || product.imageUrl || "https://placehold.co/50x50/cccccc/333?text=IMG",
          name: product.name,
          category: product.category?.name || 'N/A',
          qty: product.stock,
          price: `$${product.price.toFixed(2)}`,
          status: product.isActive ? 'Approved' : 'Pending'
        }));
        setProducts(transformedProducts);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  // Handler functions for product actions
  const handleViewProduct = async (productId) => {
    try {
      const response = await productAPI.getProductById(productId);
      if (response.data.success) {
        setProductToView(response.data.data);
        setShowViewModal(true);
      }
    } catch (error) {
      console.error('Error fetching product details:', error);
      setError('Failed to load product details');
    }
  };

  const handleEditProduct = (productId) => {
    navigate(`/product/edit/${productId}`);
  };

  const handleDeleteProduct = async (productId) => {
    try {
      await productAPI.deleteProduct(productId);
      fetchProducts(); // Refresh the list
    } catch (error) {
      console.error('Error deleting product:', error);
      setError('Failed to delete product');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setUploadStatus(null);

    // Preview Excel/CSV data
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        // Show first 5 rows for preview
        setPreviewData(jsonData.slice(0, 6));
      } catch (error) {
        setPreviewData([]);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleExcelUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadStatus(null);

    try {
      const response = await adminAPI.bulkUploadProducts(selectedFile);
      setUploadStatus({
        success: true,
        message: response.data.message,
        data: response.data.data
      });
      setSelectedFile(null);
      setPreviewData([]);
    } catch (error) {
      setUploadStatus({
        success: false,
        message: error.response?.data?.message || 'Upload failed'
      });
    } finally {
      setIsUploading(false);
    }
  };

  // Custom button color matching "blood red"
  const addButtonColor = '#C40000';

  // Dynamic class for search bar expansion
  const searchClass = isSearchFocused ? 'w-full md:w-80' : 'w-full md:w-56';

  return (
    <div className={`min-h-screen p-4 sm:p-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex justify-center items-start transition-colors duration-200`}>
      {/* Main container wrapper - simulates the slight border on the left */}
      <div className="w-full max-w-6xl">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-xl overflow-hidden transition-colors duration-200`}>
          
          {/* Header and Actions Row */}
          <div className={`p-6 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} transition-colors duration-200`}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">

              {/* Title and Upload Status */}
              <div className="flex-1">
                <h1 className={`text-2xl font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                  Products List
                </h1>
                {uploadStatus && (
                  <div className={`mt-2 p-3 rounded-md text-sm ${uploadStatus.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    <p className="font-medium">{uploadStatus.message}</p>
                    {uploadStatus.data && (
                      <div className="mt-1 text-xs">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="font-bold text-green-600">{uploadStatus.data.inserted}</p>
                            <p>Inserted</p>
                          </div>
                          <div>
                            <p className="font-bold text-blue-600">{uploadStatus.data.updated}</p>
                            <p>Updated</p>
                          </div>
                          <div>
                            <p className="font-bold text-red-600">{uploadStatus.data.failed}</p>
                            <p>Failed</p>
                          </div>
                        </div>
                        {uploadStatus.data.errorDetails && uploadStatus.data.errorDetails.length > 0 && (
                          <div className="mt-2">
                            <p className="font-medium">Errors:</p>
                            <ul className="list-disc list-inside mt-1">
                              {uploadStatus.data.errorDetails.slice(0, 3).map((error, index) => (
                                <li key={index}>{error}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
                {isUploading && (
                  <div className="mt-2 p-3 rounded-md bg-blue-100 text-blue-800 text-sm">
                    <p>Uploading Excel file...</p>
                  </div>
                )}

                {/* File Preview */}
                {previewData.length > 0 && (
                  <div className="mt-4 p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
                    <h3 className="text-sm font-medium mb-2">File Preview (First 5 rows)</h3>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-xs">
                        <thead>
                          <tr className="border-b">
                            {previewData[0].map((header, index) => (
                              <th key={index} className="text-left p-1 font-medium">{header}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {previewData.slice(1).map((row, rowIndex) => (
                            <tr key={rowIndex} className="border-b">
                              {row.map((cell, cellIndex) => (
                                <td key={cellIndex} className="p-1">{cell || '-'}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Actions and Search */}
              <div className="flex flex-col items-end space-y-3 w-full sm:w-auto">
                
                {/* 1. Links and Button (Top Row) */}
                <div className={`flex items-center space-x-4 text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'} self-start sm:self-end`}>
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="excel-upload" className={`cursor-pointer px-3 py-1.5 rounded border ${darkMode ? 'border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'} transition-colors duration-200`}>
                      Upload Product Excel
                      <input
                        id="excel-upload"
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                    </label>
                    {selectedFile && (
                      <button
                        onClick={handleExcelUpload}
                        disabled={isUploading}
                        className="px-3 py-1.5 bg-green-600 text-white text-sm rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isUploading ? 'Uploading...' : 'Submit'}
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => navigate('/bulk-images')}
                    className="px-3 py-1.5 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 transition-colors duration-200"
                  >
                    Bulk Upload Images
                  </button>
                  <a href="#" className={`hover:${darkMode ? 'text-white' : 'text-gray-900'} transition-colors duration-200`}>Export</a>
                  <button
                    onClick={() => navigate('/product/add')}
                    className="flex items-center px-4 py-2 rounded-lg text-white text-sm font-medium transition duration-150 ease-in-out hover:brightness-110 shadow-md"
                    style={{ backgroundColor: addButtonColor }}
                  >
                    Add Product
                  </button>
                </div>
                
                {/* 2. Search Input (Bottom Row) */}
                <div className="flex items-center space-x-2 self-end">
                  <label htmlFor="search" className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-700'}`}>Search:</label>
                  <input
                    id="search"
                    type="text"
                    // Dynamic width class and transition for smooth expansion
                    className={`${searchClass} transition-all duration-300 ease-in-out px-3 py-1.5 border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} rounded-md text-sm focus:ring-1 focus:ring-red-500 focus:border-red-500`}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    placeholder="Search products..."
                  />
                </div>
              </div>

            </div>
          </div>
          
          {/* Table Container */}
          <div className="w-full">

            {/* Table Header Row - UPDATED to grid-cols-10 */}
            <div className={`grid grid-cols-10 ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-50 text-gray-600'} text-sm font-semibold uppercase tracking-wider py-3 px-4 border-b ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
              <div className="col-span-1">Product Image</div>
              <div className="col-span-2">Product Name</div>
              <div className="col-span-1">Category</div>
              <div className="col-span-1">Subcategory</div>
              <div className="col-span-1">Current Qty</div>
              <div className="col-span-1">Price</div>
              <div className="col-span-1 text-right">Status</div>
              <div className="col-span-1"></div> {/* Intentional Gap in Header */}
              <div className="col-span-1">Option</div>
            </div>
            
            {/* Loading State */}
            {loading && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-2 text-gray-600">Loading products...</p>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="text-center py-8">
                <p className="text-red-600">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Table Body Rows */}
            {!loading && !error && currentProducts.map((product) => (
              <ProductRow
                key={product.id}
                product={product}
                darkMode={darkMode}
                onView={handleViewProduct}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
              />
            ))}

            {/* Empty State */}
            {!loading && !error && products.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-600">No products found. Upload an Excel file to add products.</p>
              </div>
            )}
          </div>

          {/* Pagination Controls */}
          {!loading && !error && products.length > 0 && (
            <div className={`flex justify-end items-center space-x-2 py-4 px-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentPage === 1
                    ? `${darkMode ? 'bg-gray-700 text-gray-500' : 'bg-gray-200 text-gray-400'} cursor-not-allowed`
                    : `${darkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`
                }`}
              >
                Previous
              </button>

              {/* Page Numbers */}
              <div className="flex space-x-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                  <button
                    key={pageNumber}
                    onClick={() => handlePageClick(pageNumber)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      currentPage === pageNumber
                        ? `${darkMode ? 'bg-blue-600 text-white' : 'bg-blue-600 text-white'}`
                        : `${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`
                    }`}
                  >
                    {pageNumber}
                  </button>
                ))}
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentPage === totalPages
                    ? `${darkMode ? 'bg-gray-700 text-gray-500' : 'bg-gray-200 text-gray-400'} cursor-not-allowed`
                    : `${darkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`
                }`}
              >
                Next
              </button>
            </div>
          )}
          
          {/* Small accent for the bottom right of the table */}
          <div className={`absolute top-1/2 right-0 transform -translate-y-1/2 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} h-10 w-1 rounded-l-lg opacity-0 sm:opacity-100`} />
        </div>
      </div>

      {/* View Product Modal */}
      {showViewModal && productToView && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto`}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Product Details</h2>
              <button
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Images */}
              <div>
                <h3 className="text-lg font-semibold mb-2">Images</h3>
                <div className="space-y-2">
                  {productToView.images && productToView.images.length > 0 ? (
                    productToView.images.map((image, index) => (
                      <img
                        key={index}
                        src={image.url || image}
                        alt={`${productToView.name} ${index + 1}`}
                        className="w-full h-32 object-cover rounded border"
                        onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/300x150/cccccc/333?text=No+Image"}}
                      />
                    ))
                  ) : (
                    <div className="w-full h-32 bg-gray-200 rounded border flex items-center justify-center">
                      <span className="text-gray-500">No images available</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Product Details */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                  <p className="mt-1 text-sm">{productToView.name}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                  <p className="mt-1 text-sm">{productToView.description || 'No description'}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price</label>
                    <p className="mt-1 text-sm">${productToView.price}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Stock</label>
                    <p className="mt-1 text-sm">{productToView.stock}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                    <p className="mt-1 text-sm">{productToView.category?.name || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Unit</label>
                    <p className="mt-1 text-sm">{productToView.unit}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                  <p className="mt-1 text-sm">{productToView.isActive ? 'Active' : 'Inactive'}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowViewModal(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};

export default Product;
