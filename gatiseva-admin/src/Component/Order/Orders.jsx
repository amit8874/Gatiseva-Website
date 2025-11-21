import React, { useState, useCallback } from 'react';
import { useTheme } from '../../context/ThemeContext';

// --- STYLES & CONSTANTS ---
// Color constants for the border gradient
const primaryRedDark = '#B91C1C'; 
const primaryRed = '#DC2626'; 
const primaryRedLight = '#FECACA'; // Lighter red for gradient end
const accentBlue = '#4F46E5'; // Vibrant indigo for new action color
const headerTextColor = '#4B5563'; // Darker gray 600 for better contrast

// --- NEW DATA STRUCTURE for Order Records ---
const initialOrders = [
  { 
    sn: 1, orderId: 'p1YJPh8G', payStatus: 'Success', 
    address: 'Jack Jennas, Office', subtotal: '0.00', total: '8.90', paymentType: 'CashOnDelivery',
    products: [
      { name: 'No items in the cart.', qty: 1, price: 0, imageUrl: 'https://placehold.co/40x40/FFFFFF/FFFFFF?text=' }
    ] 
  },
  { 
    sn: 2, orderId: 'UUU6NJ3n', payStatus: 'Success', 
    address: 'Jack Jennas, Office', subtotal: '100.00', total: '108.90', paymentType: 'CashOnDelivery',
    products: [
      { name: 'Black Papper', qty: 1, price: 50, imageUrl: 'https://placehold.co/40x40/FF7F50/FFFFFF?text=Mix' },
      { name: 'Black Papper', qty: 1, price: 50, imageUrl: 'https://placehold.co/40x40/3CB371/FFFFFF?text=Veg' }
    ] 
  }, // <-- ADDED MISSING CLOSING CURLY BRACE HERE
  { 
    sn: 3, orderId: '7z7Pphqp', payStatus: 'Success', 
    address: 'Jack Jennas, Office', subtotal: '100.00', total: '108.90', paymentType: 'CashOnDelivery',
    products: [
      { name: 'Black Papper', qty: 1, price: 50, imageUrl: 'https://placehold.co/40x40/FF7F50/FFFFFF?text=Mix' }
    ] 
  },
  { 
    sn: 4, orderId: 'JnHgZ7', payStatus: 'Success', 
    address: 'Jack Jennas, Office', subtotal: '0.00', total: '8.90', paymentType: 'CashOnDelivery',
    products: [
      { name: 'Black Papper', qty: 1, price: 50, imageUrl: 'https://placehold.co/40x40/D2B48C/FFFFFF?text=Spice' }
    ] 
  },
  { 
    sn: 5, orderId: 'ISU0jA', payStatus: 'Success', 
    address: 'Jack Jennas, Office', subtotal: '50.00', total: '58.90', paymentType: 'CashOnDelivery',
    products: [
      { name: 'Black Papper', qty: 1, price: 50, imageUrl: 'https://placehold.co/40x40/FF7F50/FFFFFF?text=Mix' }
    ] 
  },
  { 
    sn: 6, orderId: 's9xbcb', payStatus: 'Success', 
    address: 'Jack Jennas, Office', subtotal: '108.00', total: '116.90', paymentType: 'CashOnDelivery',
    products: [
      { name: 'Bisleri Packaged Water 10 ltr', qty: 1, price: 108, imageUrl: 'https://placehold.co/40x40/87CEFA/FFFFFF?text=Water' }
    ] 
  },
];

// --- HELPER COMPONENTS ---

