import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MessageSquare, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import SimpleWidget from '../components/Chat/SimpleWidget';

const HomePage = () => {
  const [inputValue, setInputValue] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      const encodedQuestion = encodeURIComponent(inputValue.trim());
      navigate(`/chat?q=${encodedQuestion}&auto=true`);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img 
                src="/zerobugs-horizontal-logo.png" 
                alt="ZeroBugs" 
                className="h-8 w-auto"
              />
              <span className="text-xl font-semibold text-gray-900">AI Assistant</span>
            </div>
            <nav className="flex items-center gap-4">
              <a 
                href="https://zerobugs.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 text-sm flex items-center gap-1"
              >
                ZeroBugs.com <ExternalLink className="h-3 w-3" />
              </a>
              <Link to="/chat">
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  Open Chat
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <img 
              src="/zerobugs-stacked-logo.png" 
              alt="ZeroBugs" 
              className="h-32 w-auto"
            />
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Welcome to Zero Bugs AI Assistant
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Ask me anything about safe pest control—Zero Toxins, Zero Poisons, and proven ZeroBugs solutions.
          </p>

          {/* Chat Input Box */}
          <div className="max-w-2xl mx-auto mb-8">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                placeholder="Ask about safe pest control solutions..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                id="homepage-chat-input"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors flex items-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>

          {/* Sample Questions - Horizontal Row */}
          <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto mb-16">
            <Link to="/chat?q=How+long+does+ZeroBugs+treatment+last%3F&auto=true" className="block">
              <button className="px-4 py-2 bg-gray-100 hover:bg-emerald-100 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all text-sm font-medium text-gray-700 hover:text-emerald-700">
                How long does ZeroBugs treatment last?
              </button>
            </Link>
            <Link to="/chat?q=Can+ZeroBugs+help+with+ant+problems%3F&auto=true" className="block">
              <button className="px-4 py-2 bg-gray-100 hover:bg-emerald-100 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all text-sm font-medium text-gray-700 hover:text-emerald-700">
                Can ZeroBugs help with ant problems?
              </button>
            </Link>
            <Link to="/chat?q=What+makes+ZeroBugs+different+from+sprays%3F&auto=true" className="block">
              <button className="px-4 py-2 bg-gray-100 hover:bg-emerald-100 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all text-sm font-medium text-gray-700 hover:text-emerald-700">
                What makes ZeroBugs different from sprays?
              </button>
            </Link>
            <Link to="/chat?q=Is+ZeroBugs+effective+against+bed+bugs%3F&auto=true" className="block">
              <button className="px-4 py-2 bg-gray-100 hover:bg-emerald-100 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all text-sm font-medium text-gray-700 hover:text-emerald-700">
                Is ZeroBugs effective against bed bugs?
              </button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <div className="fixed bottom-4 right-4">
        <p className="text-xs text-gray-500">Powered by ElevAIte</p>
      </div>

      {/* Chat Widget */}
      <SimpleWidget />
    </div>
  );
};

export default HomePage;