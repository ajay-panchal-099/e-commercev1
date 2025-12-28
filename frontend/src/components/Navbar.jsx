import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, LogOut, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cart } = useContext(CartContext);

    return (
        <nav className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">E-Commerce</Link>

                <div className="flex items-center space-x-6">
                    <Link to="/" className="hover:text-gray-300">Products</Link>
                    {user && user.role === 'ADMIN' && (
                        <Link to="/admin" className="hover:text-gray-300">Admin</Link>
                    )}

                    <Link to="/cart" className="relative hover:text-gray-300">
                        <ShoppingCart className="w-6 h-6" />
                        {cart.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                {cart.reduce((acc, item) => acc + item.quantity, 0)}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div className="flex items-center space-x-4">
                            <span className="flex items-center"><User className="w-5 h-5 mr-1" /> {user.sub}</span>
                            <button onClick={logout} className="hover:text-red-400"><LogOut className="w-5 h-5" /></button>
                        </div>
                    ) : (
                        <Link to="/login" className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">Login</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
