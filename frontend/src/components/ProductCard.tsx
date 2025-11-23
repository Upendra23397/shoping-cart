import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
    onAdd?: (productId: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
    const handleAdd = () => {
        if (onAdd) onAdd(product.id);
    };

    return (
        <div className="product-card">
            <img src={product.imageUrl ?? '/placeholder.png'} alt={product.name ?? 'product'} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>${(product.price / 100).toFixed(2)}</p>
            <button onClick={handleAdd}>Add to Cart</button>
        </div>
    );
};

export default ProductCard;