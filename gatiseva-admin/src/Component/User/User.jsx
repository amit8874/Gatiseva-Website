import React, { useState, useCallback } from 'react';
import { useTheme } from '../../context/ThemeContext';

// --- NEW DATA STRUCTURE for Users List ---
const initialUsers = [
  { id: 1, avatarUrl: 'https://placehold.co/40x40/94A3B8/FFFFFF?text=EG', firstName: 'Everett C.', lastName: 'Green', address: 'Essex Court', phone: '+ 802 - 370 - 2430', email: 'EverettCGreen@rhyta.com' },
  { id: 2, avatarUrl: 'https://placehold.co/40x40/FCA5A5/FFFFFF?text=CH', firstName: 'Caroline L.', lastName: 'Harris', address: 'Davis Lane', phone: '+ 720 - 276 - 9403', email: 'CarolineLHarris@rhyta.com' },
  { id: 3, avatarUrl: 'https://placehold.co/40x40/4ADE80/FFFFFF?text=LM', firstName: 'Lucy j.', lastName: 'Morile', address: 'Clifton', phone: '+ 351 - 756 - 6549', email: 'LucyMorile456@gmail.com' },
  { id: 4, avatarUrl: 'https://placehold.co/40x40/E879F9/FFFFFF?text=JS', firstName: 'Jennifer A.', lastName: 'Straight', address: 'Brunswick', phone: '+ 912 - 265 - 1550', email: 'JenniferAStraight@rhyta.com' },
  { id: 5, avatarUrl: 'https://placehold.co/40x40/FBBF24/FFFFFF?text=LS', firstName: 'Louise J.', lastName: 'Stiles', address: 'Indianapolis', phone: '+ 304 - 921 - 8122', email: 'KevinAMillett@jourrapide.com' },
  // Adding a few more to populate the list fully
  { id: 6, avatarUrl: 'https://placehold.co/40x40/67E8F9/FFFFFF?text=JS', firstName: 'James T.', lastName: 'Sullivan', address: 'Brooklyn', phone: '+ 415 - 555 - 0199', email: 'James.Sullivan@example.com' },
  { id: 7, avatarUrl: 'https://placehold.co/40x40/C4B5FD/FFFFFF?text=MS', firstName: 'Maria K.', lastName: 'Sanchez', address: 'Miami', phone: '+ 786 - 555 - 0288', email: 'Maria.Sanchez@example.com' },
];

// --- STYLES & CONSTANTS ---
// Changed to a strong red color: #DC2626 (Tailwind red-600)
const newButtonColor = '#DC2626'; 
const headerTextColor = '#6B7280'; // Gray 600

// --- HELPER COMPONENTS ---

