import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Users } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-dark-900 mb-6">
          Community Support, <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-blue-500">Supercharged by AI.</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          Helplytics connects people who need help with those who can provide it. Intelligent matching, smart categorization, and a thriving community.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/auth" className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2 shadow-lg shadow-primary-500/30">
            Get Started <ArrowRight size={20} />
          </Link>
          <Link to="/explore" className="btn-secondary text-lg px-8 py-4 flex items-center justify-center">
            Explore Requests
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-y border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-dark-900 mb-2">1,200+</div>
            <div className="text-gray-500 font-medium uppercase tracking-wide text-sm">Active Members</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-dark-900 mb-2">5,400+</div>
            <div className="text-gray-500 font-medium uppercase tracking-wide text-sm">Tasks Solved</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-dark-900 mb-2">98%</div>
            <div className="text-gray-500 font-medium uppercase tracking-wide text-sm">Success Rate</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-16 text-dark-900">Why choose Helplytics?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card text-center hover:-translate-y-1 transition-transform">
            <div className="bg-primary-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Zap className="text-primary-600 h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">AI-Powered Matching</h3>
            <p className="text-gray-600">Our smart algorithms connect your requests with the best volunteers instantly.</p>
          </div>
          <div className="card text-center hover:-translate-y-1 transition-transform">
            <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="text-blue-600 h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Trusted Community</h3>
            <p className="text-gray-600">Trust scores and verified badges ensure a safe and reliable environment.</p>
          </div>
          <div className="card text-center hover:-translate-y-1 transition-transform">
            <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="text-purple-600 h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Seamless Collaboration</h3>
            <p className="text-gray-600">Built-in messaging and real-time status tracking to get things done faster.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
