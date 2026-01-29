import { useState, useEffect } from 'react';

/* ================== PRODUCT ================== */
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

/* ================== ORDER ================== */
export interface OrderProduct {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  products: OrderProduct[];
  totalAmount: number;
  status: 'Chờ xử lý' | 'Đang giao' | 'Hoàn thành' | 'Đã hủy';
  createdAt: string;
}

/* ================== INIT DATA ================== */
const INIT_PRODUCTS: Product[] = [
  { id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
  { id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
  { id: 3, name: 'Samsung Galaxy S24', category: 'Điện thoại', price: 22000000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', category: 'Máy tính bảng', price: 18000000, quantity: 5 },
  { id: 5, name: 'MacBook Air M3', category: 'Laptop', price: 28000000, quantity: 12 },
  { id: 6, name: 'AirPods Pro 2', category: 'Phụ kiện', price: 6000000, quantity: 0 },
  { id: 7, name: 'Samsung Galaxy Tab S9', category: 'Máy tính bảng', price: 15000000, quantity: 7 },
  { id: 8, name: 'Logitech MX Master 3', category: 'Phụ kiện', price: 2500000, quantity: 25 },
];

const INIT_ORDERS: Order[] = [
  {
    id: 'DH001',
    customerName: 'Nguyễn Văn A',
    phone: '0912345678',
    address: '123 Nguyễn Huệ, Q1, TP.HCM',
    products: [
      {
        productId: 1,
        productName: 'Laptop Dell XPS 13',
        quantity: 1,
        price: 25000000,
      },
    ],
    totalAmount: 25000000,
    status: 'Chờ xử lý',
    createdAt: '2024-01-15',
  },
];

/* ================== STORE ================== */
export default function useStore() {
  /* ===== PRODUCT STATE ===== */
  const [products, setProducts] = useState<Product[]>([]);

  /* ===== ORDER STATE ===== */
  const [orders, setOrders] = useState<Order[]>([]);

  /* ===== LOAD LOCAL STORAGE ===== */
  useEffect(() => {
    const p = localStorage.getItem('products');
    const o = localStorage.getItem('orders');

    setProducts(p ? JSON.parse(p) : INIT_PRODUCTS);
    setOrders(o ? JSON.parse(o) : INIT_ORDERS);
  }, []);

  /* ===== SYNC LOCAL STORAGE ===== */
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  /* ===== PRODUCT ACTIONS ===== */
  const updateProduct = (p: Product) => {
    setProducts(list => list.map(i => (i.id === p.id ? p : i)));
  };

  /* ===== ORDER ACTIONS ===== */
  const addOrder = (order: Order) => {
    setOrders(list => [...list, order]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(list =>
      list.map(o => (o.id === orderId ? { ...o, status } : o)),
    );
  };

  return {
    /* product */
    products,
    setProducts,
    updateProduct,

    /* order */
    orders,
    addOrder,
    updateOrderStatus,
  };
}
