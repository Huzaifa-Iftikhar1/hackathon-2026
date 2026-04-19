import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { HeartHandshake } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <HeartHandshake className="h-8 w-8 text-primary-600" />
              <span className="font-bold text-xl text-dark-900 tracking-tight">Helplytics <span className="text-primary-600">AI</span></span>
            </Link>
            {user && (
              <div className="ml-10 hidden md:flex space-x-8">
                <Link to="/dashboard" className="text-gray-600 hover:text-primary-600 font-medium">Dashboard</Link>
                <Link to="/explore" className="text-gray-600 hover:text-primary-600 font-medium">Explore</Link>
                <Link to="/ai-center" className="text-gray-600 hover:text-primary-600 font-medium">AI Center</Link>
                <Link to="/leaderboard" className="text-gray-600 hover:text-primary-600 font-medium">Leaderboard</Link>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/create-request" className="btn-primary hidden md:block">+ New Request</Link>
                <Link to="/notifications" className="text-gray-600 hover:text-primary-600">🔔</Link>
                <Link to="/messages" className="text-gray-600 hover:text-primary-600">💬</Link>
                <div className="relative group cursor-pointer">
                  <div className="h-8 w-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-t-xl">Profile</Link>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50 rounded-b-xl">Logout</button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/auth" className="text-gray-600 hover:text-primary-600 font-medium hidden sm:block">Log in</Link>
                <Link to="/auth" className="btn-primary">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
