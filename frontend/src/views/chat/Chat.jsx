import React, { useState } from 'react';
import { Send, Paperclip, MoreVertical, Search, Phone, Video } from 'lucide-react';

function Chat() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'System',
      content: 'Welcome to the Resident Management Chat System',
      timestamp: '14:30',
      isSystem: true
    },
    {
      id: 2,
      sender: 'Oussama AIT MOHAMED',
      content: 'Hello, I need assistance with the property maintenance request.',
      timestamp: '14:35',
      isOwn: false
    },
    {
      id: 3,
      sender: 'You',
      content: 'Hi Oussama! I\'ll help you with your maintenance request. Could you please provide more details about the issue?',
      timestamp: '14:36',
      isOwn: true
    },
    {
      id: 4,
      sender: 'Oussama AIT MOHAMED',
      content: 'The heating system in apartment 12B is not working properly. It\'s been like this since yesterday.',
      timestamp: '14:40',
      isOwn: false
    }
  ]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        sender: 'You',
        content: message,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }),
        isOwn: true
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 rounded-xl overflow-hidden">
      {/* Chat Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm rounded-t-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              OA
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Oussama AIT MOHAMED</h2>
              <p className="text-sm text-green-500">Online</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
              <Video className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'} ${
              msg.isSystem ? 'justify-center' : ''
            }`}
          >
            {msg.isSystem ? (
              <div className="bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full">
                {msg.content}
              </div>
            ) : (
              <div
                className={`max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl ${
                  msg.isOwn
                    ? 'bg-blue-600 text-white rounded-l-lg rounded-tr-lg'
                    : 'bg-white text-gray-900 border border-gray-200 rounded-r-lg rounded-tl-lg'
                } px-4 py-2 shadow-sm`}
              >
                {!msg.isOwn && (
                  <p className="text-xs font-medium mb-1 text-blue-600">
                    {msg.sender}
                  </p>
                )}
                <p className="text-sm leading-relaxed">{msg.content}</p>
                <p
                  className={`text-xs mt-1 ${
                    msg.isOwn ? 'text-blue-100' : 'text-gray-500'
                  }`}
                >
                  {msg.timestamp}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 p-4 rounded-b-xl">
        <div className="flex items-end space-x-3">
          <div className="flex-1">
            <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
              <button
                type="button"
                className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <Paperclip className="w-5 h-5" />
              </button>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-transparent border-none outline-none resize-none py-2 px-1 text-sm max-h-20 min-h-[2.5rem]"
                rows="1"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e);
                  }
                }}
              />
            </div>
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className={`p-2 rounded-lg transition-colors ${
              message.trim()
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile-friendly additional spacing */}
        <div className="h-2 sm:h-0"></div>
      </div>
    </div>
  );
}

export default Chat;
