import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, Bot, Headphones } from 'lucide-react';

function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi there! How can I help you with your research today?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Check if current page is a researcher persona page
  const isResearcherPage = () => {
    return window.location.pathname.includes('researcher');
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') return;
    
    // Add user message
    const userMessage = { id: messages.length + 1, text: inputValue, isBot: false };
    setMessages([...messages, userMessage]);
    setInputValue('');
    
    // Show typing indicator
    setIsTyping(true);
    
    // Simulate bot response after a delay
    setTimeout(() => {
      const botResponses = [
        "I can help you find the right lab for your research needs.",
        "Would you like me to connect you with experts in this field?",
        "I've found several research papers that might be relevant to your query.",
        "Based on your question, I recommend exploring our network of specialized labs.",
        "Let me analyze your request and find the best resources for you."
      ];
      
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      const botMessage = { id: messages.length + 2, text: randomResponse, isBot: true };
      
      setIsTyping(false);
      setMessages(prevMessages => [...prevMessages, botMessage]);
    }, 1500);
  };

  return (
    <div className="fixed z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white dark:bg-slate-800/95 rounded-2xl shadow-glass-strong dark:shadow-glass-dark border border-white/20 dark:border-indigo-900/30 overflow-hidden backdrop-blur-md animate-fadeIn">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white p-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-medium">Research Assistant</h3>
                <p className="text-xs text-white/80">Online</p>
              </div>
            </div>
            <button 
              onClick={toggleChat}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
          
          {/* Chat Messages */}
          <div className="h-80 overflow-y-auto p-4 bg-slate-50/80 dark:bg-slate-900/80">
            <div className="space-y-4">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div 
                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                      message.isBot 
                        ? 'bg-white dark:bg-slate-800 shadow-sm border border-slate-200/50 dark:border-slate-700/50 rounded-tl-none' 
                        : 'bg-blue-600 text-white rounded-tr-none'
                    }`}
                  >
                    {message.isBot && (
                      <div className="flex items-center space-x-1 mb-1">
                        <Sparkles className="w-3 h-3 text-blue-500 dark:text-blue-400" />
                        <span className="text-xs font-medium text-blue-600 dark:text-blue-400">AI Assistant</span>
                      </div>
                    )}
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 rounded-2xl px-4 py-3 shadow-sm border border-slate-200/50 dark:border-slate-700/50 rounded-tl-none max-w-[80%]">
                    <div className="flex items-center space-x-1 mb-1">
                      <Sparkles className="w-3 h-3 text-blue-500 dark:text-blue-400" />
                      <span className="text-xs font-medium text-blue-600 dark:text-blue-400">AI Assistant</span>
                    </div>
                    <div className="flex space-x-1 items-center h-4 pl-1">
                      <div className="h-2 w-12 bg-blue-200/50 dark:bg-blue-700/30 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Chat Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90">
            <div className="relative">
              <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Type your message..."
                className="w-full px-4 py-2 pr-10 bg-slate-100/80 dark:bg-slate-700/80 rounded-full text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
              <button 
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300"
              >
                <Send className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          </form>
        </div>
      )}
      
      {/* Chat Button - Always at bottom right */}
      <div className="fixed bottom-6 right-6">
        {/* Pulse animation background - only when chat is closed */}
        {!isOpen && (
          <div className="absolute inset-0 w-14 h-14 bg-blue-500/30 rounded-full animate-ping"></div>
        )}
        
        <button
          onClick={toggleChat}
          className="w-14 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-105 relative z-10"
        >
          {!isOpen && (
            <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></div>
          )}
          {isResearcherPage() ? (
            <Headphones className="w-6 h-6 text-white" />
          ) : (
            <Bot className="w-6 h-6 text-white" />
          )}
        </button>
      </div>
    </div>
  );
}

export default FloatingChatbot;
