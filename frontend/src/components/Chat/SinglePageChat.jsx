import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Bot, User, RotateCcw } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { useToast } from '../../hooks/use-toast';
import ReactMarkdown from 'react-markdown';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SinglePageChat = () => {
  const [message, setMessage] = useState('');
  const [conversations, setConversations] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuestionSet, setCurrentQuestionSet] = useState(0);
  const messagesEndRef = useRef(null);
  const { toast } = useToast();

  // Multiple sets of rotating sample questions
  const questionSets = [
    [
      "Is ZeroBugs safe for pets and children?",
      "How does chemical-free pest control work?",
      "What pests does ZeroBugs eliminate?",
      "Why avoid traditional pesticides?"
    ],
    [
      "How long does ZeroBugs treatment last?",
      "Can ZeroBugs help with ant problems?", 
      "What makes ZeroBugs different from sprays?",
      "Is ZeroBugs effective against bed bugs?"
    ],
    [
      "How quickly does ZeroBugs work?",
      "Can I use ZeroBugs around food areas?",
      "What is the Four Pillars approach?",
      "How does dehydration eliminate pests?"
    ],
    [
      "Are ZeroBugs ingredients natural?",
      "Can pregnant women use ZeroBugs?",
      "How often should I apply ZeroBugs?",
      "Does ZeroBugs leave any residue?"
    ]
  ];

  // Generate session ID on component mount
  useEffect(() => {
    const sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setCurrentSessionId(sessionId);
    
    // Randomly select initial question set
    setCurrentQuestionSet(Math.floor(Math.random() * questionSets.length));
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversations]);

  const rotateQuestions = () => {
    setCurrentQuestionSet((prev) => (prev + 1) % questionSets.length);
  };

  const startNewChat = () => {
    setConversations([]);
    const newSessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setCurrentSessionId(newSessionId);
    setMessage('');
    // Rotate to new questions when starting new chat
    rotateQuestions();
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    await sendMessage(message.trim());
  };

  const handleQuestionClick = async (question) => {
    if (isLoading) return;
    await sendMessage(question);
  };

  const sendMessage = async (messageText) => {
    if (!messageText.trim() || !currentSessionId || isLoading) return;

    const userMessage = {
      id: Date.now(),
      message: messageText,
      timestamp: new Date().toISOString(),
      isUser: true
    };

    setConversations(prev => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);

    try {
      const response = await axios.post(`${API}/chat/message`, {
        message: messageText,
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
                  h1: ({children}) => <h1 className="text-lg font-bold mb-2 text-gray-800">{children}</h1>,
                  h2: ({children}) => <h2 className="text-base font-bold mb-2 text-gray-800">{children}</h2>,
                  h3: ({children}) => <h3 className="text-sm font-bold mb-1 text-gray-800">{children}</h3>,
                  p: ({children}) => <p className="mb-2 text-gray-800">{children}</p>,
                  ul: ({children}) => <ul className="mb-2 pl-4">{children}</ul>,
                  ol: ({children}) => <ol className="mb-2 pl-4">{children}</ol>,
                  li: ({children}) => <li className="mb-1 text-gray-800">{children}</li>,
                  strong: ({children}) => <strong className="font-bold text-gray-900">{children}</strong>,
                  em: ({children}) => <em className="italic text-gray-800">{children}</em>,
                  code: ({children}) => <code className="bg-gray-200 px-1 py-0.5 rounded text-sm font-mono text-gray-800">{children}</code>,
                  blockquote: ({children}) => <blockquote className="border-l-4 border-gray-300 pl-3 italic text-gray-700 my-2">{children}</blockquote>
                }}
              >
                {conv.message}
              </ReactMarkdown>
            </div>
          )}
          
          {/* Show sources for AI responses - NO bullet points, ALL hyperlinked */}
          {!conv.isUser && conv.sources && conv.sources.length > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-200 text-xs">
              <div className="text-gray-500 mb-2">Sources:</div>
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

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/zerobugs-horizontal-logo.png" 
              alt="ZeroBugs" 
              className="h-8 w-auto"
            />
            <div>
              <h1 className="text-lg font-semibold text-gray-900">AI Assistant</h1>
              <p className="text-sm text-gray-500">Expert guidance on chemical-free pest control</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={startNewChat}
              variant="outline"
              size="sm"
              className="text-emerald-600 border-emerald-300 hover:bg-emerald-50"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              New Chat
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <ScrollArea className="flex-1">
            <div className="p-4 max-w-4xl mx-auto">
              {conversations.length === 0 ? (
                <div className="text-center py-12">
                  <div className="flex justify-center mb-6">
                    <img 
                      src="/zerobugs-stacked-logo.png" 
                      alt="ZeroBugs" 
                      className="h-20 w-auto"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Welcome to ZeroBugs Assistant
                  </h3>
                  <p className="text-gray-600 mb-8 max-w-md mx-auto">
                    Ask me anything about chemical-free pest control, safety concerns, or ZeroBugs solutions.
                  </p>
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
          </div>
        </div>

        {/* Sample Questions Sidebar */}
        <div className="w-80 bg-gray-50 border-l border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Try asking:</h3>
              <Button
                onClick={rotateQuestions}
                variant="ghost"
                size="sm"
                className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 p-1"
                title="Rotate questions"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              {questionSets[currentQuestionSet].map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuestionClick(question)}
                  disabled={isLoading}
                  className="w-full text-left p-3 bg-white hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all text-sm text-gray-700 hover:text-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
          
          <div className="p-4 text-center">
            <div className="text-xs text-gray-500 mb-2">Powered by ElevAIte</div>
            <a 
              href="https://elevAIte.us" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-xs text-emerald-600 hover:text-emerald-700"
            >
              elevAIte.us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SinglePageChat;