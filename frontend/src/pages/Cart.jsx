import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { placeOrder } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, clearCart } = useContext(CartContext);
    const { token } = useContext(AuthContext);
    const navigate = useNavigate();

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const handleCheckout = async () => {
        const orderData = {
            orderLineItemsDtoList: cart.map(item => ({
                skuCode: item.id, // Using ID as SKU for simplicity
                price: item.price,
                quantity: item.quantity
            }))
        };

        try {
            await placeOrder(orderData, token);
            alert('Order Placed Successfully!');
            clearCart();
            navigate('/');
        } catch (error) {
            alert('Order Failed');
        }
    };

    if (cart.length === 0) return <div className="p-8 text-center text-xl">Your cart is empty</div>;

    return (
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
            <div className="bg-white rounded shadow p-6">
                {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center border-b py-4 last:border-0">
                        <div>
                            <h3 className="text-lg font-semibold">{item.name}</h3>
                            <p className="text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="font-bold">${item.price * item.quantity}</span>
                            <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">Remove</button>
                        </div>
                    </div>
                ))}

                <div className="mt-8 flex justify-between items-center border-t pt-4">
                    <span className="text-2xl font-bold">Total: ${total.toFixed(2)}</span>
                    <button
                        onClick={handleCheckout}
                        className="bg-green-600 text-white px-6 py-3 rounded text-lg hover:bg-green-700"
                    >
                        Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
