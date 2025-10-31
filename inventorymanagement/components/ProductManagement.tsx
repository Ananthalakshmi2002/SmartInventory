
import React, { useState, useMemo } from 'react';
import { Product, Supplier } from '../types';

interface ProductManagementProps {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
    suppliers: Supplier[];
}

const ProductManagement: React.FC<ProductManagementProps> = ({ products, setProducts, suppliers }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    const filteredProducts = useMemo(() =>
        products.filter(product =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.productId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase())
        ), [products, searchTerm]);

    const handleOpenModal = (product: Product | null = null) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setEditingProduct(null);
        setIsModalOpen(false);
    };

    const handleSaveProduct = (productData: Omit<Product, 'id'>) => {
        if (editingProduct) {
            setProducts(products.map(p => p.id === editingProduct.id ? { ...productData, id: editingProduct.id } : p));
        } else {
            setProducts([...products, { ...productData, id: (products.length + 1).toString() }]);
        }
        handleCloseModal();
    };

    const handleDeleteProduct = (id: string) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    return (
        <div className="bg-surface p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Product List</h3>
                <div className="flex gap-4">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="px-4 py-2 bg-background border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                    <button onClick={() => handleOpenModal()} className="bg-primary hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">
                        Add Product
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-700">
                            <th className="p-3">Product ID</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Quantity</th>
                            <th className="p-3">Price</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map(product => (
                            <tr key={product.id} className="border-b border-gray-800 hover:bg-gray-800">
                                <td className="p-3">{product.productId}</td>
                                <td className="p-3">{product.name}</td>
                                <td className="p-3">{product.category}</td>
                                <td className="p-3">{product.quantity}</td>
                                <td className="p-3">${product.price.toFixed(2)}</td>
                                <td className="p-3">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${product.quantity > product.reorderLevel ? 'bg-green-500 text-green-900' : 'bg-red-500 text-red-900'}`}>
                                        {product.quantity > product.reorderLevel ? 'In Stock' : 'Low Stock'}
                                    </span>
                                </td>
                                <td className="p-3 flex gap-2">
                                    <button onClick={() => handleOpenModal(product)} className="text-blue-400 hover:text-blue-600">Edit</button>
                                    <button onClick={() => handleDeleteProduct(product.id)} className="text-danger hover:text-red-700">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && <ProductModal product={editingProduct} suppliers={suppliers} onSave={handleSaveProduct} onClose={handleCloseModal} />}
        </div>
    );
};

const ProductModal: React.FC<{ product: Product | null; suppliers: Supplier[]; onSave: (product: Omit<Product, 'id'>) => void; onClose: () => void; }> = ({ product, suppliers, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        name: product?.name || '',
        productId: product?.productId || '',
        category: product?.category || '',
        quantity: product?.quantity || 0,
        reorderLevel: product?.reorderLevel || 10,
        supplierId: product?.supplierId || '',
        purchaseDate: product?.purchaseDate || new Date().toISOString().split('T')[0],
        price: product?.price || 0,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'quantity' || name === 'price' || name === 'reorderLevel' ? parseFloat(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-surface p-8 rounded-lg shadow-xl w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6">{product ? 'Edit Product' : 'Add New Product'}</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" name="name" placeholder="Product Name" value={formData.name} onChange={handleChange} className="p-2 bg-background border border-gray-700 rounded-md" required />
                    <input type="text" name="productId" placeholder="Product ID" value={formData.productId} onChange={handleChange} className="p-2 bg-background border border-gray-700 rounded-md" required />
                    <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} className="p-2 bg-background border border-gray-700 rounded-md" required />
                    <input type="number" name="quantity" placeholder="Quantity" value={formData.quantity} onChange={handleChange} className="p-2 bg-background border border-gray-700 rounded-md" required />
                    <input type="number" name="reorderLevel" placeholder="Reorder Level" value={formData.reorderLevel} onChange={handleChange} className="p-2 bg-background border border-gray-700 rounded-md" required />
                    <select name="supplierId" value={formData.supplierId} onChange={handleChange} className="p-2 bg-background border border-gray-700 rounded-md" required>
                        <option value="" disabled>Select Supplier</option>
                        {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                    <input type="date" name="purchaseDate" value={formData.purchaseDate} onChange={handleChange} className="p-2 bg-background border border-gray-700 rounded-md" required />
                    <input type="number" step="0.01" name="price" placeholder="Price" value={formData.price} onChange={handleChange} className="p-2 bg-background border border-gray-700 rounded-md" required />
                    <div className="col-span-2 flex justify-end gap-4 mt-4">
                        <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-md">Cancel</button>
                        <button type="submit" className="bg-primary hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductManagement;
