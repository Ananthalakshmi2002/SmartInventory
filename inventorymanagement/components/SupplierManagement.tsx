
import React, { useState, useMemo } from 'react';
import { Supplier } from '../types';

interface SupplierManagementProps {
    suppliers: Supplier[];
    setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
}

const SupplierManagement: React.FC<SupplierManagementProps> = ({ suppliers, setSuppliers }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

    const filteredSuppliers = useMemo(() =>
        suppliers.filter(supplier =>
            supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            supplier.email.toLowerCase().includes(searchTerm.toLowerCase())
        ), [suppliers, searchTerm]);

    const handleOpenModal = (supplier: Supplier | null = null) => {
        setEditingSupplier(supplier);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setEditingSupplier(null);
        setIsModalOpen(false);
    };

    const handleSaveSupplier = (supplierData: Omit<Supplier, 'id'>) => {
        if (editingSupplier) {
            setSuppliers(suppliers.map(s => s.id === editingSupplier.id ? { ...supplierData, id: editingSupplier.id } : s));
        } else {
            setSuppliers([...suppliers, { ...supplierData, id: `S${suppliers.length + 1}` }]);
        }
        handleCloseModal();
    };

    const handleDeleteSupplier = (id: string) => {
        if (window.confirm('Are you sure you want to delete this supplier?')) {
            setSuppliers(suppliers.filter(s => s.id !== id));
        }
    };

    return (
        <div className="bg-surface p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Supplier List</h3>
                <div className="flex gap-4">
                    <input
                        type="text"
                        placeholder="Search suppliers..."
                        className="px-4 py-2 bg-background border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                    <button onClick={() => handleOpenModal()} className="bg-primary hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">
                        Add Supplier
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-700">
                            <th className="p-3">Name</th>
                            <th className="p-3">Contact Person</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Phone</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredSuppliers.map(supplier => (
                            <tr key={supplier.id} className="border-b border-gray-800 hover:bg-gray-800">
                                <td className="p-3">{supplier.name}</td>
                                <td className="p-3">{supplier.contactPerson}</td>
                                <td className="p-3">{supplier.email}</td>
                                <td className="p-3">{supplier.phone}</td>
                                <td className="p-3 flex gap-2">
                                    <button onClick={() => handleOpenModal(supplier)} className="text-blue-400 hover:text-blue-600">Edit</button>
                                    <button onClick={() => handleDeleteSupplier(supplier.id)} className="text-danger hover:text-red-700">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {isModalOpen && <SupplierModal supplier={editingSupplier} onSave={handleSaveSupplier} onClose={handleCloseModal} />}
        </div>
    );
};

const SupplierModal: React.FC<{ supplier: Supplier | null; onSave: (supplier: Omit<Supplier, 'id'>) => void; onClose: () => void; }> = ({ supplier, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        name: supplier?.name || '',
        contactPerson: supplier?.contactPerson || '',
        email: supplier?.email || '',
        phone: supplier?.phone || '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-surface p-8 rounded-lg shadow-xl w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6">{supplier ? 'Edit Supplier' : 'Add New Supplier'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" name="name" placeholder="Supplier Name" value={formData.name} onChange={handleChange} className="w-full p-2 bg-background border border-gray-700 rounded-md" required />
                    <input type="text" name="contactPerson" placeholder="Contact Person" value={formData.contactPerson} onChange={handleChange} className="w-full p-2 bg-background border border-gray-700 rounded-md" required />
                    <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="w-full p-2 bg-background border border-gray-700 rounded-md" required />
                    <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} className="w-full p-2 bg-background border border-gray-700 rounded-md" required />
                    <div className="flex justify-end gap-4 mt-4">
                        <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-md">Cancel</button>
                        <button type="submit" className="bg-primary hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SupplierManagement;
