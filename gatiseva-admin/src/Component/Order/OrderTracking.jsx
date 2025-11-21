import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

// Custom primary color variable for exact match to the screenshot's red/pink tone.
const PRIMARY_COLOR = '#D95353';

// Mock data to populate the page content
const orderData = {
  product: {
    name: "Van Heusen Men's Solid Regular Fit Polo",
    orderNumber: "W765EWR8568871",
    brand: "Van Heusen",
    datePlaced: "June 25, 2021",
    imageUrl: "https://placehold.co/150x180/FEE2E2/D95353?text=Product+Image",
  },
  statusMessage: "Your items is on the way. Tracking information will be available within 24 hours.",
  trackingSteps: [
    { name: "Order Processing", status: "05:43 AM", isActive: true, isComplete: true },
    { name: "Pre-Production", status: "01:21 PM", isActive: true, isComplete: true },
    { name: "In Production", status: "Processing", isActive: true, isComplete: false },
    { name: "Shipped", status: "Pending", isActive: false, isComplete: false },
    { name: "Delivered", status: "Pending", isActive: false, isComplete: false },
  ],
  trackingLog: [
    { date: "21/05/2021", time: "12:21 AM", description: "Shipped Info", location: "3 SW. Summit St. Lithonia, GA 30038" },
    { date: "15/04/2021", time: "01:00 PM", description: "Shipped", location: "70 Rockwell Lane Falls Church, VA 22041" },
    { date: "04/05/2021", time: "03:58 AM", description: "Shipped Info Received", location: "13 Durham St. The Villages, FL 32162" },
    { date: "30/04/2021", time: "06:26 PM", description: "Origin Scan", location: "38 Saxon Lane Mobile, AL 36605" },
    { date: "02/02/2021", time: "03:45 PM", description: "Shipped Info Received", location: "3 Willow Street Chillicothe, OH 45601" },
    { date: "14/01/2021", time: "12:21 AM", description: "Shipped", location: "35 Brickyard Rd. Marshalltown, IA 50158" },
  ]
};

// Internal Component for a single step in the tracking timeline
const TrackingStep = ({ step, index, totalSteps, darkMode = false }) => {
  const isLast = index === totalSteps - 1;
  const isPending = !step.isActive;

  // Icon: A simple filled box to mimic the visual in the screenshot
  const StepIcon = () => (
    <div
      style={{ borderColor: isPending ? (darkMode ? 'rgb(75 85 99)' : 'rgb(156 163 175)') : (darkMode ? '#F87171' : PRIMARY_COLOR) }}
      className={`
        w-4 h-4 rounded-sm border-2
        ${darkMode ? 'bg-gray-800' : 'bg-white'}
      `}
    >
      <div
        style={{ backgroundColor: isPending ? (darkMode ? 'rgb(75 85 99)' : 'rgb(209 213 219)') : (darkMode ? '#F87171' : PRIMARY_COLOR) }}
        className={`w-full h-full transform scale-75 transition-colors duration-300`}
      />
    </div>
  );

  return (
    <div className="flex flex-col items-center flex-1 min-w-0">
      <div className="flex items-center w-full">
        {/* Connector Line (Left) - Only visible if not the first step */}
        {index > 0 && (
          <div
            className={`flex-1 h-0.5 transition-colors duration-300 ${step.isComplete ? (darkMode ? 'bg-red-500' : 'bg-red-500') : (darkMode ? 'bg-gray-700' : 'bg-gray-300')}`}
            style={{ backgroundColor: step.isComplete ? (darkMode ? '#F87171' : PRIMARY_COLOR) : (darkMode ? 'rgb(75 85 99)' : 'rgb(209 213 219)') }}
          />
        )}

        {/* Step Icon (Circle) */}
        <div
          style={{ borderColor: isPending ? (darkMode ? 'rgb(75 85 99)' : 'rgb(209 213 219)') : (darkMode ? '#F87171' : PRIMARY_COLOR) }}
          className={`
            w-8 h-8 rounded-full flex items-center justify-center relative z-10
            ${darkMode ? 'bg-gray-800 border-2' : 'bg-white border-2'}
          `}
        >
          <StepIcon />
        </div>

        {/* Connector Line (Right) - Only visible if not the last step */}
        {!isLast && (
          <div
            className={`flex-1 h-0.5 transition-colors duration-300`}
            style={{ backgroundColor: step.isComplete && !isLast ? (darkMode ? '#F87171' : PRIMARY_COLOR) : (darkMode ? 'rgb(75 85 99)' : 'rgb(209 213 219)') }}
          />
        )}
      </div>

      {/* Step Text */}
      <div className="mt-2 text-center w-full">
        <p
          className={`text-sm font-semibold transition-colors duration-300 ${isPending ? (darkMode ? 'text-gray-400' : 'text-gray-500') : (darkMode ? 'text-gray-200' : 'text-gray-800')}`}
        >
          {step.name}
        </p>
        <p
          className={`text-xs transition-colors duration-300 ${isPending ? (darkMode ? 'text-gray-500' : 'text-gray-400') : (darkMode ? 'text-gray-400' : 'text-gray-500')}`}
        >
          {step.status}
        </p>
      </div>
    </div>
  );
};

