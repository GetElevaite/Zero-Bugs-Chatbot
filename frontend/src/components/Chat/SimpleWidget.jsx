import React, { useState } from 'react';
import { MessageSquare, X, Minimize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import SimpleChatInterface from './SimpleChatInterface';

const SimpleWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const toggleWidget = () => {
    setIsOpen(!isOpen);
    setIsMinimized(false);
  };

  const minimizeWidget = () => {
    setIsMinimized(true);
  };

  const closeWidget = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  return (
    <>
      {/* Widget Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-[9999]">
          <Button
            onClick={toggleWidget}
            className="h-14 w-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <MessageSquare className="h-6 w-6" />
          </Button>
        </div>
      )}

      {/* Widget Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-[9999]">
          <div className={`bg-white rounded-lg shadow-2xl border border-gray-200 transition-all duration-300 ${
            isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
          }`}>
            {/* Widget Header */}
            <div className="bg-emerald-600 text-white p-3 rounded-t-lg flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <img 
                  src="/zerobugs-horizontal-logo.png" 
                  alt="ZeroBugs" 
                  className="h-4 w-auto brightness-0 invert cursor-pointer"
                />
                <div>
                  <h3 className="font-semibold text-sm">AI Assistant</h3>
                  <p className="text-xs text-emerald-100">Ask about pest control</p>
                </div>
              </Link>
              <div className="flex items-center gap-1">
                <Button
                  onClick={minimizeWidget}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-emerald-700 p-1 h-auto"
                >
                  <Minimize2 className="h-3 w-3" />
                </Button>
                <Button
                  onClick={closeWidget}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-emerald-700 p-1 h-auto"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </div>

            {/* Widget Content */}
            {!isMinimized && (
              <div className="h-[552px] overflow-hidden">
                <SimpleChatInterface />
              </div>
            )}

            {/* Minimized State */}
            {isMinimized && (
              <div 
                className="p-3 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setIsMinimized(false)}
              >
                <p className="text-sm text-gray-600">Click to continue chatting...</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default SimpleWidget;