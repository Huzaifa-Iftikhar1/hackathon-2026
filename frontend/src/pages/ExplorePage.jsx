import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Search, Filter, Clock, MapPin, Tag } from 'lucide-react';

const ExplorePage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await api.get('/requests');
        setRequests(res.data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchRequests();
  }, []);

  const filteredRequests = requests.filter(r => {
    if (filter === 'All') return true;
    if (filter === 'Urgent') return r.urgency === 'High' || r.urgency === 'Critical';
    return r.category === filter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-900">Explore Requests</h1>
          <p className="text-gray-600 mt-1">Find people who need your help.</p>
        </div>
        <div className="flex gap-2">
          {['All', 'Urgent', 'Technology', 'Design', 'Education', 'Other'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === f ? 'bg-dark-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-12 text-gray-500">Loading requests...</div>
        ) : filteredRequests.length === 0 ? (
          <div className="col-span-full card text-center py-16">
            <h3 className="text-xl font-medium text-gray-900 mb-2">No requests found</h3>
            <p className="text-gray-500">Try changing your filters or check back later.</p>
          </div>
        ) : (
          filteredRequests.map(req => (
            <Link to={`/requests/${req._id}`} key={req._id} className="card hover:shadow-md hover:border-primary-200 transition-all flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-primary-600 bg-primary-50 px-2 py-1 rounded-md">{req.category}</span>
                {req.urgency === 'Critical' && <span className="text-xs font-bold uppercase tracking-wider text-red-600 bg-red-50 px-2 py-1 rounded-md">Critical</span>}
              </div>
              <h3 className="font-bold text-lg text-dark-900 mb-2 line-clamp-2">{req.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">{req.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {req.tags?.map((tag, idx) => (
                  <span key={idx} className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full"><Tag size={12} className="mr-1"/> {tag}</span>
                ))}
              </div>
              
              <div className="border-t border-gray-100 pt-4 mt-auto flex justify-between items-center text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                    {req.createdBy?.name?.charAt(0) || '?'}
                  </div>
                  <span>{req.createdBy?.name || 'User'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={14}/> {new Date(req.createdAt).toLocaleDateString()}
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default ExplorePage;
