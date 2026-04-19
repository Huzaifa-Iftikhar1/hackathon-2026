import { useState, useEffect } from 'react';
import api from '../services/api';
import { Trophy, Medal, Award } from 'lucide-react';

const LeaderboardPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await api.get('/users/leaderboard');
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-dark-900 mb-2">Community Leaders</h1>
        <p className="text-gray-600">Recognizing our most helpful community members based on Trust Score.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {users.map((u, index) => (
          <div key={u._id} className={`flex items-center gap-4 p-6 border-b border-gray-50 hover:bg-gray-50 transition-colors ${index < 3 ? 'bg-gradient-to-r from-gray-50 to-white' : ''}`}>
            <div className="w-12 text-center font-bold text-xl text-gray-400">
              {index === 0 ? <Trophy className="mx-auto text-yellow-500" size={32}/> :
               index === 1 ? <Medal className="mx-auto text-gray-400" size={28}/> :
               index === 2 ? <Award className="mx-auto text-amber-600" size={28}/> :
               `#${index + 1}`}
            </div>
            
            <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-lg flex-shrink-0">
              {u.name.charAt(0)}
            </div>
            
            <div className="flex-grow">
              <h3 className="font-bold text-dark-900 text-lg">{u.name}</h3>
              <p className="text-sm text-gray-500">{u.location || 'Global User'}</p>
            </div>
            
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-600">{u.trustScore}</div>
              <div className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Trust Score</div>
            </div>
          </div>
        ))}
        {users.length === 0 && <div className="p-10 text-center text-gray-500">No data available.</div>}
      </div>
    </div>
  );
};

export default LeaderboardPage;
