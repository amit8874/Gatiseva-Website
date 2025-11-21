import React, { useState, useCallback } from 'react';
import AddSliderModal from './AddSliderModal';
import { useTheme } from '../../context/ThemeContext';

// --- NEW DATA STRUCTURE for Sliders List ---
const initialSliders = [
  {
    sn: 1,
    // Using a placeholder for the banner image
    imageUrl: 'https://placehold.co/1200x250/E0F2FE/0C4A6E?text=Freshness+delivered+at+your+Doorstep',
    status: 'Inactive',
  },
  {
    sn: 2,
    // Using a placeholder for the banner image
    imageUrl: 'https://placehold.co/1200x250/FEE2E2/991B1B?text=FINEST+QUALITY+Spices+&+Herbs',
    status: 'Inactive',
  },
  {
    sn: 3,
    // Using a placeholder for the banner image
    imageUrl: 'https://placehold.co/1200x250/ECFCCB/4D7C0F?text=Glow+Naturally+with+Herbal+Care',
    status: 'Inactive',
  },
];

// --- STYLES & CONSTANTS ---
const newButtonColor = '#EA4545'; // Bright red for the "New" button
const headerTextColor = '#6B7280'; // Gray 600
const rowTextColor = '#4B5563'; // Gray 700
// Status badge styles
const statusColors = {
  Inactive: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300',
  Active: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
};

// --- HELPER COMPONENTS ---