// Component for a single user row
const UserRow = ({ user, darkMode = false }) => {
  // Common styles for action buttons (Edit and Delete)
  const ActionButton = ({ icon, label, onClick, className, color = '' }) => {
    const baseColor = color || (darkMode ? 'text-gray-400' : 'text-gray-500');
    const hoverColor = color.includes('blue') ? 'hover:text-blue-400' : 
                      color.includes('red') ? 'hover:text-red-400' : 
                      darkMode ? 'hover:text-indigo-400' : 'hover:text-indigo-600';
    const hoverBg = darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200';
    
    return (
      <button
        onClick={onClick}
        aria-label={label}
        title={label}
        className={`p-1 ${baseColor} ${hoverColor} transition duration-150 rounded-full ${hoverBg} ${className}`}
      >
        {icon}
      </button>
    );
  };

  // Using a 12-column grid for the row
  return (
    <div className={`grid grid-cols-12 items-center text-sm py-3 px-4 border-b ${darkMode ? 'border-gray-700 hover:bg-gray-700/50' : 'border-gray-100 hover:bg-gray-50'} transition-colors duration-200`}>
      
      {/* User (col-span-1) - Avatar only */}
      <div className="col-span-1 flex justify-center">
        <img 
          src={user.avatarUrl} 
          alt={`Avatar of ${user.firstName}`} 
          className={`h-10 w-10 object-cover rounded-full shadow-md border-2 ${darkMode ? 'border-gray-700' : 'border-white'} ring-1 ${darkMode ? 'ring-gray-600' : 'ring-gray-300'}`}
          onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/40x40/94A3B8/FFFFFF?text=U"; }}
        />
      </div>

      {/* Name and Address (col-span-3) */}
      <div className="col-span-3 flex flex-col justify-center px-4">
        {/* Name (bold, default text) */}
        <span className={`text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
          {`${user.firstName} ${user.lastName}`}
        </span>
        {/* Address (smaller, gray text) */}
        <span className={`text-xs font-normal ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          {user.address}
        </span>
      </div>

      {/* Phone (col-span-3) */}
      <div className={`col-span-3 text-sm font-normal ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
        {user.phone}
      </div>

      {/* Email (col-span-3) */}
      <div className={`col-span-3 text-sm font-normal ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
        {user.email}
      </div>


      {/* Option (col-span-2) */}
      <div className="col-span-2 flex justify-end items-center space-x-2 pr-2">
        {/* Edit Icon */}
        <ActionButton
          label="Edit User"
          onClick={() => console.log(`Edit user ${user.id}`)}
          className="text-blue-500 hover:text-blue-700"
          icon={(
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zm-5.646 5.646l.793.793 2.828-2.828-.793-.793-2.828 2.828zm-4.243-4.243l7.07-7.07a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-7.07 7.07-4.243-4.243z" />
            </svg>
          )}
        />
        
        {/* Delete Icon */}
        <ActionButton
          label="Delete User"
          onClick={() => console.log(`Delete user ${user.id}`)}
          className="text-red-500 hover:text-red-700"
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
const User = () => {
  const [users] = useState(initialUsers);
  // State to track if the search input is focused
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const { darkMode } = useTheme();

  // Icon for sorting arrow
  const SortArrow = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 ml-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
    </svg>
  );

  // Header column list for defining the grid headers (12-col grid)
  const headerColumns = [
    { title: 'User', span: 1, align: 'center' }, // Avatar
    { title: 'Name', span: 3, align: 'left' }, // Name & Address
    { title: 'Phone', span: 3, align: 'left' },
    { title: 'Email', span: 3, align: 'left' },
    { title: 'Option', span: 2, align: 'right' }, // Edit/Delete
  ];

  // Dynamic class for search bar expansion
  const searchClass = isSearchFocused ? 'w-full md:w-80' : 'w-full md:w-56';

  return (
    <div className={`min-h-screen p-4 sm:p-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'} flex justify-center items-start transition-colors duration-200`}>
      <div className="w-full max-w-7xl">
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-lg shadow-lg overflow-hidden border transition-colors duration-200`}>
          
          {/* TOP SECTION: Title and Actions */}
          <div className={`p-5 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} border-l-4 border-l-red-600`}>
            <div className="flex justify-between items-center mb-4">
              <h1 className={`text-2xl font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                All Users
              </h1>
              <button
                // Button style updated to use the new red color and hover effect
                className="flex items-center px-6 py-2 rounded-md text-white text-base font-medium transition duration-150 ease-in-out shadow-lg hover:bg-red-700"
                style={{ backgroundColor: newButtonColor }}
              >
                {/* Add New Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Add New
              </button>
            </div>
            
            <div className="flex justify-end">
              {/* Search Input */}
              <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
                <label htmlFor="search" className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'} whitespace-nowrap`}>Search:</label>
                <input
                  id="search"
                  type="text"
                  // Dynamic width class and transition for smooth expansion
                  className={`${searchClass} transition-all duration-300 ease-in-out px-3 py-1.5 border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'} rounded-md text-sm focus:ring-1 focus:ring-red-500 focus:border-red-500`}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  placeholder="Search users..."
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
                                ${col.align === 'center' ? 'justify-center' : (col.align === 'right' ? 'justify-end pr-2' : 'justify-start')}
                                ${col.title === 'Name' ? 'pl-4' : ''}
                                `} 
                  >
                    {col.title}
                    {/* Add sort arrows to all columns as shown in the new screenshot */}
                    <SortArrow />
                  </div>
                ))}
              </div>
              
              {/* Table Body Rows */}
              {users.map((user) => (
                <UserRow key={user.id} user={user} darkMode={darkMode} />
              ))}
            </div>
          </div>
          
          {/* FOOTER: Entry Count and Pagination */}
          <div className={`p-4 flex flex-col sm:flex-row justify-between items-center text-sm border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2 sm:mb-0`}>
              Showing 1 to {users.length} of {users.length} entries
            </div>
            
            <div className="flex space-x-1">
              {/* Previous button is only shown in the screenshot */}
              <button className={`px-3 py-1 border ${darkMode ? 'border-gray-600 text-gray-500 bg-gray-700' : 'border-gray-300 text-gray-400 bg-white'} rounded-md cursor-not-allowed`}>
                Previous
              </button>
              {/* Page 1 */}
              <button className={`px-3 py-1 border ${darkMode ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-gray-200 text-gray-700'} rounded-md font-bold`}>
                1
              </button>
              <button className={`px-3 py-1 border ${darkMode ? 'border-gray-600 text-gray-500 bg-gray-700' : 'border-gray-300 text-gray-400 bg-white'} rounded-md cursor-not-allowed`}>
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;
