
import { Product, Supplier, Activity } from './types';

export const mockProducts: Product[] = [
    { id: '1', name: 'Wireless Mouse', productId: 'P001', category: 'Electronics', quantity: 45, reorderLevel: 15, supplierId: 'S01', purchaseDate: '2023-10-15', price: 25.99 },
    { id: '2', name: 'Mechanical Keyboard', productId: 'P002', category: 'Electronics', quantity: 8, reorderLevel: 10, supplierId: 'S01', purchaseDate: '2023-10-15', price: 120.00 },
    { id: '3', name: '27-inch Monitor', productId: 'P003', category: 'Electronics', quantity: 20, reorderLevel: 5, supplierId: 'S02', purchaseDate: '2023-09-20', price: 300.50 },
    { id: '4', name: 'Ergonomic Chair', productId: 'P004', category: 'Furniture', quantity: 12, reorderLevel: 5, supplierId: 'S03', purchaseDate: '2023-11-01', price: 250.00 },
    { id: '5', name: 'Standing Desk', productId: 'P005', category: 'Furniture', quantity: 18, reorderLevel: 10, supplierId: 'S03', purchaseDate: '2023-11-01', price: 450.75 },
    { id: '6', name: 'Laptop Stand', productId: 'P006', category: 'Accessories', quantity: 3, reorderLevel: 10, supplierId: 'S02', purchaseDate: '2023-11-05', price: 45.00 },
];

export const mockSuppliers: Supplier[] = [
    { id: 'S01', name: 'TechGear Inc.', contactPerson: 'John Doe', email: 'john@techgear.com', phone: '123-456-7890' },
    { id: 'S02', name: 'Electro World', contactPerson: 'Jane Smith', email: 'jane@electroworld.com', phone: '098-765-4321' },
    { id: 'S03', name: 'Office Comforts', contactPerson: 'Peter Jones', email: 'peter@officecomforts.com', phone: '111-222-3333' },
];

export const mockActivities: Activity[] = [
    { id: 'A1', description: 'Added 50 units of Wireless Mouse (P001)', timestamp: '2023-11-10T14:48:00', type: 'add' },
    { id: 'A2', description: 'Updated quantity for Mechanical Keyboard (P002) to 8', timestamp: '2023-11-10T10:30:00', type: 'update' },
    { id: 'A3', description: 'Ergonomic Chair (P004) quantity is low.', timestamp: '2023-11-09T18:00:00', type: 'reorder' },
    { id: 'A4', description: 'Deleted product "Old Mouse" (P099)', timestamp: '2023-11-08T09:15:00', type: 'delete' },
];
