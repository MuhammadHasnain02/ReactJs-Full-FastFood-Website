import React, { useState, useEffect, useContext, createContext } from 'react';
import { useNavigate } from "react-router-dom";
import { ThemeContext } from '../Context/ThemeContext';
import { RotatingLines } from "react-loader-spinner";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Restaurant Data (Matches typical dashboard needs)
const mockData = {
    reports: {
        dailySales: 1547.25,
        totalOrders: 124,
        avgOrderValue: 12.48,
        lowStockItems: 7
    },
    recentOrders: [
        { id: "ORD0085", total: 32.50, status: "Pending", customer: "Jane Doe", time: "1:15 PM" },
        { id: "ORD0084", total: 10.99, status: "Preparing", customer: "Walk-in", time: "1:05 PM" },
        { id: "ORD0083", total: 45.00, status: "Completed", customer: "David Chen", time: "12:55 PM" },
        { id: "ORD0082", total: 15.20, status: "Completed", customer: "Sarah Miller", time: "12:40 PM" },
    ],
    inventoryAlerts: [
        { id: "INV01", name: "Buns (Sesame)", stock: 50, reorderLevel: 100, unit: "Packs" },
        { id: "INV02", name: "Fries (Frozen)", stock: 3, reorderLevel: 5, unit: "Bags" },
        { id: "INV03", name: "Chicken Patties", stock: 15, reorderLevel: 30, unit: "Packs" },
    ]
};

//  Revenue by Category Data
const mockCategoryData = [
    { name: 'Appetizers', revenue: 4500, orders: 850 },
    { name: 'Main Courses', revenue: 15500, orders: 1200 },
    { name: 'Drinks', revenue: 7200, orders: 2500 },
    { name: 'Desserts', revenue: 3800, orders: 600 },
    { name: 'Sides', revenue: 2100, orders: 750 },
];

// --- HELPER COMPONENTS ---

// KPI Card Component
const KpiCard = ({ title, value, iconClass, color, path }) => {
    const { darkMode, setDarkMode } = useContext(ThemeContext)

    const navigation = useNavigate();
    const cardClass = darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200';
    const textColor = darkMode ? 'text-gray-200' : 'text-gray-600';

    return (
        <div
            onClick={() => navigation(path)}
            className={`px-6 py-7 rounded-xl shadow-md border cursor-pointer hover:shadow-lg transition duration-200 ${cardClass}`}
        >
            <div className="flex items-center justify-between">
                <div className="space-y-2">
                    <p className={`${textColor} text-sm font-medium uppercase tracking-wider`}>{title}</p>
                    <h2 className={`${darkMode ? "text-white" : "text-gray-900"} text-[28px] font-extrabold`}>{value}</h2>
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center`} style={{ backgroundColor: `${color}20` }}>
                    <i className={`${iconClass} text-xl`} style={{ color: color }}></i>
                </div>
            </div>
        </div>
    );
};

// Recent Order Item Component
const RecentOrderItem = ({ order }) => {
    const { darkMode, setDarkMode } = useContext(ThemeContext)

    const statusClasses = {
        Pending: 'bg-red-500/20 text-red-500',
        Preparing: 'bg-amber-500/20 text-amber-500',
        Completed: 'bg-green-500/20 text-green-500',
    };
    const statusClass = statusClasses[order.status] || 'bg-gray-500/20 text-gray-500';

    return (
        <div className={`flex justify-between items-center py-3 ${darkMode ? "border-gray-700" : "border-gray-200"} border-b last:border-b-0`}>
            <div>
                <p className={`${darkMode ? "text-white" : "text-gray-800"} font-medium`}>Order #{order.id}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{order.customer} - {order.time}</p>
            </div>
            <div className="flex items-center space-x-3">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusClass}`}>{order.status}</span>
                <span className={`${darkMode ? "text-green-400" : "text-green-600"} font-bold`}>${order.total.toFixed(2)}</span>
            </div>
        </div>
    );
};

