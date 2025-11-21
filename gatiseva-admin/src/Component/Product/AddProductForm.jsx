import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productAPI, categoryAPI, subcategoryAPI } from '../../services/api';

// --- Reusable Form Components ---

// Input field component
const InputField = ({ label, placeholder, type = 'text', value, onChange, name, options = [] }) => (
    <div className="flex flex-col mb-4 w-full">
        <label className="text-gray-700 text-base mb-1 font-medium">{label}</label>
        {type === 'select' ? (
            <select
                name={name}
                className="p-3 border border-gray-300 rounded-md bg-gray-50 text-gray-800 focus:ring-red-500 focus:border-red-500 transition duration-150"
                value={value}
                onChange={onChange}
            >
                <option value="" disabled>Select {label}</option>
                {options.map((option, index) => (
                    <option key={index} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        ) : (
            <input
                type={type}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="p-3 border border-gray-300 rounded-md bg-gray-50 text-gray-800 focus:ring-red-500 focus:border-red-500 transition duration-150"
            />
        )}
    </div>
);

// Toggle Switch Component (No changes needed)
const ToggleSwitch = ({ label, isChecked, onToggle }) => (
    <div className="flex items-center space-x-3 mb-6">
        <span className="text-gray-700 text-base font-medium min-w-[120px]">{label}</span>
        <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={isChecked} onChange={onToggle} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
        </label>
    </div>
);

// File Input Component (Updated to handle file state and display file name)
const FileInput = ({ label, multiple = false, name, onChange, files }) => {
    // Determine the text to display next to the "Choose Files" button
    const fileText = files && files.length > 0
        ? multiple
            ? `${files.length} files chosen`
            : files[0].name
        : 'No file chosen';

    return (
        <div className="flex flex-col mb-6">
            <label className="text-gray-700 text-base mb-1 font-medium">{label}</label>
            <div className="flex space-x-4 items-center">
                <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-md border border-gray-300 transition duration-150">
                    Choose Files
                    <input
                        type="file"
                        multiple={multiple}
                        name={name}
                        onChange={onChange}
                        className="hidden"
                        accept="image/*" // Restrict to images
                    />
                </label>
                <span className="text-gray-500 truncate max-w-xs">{fileText}</span>
            </div>
        </div>
    );
};

// Rich Text Editor Placeholder Component (No changes needed)
const RichTextEditor = ({ label }) => (
    <div className="flex flex-col mb-8">
        <label className="text-gray-700 text-base mb-2 font-medium">{label}</label>
        <div className="border border-gray-300 rounded-md bg-white">
            <div className="flex flex-wrap p-2 border-b border-gray-300 space-x-2">
                <ToolbarIcon icon="undo" /><ToolbarIcon icon="paragraph" /><ToolbarIcon icon="bold" />
                <ToolbarIcon icon="italic" /><ToolbarIcon icon="link" /><ToolbarIcon icon="image" />
                <ToolbarIcon icon="list-ul" /><ToolbarIcon icon="list-ol" /><ToolbarIcon icon="align-left" />
                <ToolbarIcon icon="align-center" /><ToolbarIcon icon="align-right" />
            </div>
            <textarea
                placeholder="Start typing your product description..."
                className="w-full h-40 p-3 resize-none outline-none rounded-b-md text-gray-800"
            />
        </div>
    </div>
);

// Toolbar Icon (Simple SVG Placeholder)
const ToolbarIcon = ({ icon }) => (
    <button type="button" className="p-1 rounded hover:bg-gray-100 text-gray-600 transition duration-150" title={icon}>
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {icon === 'undo' && <path d="M12 20v-7h7"></path>}
            {icon === 'paragraph' && <path d="M5 4h14M5 8h14M5 12h14M5 16h14M5 20h14"></path>}
            {icon === 'bold' && <path d="M14 12a4 4 0 0 0-4-4H6v8h4a4 4 0 0 0 4-4z"></path>}
            {icon === 'italic' && <path d="M11 5h6M7 19h6L10 5H4"></path>}
            {icon === 'link' && <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>}
            {icon === 'image' && <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>}
            {icon === 'list-ul' && <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"></path>}
            {icon === 'list-ol' && <path d="M6 8V6M4 6h4M4 12h4M4 18h4M6 10v-.5a.5.5 0 0 1 .5-.5h2M6 14v2h2M6 18v2h2"></path>}
            {icon === 'align-left' && <path d="M17 10H3M21 6H3M21 14H3M17 18H3"></path>}
            {icon === 'align-center' && <path d="M18 10H6M21 6H3M21 14H3M18 18H6"></path>}
            {icon === 'align-right' && <path d="M21 10H7M21 6H3M21 14H3M21 18H7"></path>}
        </svg>
    </button>
);


// Section Header Component
const SectionHeader = ({ title }) => (
    <h2 className="text-xl font-bold text-gray-800 mb-6 mt-8 border-b pb-2">{title}</h2>
);

// --- New Display Component ---

// Component to show the uploaded images after save
const ProductDisplay = ({ thumbnail, images, productName }) => {
    if (!thumbnail && images.length === 0) {
        return null;
    }

    return (
        <div className="p-6 sm:p-8 bg-green-50 rounded-lg border-2 border-green-300 mt-8">
            <h2 className="text-2xl font-extrabold text-green-700 mb-4">Product Display Preview: {productName || "New Product"}</h2>

            <div className="flex flex-col sm:flex-row gap-6">

                {/* Thumbnail */}
                {thumbnail && (
                    <div className="flex-shrink-0">
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">Thumbnail</h3>
                        <img
                            src={thumbnail}
                            alt={`${productName} thumbnail`}
                            className="w-40 h-40 object-cover rounded-lg shadow-md border-4 border-white ring-2 ring-green-500"
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/160x160/cccccc/333333?text=Error" }}
                        />
                    </div>
                )}

                {/* Main Images */}
                {images.length > 0 && (
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">Additional Images</h3>
                        <div className="flex flex-wrap gap-4">
                            {images.map((imgSrc, index) => (
                                <img
                                    key={index}
                                    src={imgSrc}
                                    alt={`${productName} image ${index + 1}`}
                                    className="w-24 h-24 object-cover rounded-md shadow-sm border border-gray-300"
                                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/96x96/cccccc/333333?text=Error" }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};


// --- Main Form Component ---

const AddProductForm = () => {
    const navigate = useNavigate();
    // State for form fields
    const [formData, setFormData] = useState({
        // Basic Information
        productName: '',
        description: '',

        // Category & Classification
        category: '',
        subCategory: '',

        // Pricing
        newPrice: 0,
        oldPrice: 0,
        discount: 0,

        // Inventory
        quantity: 1,
        unit: '',
        weight: '',

        // Additional Info
        manufacturingDate: '',
        expiryDate: '',
        exchangeable: true,
        refundable: true,
        tags: '',

        // System Fields
        isActive: true,
        isFeatured: false
    });

    // State for files (File objects)
    const [files, setFiles] = useState({
        images: [],
        thumbnail: null,
    });

    // State for display URLs (Temporary local URLs)
    const [displayUrls, setDisplayUrls] = useState({
        thumbnail: null,
        images: [],
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);

    // Fetch categories on component mount
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await categoryAPI.getCategories();
                setCategories(response.data.data || []);
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };
        fetchCategories();
    }, []);

    // Fetch subcategories when category changes
    useEffect(() => {
        const fetchSubcategories = async () => {
            if (formData.category) {
                try {
                    const response = await subcategoryAPI.getSubcategoriesByCategory(formData.category);
                    setSubcategories(response.data.data || []);
                } catch (error) {
                    console.error('Error fetching subcategories:', error);
                    setSubcategories([]);
                }
            } else {
                setSubcategories([]);
            }
        };
        fetchSubcategories();
    }, [formData.category]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleFileChange = (e) => {
        const { name, files: selectedFiles } = e.target;

        if (name === 'thumbnail') {
            setFiles(prev => ({ ...prev, thumbnail: selectedFiles[0] || null }));
        } else if (name === 'images') {
            setFiles(prev => ({ ...prev, images: Array.from(selectedFiles) }));
        }
    };

    const handleToggle = (name) => {
        setFormData(prev => ({ ...prev, [name]: !prev[name] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Form submission started');
        setLoading(true);
        setError('');

        // Log form data for debugging
        console.log('Form Data:', formData);
        console.log('Files:', {
            hasThumbnail: !!files.thumbnail,
            hasImages: files.images.length > 0
        });

        try {
            // Prepare form data for API
            const productData = new FormData();

            // Basic product info
            productData.append('name', formData.productName);
            productData.append('description', formData.description || 'No description provided');
            productData.append('price', formData.newPrice);
            productData.append('originalPrice', formData.oldPrice || formData.newPrice);
            productData.append('category', formData.category);
            if (formData.subCategory) {
                productData.append('subcategory', formData.subCategory);
            }
            productData.append('stock', formData.quantity || 1);
            productData.append('unit', formData.unit || 'piece');
            if (formData.weight) {
                productData.append('weight', formData.weight);
            }
            if (formData.tags) {
                productData.append('tags', formData.tags);
            }

            // Add boolean flags
            productData.append('isActive', true);
            productData.append('isFeatured', false);
            productData.append('exchangeable', formData.exchangeable || false);
            productData.append('refundable', formData.refundable || false);

            // Add dates if available
            if (formData.manufacturingDate) {
                productData.append('manufacturingDate', new Date(formData.manufacturingDate).toISOString());
            }
            if (formData.expiryDate) {
                productData.append('expiryDate', new Date(formData.expiryDate).toISOString());
            }

            // Append thumbnail first (if exists)
            if (files.thumbnail) {
                productData.append('thumbnail', files.thumbnail);
            }

            // Append other images
            if (files.images && files.images.length > 0) {
                files.images.forEach((file) => {
                    productData.append('images', file);
                });
            }

            // Log the data being sent to the API
            console.log('Sending to API:', {
                name: formData.productName,
                price: formData.newPrice,
                category: formData.category,
                hasThumbnail: !!files.thumbnail,
                imageCount: files.images.length
            });

            // Call API to create product
            const response = await productAPI.createProduct(productData);
            console.log('API Response:', response);

            if (response.data.success) {
                // Generate URLs for display
                let newDisplayUrls = { thumbnail: null, images: [] };

                // Thumbnail URL
                if (files.thumbnail) {
                    newDisplayUrls.thumbnail = URL.createObjectURL(files.thumbnail);
                }

                // Multiple Images URLs
                if (files.images.length > 0) {
                    newDisplayUrls.images = files.images.map(file => URL.createObjectURL(file));
                }

                // Clean up previous URLs to prevent memory leaks
                if (displayUrls.thumbnail) URL.revokeObjectURL(displayUrls.thumbnail);
                displayUrls.images.forEach(url => URL.revokeObjectURL(url));

                // Set new display URLs and submission flag
                setDisplayUrls(newDisplayUrls);
                setIsSubmitted(true);

                // Navigate back to product list after a short delay
                setTimeout(() => {
                    navigate('/product');
                }, 2000);
            } else {
                setError(response.data.message || 'Failed to create product');
            }
        } catch (error) {
            console.error('Error creating product:', error);
            console.error('Error details:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status
            });
            setError(error.response?.data?.message || 'Failed to create product. Please check the console for details.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        return () => {
            // Clean up file URLs on unmount
            if (displayUrls.thumbnail) URL.revokeObjectURL(displayUrls.thumbnail);
            displayUrls.images.forEach(url => URL.revokeObjectURL(url));
        };
    }, [displayUrls]);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center">

            {/* Display Component (Renders only after submission) */}
            {isSubmitted && (
                <ProductDisplay
                    thumbnail={displayUrls.thumbnail}
                    images={displayUrls.images}
                    productName={formData.productName}
                />
            )}

            {/* Form Container Card */}
            <div className="w-full max-w-5xl bg-white shadow-xl rounded-lg overflow-hidden my-8">

                {/* Fixed Red Header */}
                <div className="bg-red-600 text-white p-4 flex justify-between items-center sticky top-0 z-10">
                    <h1 className="text-lg font-bold uppercase">ADD PRODUCT</h1>
                    <button type="button" onClick={() => navigate('/product')} className="text-white hover:text-gray-200">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Form Content Area */}
                <form className="p-6 sm:p-8" onSubmit={handleSubmit}>

                    {/* --- 1. Product Information Section --- */}
                    <SectionHeader title="Product Information" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <InputField
                            label="Category"
                            placeholder="Select Category"
                            type="select"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            options={categories.map(cat => ({ value: cat._id, label: cat.name }))}
                        />
                        <InputField
                            label="Sub Category"
                            placeholder="Select Sub Category"
                            type="select"
                            name="subCategory"
                            value={formData.subCategory}
                            onChange={handleChange}
                            options={subcategories.map(sub => ({ value: sub._id, label: sub.name }))}
                        />
                        <InputField label="Product Name" placeholder="Product Name" name="productName" value={formData.productName} onChange={handleChange} />
                        <InputField label="Manufacturing date" placeholder="mm/dd/yyyy" type="date" name="manufacturingDate" value={formData.manufacturingDate} onChange={handleChange} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        <InputField label="Expiry date" placeholder="mm/dd/yyyy" type="date" name="expiryDate" value={formData.expiryDate} onChange={handleChange} />
                        <div className="hidden lg:block"></div>
                        <div className="hidden lg:block"></div>
                    </div>
                    <InputField
                        label="Unit"
                        placeholder="Kilogram"
                        type="select"
                        name="unit"
                        value={formData.unit}
                        onChange={handleChange}
                        options={[
                            { value: 'kg', label: 'Kilogram' },
                            { value: 'g', label: 'Gram' },
                            { value: 'ltr', label: 'Liter' },
                            { value: 'ml', label: 'Milliliter' },
                            { value: 'pcs', label: 'Pieces' },
                            { value: 'pack', label: 'Pack' }
                        ]}
                    />


                    <div className="flex flex-wrap gap-x-16">
                        <ToggleSwitch label="Exchangeable" isChecked={formData.exchangeable} onToggle={() => handleToggle('exchangeable')} />
                        <ToggleSwitch label="Refundable" isChecked={formData.refundable} onToggle={() => handleToggle('refundable')} />
                    </div>

                    {/* --- Description Section --- */}
                    <SectionHeader title="Description" />
                    <RichTextEditor label="Product Description" />

                    {/* --- 2. Product Images Section (Updated) --- */}
                    <SectionHeader title="Product Images" />
                    <FileInput
                        label="Images"
                        multiple={true}
                        name="images"
                        onChange={handleFileChange}
                        files={files.images}
                    />
                    <FileInput
                        label="Thumbnail Image"
                        multiple={false}
                        name="thumbnail"
                        onChange={handleFileChange}
                        files={files.thumbnail ? [files.thumbnail] : []}
                    />

                    {/* --- 3. Shipping Section --- */}
                    <SectionHeader title="Shipping" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <InputField label="Quantity" placeholder="0" type="number" name="quantity" value={formData.quantity} onChange={handleChange} />
                        <InputField
                            label="Unit"
                            placeholder="Kilogram"
                            type="select"
                            name="unit"
                            value={formData.unit}
                            onChange={handleChange}
                            options={[
                                { value: 'kg', label: 'Kilogram' },
                                { value: 'g', label: 'Gram' },
                                { value: 'ltr', label: 'Liter' },
                                { value: 'ml', label: 'Milliliter' },
                                { value: 'pcs', label: 'Pieces' },
                                { value: 'pack', label: 'Pack' }
                            ]}
                        />
                        <InputField label="Weight (kg)" placeholder="Weight" type="number" name="weight" value={formData.weight} onChange={handleChange} />
                        <InputField label="Dimensions (cm)" placeholder="Length" name="dimensions" value={formData.dimensions} onChange={handleChange} />
                    </div>

                    {/* --- 4. Product Price Section --- */}
                    <SectionHeader title="Product Price" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <InputField label="New Price" placeholder="0" type="number" name="newPrice" value={formData.newPrice} onChange={handleChange} />
                        <InputField label="Old Price" placeholder="0" type="number" name="oldPrice" value={formData.oldPrice} onChange={handleChange} />
                        <InputField label="Discount%" placeholder="Discount%" type="number" name="discount" value={formData.discount} onChange={handleChange} />
                        <div className="hidden lg:block"></div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end mt-8">
                        <button
                            type="button"
                            onClick={() => navigate('/product')}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-200 mr-3"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`px-6 py-2 rounded-md text-white transition-colors duration-200 ${loading ? 'bg-red-400' : 'bg-red-600 hover:bg-red-700'}`}
                        >
                            {loading ? 'Saving...' : 'Save Product'}
                        </button>
                    </div>
                </form>

            </div>
        </div>
    );
};

export default AddProductForm;