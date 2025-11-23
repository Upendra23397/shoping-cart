export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
}

export interface User {
    id: number;
    username: string;
    email: string;
    password: string;
}

export interface Cart {
    id: number;
    userId: number;
    products: Product[];
}

export interface Order {
    id: number;
    userId: number;
    products: Product[];
    totalAmount: number;
    orderDate: string;
}