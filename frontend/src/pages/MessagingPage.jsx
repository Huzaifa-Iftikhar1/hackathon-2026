import { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Send, User } from 'lucide-react';

const MessagingPage = () => {
  const { user } = useContext(AuthContext);
  const [searchParams] = useSearchParams();
  const targetUserId = searchParams.get('user');
  
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [targetUser, setTargetUser] = useState(null);

  useEffect(() => {
    if (targetUserId) {
      // Dummy fetch target user info. In real app, we'd have a route or extract from messages
      setTargetUser({ _id: targetUserId, name: 'Support Contact' }); 
      fetchMessages();
      
      const interval = setInterval(fetchMessages, 5000); // Polling as requested
      return () => clearInterval(interval);
    }
  }, [targetUserId]);

  const fetchMessages = async () => {
    if (!targetUserId) return;
    try {
      const res = await api.get(`/messages/${targetUserId}`);
      setMessages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !targetUserId) return;
    try {
      await api.post('/messages', { receiver: targetUserId, message: newMessage });
      setNewMessage('');
      fetchMessages();
    } catch (err) {
      console.error(err);
    }
  };

  if (!targetUserId) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-dark-900 mb-4">Messages</h1>
        <div className="card p-12 text-gray-500">
          Select a user from a request to start messaging.
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 h-[calc(100vh-64px)] flex flex-col">
      <div className="bg-white border border-gray-200 rounded-t-xl p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
          {targetUser?.name?.charAt(0) || 'U'}
        </div>
        <div>
          <h2 className="font-bold text-dark-900">{targetUser?.name}</h2>
          <span className="text-xs text-green-500 font-medium flex items-center gap-1">● Online</span>
        </div>
      </div>
      
      <div className="flex-grow bg-gray-50 border-x border-gray-200 p-4 overflow-y-auto flex flex-col gap-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-400 mt-10">No messages yet. Say hi!</div>
        ) : (
          messages.map(msg => {
            const isMe = msg.sender._id === user?._id;
            return (
              <div key={msg._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] rounded-2xl px-4 py-2 ${isMe ? 'bg-primary-600 text-white rounded-tr-none' : 'bg-white border border-gray-200 text-dark-900 rounded-tl-none'}`}>
                  {msg.message}
                </div>
              </div>
            );
          })
        )}
      </div>
      
      <div className="bg-white border border-gray-200 rounded-b-xl p-4">
        <form onSubmit={handleSend} className="flex gap-2">
          <input 
            type="text" 
            className="input-field flex-grow bg-gray-50" 
            placeholder="Type your message..." 
            value={newMessage} 
            onChange={(e) => setNewMessage(e.target.value)} 
          />
          <button type="submit" className="bg-primary-600 text-white p-3 rounded-lg hover:bg-primary-500 transition-colors">
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default MessagingPage;
