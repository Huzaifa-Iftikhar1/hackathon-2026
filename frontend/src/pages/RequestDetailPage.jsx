import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Clock, User, Tag, CheckCircle, MessageSquare, AlertCircle, Sparkles, Loader2 } from 'lucide-react';

const RequestDetailPage = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [offering, setOffering] = useState(false);
  const [aiSummary, setAiSummary] = useState('');
  const [summarizing, setSummarizing] = useState(false);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const res = await api.get(`/requests/${id}`);
        setRequest(res.data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchRequest();
  }, [id]);

  useEffect(() => {
    if (request && !aiSummary) {
      setSummarizing(true);
      api.post('/ai/analyze-request', { title: request.title, description: request.description })
        .then(res => {
          setAiSummary(res.data.summary);
          setSummarizing(false);
        })
        .catch(() => setSummarizing(false));
    }
  }, [request, aiSummary]);

  const handleOfferHelp = async () => {
    setOffering(true);
    try {
      await api.post(`/requests/${id}/helpers`);
      const res = await api.get(`/requests/${id}`);
      setRequest(res.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Error offering help');
    }
    setOffering(false);
  };

  const handleStatusChange = async (status) => {
    try {
      await api.put(`/requests/${id}/status`, { status });
      setRequest({ ...request, status });
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="text-center py-20"><Loader2 className="animate-spin mx-auto text-primary-600" size={32} /></div>;
  if (!request) return <div className="text-center py-20 text-xl font-medium text-gray-500">Request not found</div>;

  const isCreator = user?._id === request.createdBy._id;
  const isHelper = request.helpers.some(h => h._id === user?._id);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/explore" className="text-sm font-medium text-gray-500 hover:text-dark-900 mb-6 inline-block">← Back to Explore</Link>
      
      <div className="card mb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="flex gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-600 bg-primary-50 px-2 py-1 rounded-md">{request.category}</span>
              {request.urgency === 'Critical' && <span className="text-xs font-bold uppercase tracking-wider text-red-600 bg-red-50 px-2 py-1 rounded-md flex items-center gap-1"><AlertCircle size={12}/> Critical</span>}
              <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md ${request.status === 'Open' ? 'bg-green-100 text-green-700' : request.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>{request.status}</span>
            </div>
            <h1 className="text-3xl font-bold text-dark-900 mb-2">{request.title}</h1>
            <div className="flex items-center gap-4 text-sm text-gray-500 font-medium">
              <span className="flex items-center gap-1"><User size={16}/> {request.createdBy.name} <span className="bg-yellow-100 text-yellow-800 text-xs px-1.5 rounded-full ml-1" title="Trust Score">★ {request.createdBy.trustScore}</span></span>
              <span className="flex items-center gap-1"><Clock size={16}/> {new Date(request.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            {!isCreator && !isHelper && request.status === 'Open' && (
              <button onClick={handleOfferHelp} disabled={offering} className="btn-primary shadow-md shadow-primary-500/20 px-6 py-2">
                {offering ? 'Processing...' : 'I Can Help'}
              </button>
            )}
            {!isCreator && isHelper && (
              <span className="bg-primary-50 text-primary-700 font-medium px-4 py-2 rounded-lg flex items-center gap-2 border border-primary-100"><CheckCircle size={18}/> Help Offered</span>
            )}
            {isCreator && request.status !== 'Solved' && (
              <button onClick={() => handleStatusChange('Solved')} className="btn-secondary flex items-center gap-2">
                <CheckCircle size={18} /> Mark Solved
              </button>
            )}
            {(isCreator || isHelper) && (
              <Link to={`/messages?user=${isCreator ? request.helpers[0]?._id : request.createdBy._id}`} className="btn-secondary flex items-center gap-2">
                <MessageSquare size={18} /> Message
              </Link>
            )}
          </div>
        </div>

        <div className="prose max-w-none text-gray-700 mb-8 whitespace-pre-wrap">
          {request.description}
        </div>

        {request.tags && request.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {request.tags.map((tag, idx) => (
              <span key={idx} className="flex items-center text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full"><Tag size={14} className="mr-1"/> {tag}</span>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="card bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
            <h3 className="font-bold text-lg text-indigo-900 mb-4 flex items-center gap-2"><Sparkles className="text-indigo-500"/> AI Summary</h3>
            {summarizing ? (
              <div className="text-indigo-600 flex items-center gap-2"><Loader2 size={16} className="animate-spin" /> Generating summary...</div>
            ) : (
              <p className="text-indigo-800/80 leading-relaxed italic border-l-4 border-indigo-300 pl-4">
                "{aiSummary || 'This request seems brief. Full description is provided above.'}"
              </p>
            )}
          </div>
        </div>
        
        <div>
          <div className="card">
            <h3 className="font-bold text-lg mb-4 flex items-center justify-between">
              Helpers <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">{request.helpers.length}</span>
            </h3>
            {request.helpers.length === 0 ? (
              <p className="text-gray-500 text-sm">No helpers yet. Be the first!</p>
            ) : (
              <ul className="space-y-3">
                {request.helpers.map(h => (
                  <li key={h._id} className="flex items-center gap-3 bg-gray-50 p-2 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm">
                      {h.name.charAt(0)}
                    </div>
                    <span className="font-medium text-dark-900 text-sm">{h.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestDetailPage;
