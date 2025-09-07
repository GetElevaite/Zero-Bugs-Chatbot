import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Shield, Leaf, BookOpen, ChevronRight, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import ChatWidget from '../components/Chat/ChatWidget';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-25 to-emerald-100">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-emerald-800">ZeroBugs AI Assistant</h1>
                <p className="text-xs text-emerald-600">Chemical-free pest control guidance</p>
              </div>
            </div>
            <nav className="flex items-center space-x-4">
              <a 
                href="https://zerobugs.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-emerald-600 hover:text-emerald-700 text-sm flex items-center"
              >
                ZeroBugs.com <ExternalLink className="h-3 w-3 ml-1" />
              </a>
              <Link to="/chat">
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Open Chat
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 rounded-full mb-8">
            <MessageSquare className="h-10 w-10 text-emerald-600" />
          </div>
          
          <h1 className="text-5xl font-bold text-emerald-900 mb-6">
            Your Expert Guide to
            <span className="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
              {" "}Chemical-Free Pest Control
            </span>
          </h1>
          
          <p className="text-xl text-emerald-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            Get instant, science-backed answers about safe pest control. Our AI assistant draws from 
            extensive research to help protect your family from both pests and toxic chemicals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/chat">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg">
                <MessageSquare className="h-5 w-5 mr-2" />
                Start Chatting Now
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            <a href="https://zerobugs.com/blogs/reference-library" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-emerald-300 text-emerald-700 hover:bg-emerald-50 px-8 py-4 text-lg">
                <BookOpen className="h-5 w-5 mr-2" />
                Browse Research Library
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-emerald-900 mb-12">
            How ZeroBugs Assistant Helps You
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-emerald-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6">
                  <Shield className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-emerald-800 mb-4">Science-Backed Safety</h3>
                <p className="text-emerald-600 leading-relaxed">
                  Get answers based on EPA research, peer-reviewed studies, and ZeroBugs' extensive 
                  knowledge base of chemical-free solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6">
                  <Leaf className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-emerald-800 mb-4">Family-Safe Methods</h3>
                <p className="text-emerald-600 leading-relaxed">
                  Learn about ZeroBugs' Four Pillars approach: Detoxification, Decontamination, 
                  Disinfection, and Dehydration - all toxin-free.
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6">
                  <BookOpen className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-emerald-800 mb-4">Instant Expert Guidance</h3>
                <p className="text-emerald-600 leading-relaxed">
                  Get immediate answers to your pest control questions, with citations to research 
                  so you can verify the information yourself.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick FAQ Section */}
      <section className="py-16 px-4 bg-white/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-emerald-900 mb-12">
            Common Questions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-emerald-100 hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <h3 className="font-semibold text-emerald-800 mb-3">
                  Is ZeroBugs safe for pets and children?
                </h3>
                <p className="text-emerald-600 text-sm">
                  Yes, completely safe. All ZeroBugs products are EPA 25(b) exempt and GRAS-certified...
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-100 hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <h3 className="font-semibold text-emerald-800 mb-3">
                  How does chemical-free pest control work?
                </h3>
                <p className="text-emerald-600 text-sm">
                  ZeroBugs uses dehydration technology to eliminate pests without toxins...
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-100 hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <h3 className="font-semibold text-emerald-800 mb-3">
                  What pests does ZeroBugs control?
                </h3>
                <p className="text-emerald-600 text-sm">
                  Effective against bed bugs, ants, cockroaches, and other common household pests...
                </p>
              </CardContent>
            </Card>

            <Card className="border-emerald-100 hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <h3 className="font-semibold text-emerald-800 mb-3">
                  Why avoid traditional pesticides?
                </h3>
                <p className="text-emerald-600 text-sm">
                  Research shows 89.6% of pesticides remain active in homes for 122+ days...
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-emerald-900 mb-6">
            Ready to Protect Your Family Safely?
          </h2>
          <p className="text-xl text-emerald-700 mb-8">
            Start a conversation with our AI assistant and get expert guidance 
            on chemical-free pest control solutions.
          </p>
          <Link to="/chat">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-12 py-4 text-lg">
              <MessageSquare className="h-5 w-5 mr-2" />
              Ask Your First Question
              <ChevronRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-900 text-emerald-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-6 w-6" />
                <span className="text-xl font-bold">ZeroBugs AI</span>
              </div>
              <p className="text-emerald-200 text-sm">
                Your trusted guide to chemical-free pest control, backed by science and 
                committed to family safety.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <div className="space-y-2 text-sm">
                <a href="https://zerobugs.com/" className="block hover:text-white transition-colors">
                  ZeroBugs Website
                </a>
                <a href="https://zerobugs.com/blogs/reference-library" className="block hover:text-white transition-colors">
                  Reference Library
                </a>
                <a href="https://zerobugs.com/collections/frontpage" className="block hover:text-white transition-colors">
                  Products
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Get Started</h4>
              <div className="space-y-2 text-sm">
                <Link to="/chat" className="block hover:text-white transition-colors">
                  Chat with AI Assistant
                </Link>
                <p className="text-emerald-300">
                  Ask questions about pest control, safety, and ZeroBugs solutions.
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-emerald-800 mt-8 pt-8 text-center text-sm text-emerald-300">
            <p>&copy; 2025 ZeroBugs AI Assistant. Powered by science-backed, chemical-free solutions.</p>
          </div>
        </div>
      </footer>

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
};

export default HomePage;