import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Sparkles, Loader2 } from 'lucide-react';

const CreateRequestPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', description: '', category: 'Other', tags: '', urgency: 'Medium'
  });
  const [aiLoading, setAiLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleAIAnalysis = async () => {
    if (!formData.title && !formData.description) return;
    setAiLoading(true);
    try {
      const res = await api.post('/ai/analyze-request', {
        title: formData.title,
        description: formData.description
      });
      
      setFormData(prev => ({
        ...prev,
        category: res.data.category !== 'Other' ? res.data.category : prev.category,
        tags: res.data.tags.length > 0 ? res.data.tags.join(', ') : prev.tags,
        urgency: res.data.urgency !== 'Medium' ? res.data.urgency : prev.urgency
      }));
    } catch (err) {
      console.error(err);
    }
    setAiLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const tagsArray = formData.tags ? formData.tags.split(',').map(t => t.trim()) : [];
      const res = await api.post('/requests', {
        ...formData,
        tags: tagsArray
      });
      navigate(`/requests/${res.data._id}`);
    } catch (err) {
      console.error(err);
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-900">Create a Request</h1>
        <p className="text-gray-600 mt-1">Describe what you need help with in detail.</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title <span className="text-red-500">*</span></label>
            <input type="text" required className="input-field text-lg font-medium" placeholder="I need help with..." value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} onBlur={handleAIAnalysis} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description <span className="text-red-500">*</span></label>
            <textarea required rows="6" className="input-field" placeholder="Provide as much context as possible..." value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} onBlur={handleAIAnalysis}></textarea>
          </div>

          <div className="bg-primary-50 rounded-xl p-4 border border-primary-100 flex items-start gap-4">
            <div className="bg-white p-2 rounded-lg mt-1"><Sparkles className="text-primary-600 h-5 w-5" /></div>
            <div>
              <h4 className="font-semibold text-primary-900">AI Auto-Categorization</h4>
              <p className="text-sm text-primary-800/80 mb-2">Our AI analyzes your title and description to automatically set the category, tags, and urgency.</p>
              {aiLoading && <div className="text-primary-600 text-sm flex items-center gap-2"><Loader2 size={16} className="animate-spin" /> Analyzing...</div>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select className="input-field" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                <option value="Technology">Technology</option>
                <option value="Design">Design</option>
                <option value="Education">Education</option>
                <option value="Writing">Writing</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Urgency</label>
              <select className="input-field" value={formData.urgency} onChange={(e) => setFormData({...formData, urgency: e.target.value})}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma separated)</label>
            <input type="text" className="input-field" placeholder="e.g. react, design, tutoring" value={formData.tags} onChange={(e) => setFormData({...formData, tags: e.target.value})} />
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button type="submit" disabled={submitting} className="btn-primary px-8 flex items-center gap-2">
              {submitting ? <Loader2 size={18} className="animate-spin" /> : null}
              {submitting ? 'Publishing...' : 'Publish Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRequestPage;
