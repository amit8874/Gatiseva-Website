import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import {
  DollarSign, Package, Box, CheckCircle, Repeat, Banknote, CreditCard, Wallet, Carrot, Coffee, Utensils, Snowflake, Milk, PawPrint, Users, Search,
} from 'lucide-react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area } from 'recharts';

// --- MOCK DATA ---

// 1. Statistics Cards
const statCards = [
  { title: 'Total Revenue', value: '$6659', icon: DollarSign, color: 'text-black', bg: 'bg-black/10' },
  { title: 'Total Orders', value: '9856', icon: Package, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { title: 'Total Products', value: '893', icon: Box, color: 'text-red-500', bg: 'bg-red-500/10' },
  { title: 'Total Customers', value: '4.6K', icon: Users, color: 'text-pink-500', bg: 'bg-pink-500/10' },
];

// 3. Category Grid
const categories = [
  { name: 'Vegetables', icon: Carrot },
  { name: 'Beverages', icon: Coffee },
  { name: 'Meats', icon: Utensils },
  { name: 'Breakfast', icon: Box },
  { name: 'Frozen', icon: Snowflake },
  { name: 'Milk &...', icon: Milk },
  { name: 'Pet Food', icon: PawPrint },
  { name: 'Vegeta...', icon: Carrot },
  { name: 'Bevera...', icon: Coffee },
  { name: 'Meats...', icon: Utensils },
];

// 4. Transactions List
const transactions = [
  { name: 'Wallets', detail: 'Starbucks', amount: -74, icon: Wallet, color: 'text-pink-500', bg: 'bg-pink-500/10' },
  { name: 'Bank Transfer', detail: 'Add Money', amount: 125, icon: Banknote, color: 'text-green-500', bg: 'bg-green-500/10' },
  { name: 'Paypal', detail: 'Add Money', amount: -50, icon: Repeat, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
  { name: 'Mastercard', detail: 'Ordered Food', amount: -40, icon: CreditCard, color: 'text-red-500', bg: 'bg-red-500/10' },
  { name: 'Transfer', detail: 'Refund', amount: 90, icon: Repeat, color: 'text-orange-500', bg: 'bg-orange-500/10' },
];

// 5. Visitors Chart Data
const visitorsData = [
  { name: 'The Passersby', value: 300, color: '#4CAF50' }, // Green
  { name: 'The Occasionals', value: 300, color: '#FFC107' }, // Yellow/Orange
  { name: 'The Regulars', value: 200, color: '#9C27B0' }, // Purple
  { name: 'The Superfans', value: 200, color: '#2196F3' }, // Blue
];

// 6. Revenue Report Chart Data
const revenueData = [
  { name: 'Jan', revenue: 50 },
  { name: 'Feb', revenue: 70 },
  { name: 'Mar', revenue: 65 },
  { name: 'April', revenue: 45 },
  { name: 'May', revenue: 55 },
  { name: 'Jun', revenue: 105 },
];

// 7. To Do List Initial State
const initialTodos = [
  { id: 1, text: 'Pick up kids from school', completed: false, time: '8 Hours' },
  { id: 2, text: 'Prepare or presentation.', completed: false, time: '8 Hours' },
  { id: 3, text: 'Create invoice', completed: true, time: '8 Hours' },
  { id: 4, text: 'Meeting with Alisa', completed: false, time: '8 Hours' },
];

// 8. Best Selling Products Data
const bestSellingProducts = [
  { name: 'Aata Buscuit', date: '26-08-2022', price: '$29.00', orders: 62, stock: 510, amount: '$1,798' },
  { name: 'Aata Buscuit', date: '26-08-2022', price: '$29.00', orders: 62, stock: 510, amount: '$1,798' },
  { name: 'Aata Buscuit', date: '26-08-2022', price: '$29.00', orders: 62, stock: 510, amount: '$1,798' },
];

// 9. Earning Chart Data (Dual Line: Earning and Expenses)
const earningData = [
  { name: 'Jan', earning: 100, expenses: 80 },
  { name: 'Feb', earning: 200, expenses: 150 },
  { name: 'Mar', earning: 150, expenses: 120 },
  { name: 'Apr', earning: 300, expenses: 250 },
  { name: 'May', earning: 250, expenses: 200 },
  { name: 'Jun', earning: 400, expenses: 350 },
];

// 10. Recent Orders Data
const recentOrders = [
  { name: 'Aata Buscuit', id: '#64548', date: '5/1/22', price: '$250.00', status: 'Completed', payment: 'Unpaid' },
  { name: 'Aata Buscuit', id: '26-08-2022', date: '5/1/22', price: '$250.00', status: 'Completed', payment: 'Paid' },
  { name: 'Aata Buscuit', id: '26-08-2022', date: '5/1/22', price: '$250.00', status: 'Completed', payment: 'Paid' },
  { name: 'Aata Buscuit', id: '26-08-2022', date: '5/1/22', price: '$250.00', status: 'Completed', payment: 'Paid' },
];


// --- COMPONENTS ---



// 3. Stat Card Component
const StatCard = ({ title, value, icon: Icon, color, bg, darkMode }) => (
  <div className={`
    p-6 rounded-xl transition-all duration-500 ease-in-out 
    bg-gradient-to-br from-red-800 to-black/60 text-white border border-gray-700
    hover:scale-105 hover:shadow-2xl hover:-translate-y-1 hover:rotate-1
    transform-gpu will-change-transform
    shadow-lg shadow-black/20
    hover:shadow-red-900/100
    hover:z-10
    relative
    overflow-hidden
    grou
  `}>
    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    <div className="flex justify-between items-center">
      <div>
        <p className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
          {title}
        </p>
        <p className={`text-2xl font-semibold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {value}
        </p>
      </div>
      <div className={`p-3 rounded-lg ${bg} ${color} transition duration-300 transform hover:scale-110`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
    <div className={`mt-4 h-1 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
      <div 
        className={`h-full rounded-full ${color.replace('text-', 'bg-')}`}
        style={{ width: '70%' }}
      />
    </div>
  </div>
);

// 4. Category Grid Component
const CategoryList = ({ darkMode }) => (
  <div
    className={`p-6 rounded-xl shadow-red-600 transition duration-800 hover:shadow-lg ${
      darkMode ? "bg-gray-800" : "bg-white"
    } border ${darkMode ? "border-gray-700" : "border-gray-200"}`}
  >
    <h2
      className={`text-xl font-semibold ${
        darkMode ? "text-white" : "text-gray-800"
      } mb-4`}
    >
      Category
    </h2>

    <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-10 gap-4">
      {categories.map((cat, index) => (
        <div
          key={index}
          className={`group flex flex-col items-center justify-center p-3 text-center rounded-lg cursor-pointer transition duration-200 ${
            darkMode
              ? "bg-gray-700 hover:bg-gray-600"
              : "bg-gray-50 hover:bg-gradient-to-br from-red-800 to-black/60"
          }`}
        >
          {/* Icon */}
          <div
            className={`p-2 rounded-full mb-2 ${
              darkMode ? "bg-gray-600" : "bg-white"
            } shadow-lg`}
          >
            <cat.icon
              className={`w-6 h-6 transition-colors duration-200 ${
                darkMode
                  ? "text-white"
                  : "text-gray-600"
              }`}
            />
          </div>

          {/* Category Name */}
          <span
            className={`text-xs font-medium transition-colors duration-200 ${
              darkMode
                ? "text-gray-200 group-hover:text-white"
                : "text-gray-700 group-hover:text-white"
            }`}
          >
            {cat.name}
          </span>
        </div>
      ))}
    </div>
  </div>
);


// 5. Transaction Card Component
const TransactionCard = ({ darkMode }) => (
  <div className={`p-6 rounded-xl shadow-red-600 h-96 overflow-hidden transition duration-800 hover:shadow-lg ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
    <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Transactions</h2>
    <div className="space-y-4 overflow-y-auto h-full pb-4">
      {transactions.map((t, index) => (
        <div key={index} className={`flex items-center justify-between pb-3 last:pb-0 ${darkMode ? 'border-gray-700' : 'border-gray-100'} border-b last:border-b-0`}>
          <div className="flex items-center flex-1 min-w-0">
            <div className={`p-3 rounded-full mr-3 flex-shrink-0 ${t.bg} ${t.color}`}>
              <t.icon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className={`text-sm font-medium truncate ${darkMode ? 'text-white' : 'text-gray-800'}`}>{t.name}</p>
              <p className={`text-xs truncate ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{t.detail}</p>
            </div>
          </div>
          <span className={`text-sm font-semibold flex-shrink-0 ml-2 ${t.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
            {t.amount > 0 ? `+$${t.amount}` : `-$${Math.abs(t.amount)}`}
          </span>
        </div>
      ))}
    </div>
  </div>
);

// 6. Visitors Chart Component
const VisitorsChart = ({ darkMode }) => (
  <div className={`p-8 rounded-2xl shadow-red-600 h-96 transition duration-800 hover:shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
    <h2 className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>Visitors</h2>
    <div className="flex flex-col h-full">
      <div className="w-full h-56">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsPieChart>
            <Pie
              data={visitorsData}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={65}
              paddingAngle={5}
              dataKey="value"
            >
              {visitorsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} radius={10} />
              ))}
            </Pie>
            <Tooltip />
          </RechartsPieChart>
        </ResponsiveContainer>
      </div>
      <div className="w-full mt-4 space-y-2 overflow-y-auto h-full pb-4">
        {visitorsData.map((data, index) => (
          <div key={index} className="flex items-center">
            <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: data.color }}></span>
            <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-700'}`}>{data.name}</span>
            <span className={`ml-auto text-xs font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{data.value}%</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// 7. To Do List Component
const TodoList = ({ darkMode }) => {
  const [todos, setTodos] = useState(initialTodos);
  const [newTask, setNewTask] = useState('');

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const addTodo = () => {
    if (newTask.trim() !== '') {
      setTodos([...todos, {
        id: Date.now(),
        text: newTask.trim(),
        completed: false,
        time: '8 Hours'
      }]);
      setNewTask('');
    }
  };


  return (
    <div className={`p-6 rounded-xl shadow-red-600 h-96 transition duration-500 hover:shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
      <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>To Do List</h2>
      <div className="overflow-y-auto h-full pb-4">
        <div className="space-y-4">
          {todos.map((todo) => (
            <div key={todo.id} className="flex items-start justify-between">
              <div className="flex items-start">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className={`mt-1 h-4 w-4 rounded ${darkMode ? 'text-gray-400' : 'text-red-600'} border-gray-300 focus:ring-red-500 cursor-pointer`}
                />
                <label className={`ml-3 text-sm font-medium ${todo.completed ? 'text-gray-400 line-through' : darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {todo.text}
                  <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'} font-normal`}>{todo.time}</p>
                </label>
              </div>
              {todo.completed && <CheckCircle className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-green-500'} ml-2`} />}
            </div>
          ))}
        </div>
        <div className="flex mt-6 space-x-2">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Enter Task Name"
            className={`flex-grow p-2 text-sm border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-900'} rounded-lg focus:ring-red-500 focus:border-red-500`}
          />
          <button
            onClick={addTodo}
            className={`p-2 px-4 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'} text-white text-sm font-medium rounded-lg transition duration-200`}
          >
            Add task
          </button>
        </div>
      </div>
    </div>
  );
};

// 8. Revenue Report Chart Component
const RevenueReportChart = ({ title, data, valueKey, darkMode }) => {
  // Ensure data is defined and is an array
  const chartData = Array.isArray(data) ? data : [];

  return (
    <div className={`p-6 rounded-xl shadow-red-600 h-96 transition duration-800 hover:shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
      <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>{title}</h2>
      <div className="h-full -ml-8 -mt-6">
        <ResponsiveContainer width="100%" height="90%">
          <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#DC143C" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#DC143C" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? '#4B5563' : '#E5E7EB'} />
            <XAxis
              dataKey="name"
              stroke={darkMode ? '#9CA3AF' : '#6B7280'}
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke={darkMode ? '#9CA3AF' : '#6B7280'}
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: 'none',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                fontSize: '12px'
              }}
            />
            <Area
              type="monotone"
              dataKey={valueKey}
              stroke="#DC143C"
              strokeWidth={3}
              fill="url(#colorRevenue)"
              dot={false}
              activeDot={{ r: 6, fill: '#DC143C', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// 9. Best Selling Products Component
const BestSellingProducts = ({ darkMode }) => (
  <div className={`p-6 rounded-xl shadow-red-600 h-96 transition duration-600 hover:shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
    <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>Best Selling Product</h2>
    <div className="space-y-4 overflow-y-auto h-full pb-4">
      {bestSellingProducts.map((product, index) => (
        <div key={index} className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
          <div className="flex items-center">
            <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg mr-4" />
            <div>
              <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{product.name}</p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{product.date}</p>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{product.price}</p>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{product.orders} orders</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// 10. Earning Chart Component (Dual Line Chart: Earning vs Expenses)
const EarningChart = ({ darkMode }) => (
  <div className={`p-6 rounded-xl shadow-red-600 h-96 transition duration-800 hover:shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
    <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>Earning vs Expenses</h2>
    <div className="h-full -ml-8 -mt-6">
      <ResponsiveContainer width="100%" height="90%">
        <RechartsLineChart data={earningData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? '#4B5563' : '#E5E7EB'} />
          <XAxis
            dataKey="name"
            stroke={darkMode ? '#9CA3AF' : '#6B7280'}
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke={darkMode ? '#9CA3AF' : '#6B7280'}
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip
            contentStyle={{
              borderRadius: '8px',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              fontSize: '12px'
            }}
          />
          <Line
            type="monotone"
            dataKey="earning"
            stroke="#DC143C"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: '#DC143C', stroke: '#fff', strokeWidth: 2 }}
            name="Earning"
          />
          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#2196F3"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: '#2196F3', stroke: '#fff', strokeWidth: 2 }}
            name="Expenses"
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

// 11. Recent Orders Component
const RecentOrders = ({ darkMode }) => (
  <div className={`p-6 rounded-xl shadow-red-600 h-96 transition duration-800 hover:shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
    <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>Recent Orders</h2>
    <div className="overflow-x-auto overflow-y-auto h-full pb-4">
      <table className="min-w-full divide-y divide-gray-200">
        <thead>
          <tr>
            {['Product Name', 'Order ID', 'Date', 'Price', 'Order Status', 'Payment'].map((header) => (
              <th key={header} className={`px-3 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={`divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200 bg-white'}`}>
          {recentOrders.map((order, index) => (
            <tr key={index}>
              <td className={`px-3 py-4 whitespace-nowrap text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{order.name}</td>
              <td className={`px-3 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{order.id}</td>
              <td className={`px-3 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{order.date}</td>
              <td className={`px-3 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{order.price}</td>
              <td className="px-3 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${darkMode ? 'bg-gray-700 text-green-300' : 'bg-green-100 text-green-800'}`}>
                  {order.status}
                </span>
              </td>
              <td className={`px-3 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{order.payment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);


// 12. Search Bar Component
const SearchBar = ({ darkMode }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [colorIndex, setColorIndex] = useState(0);

  const rainbowColors = [
    "bg-white/50 backdrop-blur-md border border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.2)]", // water glass
    "bg-gray-700/50 backdrop-blur-lg border border-white/20",
    "bg-gray-900/30 backdrop-blur-xl border border-white/10"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex((prevIndex) => (prevIndex + 1) % rainbowColors.length);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center mb-6">
      <div
        className={`relative flex items-center rounded-full shadow-md transition-all duration-700 ${isExpanded ? 'w-80 bg-white h-13' : 'w-12 h-13'} ${rainbowColors[colorIndex]}`}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <Search
          className={`w-6 h-6 transition-colors duration-500 ${isExpanded ? (darkMode ? 'text-gray-200' : 'text-gray-500') : 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]'}`}
        />        
        <input
          type="text"
          placeholder="Search..."
          className={`flex-1 bg-transparent outline-none ${darkMode ? 'text-white placeholder-gray-400' : 'text-gray-700 placeholder-gray-500'} px-3 transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
    </div>
  );
};

// 10. Main App Component
const Dashboard = () => {
  const { darkMode } = useTheme();

  return (
    <div className={`min-h-screen p-4 sm:p-6 space-y-6 transition-colors duration-200 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50'}`}>
      <SearchBar darkMode={darkMode} />
      
      {/* Toggle Dark Mode Button */}
      <div className="fixed bottom-4 right-4">
        <button 
          onClick={useTheme().toggleDarkMode}
          className="p-2 bg-gray-200 dark:bg-gray-700 rounded-lg shadow-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <StatCard key={index} {...card} darkMode={darkMode} />
        ))}
      </div>
      {/* Category */}
      <CategoryList darkMode={darkMode} />
      {/* First row: Revenue Report and Best Selling Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueReportChart title="Revenue Report" data={revenueData} valueKey="revenue" darkMode={darkMode} />
        <BestSellingProducts darkMode={darkMode} />
      </div>
      {/* Second row: Recent Orders and Earning Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentOrders darkMode={darkMode} />
        <EarningChart darkMode={darkMode} />
      </div>
      {/* Third row: Transactions, Visitors, and Todo List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <TransactionCard darkMode={darkMode} />
        <VisitorsChart darkMode={darkMode} />
        <TodoList darkMode={darkMode} />
      </div>
    </div>
  );
};

export default Dashboard;
