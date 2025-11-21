import React, { useState, useMemo } from 'react';
import { useTheme } from '../../context/ThemeContext';

// --- Configuration & Mock Data ---

// Primary color for status badges (from previous component)
const PRIMARY_COLOR = '#D95353';
// Background color for 'Active' status
const ACTIVE_STATUS_BG = '#FFE5E5';
// Color for the pagination bar
const PROGRESS_BAR_COLOR = '#26A69A'; // A teal/green color

// Mock data based on the new "All Cart Records" screenshots
const CART_MOCK_DATA = [
    { sn: 1, imgUrl: "https://placehold.co/50x60/8B0000/FFFFFF?text=P1", status: 'Active', productId: 'hicpPGAD', productName: 'Black Papper', categoryId: 'fvKNA3hi', categoryName: 'Black Papper', customer: '().', newPrice: 50, oldPrice: 80 },
    { sn: 2, imgUrl: "https://placehold.co/50x60/004D40/FFFFFF?text=P2", status: 'Active', productId: 'zeMtlSfd', productName: 'Black Papper', categoryId: 'HuKZi3f3', categoryName: 'Atta rice & daal', customer: '().', newPrice: 50, oldPrice: 80 },
    { sn: 3, imgUrl: "https://placehold.co/50x60/004D40/FFFFFF?text=P3", status: 'Active', productId: 'jEScqNds', productName: 'Black Papper', categoryId: 'BJKMglrf', categoryName: 'Black Papper', customer: '().', newPrice: 50, oldPrice: 80 },
    { sn: 4, imgUrl: "https://placehold.co/50x60/004D40/FFFFFF?text=P4", status: 'Active', productId: 'hicpPGAD', productName: '', categoryId: 'pFORYzu9', categoryName: 'Atta rice & daal', customer: '().', newPrice: 50, oldPrice: 80 },
    { sn: 5, imgUrl: "https://placehold.co/50x60/004D40/FFFFFF?text=P5", status: 'Active', productId: 'hicpPGAD', productName: '', categoryId: 'VENey4DB', categoryName: 'Atta rice & daal', customer: '().', newPrice: 50, oldPrice: 80 },
    { sn: 6, imgUrl: "https://placehold.co/50x60/004D40/FFFFFF?text=P6", status: 'Active', productId: 'bSE6sd1J', productName: 'IARA Golden Pearls Chana Dal Besan', categoryId: '2r99n3Zx', categoryName: '', customer: '().', newPrice: 129, oldPrice: 130 },
    { sn: 7, imgUrl: "https://placehold.co/50x60/BF360C/FFFFFF?text=P7", status: 'Active', productId: 'ZMUbyzjG', productName: 'Bikano Aloo Bhujia - Pack of 2', categoryId: 'To80UJhw', categoryName: '', customer: '().', newPrice: 499, oldPrice: 500 },
    { sn: 8, imgUrl: "https://placehold.co/50x60/01579B/FFFFFF?text=P8", status: 'Active', productId: 'VArEUf9U', productName: 'Bisleri Packaged Water 10 ltr', categoryId: 'HtwGM8Aq', categoryName: 'Water & drinks', customer: '().', newPrice: 108, oldPrice: 108 },
    { sn: 9, imgUrl: "https://placehold.co/50x60/311B92/FFFFFF?text=P9", status: 'Active', productId: 'U5gSGsvK1', productName: 'Kwality Walls Cornetto Double Chocolate Frozen Dessert Cone', categoryId: 'xAK3KdXc', categoryName: 'Ice cream & more', customer: '().', newPrice: 35, oldPrice: 40 },
    { sn: 10, imgUrl: "https://placehold.co/50x60/1B5E20/FFFFFF?text=P10", status: 'Active', productId: 'vVlOdpdp', productName: 'Bottle Gourd (Lauki)', categoryId: 'amjyDO2L', categoryName: 'Fruits & vegetables', customer: '().', newPrice: 32, oldPrice: 40 },
];

// --- Helper Components ---

