
export interface Product {
    id: string;
    name: string;
    productId: string;
    category: string;
    quantity: number;
    reorderLevel: number;
    supplierId: string;
    purchaseDate: string;
    price: number;
}

export interface Supplier {
    id: string;
    name: string;
    contactPerson: string;
    email: string;
    phone: string;
}

export interface Activity {
    id: string;
    description: string;
    timestamp: string;
    type: 'add' | 'update' | 'delete' | 'reorder';
}