// Component for the nested product table
const ProductsTable = ({ products, darkMode = false }) => (
  // Added slight shadow and border to make the nested table stand out
  <div className={`w-full text-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'} rounded-lg shadow-sm mt-1 overflow-hidden`}>
    <div className={`grid grid-cols-12 ${darkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-50 text-gray-700'} font-semibold py-1.5 px-3 border-b ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
      <div className="col-span-6">Product</div>
      <div className="col-span-2 text-center">Qty</div>
      <div className="col-span-2 text-center">Price</div>
      <div className="col-span-2 text-center">Image</div>
    </div>
    {products.map((product, index) => (
      <div key={index} className={`grid grid-cols-12 py-1.5 px-3 border-b last:border-b-0 items-center ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="col-span-6 truncate">{product.name}</div>
        <div className="col-span-2 text-center">{product.qty}</div>
        <div className="col-span-2 text-center">{product.price.toFixed(2)}</div>
        <div className="col-span-2 flex justify-center">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className={`h-10 w-10 object-cover rounded-full border ${darkMode ? 'border-gray-700' : 'border-gray-100'} shadow-inner`} // Added subtle border/shadow to images
            onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/40x40/F3F4F6/6B7280?text=P"; }}
          />
        </div>
      </div>
    ))}
  </div>
);

// Component for a single order row
const OrderRow = ({ order, darkMode = false }) => {
  // Common styles for action buttons (View/Edit and Delete)
  const ActionButton = ({ icon, label, onClick, color = '', hoverColor = '' }) => {
    const baseColor = color || (darkMode ? 'text-gray-400' : 'text-gray-500');
    const buttonHoverColor = hoverColor || (darkMode ? 'hover:text-red-400' : 'hover:text-red-600');
    const hoverBg = darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200';
    
    return (
      <button
        onClick={onClick}
        aria-label={label}
        title={label}
        className={`p-1 ${baseColor} ${buttonHoverColor} transition duration-150 rounded-full ${hoverBg} transform hover:scale-110`}
      >
        {icon}
      </button>
    );
  };

  return (
    // Added a slight shadow effect on hover to lift the row visually
    <div className={`grid grid-cols-12 items-start text-base py-4 px-4 border-b ${darkMode ? 'border-gray-700 hover:bg-gray-700/50' : 'border-gray-100 hover:bg-white'} transition duration-300 ease-in-out ${darkMode ? '' : 'hover:shadow-md'}`}>
      
      {/* SN */}
      <div className={`col-span-1/2 flex justify-center text-sm pt-1 font-medium ${darkMode ? 'text-gray-300' : ''}`}>{order.sn}</div>

      {/* PayStatus */}
      <div className="col-span-1 flex justify-center pt-1">
        <span
          className={`px-3 py-1 text-xs font-bold uppercase rounded-full tracking-wider ${darkMode ? 'bg-red-900/30 text-red-300' : 'bg-red-100 text-red-800'}`}
        >
          {order.payStatus}
        </span>
      </div>

      {/* OrderID */}
      <div className="col-span-1 text-sm font-semibold text-gray-800 pt-1">
        <span className={`${darkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-800'} px-2 py-0.5 rounded text-xs font-mono`}>{order.orderId}</span> {/* Styled Order ID as a monospace tag */}
      </div>

      {/* Products */}
      <div className="col-span-3 pt-1 pr-4">
        <ProductsTable products={order.products} darkMode={darkMode} />
      </div>

      {/* Address */}
      <div className={`col-span-2 text-base ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-normal pt-1`}>{order.address}</div>

      {/* Subtotal */}
      <div className={`col-span-1 text-base ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-normal text-right pt-1`}>
        <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} mr-1`}>Base:</span>
        {order.subtotal}<span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} ml-1`}>+ Tax/Fee:</span>{(order.total - parseFloat(order.subtotal)).toFixed(2)}
      </div>

      {/* Total - Highlighted total amount */}
      <div className={`col-span-1 text-base font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'} text-right pt-1`}>
        ${parseFloat(order.total).toFixed(2)}
      </div>
      
      {/* PaymentType */}
      <div className="col-span-1 text-base text-gray-700 font-normal text-center pt-1">
        <span className={`text-sm font-medium ${darkMode ? 'text-indigo-300 bg-indigo-900/50' : 'text-indigo-700 bg-indigo-100'} px-2 py-0.5 rounded-full`}>{order.paymentType.replace('OnDelivery', ' COD')}</span>
      </div>

      {/* Option (Actions) */}
      <div className="col-span-1 flex flex-col justify-end items-center space-y-2">
        
        {/* View/Edit Icon - Accent Blue color */}
        <ActionButton
          label="View/Edit Order"
          onClick={() => console.log(`View order ${order.orderId}`)}
          color={darkMode ? 'text-gray-400' : 'text-gray-500'}
          hoverColor={darkMode ? 'hover:text-indigo-400' : 'hover:text-indigo-600'}
          icon={(
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
            </svg>
          )}
        />
        
        {/* Delete Icon - Retain red, but use action button style */}
        <ActionButton
          label="Delete Order"
          onClick={() => console.log(`Delete order ${order.orderId}`)}
          color={darkMode ? 'text-gray-400' : 'text-gray-500'}
          hoverColor={darkMode ? 'hover:text-red-400' : 'hover:text-red-700'}
          icon={(
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          )}
        />

        {/* Tracking Button - Gradient and shadow for pop */}
        <button
          onClick={() => console.log(`Track order ${order.orderId}`)}
          className="px-4 py-1.5 text-sm font-semibold rounded-lg text-white transition duration-300 ease-in-out shadow-lg transform hover:scale-105 mt-2"
          style={{ 
            backgroundImage: `linear-gradient(to right, ${darkMode ? '#7F1D1D' : primaryRedDark}, ${darkMode ? '#FECACA' : primaryRedLight})`, // Red Gradient
            boxShadow: `0 4px 6px -1px rgba(220, 38, 38, 0.4), 0 2px 4px -2px rgba(220, 38, 38, 0.4)` // Custom shadow for gradient
          }}
        >
          Tracking
        </button>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
