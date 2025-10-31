
import React from 'react';
import { Product, Activity } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardProps {
    products: Product[];
    activities: Activity[];
}

const salesData = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 5000 },
    { name: 'Apr', sales: 4500 },
    { name: 'May', sales: 6000 },
    { name: 'Jun', sales: 5500 },
];

const Dashboard: React.FC<DashboardProps> = ({ products, activities }) => {
    const totalProducts = products.length;
    const lowStockItems = products.filter(p => p.quantity <= p.reorderLevel).length;
    const totalStockValue = products.reduce((acc, p) => acc + p.price * p.quantity, 0);

    const StatCard: React.FC<{ title: string; value: string | number; color: string; }> = ({ title, value, color }) => (
        <div className="bg-surface p-6 rounded-lg shadow-lg">
            <h4 className="text-text-secondary text-sm font-medium">{title}</h4>
            <p className={`text-3xl font-bold ${color}`}>{value}</p>
        </div>
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <StatCard title="Total Products" value={totalProducts} color="text-primary" />
                    <StatCard title="Low Stock Items" value={lowStockItems} color="text-danger" />
                    <StatCard title="Total Stock Value" value={`$${totalStockValue.toLocaleString()}`} color="text-secondary" />
                </div>
            </div>

            <div className="lg:col-span-3 bg-surface p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold mb-4">Sales Summary</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="name" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
                        <Legend />
                        <Line type="monotone" dataKey="sales" stroke="#4f46e5" strokeWidth={2} activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="lg:col-span-1 bg-surface p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
                <ul className="space-y-4">
                    {activities.slice(0, 4).map(activity => (
                        <li key={activity.id} className="flex items-start">
                            <div className={`w-3 h-3 rounded-full mt-1.5 mr-3 ${activity.type === 'reorder' ? 'bg-danger' : 'bg-secondary'}`}></div>
                            <div>
                                <p className="text-sm text-text-primary">{activity.description}</p>
                                <p className="text-xs text-text-secondary">{new Date(activity.timestamp).toLocaleString()}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Dashboard;
