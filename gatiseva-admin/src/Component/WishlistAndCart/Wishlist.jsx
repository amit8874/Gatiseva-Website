import React, { useState, useMemo } from 'react';
import { useTheme } from '../../context/ThemeContext';

// --- Configuration & Mock Data ---

// Define the primary color used in the screenshots (appears to be a deep red/maroon)
const PRIMARY_COLOR = '#D95353';
const LIGHT_BLUE = '#F0F8FF'; // Used for the general background
const TABLE_HEADER_BG = '#F7F7F7';
const ACTIVE_STATUS_BG = '#FFE5E5'; // Light red background for 'Active' status

// including a placeholder for a functional status toggle and pagination.
const MOCK_DATA = Array.from({ length: 25 }, (_, i) => ({
    sn: i + 1,
    imgUrl: "https://placehold.co/50x60/8B0000/FFFFFF?text=Product",
    status: 'Active',
    productName: "Black Papper",
    date: `7/25/2025 11:${(10 + i) % 60 < 10 ? '0' : ''}${(10 + i) % 60}:57 AM`,
    category: "Black Papper",
    wishlistId: i === 3 ? "8KA235YC" : `WL${1000 + i}`,
    description: "<p>Black Papper</p>",
    shippingWeight: 40,
    mfg: "1/1/1900 12:00:00 AM",
    exp: "1/1/1900 12:00:00 AM",
    newPrice: 50,
    oldPrice: 80,
    discount: 5,
}));

// --- Helper Components ---

// Component for the status badge
const StatusBadge = ({ status, darkMode = false }) => {
    const styles = {
        backgroundColor: darkMode 
            ? (status === 'Active' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(75, 85, 99, 0.5)')
            : (status === 'Active' ? '#FFE5E5' : '#F7F7F7'),
        color: darkMode 
            ? (status === 'Active' ? '#F87171' : '#9CA3AF')
            : (status === 'Active' ? '#D95353' : '#4B5563'),
        borderColor: darkMode 
            ? (status === 'Active' ? '#F87171' : '#4B5563')
            : (status === 'Active' ? '#D95353' : '#E5E7EB')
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

// Component for the Pagination Bar
const Pagination = ({ totalItems, itemsPerPage, currentPage, onPageChange, darkMode = false }) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const maxPagesToShow = 5; // Display pages 1, 2, 3, 4, 5, etc.

    // Determine which pages to display around the current page
    const pageNumbers = useMemo(() => {
        const pages = [];
        for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
        }
        return pages;
    }, [totalPages]);

    // Simple page button renderer
    const PageButton = ({ page, isActive }) => (
        <button
            onClick={() => onPageChange(page)}
            className={`
                px-4 py-2 text-sm font-semibold rounded-lg mx-1 transition duration-150
                ${isActive
                    ? 'text-white shadow-md'
                    : darkMode
                        ? 'text-gray-300 bg-gray-700 hover:bg-gray-600'
                        : 'text-gray-700 bg-white hover:bg-gray-100'
                }`}
            style={isActive ? { backgroundColor: darkMode ? '#F87171' : PRIMARY_COLOR } : {}}
        >
            {page}
        </button>
    );

    return (
        <div className="flex justify-center items-center space-x-2 pt-6">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                    darkMode
                        ? 'text-gray-300 bg-gray-700 hover:bg-gray-600'
                        : 'text-gray-700 bg-white hover:bg-gray-100'
                }`}
            >
                Previous
            </button>

            {pageNumbers.map(page => (
                <PageButton key={page} page={page} isActive={page === currentPage} />
            ))}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                    darkMode
                        ? 'text-gray-300 bg-gray-700 hover:bg-gray-600'
                        : 'text-gray-700 bg-white hover:bg-gray-100'
                }`}
            >
                Next
            </button>
        </div>
    );
};

// --- Main Component ---

