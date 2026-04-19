import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, MapPin, Star, Award, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="card relative overflow-hidden mb-8">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-primary-600 to-primary-800"></div>
        <div className="relative pt-16 px-6 pb-6 sm:px-10 flex flex-col sm:flex-row items-center sm:items-end gap-6">
          <div className="w-32 h-32 rounded-full border-4 border-white bg-white shadow-md flex items-center justify-center text-5xl font-bold text-primary-700">
            {user.name.charAt(0)}
          </div>
          <div className="flex-grow text-center sm:text-left">
            <h1 className="text-3xl font-bold text-dark-900">{user.name}</h1>
            <p className="text-gray-500 font-medium flex items-center justify-center sm:justify-start gap-1 mt-1">
              <MapPin size={16}/> {user.location || 'Unknown Location'}
            </p>
          </div>
          <div className="text-center bg-gray-50 p-4 rounded-xl border border-gray-100 min-w-[120px]">
            <div className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Trust Score</div>
            <div className="text-3xl font-bold text-primary-600 flex items-center justify-center gap-1">
              <Star size={24} className="fill-primary-600"/> {user.trustScore}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <div className="card">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><User size={20}/> About</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-500 block">Role</span>
                <span className="font-medium">{user.role}</span>
              </div>
              <div>
                <span className="text-gray-500 block">Email</span>
                <span className="font-medium">{user.email}</span>
              </div>
            </div>
          </div>
          
          <button onClick={handleLogout} className="w-full btn-secondary text-red-600 hover:bg-red-50 hover:border-red-100 flex items-center justify-center gap-2">
            <LogOut size={18}/> Log out
          </button>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="card">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Award size={20}/> Skills & Expertise</h3>
            {user.skills && user.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {user.skills.map((s, i) => <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-lg text-sm font-medium">{s}</span>)}
              </div>
            ) : (
              <p className="text-gray-500 italic">No skills listed yet.</p>
            )}
            
            <h3 className="font-bold text-lg mt-6 mb-4">Interests</h3>
            {user.interests && user.interests.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {user.interests.map((s, i) => <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">{s}</span>)}
              </div>
            ) : (
              <p className="text-gray-500 italic">No interests listed yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
