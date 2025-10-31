
import React, { useState, useCallback } from 'react';
import { Product, Supplier, Activity } from './types';
import { mockProducts, mockSuppliers, mockActivities } from './data';
import Dashboard from './components/Dashboard';
import ProductManagement from './components/ProductManagement';
import SupplierManagement from './components/SupplierManagement';
import { BoxIcon, DashboardIcon, LogoutIcon, PeopleIcon, ReportsIcon, SettingsIcon } from './components/icons';
import AIAssistant from './components/AIAssistant';

type Page = 'dashboard' | 'products' | 'suppliers' | 'reports';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [products, setProducts] = useState<Product[]>(mockProducts);
    const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
    const [activities, setActivities] = useState<Activity[]>(mockActivities);
    const [currentPage, setCurrentPage] = useState<Page>('dashboard');

    const handleLogin = () => {
        setIsAuthenticated(true);
        setCurrentPage('dashboard');
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
    };

    const renderPage = () => {
        switch (currentPage) {
            case 'dashboard':
                return <Dashboard products={products} activities={activities} />;
            case 'products':
                return <ProductManagement products={products} setProducts={setProducts} suppliers={suppliers} />;
            case 'suppliers':
                return <SupplierManagement suppliers={suppliers} setSuppliers={setSuppliers} />;
            case 'reports':
                return <Reports />;
            default:
                return <Dashboard products={products} activities={activities} />;
        }
    };

    if (!isAuthenticated) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div className="flex h-screen bg-background text-text-primary">
            <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} onLogout={handleLogout} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header currentPage={currentPage} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-4 sm:p-6 lg:p-8">
                    {renderPage()}
                </main>
            </div>
            <AIAssistant products={products} />
        </div>
    );
};

const Login: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="max-w-md w-full bg-surface p-8 rounded-lg shadow-lg">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-primary">SmartInventory</h1>
                    <p className="text-text-secondary">Welcome back! Please login to your account.</p>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                    <div className="mb-4">
                        <label className="block text-text-secondary text-sm font-bold mb-2" htmlFor="username">
                            Email
                        </label>
                        <input className="w-full px-3 py-2 text-text-primary bg-background border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            type="email" placeholder="admin@example.com" defaultValue="admin@example.com" required />
                    </div>
                    <div className="mb-6">
                        <label className="block text-text-secondary text-sm font-bold mb-2" htmlFor="password">
                            Password
                        </label>
                        <input className="w-full px-3 py-2 text-text-primary bg-background border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            type="password" placeholder="********" defaultValue="password" required />
                    </div>
                    <button className="w-full bg-primary hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                        type="submit">
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
};

interface SidebarProps {
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
    onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, onLogout }) => {
    // FIX: Changed JSX.Element to React.ReactNode to resolve "Cannot find namespace 'JSX'" error.
    const navItems: { id: Page; name: string; icon: React.ReactNode }[] = [
        { id: 'dashboard', name: 'Dashboard', icon: <DashboardIcon /> },
        { id: 'products', name: 'Products', icon: <BoxIcon /> },
        { id: 'suppliers', name: 'Suppliers', icon: <PeopleIcon /> },
        { id: 'reports', name: 'Reports', icon: <ReportsIcon /> },
    ];

    return (
        <nav className="w-64 bg-surface p-4 flex flex-col justify-between">
            <div>
                <h1 className="text-2xl font-bold text-primary mb-10 text-center">SmartInventory</h1>
                <ul>
                    {navItems.map(item => (
                        <li key={item.id}>
                            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(item.id); }}
                                className={`flex items-center p-3 my-2 rounded-lg transition-colors ${currentPage === item.id ? 'bg-primary text-white' : 'text-text-secondary hover:bg-gray-700 hover:text-white'}`}>
                                {item.icon}
                                <span className="ml-3">{item.name}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                 <a href="#" onClick={(e) => { e.preventDefault(); }}
                    className="flex items-center p-3 my-2 rounded-lg text-text-secondary hover:bg-gray-700 hover:text-white transition-colors">
                    <SettingsIcon />
                    <span className="ml-3">Settings</span>
                </a>
                <a href="#" onClick={(e) => { e.preventDefault(); onLogout(); }}
                    className="flex items-center p-3 my-2 rounded-lg text-text-secondary hover:bg-gray-700 hover:text-white transition-colors">
                    <LogoutIcon />
                    <span className="ml-3">Logout</span>
                </a>
            </div>
        </nav>
    );
};

const Header: React.FC<{ currentPage: Page }> = ({ currentPage }) => {
    const title = currentPage.charAt(0).toUpperCase() + currentPage.slice(1);
    return (
        <header className="bg-surface shadow-md p-4">
            <h2 className="text-2xl font-semibold text-text-primary">{title}</h2>
        </header>
    );
};

const Reports: React.FC = () => {
    return (
        <div className="bg-surface p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">Generate Inventory Report</h3>
            <p className="text-text-secondary mb-6">Select the type of report you'd like to generate and download.</p>
            <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-primary hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">
                    Download Full Inventory (CSV)
                </button>
                <button className="flex-1 bg-secondary hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">
                    Download Low Stock Report (PDF)
                </button>
                 <button className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">
                    Download Sales Summary (CSV)
                </button>
            </div>
        </div>
    );
};

export default App;