// Low Stock Item Component
const LowStockItem = ({ item }) => {
    const { darkMode, setDarkMode } = useContext(ThemeContext)

    return (
        <div className={`flex justify-between items-center py-3 ${darkMode ? "border-gray-700" : "border-gray-200"} border-b last:border-b-0`}>
            <div>
                <p className={`${darkMode ? "text-white" : "text-gray-800"} font-medium`}>{item.name}</p>
                <p className="text-xs text-red-500 dark:text-red-400">Reorder Level: {item.reorderLevel} {item.unit}</p>
            </div>
            <div className="text-right">
                <span className={`font-bold ${item.stock < item.reorderLevel ? 'text-red-500' : 'text-amber-500'}`}>{item.stock}</span>
                <span className="block text-xs text-gray-500 dark:text-gray-400">{item.unit} in stock</span>
            </div>
        </div>
    );
};

// --- Sub-Components ---

const CustomTooltip = ({ active, payload, label }) => {
    const { darkMode, setDarkMode } = useContext(ThemeContext)
    
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className={`p-3 rounded-lg shadow-lg ${darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-900'} border border-amber-500`}>
                <p className="font-semibold text-amber-500">{`${data.day} at ${data.hour}`}</p>
                <p className="text-sm">Orders: <span className="font-bold">{data.orders}</span></p>
                <p className="text-sm">Revenue: <span className="font-bold">${data.revenue.toLocaleString()}</span></p>
            </div>
        );
    }
    return null;
};

// --- MAIN DASHBOARD COMPONENT ---

