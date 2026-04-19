import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { ArrowUpRight, Clock, CheckCircle, Activity, Sparkles } from 'lucide-react';

const DashboardPage = () => {
  const { user } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await api.get('/requests');
        setRequests(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  const myRequests = requests.filter(r => r.createdBy._id === user?._id);
  const helpedRequests = requests.filter(r => r.helpers.some(h => h === user?._id || h._id === user?._id));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-dark-900">Overview</h1>
          <p className="text-gray-600 mt-1">Welcome back, {user?.name}. Here's what's happening.</p>
        </div>
        <Link to="/create-request" className="btn-primary">+ Create Request</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="card bg-gradient-to-br from-white to-gray-50">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Activity size={24}/></div>
          </div>
          <div className="text-3xl font-bold mb-1">{myRequests.length}</div>
          <div className="text-gray-500 font-medium">Requests Created</div>
        </div>
        <div className="card bg-gradient-to-br from-white to-gray-50">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-primary-100 text-primary-600 rounded-lg"><ArrowUpRight size={24}/></div>
          </div>
          <div className="text-3xl font-bold mb-1">{helpedRequests.length}</div>
          <div className="text-gray-500 font-medium">Offered Help</div>
        </div>
        <div className="card bg-gradient-to-br from-primary-600 to-primary-800 text-white border-none relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-20"><Sparkles size={64}/></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-2 bg-white/20 rounded-lg"><CheckCircle size={24}/></div>
          </div>
          <div className="text-3xl font-bold mb-1 relative z-10">{user?.trustScore || 100}</div>
          <div className="text-primary-100 font-medium relative z-10">Trust Score</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Your Recent Requests</h2>
            <Link to="/profile" className="text-primary-600 text-sm font-medium hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
            {myRequests.slice(0,3).length === 0 && <div className="card text-center text-gray-500 py-10">You haven't created any requests yet.</div>}
            {myRequests.slice(0, 3).map(req => (
              <div key={req._id} className="card hover:border-primary-200 transition-colors cursor-pointer" onClick={() => window.location.href=`/requests/${req._id}`}>
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-lg">{req.title}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${req.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>{req.status}</span>
                </div>
                <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><Clock size={16}/> {new Date(req.createdAt).toLocaleDateString()}</span>
                  <span>• {req.helpers.length} helpers</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">AI Insights</h2>
          </div>
          <div className="card bg-gray-900 text-white border-none h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gray-800 rounded-lg"><Sparkles className="text-primary-400" size={24}/></div>
              <h3 className="font-bold text-lg">Smart Suggestions</h3>
            </div>
            <div className="space-y-6">
              <div className="border-l-2 border-primary-500 pl-4">
                <p className="text-gray-300 mb-2">Based on your skills in <span className="text-primary-400 font-medium">{user?.skills?.join(', ') || 'Tech'}</span>, there are <span className="font-bold text-white">5 new requests</span> you could help with.</p>
                <Link to="/explore" className="text-primary-400 text-sm font-medium hover:text-primary-300 flex items-center gap-1">Explore matching requests <ArrowUpRight size={16}/></Link>
              </div>
              <div className="border-l-2 border-blue-500 pl-4">
                <p className="text-gray-300 mb-2">Your trust score is growing! Help 2 more people to unlock the <span className="font-bold text-white">Top Contributor Badge</span>.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
