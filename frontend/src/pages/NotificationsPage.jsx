import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Bell } from 'lucide-react';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifs = async () => {
      try {
        const res = await api.get('/notifications');
        setNotifications(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchNotifs();
  }, []);

  const markRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n._id === id ? { ...n, readStatus: true } : n));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Bell size={28} className="text-dark-900"/>
        <h1 className="text-3xl font-bold text-dark-900">Notifications</h1>
      </div>

      <div className="space-y-4">
        {notifications.length === 0 ? (
          <div className="card text-center py-12 text-gray-500">You're all caught up!</div>
        ) : (
          notifications.map(n => (
            <div key={n._id} className={`card flex justify-between items-center transition-colors ${!n.readStatus ? 'border-l-4 border-l-primary-500 bg-primary-50/30' : ''}`}>
              <div>
                <p className={`mb-1 ${!n.readStatus ? 'font-semibold text-dark-900' : 'text-gray-700'}`}>{n.message}</p>
                <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
                  <span>{new Date(n.createdAt).toLocaleString()}</span>
                  {n.link && <Link to={n.link} className="text-primary-600 hover:underline">View</Link>}
                </div>
              </div>
              {!n.readStatus && (
                <button onClick={() => markRead(n._id)} className="text-xs bg-white border border-gray-200 px-3 py-1 rounded-md hover:bg-gray-50">
                  Mark Read
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