// Component for the status badge
const StatusBadge = ({ status, darkMode = false }) => {
    const styles = {
        backgroundColor: darkMode
            ? (status === 'Active' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(75, 85, 99, 0.5)')
            : (status === 'Active' ? ACTIVE_STATUS_BG : '#F7F7F7'),
        color: darkMode
            ? (status === 'Active' ? '#F87171' : '#9CA3AF')
            : (status === 'Active' ? PRIMARY_COLOR : '#4B5563'),
        borderColor: darkMode
            ? (status === 'Active' ? '#F87171' : '#4B5563')
            : (status === 'Active' ? PRIMARY_COLOR : '#E5E7EB')
    };

    return (
        <div
            style={styles}
            className="text-xs font-semibold px-2 py-1 rounded border inline-flex items-center justify-center min-w-[60px]"
        >
            {status}
        </div>
    );
};

// Formatter for Product and Category cells
const IdNameCell = ({ id, name, darkMode = false }) => (
    <div>
        <span className={`font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>({id})</span>
        {name && <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>,{name}</span>}
    </div>
);


// Component for the Pagination Bar (simplified version)
const Pagination = ({ totalItems, itemsPerPage, currentPage, onPageChange, darkMode = false }) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    return (
        <div className="flex justify-center items-center space-x-4">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-4 py-2 text-sm font-semibold rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm border ${darkMode
                        ? 'bg-gray-700 text-gray-200 border-gray-600 hover:bg-gray-600'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
            >
                Previous
            </button>

            {/* Current Page Indicator */}
            <span
                className={`px-4 py-2 text-sm font-bold rounded-lg shadow-sm ${darkMode
                        ? 'bg-gray-600 text-white'
                        : 'bg-gray-200 text-gray-800'
                    }`}
            >
                {currentPage}
            </span>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 text-sm font-semibold rounded-lg hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm border ${darkMode
                        ? 'bg-gray-700 text-gray-200 border-gray-600 hover:bg-gray-600'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
            >
                Next
            </button>
        </div>
    );
};

// --- Main Component ---

const CartRecords = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10; // Show 10 items per page as in screenshots
    const { darkMode } = useTheme();

    // Filter data based on search query
    const filteredData = useMemo(() => {
        if (!searchQuery) return CART_MOCK_DATA;
        const lowerCaseQuery = searchQuery.toLowerCase();
        return CART_MOCK_DATA.filter(item =>
            Object.values(item).some(value =>
                String(value).toLowerCase().includes(lowerCaseQuery)
            )
        );
    }, [searchQuery]);

    // Apply pagination
    const paginatedData = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredData.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredData, currentPage, itemsPerPage]);

    // Handle button clicks (just a console log for demonstration)
    const handleAction = (action) => {
        console.log(`${action} button clicked!`);
    };

    const handlePageChange = (page) => {
        if (page > 0 && page <= Math.ceil(filteredData.length / itemsPerPage)) {
            setCurrentPage(page);
        }
    };

    // Table Column Definitions
    const columns = [
        { key: 'sn', title: 'SN', width: 'w-[5%]', align: 'text-left' },
        { key: 'imgUrl', title: 'Img', width: 'w-[8%]', align: 'text-center' },
        { key: 'status', title: 'Status', width: 'w-[10%]', align: 'text-center' },
        { key: 'product', title: 'Product', width: 'w-[25%]', align: 'text-left' },
        { key: 'category', title: 'Category', width: 'w-[25%]', align: 'text-left' },
        { key: 'customer', title: 'Customer', width: 'w-[10%]', align: 'text-left' },
        { key: 'newPrice', title: 'NewPrice', width: 'w-[8%]', align: 'text-left' },
        { key: 'oldPrice', title: 'OldPrice', width: 'w-[8%]', align: 'text-left' },
    ];

    // Function to render cell content
    const renderCellContent = (col, item, darkMode) => {
        if (col.key === 'sn') {
            return <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{item.sn}</span>;
        } else if (col.key === 'imgUrl') {
            return (
                <div className="flex justify-center">
                    <img src={item.imgUrl} alt="Product" className="w-12 h-14 object-cover rounded shadow-sm border border-gray-200" />
                </div>
            );
        } else if (col.key === 'status') {
            return (
                <div className="flex justify-center">
                    <StatusBadge status={item.status} darkMode={darkMode} />
                </div>
            );
        } else if (col.key === 'product') {
            return <IdNameCell id={item.productId} name={item.productName} darkMode={darkMode} />;
        } else if (col.key === 'category') {
            return <IdNameCell id={item.categoryId} name={item.categoryName} darkMode={darkMode} />;
        } else if (col.key === 'newPrice' || col.key === 'oldPrice') {
            return <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item[col.key]}</span>;
        } else {
            return <span>{item[col.key]}</span>;
        }
    };

    return (
        <div className={`min-h-screen p-4 sm:p-8 ${darkMode ? 'bg-gray-900' : 'bg-red-100'}`}>
            {/* Main Card Container */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} p-6 md:p-8 rounded-lg shadow-xl border`}>

                {/* Title */}
                <h1 className={`text-2xl sm:text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    All Cart Records
                </h1>

                {/* Top Action Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">

                    <div className="flex space-x-3">
                        {['Copy', 'Excel', 'PDF', 'Print'].map(action => (
                            <button
                                key={action}
                                onClick={() => handleAction(action)}
                                className={`flex items-center px-4 py-2 text-sm font-semibold rounded shadow-md transition duration-150 border ${darkMode
                                        ? 'bg-gray-700 text-gray-200 border-gray-600 hover:bg-gray-600'
                                        : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                    }`}
                            >
                                {/* Using Lucide icons via inline SVG placeholders */}
                                {action === 'Copy' && <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7v4a3 3 0 00.825 2.083L12 16l3.175-2.917A3 3 0 0016 11V7m-8 0a2 2 0 012-2h4a2 2 0 012 2m-8 0v4m8-4v4m-4-8a4 4 0 00-4 4v4m0 0a4 4 0 004 4h4a4 4 0 004-4v-4m-4-4H8"></path></svg>}
                                {action === 'Excel' && <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m-9 1a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10z"></path></svg>}
                                {action === 'PDF' && <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-3-3v6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>}
                                {action === 'Print' && <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m0 0v1a2 2 0 002 2h6a2 2 0 002-2v-1M7 17h10"></path></svg>}
                                {action}
                            </button>
                        ))}
                    </div>

                    {/* Search Bar */}
                    <div className="flex items-center">
                        <label htmlFor="search" className={`mr-2 font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            Search:
                        </label>
                        <input
                            id="search"
                            type="text"
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setCurrentPage(1); // Reset to page 1 on new search
                            }}
                            className={`p-2 rounded-md focus:ring-1 focus:ring-teal-500 focus:border-teal-500 ${darkMode
                                    ? 'bg-gray-700 border-gray-600 text-white'
                                    : 'bg-white border-gray-300 text-gray-700'
                                }`}
                            style={{ borderColor: darkMode ? '#4B5563' : '#D1D5DB' }}
                        />
                    </div>
                </div>

                {/* Table Container - Allows horizontal scrolling for wide content */}
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-300">
                        {/* Table Header */}
                        <thead className={darkMode ? 'bg-gray-700' : 'bg-white'}>
                            <tr className={`uppercase text-xs font-bold tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                {columns.map(col => (
                                    <th
                                        key={col.key}
                                        className={`py-4 px-4 whitespace-nowrap ${col.width} ${col.align} border-b-2 ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
                                    >
                                        <div className="flex items-center">
                                            {col.title}
                                            {/* Simple sorting indicator */}
                                            <svg className="ml-1 w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody className={`divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'} text-sm`}>
                            {paginatedData.map((item, index) => {
                                const isEvenRow = index % 2 === 0;
                                const rowBgColor = darkMode
                                    ? (isEvenRow ? 'bg-gray-800' : 'bg-gray-700/50')
                                    : (isEvenRow ? 'bg-white' : 'bg-gray-50');

                                return (
                                    <tr
                                        key={item.sn}
                                        className={`transition duration-150 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-teal-50/50'}`}
                                        style={{ backgroundColor: rowBgColor }}
                                    >
                                        {columns.map(col => (
                                            <td
                                                key={col.key}
                                                className={`py-4 px-4 whitespace-nowrap ${col.width} ${col.align} ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}
                                            >
                                                {renderCellContent(col, item, darkMode)}
                                            </td>
                                        ))}
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination and Summary */}
                <div className={`flex flex-col sm:flex-row justify-between items-center mt-6 pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4 sm:mb-0`}>
                        Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length} records.
                    </div>
                    <Pagination
                        totalItems={filteredData.length}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        onPageChange={handlePageChange}
                        darkMode={darkMode}
                    />
                </div>

                {/* Thin Progress Bar */}
                <div className="mt-6">
                    <div
                        className="h-1.5 rounded-full"
                        style={{
                            backgroundColor: darkMode
                                ? 'rgba(13, 148, 136, 0.7)' // Slightly transparent teal for dark mode
                                : PROGRESS_BAR_COLOR
                        }}
                    ></div>
                </div>

            </div>
        </div>
    );
};

export default CartRecords;