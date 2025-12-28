import { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../services/api';
import { CartContext } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        loadProduct();
    }, [id]);

    const loadProduct = async () => {
        try {
            const res = await getProductById(id);
            setProduct(res.data);
        } catch (error) {
            console.error("Failed to load product", error);
        }
    };

    if (!product) return <div>Loading...</div>;

    return (
        <div className="container mx-auto p-8">
            <div className="bg-white p-8 rounded shadow flex flex-col md:flex-row">
                <div className="md:w-1/2">
                    <img src="https://via.placeholder.com/400" alt={product.name} className="w-full rounded" />
                </div>
                <div className="md:w-1/2 md:pl-8 mt-4 md:mt-0">
                    <h1 className="text-3xl font-bold">{product.name}</h1>
                    <p className="text-gray-600 mt-4">{product.description}</p>
                    <p className="text-2xl font-bold mt-4">${product.price}</p>
                    <p className="text-sm text-gray-500 mt-1">Stock: {product.quantity}</p>

                    <button
                        onClick={() => addToCart(product)}
                        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded text-lg hover:bg-blue-700"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