// Internal Component for the full tracking timeline
const TrackingStepper = ({ steps, darkMode = false }) => {
  return (
    <div className="flex justify-between items-start my-8 px-4">
      {steps.map((step, index) => (
        <TrackingStep
          key={step.name}
          step={step}
          index={index}
          totalSteps={steps.length}
          darkMode={darkMode}
        />
      ))}
    </div>
  );
};

// Internal Component for the Tracking Table
const TrackingTable = ({ log, darkMode = false }) => {
  const headers = ["DATE", "TIME", "DISCRIPTION", "LOCATION"];

  return (
    <div className={`mt-8 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
      {/* Table Header: Darker, more confident header */}
      <div className={`flex py-3 text-sm font-bold uppercase tracking-widest ${darkMode ? 'text-gray-200 bg-gray-700 border-gray-600' : 'text-gray-700 bg-gray-100 border-gray-300'} border-b-2`}>
        <div className="w-1/5 pl-4">{headers[0]}</div>
        <div className="w-1/5">{headers[1]}</div>
        <div className="w-1/5">{headers[2]}</div>
        <div className="flex-1 pr-4">{headers[3]}</div>
      </div>

      {/* Table Rows */}
      {log.map((item, index) => (
        <div
          key={index}
          className={`flex py-4 text-base ${darkMode ? 'text-gray-300 border-gray-700 hover:bg-gray-700/50' : 'text-gray-600 border-gray-100 hover:bg-red-50/50'} border-b transition duration-200`}
        >
          <div className={`w-1/5 pl-4 font-mono ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>{item.date}</div>
          <div className={`w-1/5 font-mono ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>{item.time}</div>
          <div className={`w-1/5 font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{item.description}</div>
          <div className={`flex-1 pr-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{item.location}</div>
        </div>
      ))}
    </div>
  );
};

const OrderTracking = () => {
  const { product, statusMessage, trackingSteps, trackingLog } = orderData;
  const [showTable, setShowTable] = useState(true);
  const { darkMode } = useTheme();

  return (
    // Main wrapper for centering and background
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-[#f5f5f5]'} p-4 sm:p-8 flex justify-center font-sans transition-colors duration-200`}>
      
      {/* Content Container */}
      <div className={`w-full max-w-5xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-2xl overflow-hidden rounded-xl transition-colors duration-200`}>
        
        {/* Left Border Accent and Main Content Layout */}
        <div style={{ borderLeftColor: darkMode ? '#F87171' : PRIMARY_COLOR }} className="p-6 md:p-10 border-l-4">

          {/* Header */}
          <h1 className={`text-3xl sm:text-4xl font-extrabold mb-10 tracking-tight ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Order Tracking
          </h1>

          {/* Product and Status Section */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row items-start sm:space-x-8">
              
              {/* Product Image */}
              <div className={`flex-shrink-0 w-[150px] h-[180px] ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-xl overflow-hidden mb-4 sm:mb-0 shadow-lg`}> {/* Change: Rounded-xl, added shadow */}
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x180/E5E7EB/6B7280?text=No+Image"; }}
                />
              </div>

              {/* Product Details */}
              <div className="flex-1 pt-2">
                <h2 className={`text-2xl font-extrabold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {product.name}
                </h2>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'} mb-1`}>
                  Order Number : <span className={`font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{product.orderNumber}</span>
                </p>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'} mb-1`}>
                  Brand : <span style={{ color: darkMode ? '#F87171' : PRIMARY_COLOR }} className="font-bold">{product.brand}</span>
                </p>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'} mb-6`}>
                  Date Placed : <span className={`font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{product.datePlaced}</span>
                </p>

                {/* Status Message (Bolder, slightly larger) */}
                <p className={`text-lg font-bold p-2 rounded-lg border-l-4 ${darkMode ? 'text-green-400 bg-green-900/30 border-green-500' : 'text-green-600 bg-green-50 border-green-400'}`}>
                  {/* Added a subtle background and border to make the status pop */}
                  {statusMessage}
                </p>
              </div>
            </div>
          </div>

          {/* Tracking Stepper */}
          <TrackingStepper steps={trackingSteps} darkMode={darkMode} />
          
          {/* Tracking Details Table */}
          <TrackingTable log={trackingLog} darkMode={darkMode} />

          {/* Action Buttons */}
          <div className={`flex justify-end space-x-4 mt-12 pt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            
            {/* Submit Button */}
            <button
              style={{ backgroundColor: darkMode ? '#F87171' : PRIMARY_COLOR }}
              className="px-8 py-3 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition duration-200"
            >
              Submit
            </button>

            {/* Cancel Button */}
            <button
              style={{ 
                borderColor: darkMode ? '#F87171' : PRIMARY_COLOR, 
                color: darkMode ? '#F87171' : PRIMARY_COLOR,
                backgroundColor: darkMode ? 'transparent' : 'white'
              }}
              className={`px-8 py-3 font-bold text-lg rounded-full border-2 hover:scale-[1.02] active:scale-[0.98] transition duration-200 ${darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-red-50'}`}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;