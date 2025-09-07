import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Bot, User } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { mockConversations, mockKnowledgeBase } from './mockData';
import { useToast } from '../../hooks/use-toast';

const SimpleChatInterface = () => {
  const [message, setMessage] = useState('');
  const [conversations, setConversations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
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
      timestamp: new Date().toISOString(),
      isUser: true
    };

    setConversations(prev => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);

    // Mock AI response - will be replaced with actual API call
    setTimeout(() => {
      const responses = [
        "Thank you for your question about pest control. Based on our research:\n\n**ZeroBugs' Approach:**\nOur Four Pillars method provides safe, effective solutions:\n• Detoxification - Breaks down biofilms\n• Decontamination - Removes existing toxins  \n• Disinfection - Eliminates harmful microorganisms\n• Dehydration - Our 'Dry to Die' method\n\n**Safety First:**\nZeroBugs products are EPA 25(b) exempt and GRAS-certified, meaning they're safe for families and pets.\n\nWhat specific pest are you dealing with?",
        
        "I understand your concern about safe pest control. Here's what our research shows:\n\n**Traditional Pesticide Risks:**\nConventional pesticides can persist in homes for months, with 89.6% remaining active after 122 days (Source: *Pesticide Persistence Study*).\n\n**ZeroBugs Difference:**\nOur toxin-free approach eliminates pests through dehydration, not poisoning. This protects your family while being highly effective.\n\nWould you like to know more about our specific solutions?",

        "Great question! Here's what makes ZeroBugs different:\n\n**The Problem with Traditional Methods:**\nMost pesticides contain toxic chemicals that linger in your home and can harm your family's health (Source: *Children's Health and Pesticide Exposure*).\n\n**Our Solution:**\nZeroBugs uses natural dehydration to eliminate pests safely. No toxins, no lingering chemicals, just effective pest control.\n\n**Why It Works:**\nOur method targets pests' biology without poisoning your environment.\n\nWhat other questions do you have about our approach?"
      ];

      const aiResponse = {
        id: Date.now() + 1,
        message: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toISOString(),
        isUser: false
      };

      setConversations(prev => [...prev, aiResponse]);
      setIsLoading(false);
      
      toast({
        title: "Response generated",
        description: "Powered by ElevAIte | elevAIte.us",
      });
    }, 1500);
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
          <div className="whitespace-pre-line leading-relaxed">
            {conv.message}
          </div>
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
          <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">ZeroBugs Assistant</h1>
            <p className="text-sm text-gray-500">Expert guidance on chemical-free pest control</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1">
        <div className="p-4 max-w-4xl mx-auto">
          {conversations.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-8 w-8 text-emerald-600" />
              </div>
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
                    onClick={() => setMessage(question)}
                    className="text-left p-4 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all font-medium text-gray-700 hover:text-emerald-700"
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
      </div>
    </div>
  );
};

export default SimpleChatInterface;