const WishlistRecords = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8; // Showing 8 items per page based on a typical administrative view
    const { darkMode } = useTheme();

    // Filter data based on search query
    const filteredData = useMemo(() => {
        if (!searchQuery) return MOCK_DATA;
        const lowerCaseQuery = searchQuery.toLowerCase();
        return MOCK_DATA.filter(item =>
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
        { key: 'sn', title: 'SN', width: 'w-[4%]', align: 'text-left' },
        { key: 'imgUrl', title: 'Img', width: 'w-[6%]', align: 'text-center' },
        { key: 'status', title: 'Status', width: 'w-[8%]', align: 'text-center' },
        { key: 'productName', title: 'Productname', width: 'w-[10%]', align: 'text-left' },
        { key: 'date', title: 'Date', width: 'w-[10%]', align: 'text-left' },
        { key: 'category', title: 'Category', width: 'w-[8%]', align: 'text-left' },
        { key: 'wishlistId', title: 'WishlistID', width: 'w-[10%]', align: 'text-left' },
        { key: 'description', title: 'Description', width: 'w-[12%]', align: 'text-left' },
        { key: 'shippingWeight', title: 'ShippingWeight', width: 'w-[8%]', align: 'text-left' },
        { key: 'mfg', title: 'MFG', width: 'w-[8%]', align: 'text-left' },
        { key: 'exp', title: 'EXP', width: 'w-[8%]', align: 'text-left' },
        { key: 'newPrice', title: 'NewPrice', width: 'w-[5%]', align: 'text-left' },
        { key: 'oldPrice', title: 'OldPrice', width: 'w-[5%]', align: 'text-left' },
        { key: 'discount', title: 'Discount', width: 'w-[5%]', align: 'text-left' },
    ];

    return (
        <div className={`min-h-screen p-4 sm:p-8 ${darkMode ? 'bg-gray-900' : 'bg-red-100'}`}>
            {/* Main Card Container */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} p-6 md:p-8 rounded-lg shadow-xl border`}>
                
                {/* Title */}
                <h1 className={`text-2xl sm:text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'} border-b pb-4 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    All Whishlist Records
                </h1>

                {/* Top Action Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
                    
                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                        {['Copy', 'Excel', 'PDF', 'Print'].map(action => (
                            <button
                                key={action}
                                onClick={() => handleAction(action)}
                                className={`flex items-center px-4 py-2 text-sm font-semibold rounded shadow-md hover:shadow-lg transition duration-150 ${darkMode ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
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
                            className={`p-2 rounded-md focus:ring-1 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'}`}
                            style={{ borderColor: darkMode ? '#4B5563' : PRIMARY_COLOR, outlineColor: PRIMARY_COLOR }}
                        />
                    </div>
                </div>

                {/* Table Container - Allows horizontal scrolling for wide content */}
                <div className={`overflow-x-auto border ${darkMode ? 'border-gray-700' : 'border-gray-200'} rounded-lg`}>
                    <table className="min-w-full divide-y divide-gray-200">
                        {/* Table Header */}
                        <thead className={darkMode ? 'bg-gray-700' : 'bg-gray-100'}>
                            <tr className={`uppercase text-xs font-bold tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                {columns.map(col => (
                                    <th
                                        key={col.key}
                                        className={`py-3 px-4 whitespace-nowrap ${col.width} ${col.align}`}
                                    >
                                        <div className="flex items-center">
                                            {col.title}
                                            {/* Simple sorting indicator (placeholder) */}
                                            <svg className="ml-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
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
                                        className={`transition duration-150 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-red-50/50'}`}
                                        style={{ backgroundColor: rowBgColor }}
                                    >
                                        {columns.map(col => {
                                            let cellContent;
                                            
                                            if (col.key === 'imgUrl') {
                                                cellContent = (
                                                    <div className="flex justify-center">
                                                        <img 
                                                            src={item.imgUrl} 
                                                            alt="Product" 
                                                            className="w-12 h-14 object-cover rounded shadow-sm" 
                                                        />
                                                    </div>
                                                );
                                            } else if (col.key === 'status') {
                                                cellContent = (
                                                    <div className="flex justify-center">
                                                        <StatusBadge status={item.status} darkMode={darkMode} />
                                                    </div>
                                                );
                                            } else if (col.key === 'description') {
                                                cellContent = (
                                                    <div dangerouslySetInnerHTML={{ __html: item.description }} />
                                                );
                                            } else if (col.key === 'newPrice' || col.key === 'oldPrice') {
                                                cellContent = (
                                                    <span className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                                        {item[col.key]}
                                                    </span>
                                                );
                                            } else {
                                                cellContent = item[col.key];
                                            }

                                            return (
                                                <td
                                                    key={col.key}
                                                    className={`py-3 px-4 whitespace-nowrap ${col.width} ${col.align} ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}
                                                >
                                                    {cellContent}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                );
                            })}
                        </tbody>
                        </table>
                    </div>
                    
                    {/* Pagination and Summary */}
                    <div className="flex flex-col sm:flex-row justify-between items-center mt-6">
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
                </div>
            </div>
        
    );
};

export default WishlistRecords;