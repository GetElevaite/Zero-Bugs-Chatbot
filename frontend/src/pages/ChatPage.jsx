import React from 'react';
import ChatInterface from '../components/Chat/ChatInterface';

const ChatPage = () => {
  return (
    <div className="h-screen">
      <ChatInterface isWidget={false} />
    </div>
  );
};

export default ChatPage;