const Order = () => {
  const [orders] = useState(initialOrders);
  const { darkMode } = useTheme();

  // Icon for sorting arrow
  const SortArrow = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
    </svg>
  );

  // Header column list. Column spans are adjusted for visual fit in a 12-column grid.
  const headerColumns = [
    { title: 'SN', span: 1, align: 'center' },
    { title: 'Status', span: 1, align: 'center' }, // Renamed PayStatus to Status
    { title: 'OrderID', span: 1, align: 'left' },
    { title: 'Products', span: 3, align: 'left' }, 
    { title: 'Address', span: 2, align: 'left' },
    { title: 'Subtotal / Fees', span: 1, align: 'right' }, // Updated title
    { title: 'Total', span: 1, align: 'right' },
    { title: 'Payment', span: 1, align: 'center' }, // Renamed PaymentType to Payment
    { title: 'Actions', span: 1, align: 'center' }, // Renamed Option to Actions
  ];

  return (
    // Updated background color and added min-h-screen for full view
    <div className={`min-h-screen p-6 sm:p-10 ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-gray-50 to-blue-50'} flex justify-center items-start transition-colors duration-200`}>
      <div className="w-full max-w-7xl">
        {/* Added a more pronounced shadow for the main card and slightly softer corners */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-xl shadow-2xl overflow-hidden border transition-colors duration-200`}>

          {/* TOP SECTION: Title and Actions */}
          <div className={`p-6 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} border-r-8 rounded-t-xl`} style={{ borderImage: `linear-gradient(to bottom, ${darkMode ? '#7F1D1D' : primaryRedDark}, ${darkMode ? '#FECACA' : primaryRedLight}) 1` }}> {/* Dynamic gradient on right border */}
            <div className="flex flex-col space-y-4"> {/* Changed to flex-col for vertical layout, added space-y-4 for gap */}
              {/* Added a cool light text shadow to the title */}
              <h1 className={`text-4xl font-black ${darkMode ? 'text-white' : 'text-gray-900'}`} style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>
                Order Management Dashboard
              </h1>

              <div className="flex flex-wrap justify-between items-center w-full"> {/* Controls below the title */}
                {/* Export Buttons: Grouped on the left */}
                <div className="flex flex-wrap items-center space-x-3">
                  {[
                    { label: 'Print', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2v-6a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm2 5a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm6.5 7H6V6h7.5V4h-9v12h9.5V4h-9V6h9.5v10z" clipRule="evenodd" /></svg> },
                    { label: 'Copy', icon: null },
                    { label: 'Excel', icon: null },
                    { label: 'PDF', icon: null },
                  ].map(({ label, icon }) => (
                    <button
                      key={label}
                      className={`flex items-center px-5 py-2.5 text-base font-semibold rounded-lg ${darkMode ? 'text-red-300 border-red-700 bg-red-900/30 hover:bg-red-800/70' : 'text-red-700 border-red-300 bg-red-50 hover:bg-red-600 hover:text-white'} border shadow-md transition duration-200 ease-in-out transform hover:scale-105 active:scale-95`}
                      onClick={() => console.log(`${label} action`)}
                    >
                      {icon}
                      {label}
                    </button>
                  ))}
                </div>

                {/* Search Input - Positioned on the right */}
                <div className="flex items-center space-x-2">
                  <label htmlFor="search" className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} whitespace-nowrap hidden md:block`}>Search:</label>
                  <input
                    id="search"
                    type="text"
                    placeholder="Search for orders, products, or customers..."
                    className={`w-48 md:w-56 px-4 py-2 border ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'} rounded-lg text-sm focus:ring-4 focus:ring-red-500 focus:border-red-500 transition-all duration-300 ease-in-out hover:w-72 shadow-inner`}
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* TABLE CONTAINER */}
          <div className="w-full overflow-x-auto">
            <div className="min-w-max">
            
              {/* Table Header Row (12-col grid) */}
              <div className={`grid grid-cols-12 ${darkMode ? 'bg-gray-700 text-gray-200' : 'bg-red-800 text-white'} font-extrabold uppercase tracking-widest py-4 px-4 border-b ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
                {headerColumns.map(col => (
                  <div
                    key={col.title}
                    className={`col-span-${col.span} flex items-center cursor-pointer ${darkMode ? 'hover:text-gray-300' : 'hover:text-red-300'} transition duration-150 ${darkMode ? 'text-gray-200' : 'text-white'}
                                ${col.align === 'center' ? 'justify-center' : (col.align === 'right' ? 'justify-end' : 'justify-start')}
                                `}
                  >
                    {col.title}
                    <SortArrow />
                  </div>
                ))}
              </div>
              
              {/* Table Body Rows */}
              <div className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <OrderRow key={order.orderId} order={order} darkMode={darkMode} />
                ))}
              </div>
            </div>
          </div>
          
          {/* FOOTER: Entry Count and Pagination */}
          {/* Added subtle shadow to the footer to separate it from the content */}
          <div className={`p-5 flex flex-col sm:flex-row justify-between items-center text-sm border-t ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'} rounded-b-xl shadow-inner`}>
            <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2 sm:mb-0 font-medium`}>
              Showing <span className={`font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>1</span> to <span className={`font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{orders.length}</span> of <span className={`font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{orders.length}</span> entries
            </div>
            
            <div className="flex space-x-1">
              {/* Styled pagination buttons */}
              <button className={`px-3 py-1.5 border ${darkMode ? 'border-gray-600 text-gray-500 bg-gray-700' : 'border-gray-300 text-gray-400 bg-white'} rounded-md text-sm cursor-not-allowed shadow-sm`}>
                Previous
              </button>
              {/* Active page button */}
              <button className={`px-3 py-1.5 border ${darkMode ? 'border-indigo-700' : 'border-indigo-500'} rounded-md text-sm text-white font-bold ${darkMode ? 'bg-indigo-800' : 'bg-indigo-600'} shadow-md`}>
                1
              </button>
              {/* Next button */}
              <button className={`px-3 py-1.5 border ${darkMode ? 'border-gray-600 text-gray-300 bg-gray-700 hover:bg-gray-600' : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-100'} rounded-md text-sm shadow-sm`}>
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;