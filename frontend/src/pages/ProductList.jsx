import { useEffect, useState, useContext } from 'react';
import { getProducts } from '../services/api';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const res = await getProducts();
            setProducts(res.data);
        } catch (error) {
            console.error("Failed to load products", error);
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Products</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {products.map((product) => (
                    <div key={product.id} className="bg-white p-4 rounded shadow border">
                        <h2 className="text-xl font-semibold">{product.name}</h2>
                        <p className="text-gray-600 mt-2">{product.description}</p>
                        <p className="text-lg font-bold mt-2">${product.price}</p>
                        <div className="mt-4 flex space-x-2">
                            <Link to={`/product/${product.id}`} className="flex-1 bg-gray-200 text-center py-2 rounded hover:bg-gray-300">View</Link>
                            <button
                                onClick={() => addToCart(product)}
                                className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
