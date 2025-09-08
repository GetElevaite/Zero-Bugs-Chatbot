import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Bot, User } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { useToast } from '../../hooks/use-toast';
import { useSearchParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SimpleChatInterface = () => {
  const [message, setMessage] = useState('');
  const [conversations, setConversations] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  // Generate session ID on component mount
  useEffect(() => {
    const sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setCurrentSessionId(sessionId);
  }, []);

  // Check for URL parameter and populate input field
  useEffect(() => {
    const questionFromUrl = searchParams.get('q');
    const autoSend = searchParams.get('auto');
    
    if (questionFromUrl) {
      const decodedQuestion = decodeURIComponent(questionFromUrl.replace(/\+/g, ' '));
      setMessage(decodedQuestion);
      
      // Auto-send if auto=true parameter is present
      if (autoSend === 'true' && currentSessionId) {
        setTimeout(() => {
          // Trigger the send automatically
          handleAutoSend(decodedQuestion);
        }, 500); // Small delay to ensure session ID is set
      }
    }
  }, [searchParams, currentSessionId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversations]);

  const handleAutoSend = async (messageToSend) => {
    if (!messageToSend.trim() || !currentSessionId || isLoading) return;

    const userMessage = {
      id: Date.now(),
      message: messageToSend.trim(),
      timestamp: new Date().toISOString(),
      isUser: true
    };

    setConversations(prev => [...prev, userMessage]);
    setMessage(''); // Clear the input after auto-sending
    setIsLoading(true);

    try {
      // Call actual backend API
      const response = await axios.post(`${API}/chat/message`, {
        message: messageToSend.trim(),
        session_id: currentSessionId
      });

      const aiResponse = {
        id: response.data.id,
        message: response.data.response,
        timestamp: response.data.timestamp,
        isUser: false,
        sources: response.data.sources || []
      };

      setConversations(prev => [...prev, aiResponse]);
      
      toast({
        title: "Response generated",
        description: "Powered by ElevAIte | elevAIte.us",
      });

    } catch (error) {
      console.error('Error sending auto message:', error);
      const errorResponse = {
        id: Date.now() + 1,
        message: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date().toISOString(),
        isUser: false,
        sources: []
      };

      setConversations(prev => [...prev, errorResponse]);
      
      toast({
        title: "Connection Error",
        description: "Please check your connection and try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      message: message.trim(),
      timestamp: new Date().toISOString(),
      isUser: true
    };

    setConversations(prev => [...prev, userMessage]);
    const currentMessage = message.trim();
    setMessage('');
    setIsLoading(true);

    try {
      // Call actual backend API
      const response = await axios.post(`${API}/chat/message`, {
        message: currentMessage,
        session_id: currentSessionId
      });

      const aiResponse = {
        id: response.data.id,
        message: response.data.response,
        timestamp: response.data.timestamp,
        isUser: false,
        sources: response.data.sources || []
      };

      setConversations(prev => [...prev, aiResponse]);
      
      toast({
        title: "Response generated",
        description: "Powered by ElevAIte | elevAIte.us",
      });

    } catch (error) {
      console.error('Error sending message:', error);
      const errorResponse = {
        id: Date.now() + 1,
        message: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date().toISOString(),
        isUser: false,
        sources: []
      };

      setConversations(prev => [...prev, errorResponse]);
      
      toast({
        title: "Connection Error",
        description: "Please check your connection and try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestedQuestionClick = async (question) => {
    if (isLoading) return;
    
    setMessage(question);
    
    // Auto-send the suggested question
    setTimeout(() => {
      handleAutoSend(question);
    }, 100);
  };

  const MessageBubble = ({ conv }) => (
    <div className={`flex gap-3 mb-6 ${conv.isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        conv.isUser ? 'bg-emerald-100' : 'bg-emerald-600'
      }`}>
        {conv.isUser ? (
          <User className="h-4 w-4 text-emerald-600" />
        ) : (
          <Bot className="h-4 w-4 text-white" />
        )}
      </div>
      
      {/* Message */}
      <div className={`max-w-[70%] ${conv.isUser ? 'text-right' : 'text-left'}`}>
        <div className={`rounded-2xl px-4 py-3 ${
          conv.isUser 
            ? 'bg-emerald-600 text-white rounded-br-md' 
            : 'bg-gray-100 text-gray-800 rounded-bl-md'
        }`}>
          {conv.isUser ? (
            <div className="leading-relaxed">
              {conv.message}
            </div>
          ) : (
            <div className="leading-relaxed prose prose-sm max-w-none prose-gray">
              <ReactMarkdown
                components={{
                  // Custom components for better styling and spacing
                  h1: ({children}) => <h1 className="text-lg font-bold mb-3 text-gray-800">{children}</h1>,
                  h2: ({children}) => <h2 className="text-base font-bold mb-3 mt-4 text-gray-800">{children}</h2>,
                  h3: ({children}) => <h3 className="text-sm font-bold mb-2 mt-3 text-gray-800">{children}</h3>,
                  p: ({children}) => <p className="mb-3 text-gray-800 leading-relaxed">{children}</p>,
                  ul: ({children}) => <ul className="mb-3 pl-4 space-y-1">{children}</ul>,
                  ol: ({children}) => <ol className="mb-3 pl-4 space-y-1">{children}</ol>,
                  li: ({children}) => <li className="mb-1 text-gray-800">{children}</li>,
                  strong: ({children}) => <strong className="font-bold text-gray-900">{children}</strong>,
                  em: ({children}) => <em className="italic text-gray-800">{children}</em>,
                  code: ({children}) => <code className="bg-gray-200 px-1 py-0.5 rounded text-sm font-mono text-gray-800">{children}</code>,
                  blockquote: ({children}) => <blockquote className="border-l-4 border-gray-300 pl-3 italic text-gray-700 my-3">{children}</blockquote>
                }}
              >
                {conv.message}
              </ReactMarkdown>
            </div>
          )}
          
          {/* Show sources for AI responses */}
          {!conv.isUser && conv.sources && conv.sources.length > 0 && (
            <div className="mt-4 pt-3 border-t border-gray-200 text-sm">
              <div className="font-semibold text-gray-700 mb-2">Sources:</div>
              <div className="space-y-1">
                {conv.sources.map((source, index) => (
                  <div key={index}>
                    {source.url ? (
                      <a 
                        href={source.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-emerald-600 hover:text-emerald-700 hover:underline flex items-center gap-1"
                      >
                        {source.title}
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    ) : (
                      <a 
                        href={`https://zerobugs.com/search?q=${encodeURIComponent(source.title)}`}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-emerald-600 hover:text-emerald-700 hover:underline flex items-center gap-1"
                      >
                        {source.title}
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="text-xs text-gray-500 mt-1 px-1">
          {new Date(conv.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );

  const suggestedQuestions = [
    "Is ZeroBugs safe for pets and children?",
    "How does ZeroBugs work against bed bugs?",
    "What makes ZeroBugs different from traditional pesticides?",
    "Can ZeroBugs help with ant problems?"
  ];

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white p-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img 
              src="/zerobugs-horizontal-logo.png" 
              alt="ZeroBugs" 
              className="h-8 w-auto cursor-pointer"
            />
            <div>
              <h1 className="text-lg font-semibold text-gray-900">AI Assistant</h1>
              <p className="text-sm text-gray-500">Expert guidance on chemical-free pest control</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1">
        <div className="p-4 max-w-4xl mx-auto">
          {conversations.length === 0 ? (
            <div className="text-center py-12">
              <Link to="/" className="inline-block hover:opacity-80 transition-opacity">
                <img 
                  src="/zerobugs-stacked-logo.png" 
                  alt="ZeroBugs" 
                  className="h-20 w-auto cursor-pointer mx-auto mb-6"
                />
              </Link>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Welcome to ZeroBugs Assistant
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Ask me anything about chemical-free pest control, safety concerns, or ZeroBugs solutions.
              </p>
              
              <div className="grid gap-3 max-w-lg mx-auto">
                <p className="text-sm font-medium text-gray-700 mb-2 text-center">Try asking:</p>
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestedQuestionClick(question)}
                    disabled={isLoading}
                    className="text-left p-4 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all font-medium text-gray-700 hover:text-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {conversations.map((conv) => (
                <MessageBubble key={conv.id} conv={conv} />
              ))}
              {isLoading && (
                <div className="flex gap-3 mb-6">
                  <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                      <span className="text-sm text-gray-500">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white p-4">
        <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto">
          <div className="flex gap-3">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about pest control, safety, or ZeroBugs products..."
              className="flex-1 border-gray-300 focus:border-emerald-500 focus:ring-emerald-500"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              disabled={!message.trim() || isLoading}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </form>
        
        {/* Footer Branding */}
        <div className="text-right mt-2">
          <p className="text-xs text-gray-500">Powered by ElevAIte</p>
        </div>
      </div>
    </div>
  );
};

export default SimpleChatInterface;