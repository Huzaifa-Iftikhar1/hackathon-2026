import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { Sparkles } from 'lucide-react';

const OnboardingPage = () => {
  const { user, login } = useContext(AuthContext); // Just using to trigger re-render if needed
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ interests: '', location: '' });
  const [suggestions, setSuggestions] = useState([]);
  const [loadingAI, setLoadingAI] = useState(false);

  const handleSuggest = async () => {
    setLoadingAI(true);
    try {
      const interestsArray = formData.interests.split(',').map(i => i.trim());
      const res = await api.post('/ai/suggest-skills', { interests: interestsArray });
      setSuggestions(res.data.suggestions);
    } catch (err) {
      console.error(err);
    }
    setLoadingAI(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const skills = suggestions.length > 0 ? suggestions : [];
      const interestsArray = formData.interests.split(',').map(i => i.trim());
      await api.put('/users/profile', {
        interests: interestsArray,
        location: formData.location,
        skills
      });
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto card">
        <h2 className="text-3xl font-bold mb-2 text-dark-900">Welcome aboard, {user?.name}!</h2>
        <p className="text-gray-600 mb-8">Let's personalize your experience. Tell us a bit about yourself.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">What are your interests? (comma separated)</label>
            <input type="text" className="input-field" placeholder="e.g. coding, design, math, mentoring" value={formData.interests} onChange={(e) => setFormData({...formData, interests: e.target.value})} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Where are you located? (Optional)</label>
            <input type="text" className="input-field" placeholder="e.g. San Francisco, CA or Remote" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
          </div>

          <div className="bg-primary-50 p-4 rounded-xl border border-primary-100">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="text-primary-600 h-5 w-5" />
                <h3 className="font-semibold text-primary-900">AI Skill Suggestions</h3>
              </div>
              <button type="button" onClick={handleSuggest} disabled={!formData.interests || loadingAI} className="btn-secondary text-sm bg-white">
                {loadingAI ? 'Analyzing...' : 'Suggest Skills'}
              </button>
            </div>
            
            {suggestions.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s, i) => (
                  <span key={i} className="bg-white border border-primary-200 text-primary-700 px-3 py-1 rounded-full text-sm">{s}</span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-primary-700/70">Enter your interests and click suggest to let our AI find skills you can help with or might need help learning.</p>
            )}
          </div>

          <div className="flex justify-end pt-4 border-t border-gray-100">
            <button type="submit" className="btn-primary px-8">Complete Setup</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OnboardingPage;
