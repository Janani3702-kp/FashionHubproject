import React, { createContext, useState, useContext, useEffect } from 'react';
import { products as initialProducts } from '../data/products';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState(initialProducts);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        // Load orders from local storage
        const storedOrders = localStorage.getItem('fashionHubOrders');
        if (storedOrders) {
            setOrders(JSON.parse(storedOrders));
        }
    }, []);

    const addProduct = (newProduct) => {
        // Generate a new ID (max existing ID + 1)
        const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;
        const productWithId = { ...newProduct, id: maxId + 1 };
        setProducts([...products, productWithId]);
    };

    const placeOrder = (newOrder) => {
        const updatedOrders = [newOrder, ...orders];
        setOrders(updatedOrders);
        localStorage.setItem('fashionHubOrders', JSON.stringify(updatedOrders));
    };

    return (
        <ProductContext.Provider value={{ products, addProduct, orders, placeOrder }}>
            {children}
        </ProductContext.Provider>
    );
};