function DashOverview() {
    const { darkMode } = useContext(ThemeContext);
    const barColor = '#f59e0b'; // Tailwind amber-500
    const axisColor = darkMode ? '#9ca3af' : '#4b5563'; // Tailwind gray-400 / gray-700
    const gridColor = darkMode ? '#374151' : '#e5e7eb'; // Tailwind gray-700 / gray-200

    const navigation = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [reports, setReports] = useState(null);
    const [orders, setOrders] = useState([]);
    const [inventory, setInventory] = useState([]);

    // Simulate Data Fetching
    useEffect(() => {
        // In a real application, you would fetch data from the API endpoints here.
        // E.g., fetch(`${API_BASE_URL}/reports`)
        
        const timer = setTimeout(() => {
            setReports(mockData.reports);
            setOrders(mockData.recentOrders);
            setInventory(mockData.inventoryAlerts);
            setIsLoading(false);
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    const bgClass = darkMode ? "bg-gray-900 text-gray-200" : "bg-gray-100 text-gray-900";
    const cardClass = darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200";

    return (
        <div className={`p-8 min-h-screen transition-all duration-500 ${bgClass}`}>
            
            {/* Header */}
            <div className="mb-6 pb-4 border-b border-gray-300 dark:border-gray-700">
                <h1 className={`text-3xl font-bold flex items-center ${darkMode ? "text-white" : "text-gray-900"}`}>
                    <i className="fa-solid fa-utensils w-7 h-7 mr-3 text-green-600"></i> Fast Food Dashboard Overview
                </h1>
            </div>

            {/* Loading State - Uses the user's style */}
            {isLoading ? (
                <div className="flex flex-col items-center mt-50">
                    <RotatingLines
                        visible={true}
                        height="70"
                        width="70"
                        color="#16A34A"
                        strokeWidth="5"
                        animationDuration="1"
                        ariaLabel="rotating-lines-loading"
                    />
                </div>
            ) : (
                <div>

                    {/* 1. Key Performance Indicators (KPIs) - Grid 4 Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
                        
                        <KpiCard
                            title="Daily Sales"
                            value={`Rs.${reports.dailySales.toFixed(2)}`}
                            iconClass="fa-solid fa-chart-line"
                            color="#10B981" // Green-500
                            path="/dashboard/analytics"
                        />
                        <KpiCard
                            title="Total Orders"
                            value={reports.totalOrders}
                            iconClass="fa-solid fa-receipt"
                            color="#3B82F6" // Blue-500
                            path="/dashboard/orderhistory"
                        />
                        <KpiCard
                            title="Avg. Order Value"
                            value={`Rs.${reports.avgOrderValue.toFixed(2)}`}
                            iconClass="fa-solid fa-sack-dollar"
                            color="#8B5CF6" // Purple-500
                            path="/dashboard/liveorders"
                        />
                         <KpiCard
                            title="Invt. Alerts"
                            value={reports.lowStockItems}
                            iconClass="fa-solid fa-box-open"
                            color="#EF4444" // Red-500
                            path="/dashboard/inventory"
                        />
                    </div>
                    
                    {/* 2. Charts and Activity/Inventory Boxes - Grid 2/1 layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-15">
                        
                        {/* 2a. Sales Trend Chart (Large Area) */}
                        <div className={`lg:col-span-2 p-6 rounded-xl shadow-md border ${cardClass} flex flex-col`}>
                            <h2 className={`text-xl font-semibold mb-4 pb-3 border-b ${darkMode ? "text-white border-gray-700" : "text-gray-800 border-gray-300"} flex items-center`}>
                                <i className="fa-solid fa-chart-area text-indigo-500 mr-2"></i> Monthly Sales & Revenue Trend
                            </h2>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={mockCategoryData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                                    <XAxis 
                                        dataKey="name" 
                                        stroke={axisColor} 
                                        style={{ fontSize: '12px', fontWeight: 'bold' }}
                                        tickLine={false}
                                    />
                                    <YAxis 
                                        stroke={axisColor} 
                                        style={{ fontSize: '12px' }}
                                        tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
                                        tickLine={false}
                                    />
                                    <Tooltip 
                                        content={<CustomTooltip />} 
                                        cursor={{ fill: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)' }}
                                    />
                                    <Bar dataKey="revenue" fill={barColor} radius={[10, 10, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* 2b. Recent Orders (Right Column) */}
                        <div
                            className={`p-6 rounded-xl shadow-md border cursor-pointer hover:shadow-lg transition duration-300 ${cardClass}`}
                            onClick={() => navigation('/dashboard/liveorders')}
                        >
                            <h2 className={`text-xl font-semibold mb-4 pb-3 border-b ${darkMode ? "text-white border-gray-700" : "text-gray-800 border-gray-300"} flex items-center`}>
                                <i className="fa-solid fa-clock-rotate-left text-red-500 mr-2"></i> Recent Orders
                            </h2>
                            <div className="space-y-1">
                                {orders.map(order => (
                                    <RecentOrderItem key={order.id} order={order} darkMode={darkMode} />
                                ))}
                            </div>
                            <div className="mt-4 text-center">
                                <span className="text-sm text-indigo-500 hover:underline">View All Orders</span>
                            </div>
                        </div>
                        
                        {/* 2c. Low Stock Alerts (Bottom Area) */}
                        <div
                            className={`lg:col-span-3 p-6 rounded-xl shadow-md border cursor-pointer hover:shadow-lg transition duration-300 ${cardClass}`}
                            onClick={() => navigation('/dashboard/inventory')}
                        >
                            <h2 className={`text-xl font-semibold mb-4 pb-3 border-b ${darkMode ? "text-red-400 border-gray-700" : "text-red-600 border-gray-300"} flex items-center`}>
                                <i className="fa-solid fa-triangle-exclamation text-red-500 mr-2"></i> Low Stock Warnings
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-2">
                                {inventory.length > 0 ? (
                                    inventory.map(item => (
                                        <LowStockItem key={item.id} item={item} darkMode={darkMode} />
                                    ))
                                ) : (
                                    <div className="p-4 text-center col-span-3">
                                        <p className="text-green-500 dark:text-green-400 font-medium">
                                            <i className="fa-solid fa-check-circle mr-2"></i> All inventory levels are healthy!
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            )}
        </div>
    );
}

// Wrapper component to make the file runnable
export default function App() {
    return (
        <div className="flex-1 sm:ml-20 md:ml-62">
            <DashOverview />
        </div>
    );
}