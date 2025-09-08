import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import SimpleWidget from '../components/Chat/SimpleWidget';

const HomePage = () => {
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
            ZeroBugs Expert Assistant
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Get instant, science-backed answers about chemical-free pest control. 
            Ask questions and receive expert guidance based on our research library.
          </p>

          <div className="flex justify-center mb-16">
            <Link to="/chat">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4">
                <MessageSquare className="h-5 w-5 mr-2" />
                Start Chatting
              </Button>
            </Link>
          </div>

          {/* Sample Questions */}
          <div className="bg-white rounded-lg border border-gray-200 p-8 max-w-2xl mx-auto">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 text-center">What you can ask:</h2>
            <div className="grid gap-3">
              <Link to="/chat?q=Is+ZeroBugs+safe+for+pets+and+children%3F&auto=true" className="block">
                <div className="p-4 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all cursor-pointer group">
                  <p className="text-gray-700 group-hover:text-emerald-700 font-medium">Is ZeroBugs safe for pets and children?</p>
                </div>
              </Link>
              <Link to="/chat?q=How+does+chemical-free+pest+control+work%3F&auto=true" className="block">
                <div className="p-4 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all cursor-pointer group">
                  <p className="text-gray-700 group-hover:text-emerald-700 font-medium">How does chemical-free pest control work?</p>
                </div>
              </Link>
              <Link to="/chat?q=What+pests+does+ZeroBugs+eliminate%3F&auto=true" className="block">
                <div className="p-4 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all cursor-pointer group">
                  <p className="text-gray-700 group-hover:text-emerald-700 font-medium">What pests does ZeroBugs eliminate?</p>
                </div>
              </Link>
              <Link to="/chat?q=Why+avoid+traditional+pesticides%3F&auto=true" className="block">
                <div className="p-4 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all cursor-pointer group">
                  <p className="text-gray-700 group-hover:text-emerald-700 font-medium">Why avoid traditional pesticides?</p>
                </div>
              </Link>
              <Link to="/chat?q=How+to+treat+specific+pest+problems+safely%3F&auto=true" className="block">
                <div className="p-4 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all cursor-pointer group">
                  <p className="text-gray-700 group-hover:text-emerald-700 font-medium">How to treat specific pest problems safely?</p>
                </div>
              </Link>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-500">Powered by ElevAIte | <a href="https://elevAIte.us" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">elevAIte.us</a></p>
            </div>
          </div>
        </div>
      </main>

      {/* Chat Widget */}
      <SimpleWidget />
    </div>
  );
};

export default HomePage;