import React from 'react';

// --- Mock Data ---

const DASHBOARD_CARDS = [
    { title: 'Sales Summary', value: '45.2K', color: 'text-red-600', icon: 'M12 8c1.657 0 3 .895 3 2s-1.343 2-3 2-3-.895-3-2 1.343-2 3-2zM12 4c-4.418 0-8 2.239-8 5s3.582 5 8 5 8-2.239 8-5-3.582-5-8-5z', className: 'border-l-4 border-red-500' },
    { title: 'Employees Satisfied', value: '98%', color: 'text-green-600', icon: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z', className: 'border-l-4 border-green-500' },
    { title: 'Expenses', value: '$12.5K', color: 'text-yellow-600', icon: 'M17 9.5c0 .28-.22.5-.5.5h-11c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h11c.28 0 .5.22.5.5zm-5 4c0 .28-.22.5-.5.5h-5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h5c.28 0 .5.22.5.5z', className: 'border-l-4 border-yellow-500' },
    { title: 'Sales / Purchase', value: '1.2M', color: 'text-blue-600', icon: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z', className: 'border-l-4 border-blue-500' },
    { title: 'Sales / Purchase Return', value: '1.5K', color: 'text-purple-600', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z', className: 'border-l-4 border-purple-500' },
];

const TRANSFER_HISTORY_DATA = [
    { id: '14783112', name: 'Gray Brody', date: '20-05-2020', total: 369 },
    { id: '87541221', name: 'Perez Alonzo', date: '07-12-2020', total: 546 },
    { id: '213514462', name: 'woters maxine', date: '12-12-2020', total: 369 },
    { id: '235896144', name: 'christian', date: '16-05-2020', total: 4699 },
    { id: '461178242', name: 'Lane Skylar', date: '25-10-2020', total: 1342 },
];

// --- Helper Components ---

// Dashboard Card Component
const DashboardCard = ({ title, value, className, color }) => (
    <div className={`p-6 rounded-lg shadow-md bg-white ${className} transition duration-300 hover:shadow-lg h-full`}>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">{title}</h3>
        {/* Placeholder for value/content - kept simple as in screenshot 112 */}
        {value && <p className={`text-3xl font-bold ${color}`}>{value}</p>}
    </div>
);

// Icon Placeholder for Table Options
const ActionIcon = ({ icon, color, onClick, label }) => (
    <button
        onClick={onClick}
        className={`p-1 rounded-full hover:bg-gray-100 transition duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 ${color}`}
        title={label}
    >
        {/* Using inline SVG for clarity and control */}
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {icon === 'eye' && <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"></path>}
            {icon === 'eye' && <circle cx="12" cy="12" r="3"></circle>}
            {icon === 'pencil' && <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>}
            {icon === 'trash' && <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>}
        </svg>
    </button>
);


// --- Main Component ---

const Report = () => {

    const handleAction = (action, id) => {
        console.log(`${action} action triggered for ID: ${id}`);
    };

    return (
        // Main container with light cyan background
        <div className="min-h-screen p-4 sm:p-8 bg-red-100">
            
            {/* Dashboard Cards Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {/* Using a placeholder color for the content inside the cards since the screenshot 
                    only shows titles, but applying the card structure and border color for emphasis.
                */}
                <DashboardCard title="Sales Summary" className="border-l-4 border-red-500" />
                <DashboardCard title="Employees Satisfied" className="border-l-4 border-gray-500" />
                <DashboardCard title="Expenses" className="border-l-4 border-orange-500" />
                <DashboardCard title="Sales / Purchase" className="border-l-4 border-emerald-500" />
                <DashboardCard title="Sales / Purchase Return" className="border-l-4 border-pink-500" />
            </div>

            {/* Transfer History Table Section */}
            <div className="bg-white p-6 rounded-lg shadow-xl border border-gray-200">
                
                <h2 className="text-xl sm:text-2xl font-bold mb-6 text-gray-800 border-b pb-4">
                    Transfer History
                </h2>

                {/* Table Container - Allows horizontal scrolling on small screens */}
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        {/* Table Header */}
                        <thead className="bg-white">
                            <tr className="text-gray-600 uppercase text-sm font-bold tracking-wider">
                                <th className="py-3 px-4 text-left">Transfer Id</th>
                                <th className="py-3 px-4 text-left">Name</th>
                                <th className="py-3 px-4 text-left">Date</th>
                                <th className="py-3 px-4 text-left">Total</th>
                                <th className="py-3 px-4 text-center">Options</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody className="bg-white divide-y divide-gray-100 text-sm">
                            {TRANSFER_HISTORY_DATA.map((item) => (
                                <tr 
                                    key={item.id} 
                                    className="hover:bg-teal-50/50 transition duration-150"
                                >
                                    <td className="py-3 px-4 whitespace-nowrap font-semibold text-gray-800">{item.id}</td>
                                    <td className="py-3 px-4 whitespace-nowrap text-gray-700">{item.name}</td>
                                    <td className="py-3 px-4 whitespace-nowrap text-gray-700">{item.date}</td>
                                    <td className="py-3 px-4 whitespace-nowrap text-gray-900 font-bold">${item.total}</td>
                                    <td className="py-3 px-4 whitespace-nowrap text-center">
                                        <div className="flex justify-center space-x-2">
                                            {/* View/Detail Icon (Blue) */}
                                            <ActionIcon 
                                                icon="eye" 
                                                color="text-blue-500 hover:text-blue-700"
                                                label="View Details"
                                                onClick={() => handleAction('View', item.id)}
                                            />
                                            {/* Edit Icon (Orange) */}
                                            <ActionIcon 
                                                icon="pencil" 
                                                color="text-orange-500 hover:text-orange-700"
                                                label="Edit Record"
                                                onClick={() => handleAction('Edit', item.id)}
                                            />
                                            {/* Delete Icon (Red) */}
                                            <ActionIcon 
                                                icon="trash" 
                                                color="text-red-500 hover:text-red-700"
                                                label="Delete Record"
                                                onClick={() => handleAction('Delete', item.id)}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Report;