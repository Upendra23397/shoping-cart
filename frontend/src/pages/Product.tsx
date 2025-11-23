import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Product = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getProduct = async () => {
            if (!id) {
                setError('No product id provided');
                setLoading(false);
                return;
            }

            try {
                // backend exposes GET /items (list). Find the matching item by id.
                const res = await fetch('/items');
                if (!res.ok) throw new Error('Failed to fetch items');
                const items = await res.json();
                const found = items.find((it: any) => String(it.id) === String(id));
                if (!found) {
                    setError('Product not found');
                } else {
                    setProduct(found);
                }
            } catch (err) {
                setError('Failed to fetch product');
            } finally {
                setLoading(false);
            }
        };

        getProduct();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            {product ? <ProductCard product={product} /> : <div>Product not found</div>}
        </div>
    );
};

export default Product;