// Component for a single slider row
const SliderRow = ({ slider, darkMode = false }) => {
  // Common styles for action buttons (Edit and Delete)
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

  // Using a 12-column grid for the row
  return (
    <div className={`grid grid-cols-12 items-center text-sm py-3 px-4 border-b ${darkMode ? 'border-gray-700 hover:bg-gray-700/50' : 'border-gray-100 hover:bg-gray-50'} transition-colors duration-200`}>
      
      {/* SN (col-span-1) */}
      <div className={`col-span-1 font-normal text-center ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>{slider.sn}</div>

      {/* Slider Image (col-span-6) - REDUCED SIZE */}
      <div className="col-span-6 px-4 py-1 flex items-center justify-start">
        <img 
          src={slider.imageUrl} 
          alt={`Slider ${slider.sn}`} 
          // Added max-w-xs to constrain image size to a smaller, fixed width (320px max)
          className={`max-w-xs w-full h-auto rounded-md shadow-sm border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
        />
      </div>

      {/* Status (col-span-3) - INCREASED SIZE */}
      <div className="col-span-3 flex justify-center">
        <span 
          className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[slider.status] || 'bg-gray-100 text-gray-800'}`}
        >
          {slider.status}
        </span>
      </div>

      {/* Option (col-span-2) */}
      <div className="col-span-2 flex justify-center items-center space-x-2">
        {/* Edit Icon */}
        <ActionButton
          label="Edit Slider"
          onClick={() => console.log(`Edit slider ${slider.sn}`)}
          icon={(
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zm-5.646 5.646l.793.793 2.828-2.828-.793-.793-2.828 2.828zm-4.243-4.243l7.07-7.07a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-7.07 7.07-4.243-4.243z" />
            </svg>
          )}
        />
        
        {/* Delete Icon */}
        <ActionButton
          label="Delete Slider"
          onClick={() => console.log(`Delete slider ${slider.sn}`)}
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

// --- MAIN APP COMPONENT ---
const Slider = () => {
  const [sliders, setSliders] = useState(initialSliders);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { darkMode } = useTheme();

  const handleAddSlider = useCallback((newSlider) => {
    setSliders(prevSliders => [
      ...prevSliders,
      {
        sn: prevSliders.length + 1,
        imageUrl: newSlider.previewUrl || 'https://placehold.co/1200x250/E0F2FE/0C4A6E?text=New+Slider',
        status: newSlider.status === 'active' ? 'Active' : 'Inactive'
      }
    ]);
  }, []);

  // Common button style for Copy/Excel/PDF/Print
  const ExportButton = ({ icon, text }) => (
    <button 
      className={`flex items-center space-x-1 px-3 py-1.5 border ${darkMode ? 'border-gray-600 text-gray-200 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-red-600 hover:text-white hover:border-red-600'} rounded-md text-sm font-medium transition duration-150 shadow-sm`}
    >
      {icon}
      <span>{text}</span>
    </button>
  );
  
  // Icon for sorting arrow
  const SortArrow = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 ml-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
    </svg>
  );

  // Header column list for defining the grid headers (12-col grid)
  const headerColumns = [
    { title: 'SN', span: 1, align: 'center' },
    { title: 'Slider Image', span: 6, align: 'left' }, // Span reduced from 7 to 6
    { title: 'Status', span: 3, align: 'center' }, // Span increased from 2 to 3
    { title: 'Option', span: 2, align: 'center' },
  ];

  return (
    <div className={`min-h-screen p-4 sm:p-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'} flex justify-center items-start transition-colors duration-200`}>
      <div className="w-full max-w-7xl">
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-lg shadow-lg overflow-hidden border transition-colors duration-200`}>
          
          {/* TOP SECTION: Title, Actions, and Search */}
          <div className={`p-5 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="flex justify-between items-center mb-4">
              <h1 className={`text-2xl font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                All Slider
              </h1>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center px-6 py-2 rounded-md text-white text-base font-medium transition duration-150 ease-in-out hover:bg-red-700 shadow-lg"
                style={{ backgroundColor: newButtonColor }}
              >
                New
              </button>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-3 md:space-y-0">
              {/* Export Buttons */}
              <div className="flex space-x-3">
                <ExportButton 
                  text="Copy" 
                  icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" /><path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h6a2 2 0 00-2-2H5z" /></svg>} 
                />
                <ExportButton 
                  text="Excel" 
                  icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M.5 4a.5.5 0 0 0 0 1H1V4.5A.5.5 0 0 0 .5 4zM2 4.5V4h16v.5zm16 1V4h.5a.5.5 0 0 0 0-1H19.5a.5.5 0 0 0 .5-.5V1H.5A.5.5 0 0 0 0 1.5v17A.5.5 0 0 0 .5 19H.5a.5.5 0 0 0 .5-.5v-1H.5A.5.5 0 0 0 0 17.5v-1A.5.5 0 0 0 .5 16H.5a.5.5 0 0 0 .5-.5v-1A.5.5 0 0 0 .5 14H.5a.5.5 0 0 0 .5-.5v-1A.5.5 0 0 0 .5 12H.5a.5.5 0 0 0 .5-.5v-1A.5.5 0 0 0 .5 10H.5a.5.5 0 0 0 .5-.5v-1A.a.5.5 0 0 0 .5 8H.5a.5.5 0 00.5-.5v-1A.5.5 0 00.5 6H.5a.5.5 0 00.5-.5V4H19.5a.5.5 0 00.5-.5v-1A.5.5 0 0019.5 2H.5A.5.5 0 000 2.5v1A.5.5 0 00.5 4zM1 18.5V18h16v.5z" clipRule="evenodd" /></svg>} 
                />
                <ExportButton 
                  text="PDF" 
                  icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2-1a1 1 0 00-1 1v12a1 1 0 001 1h8a1 1 0 001-1V4a1 1 0 00-1-1H6z" clipRule="evenodd" /><path d="M10 9a1 1 0 00-1 1v3a1 1 0 102 0v-3a1 1 0 00-1-1z" /></svg>} 
                />
                <ExportButton 
                  text="Print" 
                  icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 1h10a1 1 0 011 1v4H4V5a1 1 0 011-1zm0 6h10v5a1 1 0 01-1 1H6a1 1 0 01-1-1v-5z" clipRule="evenodd" /></svg>} 
                />
              </div>

              {/* Search Input */}
              <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
                <label htmlFor="search" className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'} whitespace-nowrap`}>Search:</label>
                <input
                  id="search"
                  type="text"
                  className={`w-full md:w-56 px-3 py-1.5 border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} rounded-md text-sm focus:ring-1 focus:ring-red-500 focus:border-red-500`}
                  placeholder="Search sliders..."
                />
              </div>
            </div>
          </div>
          
          {/* TABLE CONTAINER */}
          <div className="w-full overflow-x-auto">
            <div className="min-w-max">
            
              {/* Table Header Row (12-col grid) */}
              <div className={`grid grid-cols-12 ${darkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-50 text-gray-600'} text-xs font-bold uppercase tracking-wider py-3 px-4 border-b ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
                {headerColumns.map(col => (
                  <div 
                    key={col.title} 
                    className={`col-span-${col.span} flex items-center cursor-pointer ${darkMode ? 'hover:text-white' : 'hover:text-gray-900'} transition duration-150 
                                ${col.align === 'center' ? 'justify-center' : 'justify-start'}
                                ${col.title === 'Slider Image' ? 'pl-4' : ''}`} 
                  >
                    {col.title}
                    {/* Add sort arrows as seen in screenshot */}
                    {(col.title === 'SN' || col.title === 'Status' || col.title === 'Option') && <SortArrow />}
                  </div>
                ))}
              </div>
              
              {/* Table Body Rows */}
              {sliders.map((slider) => (
                <SliderRow key={slider.sn} slider={slider} darkMode={darkMode} />
              ))}
            </div>
          </div>
          
          {/* FOOTER: Entry Count and Pagination */}
          <div className={`p-4 flex flex-col sm:flex-row justify-between items-center text-sm border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2 sm:mb-0`}>
              Showing 1 to 3 of 3 entries
            </div>
            
            <div className="flex space-x-1">
              <button className={`px-3 py-1 border ${darkMode ? 'border-gray-600 text-gray-500 bg-gray-700' : 'border-gray-300 text-gray-400 bg-white'} rounded-md cursor-not-allowed`}>
                Previous
              </button>
              <button className={`px-3 py-1 border ${darkMode ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-gray-200 text-gray-700'} rounded-md font-bold`}>
                1
              </button>
              <button className={`px-3 py-1 border ${darkMode ? 'border-gray-600 text-gray-500 bg-gray-700' : 'border-gray-300 text-gray-400 bg-white'} rounded-md cursor-not-allowed`}>
                Next
              </button>
            </div>
          </div>
          
          {/* This layout does not have the red side border, so it has been removed. */}
        </div>
      </div>
      
      {/* Add Slider Modal */}
      <AddSliderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleAddSlider}
        darkMode={darkMode}
      />
    </div>
  );
};

export default Slider;
;
