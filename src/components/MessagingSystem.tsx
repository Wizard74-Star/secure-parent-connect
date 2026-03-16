import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Send, Search, CheckCircle, ArrowLeft, Shield, Info } from 'lucide-react';

export default function MessagingSystem() {
  const {
    messages, sendMessage, markMessageRead, selectedConversation, setSelectedConversation,
    parents, currentUser
  } = useApp();
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Group messages by conversation partner
  const conversations = React.useMemo(() => {
    const convMap = new Map<string, { partner: typeof parents[0]; lastMessage: typeof messages[0]; unread: number }>();
    
    messages.forEach(msg => {
      const partnerId = msg.sender_id === 'current' ? msg.receiver_id : msg.sender_id;
      const partner = parents.find(p => p.id === partnerId);
      if (!partner) return;

      if (!convMap.has(partnerId)) {
        convMap.set(partnerId, { partner, lastMessage: msg, unread: 0 });
      }
      if (!msg.is_read && msg.sender_id !== 'current') {
        const conv = convMap.get(partnerId)!;
        conv.unread++;
      }
    });

    return Array.from(convMap.values()).sort((a, b) =>
      new Date(b.lastMessage.created_at).getTime() - new Date(a.lastMessage.created_at).getTime()
    );
  }, [messages, parents]);

  const filteredConversations = conversations.filter(c =>
    c.partner.full_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeConversation = conversations.find(c => c.partner.id === selectedConversation);
  const conversationMessages = messages
    .filter(m =>
      (m.sender_id === selectedConversation && m.receiver_id === 'current') ||
      (m.sender_id === 'current' && m.receiver_id === selectedConversation) ||
      (m.sender_id === selectedConversation)
    )
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationMessages.length]);

  useEffect(() => {
    if (selectedConversation) {
      conversationMessages.forEach(m => {
        if (!m.is_read && m.sender_id !== 'current') {
          markMessageRead(m.id);
        }
      });
    }
  }, [selectedConversation, conversationMessages, markMessageRead]);

  const handleSend = () => {
    if (!newMessage.trim() || !selectedConversation) return;
    sendMessage(selectedConversation, newMessage);
    setNewMessage('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (dateStr: string) => {
    const d = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
    if (diffDays === 0) return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return d.toLocaleDateString('en-US', { weekday: 'short' });
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 font-[Poppins]">Messages</h1>
        <p className="text-gray-500 mt-1">Connect with verified parents in your community</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden" style={{ height: '70vh' }}>
        <div className="flex h-full">
          {/* Conversation List */}
          <div className={`w-full sm:w-80 lg:w-96 border-r border-gray-100 flex flex-col ${selectedConversation ? 'hidden sm:flex' : 'flex'}`}>
            <div className="p-4 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search conversations..."
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filteredConversations.length === 0 ? (
                <div className="p-8 text-center text-gray-400">
                  <p className="text-sm">No conversations yet</p>
                </div>
              ) : (
                filteredConversations.map(conv => (
                  <button
                    key={conv.partner.id}
                    onClick={() => setSelectedConversation(conv.partner.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left ${
                      selectedConversation === conv.partner.id ? 'bg-blue-50 border-r-2 border-blue-600' : ''
                    }`}
                  >
                    <div className="relative flex-shrink-0">
                      <img src={conv.partner.avatar_url} alt="" className="w-12 h-12 rounded-full object-cover" />
                      {conv.partner.is_verified && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                          <CheckCircle className="w-2.5 h-2.5 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-900 text-sm truncate">{conv.partner.full_name}</span>
                        <span className="text-xs text-gray-400 flex-shrink-0">{formatTime(conv.lastMessage.created_at)}</span>
                      </div>
                      <p className="text-sm text-gray-500 truncate">{conv.lastMessage.content}</p>
                    </div>
                    {conv.unread > 0 && (
                      <span className="w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center font-bold flex-shrink-0">
                        {conv.unread}
                      </span>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Chat Area */}
          <div className={`flex-1 flex flex-col ${!selectedConversation ? 'hidden sm:flex' : 'flex'}`}>
            {selectedConversation && activeConversation ? (
              <>
                {/* Chat Header */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
                  <button
                    onClick={() => setSelectedConversation(null)}
                    className="sm:hidden p-1 hover:bg-gray-100 rounded-lg"
                  >
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                  </button>
                  <img src={activeConversation.partner.avatar_url} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-gray-900">{activeConversation.partner.full_name}</span>
                      {activeConversation.partner.is_verified && <CheckCircle className="w-4 h-4 text-blue-500 fill-blue-100" />}
                    </div>
                    <span className="text-xs text-gray-500">{activeConversation.partner.neighborhood}</span>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg">
                    <Info className="w-5 h-5" />
                  </button>
                </div>

                {/* Safety Notice */}
                <div className="px-4 py-2 bg-blue-50 border-b border-blue-100 flex items-center gap-2 text-xs text-blue-700">
                  <Shield className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Messages are monitored for safety. Never share personal financial information.</span>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {conversationMessages.map(msg => {
                    const isMe = msg.sender_id === 'current' || msg.sender_id === currentUser?.id;
                    return (
                      <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
                          isMe
                            ? 'bg-blue-600 text-white rounded-br-md'
                            : 'bg-gray-100 text-gray-800 rounded-bl-md'
                        }`}>
                          <p className="text-sm leading-relaxed">{msg.content}</p>
                          <p className={`text-xs mt-1 ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>
                            {formatTime(msg.created_at)}
                            {isMe && msg.is_read && ' · Read'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-100">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={e => setNewMessage(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    />
                    <button
                      onClick={handleSend}
                      disabled={!newMessage.trim()}
                      className="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-center p-8">
                <div>
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Your Messages</h3>
                  <p className="text-gray-500 text-sm max-w-xs mx-auto">
                    Select a conversation to start chatting with verified parents in your community
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
