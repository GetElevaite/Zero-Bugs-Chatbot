import React, { useState } from 'react';
import { MessageSquare, Minimize2, X } from 'lucide-react';
import { Button } from '../ui/button';
import ChatInterface from './ChatInterface';

const ChatWidget = () => {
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
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            onClick={toggleWidget}
            className="h-14 w-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <MessageSquare className="h-6 w-6" />
          </Button>
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
        </div>
      )}

      {/* Widget Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className={`bg-white rounded-lg shadow-2xl border border-emerald-100 transition-all duration-300 ${
            isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
          }`}>
            {/* Widget Header */}
            <div className="bg-emerald-600 text-white p-4 rounded-t-lg flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">ZeroBugs Assistant</h3>
                  <p className="text-xs text-emerald-100">Ask about pest control</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Button
                  onClick={minimizeWidget}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-emerald-700 p-1"
                >
                  <Minimize2 className="h-4 w-4" />
                </Button>
                <Button
                  onClick={closeWidget}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-emerald-700 p-1"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Widget Content */}
            {!isMinimized && (
              <div className="h-[552px] overflow-hidden">
                <ChatInterface isWidget={true} onClose={closeWidget} />
              </div>
            )}

            {/* Minimized State */}
            {isMinimized && (
              <div 
                className="p-3 cursor-pointer hover:bg-emerald-50 transition-colors"
                onClick={() => setIsMinimized(false)}
              >
                <p className="text-sm text-emerald-600">Click to continue chatting...</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;