
import React, { useState, useRef, useEffect } from 'react';
import type { Group, User, Message, AllGroups } from '../types';
import { BackArrowIcon, SendIcon } from './common/Icons';

interface ChatPageProps {
  group: Group;
  currentUser: User;
  onBack: () => void;
  setAllGroups: React.Dispatch<React.SetStateAction<AllGroups>>;
}

const ChatPage: React.FC<ChatPageProps> = ({ group, currentUser, onBack, setAllGroups }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [group.messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;
    const message: Message = {
      id: Date.now().toString(),
      text: newMessage.trim(),
      sender: 'user', // In a real app, you'd compare currentUser.id with sender's id
      timestamp: new Date().toISOString(),
    };

    setAllGroups(prevAllGroups => {
      const updatedGroup = { ...group, messages: [...group.messages, message] };
      const updatedAllGroups = { ...prevAllGroups, [group.id]: updatedGroup };
      localStorage.setItem('chat-app-all-groups', JSON.stringify(updatedAllGroups));
      return updatedAllGroups;
    });

    setNewMessage('');
  };

  return (
    <div className="bg-slate-800 rounded-xl shadow-2xl w-full h-[90vh] flex flex-col animate-fade-in">
      {/* Header */}
      <div className="flex items-center p-4 border-b border-slate-700">
        <button onClick={onBack} className="mr-4 p-2 rounded-full hover:bg-slate-700 transition-colors">
          <BackArrowIcon />
        </button>
        <div>
            <h2 className="text-xl font-bold text-white">{group.name}</h2>
            <p className="text-sm text-slate-400 font-mono">CODE: {group.id}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4">
          {group.messages.map((msg, index) => (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender !== 'user' && (
                 <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-bold text-white">
                    {group.members.find(m => m !== currentUser.phoneNumber)?.slice(0,1) || 'O'}
                </div>
              )}
              <div
                className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-2xl ${
                  msg.sender === 'user'
                    ? 'bg-primary rounded-br-none text-white'
                    : 'bg-slate-700 rounded-bl-none text-slate-200'
                }`}
              >
                <p>{msg.text}</p>
                 <p className={`text-xs mt-1 ${ msg.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'} text-right`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center bg-slate-700 rounded-full px-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type a message..."
            className="flex-1 bg-transparent p-3 text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={handleSendMessage}
            className="bg-primary w-10 h-10 rounded-full flex items-center justify-center hover:bg-indigo-700 transition-colors"
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
