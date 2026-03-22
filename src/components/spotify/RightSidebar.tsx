'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Smile, 
  Image as ImageIcon, 
  X, 
  Reply,
  ChevronDown,
  ChevronUp,
  MessageCircle
} from 'lucide-react';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { mockOnlineUsers } from '@/lib/music-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

// Emoji picker data
const emojis = ['😀', '😂', '🥰', '😎', '🔥', '💜', '🎵', '🎶', '👏', '🙌', '💪', '❤️', '💯', '🎸', '🎤', '✨'];

export default function RightSidebar() {
  const { 
    chatMessages, 
    chatInput, 
    setChatInput, 
    sendMessage, 
    replyingTo, 
    setReplyingTo,
    currentUser,
    openProfileModal
  } = useMusicPlayer();

  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showOnlineUsers, setShowOnlineUsers] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSendMessage = () => {
    if (chatInput.trim() || selectedImage) {
      sendMessage(chatInput.trim(), selectedImage || undefined);
      setSelectedImage(null);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const addEmoji = (emoji: string) => {
    setChatInput(chatInput + emoji);
    setShowEmojiPicker(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('tr-TM', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <motion.aside
      initial={{ width: 320 }}
      className="bg-[#000000] h-full flex flex-col border-l border-gray-800/50"
    >
      {/* Online Users Section */}
      <div className="border-b border-gray-800/50">
        <button
          onClick={() => setShowOnlineUsers(!showOnlineUsers)}
          className="w-full flex items-center justify-between p-4 hover:bg-gray-800/30 transition-colors"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="font-medium text-white">Online Users</span>
            <span className="text-sm text-gray-400">({mockOnlineUsers.length})</span>
          </div>
          {showOnlineUsers ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
        </button>
        
        <AnimatePresence>
          {showOnlineUsers && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-3 space-y-2">
                {mockOnlineUsers.map((user) => (
                  <div
                    key={user.id}
                    onClick={() => openProfileModal(user as any)}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800/30 cursor-pointer transition-colors"
                  >
                    <div className="relative">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={user.avatar} alt={user.username} />
                        <AvatarFallback>{user.username[0]}</AvatarFallback>
                      </Avatar>
                      <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border border-black" />
                    </div>
                    <span className="text-sm text-gray-300">{user.username}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chat Header */}
      <div className="p-4 border-b border-gray-800/50">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-[#1DB954]" />
          <span className="font-medium text-white">Community Chat</span>
        </div>
      </div>

      {/* Chat Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {chatMessages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-3",
                message.userId === currentUser.id && "flex-row-reverse"
              )}
            >
              <Avatar className="w-8 h-8 flex-shrink-0 cursor-pointer" onClick={() => {
                const user = mockOnlineUsers.find(u => u.id === message.userId);
                if (user) openProfileModal(user as any);
              }}>
                <AvatarImage src={message.avatar} alt={message.username} />
                <AvatarFallback>{message.username[0]}</AvatarFallback>
              </Avatar>
              
              <div className={cn(
                "flex-1 max-w-[80%]",
                message.userId === currentUser.id && "flex flex-col items-end"
              )}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn(
                    "text-sm font-medium",
                    message.userId === currentUser.id ? "text-[#1DB954]" : "text-white"
                  )}>
                    {message.username}
                  </span>
                  <span className="text-xs text-gray-500">{formatTime(message.timestamp)}</span>
                </div>
                
                {message.isReply && message.replyTo && (
                  <div className="bg-gray-800/50 rounded p-2 mb-1 text-xs text-gray-400 border-l-2 border-[#1DB954]">
                    <span className="font-medium">{message.replyTo.username}:</span> {message.replyTo.content}
                  </div>
                )}
                
                <div className={cn(
                  "rounded-lg px-3 py-2",
                  message.userId === currentUser.id 
                    ? "bg-[#1DB954]/20 text-white" 
                    : "bg-gray-800/50 text-gray-200"
                )}>
                  {message.hasImage && message.imageUrl && (
                    <img
                      src={message.imageUrl}
                      alt="Shared image"
                      className="max-w-full rounded mb-2"
                    />
                  )}
                  <p className="text-sm">{message.content}</p>
                </div>

                <button
                  onClick={() => setReplyingTo(message)}
                  className="mt-1 text-xs text-gray-500 hover:text-[#1DB954] transition-colors flex items-center gap-1"
                >
                  <Reply className="w-3 h-3" />
                  Reply
                </button>
              </div>
            </motion.div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Reply Preview */}
      <AnimatePresence>
        {replyingTo && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-800/50 bg-gray-900/50"
          >
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-2 text-sm">
                <Reply className="w-4 h-4 text-[#1DB954]" />
                <span className="text-gray-400">Replying to</span>
                <span className="text-white font-medium">{replyingTo.username}</span>
              </div>
              <button
                onClick={() => setReplyingTo(null)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Preview */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-800/50 bg-gray-900/50 p-3"
          >
            <div className="relative">
              <img
                src={selectedImage}
                alt="Selected"
                className="max-h-32 rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-1 right-1 w-6 h-6 bg-black/70 rounded-full flex items-center justify-center text-white hover:bg-black/90"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Input */}
      <div className="p-4 border-t border-gray-800/50">
        <div className="relative">
          <div className="flex items-center gap-2 bg-gray-800/50 rounded-lg p-2">
            {/* Emoji Button */}
            <div className="relative">
              <button
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="text-gray-400 hover:text-[#1DB954] transition-colors p-1"
              >
                <Smile className="w-5 h-5" />
              </button>
              
              {/* Emoji Picker */}
              <AnimatePresence>
                {showEmojiPicker && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-full left-0 mb-2 bg-gray-900 rounded-lg shadow-xl border border-gray-800 p-3 grid grid-cols-8 gap-1"
                  >
                    {emojis.map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => addEmoji(emoji)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-800 rounded transition-colors text-lg"
                      >
                        {emoji}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Image Upload */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-gray-400 hover:text-[#1DB954] transition-colors p-1"
            >
              <ImageIcon className="w-5 h-5" />
            </button>

            {/* Text Input */}
            <Input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="flex-1 bg-transparent border-none text-white placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0"
            />

            {/* Send Button */}
            <Button
              onClick={handleSendMessage}
              size="icon"
              className="bg-[#1DB954] hover:bg-[#1ed760] text-black"
              disabled={!chatInput.trim() && !selectedImage}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800/50 text-center">
        <p className="text-xs text-gray-500">All rights reserved HALYPAinc</p>
      </div>
    </motion.aside>
  );
}
