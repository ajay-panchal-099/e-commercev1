import { useState, useContext } from 'react';
import { createProduct } from '../services/api';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
    const { token } = useContext(AuthContext);
    const [product, setProduct] = useState({
        name: '',
        description: '',
        price: '',
        quantity: ''
    });

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createProduct(product, token);
            alert('Product Created Successfully');
            setProduct({ name: '', description: '', price: '', quantity: '' });
        } catch (error) {
            alert('Failed to create product');
        }
    };

    return (
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <div className="bg-white p-6 rounded shadow border w-full max-w-lg">
                <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700">Name</label>
                        <input name="name" value={product.name} onChange={handleChange} className="w-full border p-2 rounded" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Description</label>
                        <textarea name="description" value={product.description} onChange={handleChange} className="w-full border p-2 rounded" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Price</label>
                        <input type="number" name="price" value={product.price} onChange={handleChange} className="w-full border p-2 rounded" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Quantity</label>
                        <input type="number" name="quantity" value={product.quantity} onChange={handleChange} className="w-full border p-2 rounded" required />
                    </div>
                    <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">Create Product</button>
                </form>
            </div>
        </div>
    );
};

export default AdminDashboard;
