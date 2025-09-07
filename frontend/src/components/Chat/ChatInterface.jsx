import React, { useState, useRef, useEffect } from 'react';
import { Send, BookOpen, ExternalLink, MessageSquare, Plus, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { Card, CardContent } from '../ui/card';
import { mockConversations, mockChatSessions, mockKnowledgeBase } from './mockData';
import { useToast } from '../../hooks/use-toast';

const ChatInterface = ({ isWidget = false, onClose = null }) => {
  const [message, setMessage] = useState('');
  const [conversations, setConversations] = useState(mockConversations);
  const [sessions, setSessions] = useState(mockChatSessions);
  const [currentSessionId, setCurrentSessionId] = useState('session-1');
  const [isLoading, setIsLoading] = useState(false);
  const [showSidebar, setShowSidebar] = useState(!isWidget);
  const messagesEndRef = useRef(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversations]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      message: message.trim(),
      response: null,
      timestamp: new Date().toISOString(),
      isUser: true
    };

    setConversations(prev => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);

    // Mock AI response - will be replaced with actual API call
    setTimeout(() => {
      const responses = [
        "Thank you for your question about pest control. According to the ZeroBugs Knowledge Base, our Four Pillars approach provides safe, effective solutions. Let me share some key information:\n\n**Safety First:**\nZeroBugs products are EPA 25(b) exempt and GRAS-certified, meaning they're recognized as safe for families and pets.\n\n**How It Works:**\n• Detoxification - Breaks down biofilms\n• Decontamination - Removes existing toxins  \n• Disinfection - Eliminates harmful microorganisms\n• Dehydration - Our 'Dry to Die' method\n\nWould you like specific guidance for your pest concern?",
        
        "I understand your concern about safe pest control. Based on scientific research in our knowledge base:\n\n**Traditional Pesticide Risks:**\nAccording to EPA studies, conventional pesticides can persist in homes for months, with 89.6% remaining active after 122 days.\n\n**ZeroBugs Difference:**\nOur toxin-free approach eliminates pests through dehydration, not poisoning. This protects your family while being highly effective.\n\n**Next Steps:**\nI can provide specific guidance based on your pest type. What specific pests are you dealing with?\n\n[View our reference library](https://zerobugs.com/blogs/reference-library)"
      ];

      const aiResponse = {
        id: Date.now() + 1,
        message: userMessage.message,
        response: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toISOString(),
        isUser: false
      };

      setConversations(prev => [...prev, aiResponse]);
      setIsLoading(false);
      
      toast({
        title: "Response Generated",
        description: "Based on ZeroBugs knowledge base and scientific research.",
      });
    }, 1500);
  };

  const startNewSession = () => {
    const newSession = {
      id: `session-${Date.now()}`,
      title: 'New Conversation',
      lastMessage: 'Started new chat',
      timestamp: new Date().toISOString(),
      messageCount: 0
    };
    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
    setConversations([]);
  };

  const MessageCard = ({ conv, isUser }) => (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <Card className={`max-w-[85%] ${isUser ? 'bg-emerald-100 border-emerald-200' : 'bg-white border-emerald-100'}`}>
        <CardContent className="p-4">
          {isUser ? (
            <p className="text-emerald-900">{conv.message}</p>
          ) : (
            <div className="space-y-3">
              <div className="text-emerald-800 whitespace-pre-line leading-relaxed">
                {conv.response}
              </div>
              <div className="flex items-center gap-2 text-xs text-emerald-600">
                <BookOpen className="h-3 w-3" />
                <span>Based on ZeroBugs Knowledge Base</span>
              </div>
            </div>
          )}
          <div className="text-xs text-emerald-500 mt-2">
            {new Date(conv.timestamp).toLocaleTimeString()}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className={`flex h-full ${isWidget ? 'h-[600px]' : 'h-screen'} bg-gradient-to-br from-emerald-50 to-green-50`}>
      {/* Sidebar */}
      {showSidebar && (
        <div className="w-80 bg-white border-r border-emerald-100 flex flex-col">
          <div className="p-4 border-b border-emerald-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-emerald-800">ZeroBugs Assistant</h2>
              {isWidget && onClose && (
                <Button onClick={onClose} variant="ghost" size="sm">×</Button>
              )}
            </div>
            <Button onClick={startNewSession} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              New Conversation
            </Button>
          </div>
          
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-2">
              {sessions.map((session) => (
                <Card 
                  key={session.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    currentSessionId === session.id ? 'bg-emerald-50 border-emerald-200' : 'hover:bg-emerald-25'
                  }`}
                  onClick={() => setCurrentSessionId(session.id)}
                >
                  <CardContent className="p-3">
                    <h3 className="font-medium text-emerald-800 text-sm truncate">{session.title}</h3>
                    <p className="text-xs text-emerald-600 truncate mt-1">{session.lastMessage}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-emerald-500 flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {new Date(session.timestamp).toLocaleDateString()}
                      </span>
                      <span className="text-xs text-emerald-500">{session.messageCount} msgs</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-emerald-100 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {!showSidebar && (
                <Button 
                  onClick={() => setShowSidebar(true)} 
                  variant="ghost" 
                  size="sm"
                  className="text-emerald-600"
                >
                  <MessageSquare className="h-4 w-4" />
                </Button>
              )}
              <div>
                <h1 className="text-xl font-semibold text-emerald-800">ZeroBugs Expert Assistant</h1>
                <p className="text-sm text-emerald-600">Chemical-free pest control guidance</p>
              </div>
            </div>
            <a 
              href="https://zerobugs.com/blogs/reference-library" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-emerald-600 hover:text-emerald-700 text-sm"
            >
              <BookOpen className="h-4 w-4" />
              <span>Reference Library</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4 bg-gradient-to-b from-emerald-25 to-transparent">
          <div className="max-w-4xl mx-auto">
            {conversations.length === 0 ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                  <MessageSquare className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-emerald-800 mb-2">
                  Welcome to ZeroBugs Assistant
                </h3>
                <p className="text-emerald-600 mb-6 max-w-md mx-auto">
                  Ask me anything about chemical-free pest control, product safety, or pest prevention methods.
                </p>
                <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                  {mockKnowledgeBase.faqs.slice(0, 3).map((faq) => (
                    <Card key={faq.id} className="cursor-pointer hover:shadow-md transition-shadow border-emerald-100">
                      <CardContent className="p-4">
                        <p className="text-sm text-emerald-700 font-medium">{faq.question}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {conversations.map((conv) => (
                  <MessageCard key={conv.id} conv={conv} isUser={conv.isUser} />
                ))}
                {isLoading && (
                  <div className="flex justify-start mb-4">
                    <Card className="bg-white border-emerald-100">
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-2">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-emerald-600"></div>
                          <span className="text-emerald-600">Consulting knowledge base...</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="bg-white border-t border-emerald-100 p-4">
          <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto">
            <div className="flex space-x-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about pest control, safety, or ZeroBugs products..."
                className="flex-1 border-emerald-200 focus:border-emerald-400 focus:ring-emerald-400"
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
    </div>
  );
};

export default ChatInterface;