'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  Send,
  Smile,
  Image as ImageIcon,
  X,
  Reply,
  MoreHorizontal,
  User,
} from 'lucide-react';
import { platformUsers, currentUser } from '@/lib/music-data';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';

// Emoji picker data
const emojis = ['😀', '😂', '😍', '🥰', '😎', '🤔', '👍', '👎', '❤️', '🔥', '🎵', '🎶', '👏', '🙌', '💯', '✨', '🌟', '💪', '🤝', '👋'];

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userImage: string;
  text: string;
  time: string;
  isMe: boolean;
  replyTo?: {
    userName: string;
    text: string;
  };
}

export default function ChatPanel() {
  const { chatPanelOpen, closeChatPanel } = useMusicPlayer();
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      userId: 'user-2',
      userName: 'Luna Wave',
      userImage: 'https://picsum.photos/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      text: 'Salamlar! Näsilsiniz?',
      time: '10:30',
      isMe: false,
    },
    {
      id: '2',
      userId: 'user-1',
      userName: currentUser.name,
      userImage: currentUser.imageUrl,
      text: 'Sagbol, gowy! Siz nähili?',
      time: '10:31',
      isMe: true,
    },
    {
      id: '3',
      userId: 'user-3',
      userName: 'Neon Dreams',
      userImage: 'https://picsum.photos/photo-1598387993441-a364f854c3e1?w=300&h=300&fit=crop',
      text: 'Ähliňiz gowy bolsun! 🎵',
      time: '10:32',
      isMe: false,
    },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [replyingTo, setReplyingTo] = useState<ChatMessage | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const onlineUsers = platformUsers.filter(u => u.status === 'online' || u.status === 'away');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() || imagePreview) {
      const message: ChatMessage = {
        id: Date.now().toString(),
        userId: currentUser.id,
        userName: currentUser.name,
        userImage: currentUser.imageUrl,
        text: newMessage,
        time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        isMe: true,
        replyTo: replyingTo ? {
          userName: replyingTo.userName,
          text: replyingTo.text,
        } : undefined,
      };
      setMessages([...messages, message]);
      setNewMessage('');
      setReplyingTo(null);
      setImagePreview(null);
    }
  };

  const handleEmojiClick = (emoji: string) => {
    setNewMessage(newMessage + emoji);
    setShowEmojiPicker(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      {/* Desktop - Always visible on xl screens */}
      <div className="hidden xl:flex flex-col h-full bg-[#181818] border-l border-[#282828] w-72 2xl:w-80">
        {/* Header */}
        <div className="flex-shrink-0 p-4 border-b border-[#282828]">
          <div className="flex items-center justify-between">
            <h2 className="text-white font-bold text-lg">Online Sohbet</h2>
            <div className="flex items-center gap-1 text-[#1DB954] text-sm">
              <span className="w-2 h-2 bg-[#1DB954] rounded-full animate-pulse" />
              <span>{onlineUsers.length} online</span>
            </div>
          </div>
        </div>

        {/* Online Users */}
        <div className="flex-shrink-0 p-3 border-b border-[#282828]">
          <div className="flex gap-2 flex-wrap">
            {onlineUsers.slice(0, 6).map((user) => (
              <div key={user.id} className="relative flex-shrink-0 cursor-pointer group">
                <img
                  src={user.imageUrl}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-[#1DB954]"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#1DB954] rounded-full border-2 border-[#181818]" />
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#282828] px-2 py-1 rounded text-xs text-white whitespace-nowrap z-10">
                  {user.name}
                </div>
              </div>
            ))}
            {onlineUsers.length > 6 && (
              <div className="w-10 h-10 rounded-full bg-[#282828] flex items-center justify-center text-[#b3b3b3] text-xs font-semibold flex-shrink-0">
                +{onlineUsers.length - 6}
              </div>
            )}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-0">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}
              >
                {!msg.isMe && (
                  <div className="flex items-center gap-2 mb-1">
                    <img
                      src={msg.userImage}
                      alt={msg.userName}
                      className="w-5 h-5 rounded-full object-cover"
                    />
                    <span className="text-xs text-[#b3b3b3]">{msg.userName}</span>
                  </div>
                )}
                
                {/* Reply indicator */}
                {msg.replyTo && (
                  <div className="mb-1 px-2 py-1 bg-[#282828] rounded text-[10px] text-[#b3b3b3] flex items-center gap-1">
                    <Reply className="w-3 h-3" />
                    <span className="font-semibold">{msg.replyTo.userName}:</span>
                    <span className="truncate max-w-[120px]">{msg.replyTo.text}</span>
                  </div>
                )}
                
                <div className="flex items-end gap-1 group">
                  <div
                    className={`max-w-[200px] px-3 py-2 rounded-2xl text-sm ${
                      msg.isMe
                        ? 'bg-[#1DB954] text-black rounded-br-sm'
                        : 'bg-[#282828] text-white rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <button
                    onClick={() => setReplyingTo(msg)}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[#282828] rounded transition-opacity"
                  >
                    <Reply className="w-3 h-3 text-[#b3b3b3]" />
                  </button>
                </div>
                <span className="text-[10px] text-[#b3b3b3] mt-1">{msg.time}</span>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Image Preview */}
        {imagePreview && (
          <div className="flex-shrink-0 p-2 border-t border-[#282828]">
            <div className="relative inline-block">
              <img src={imagePreview} alt="Preview" className="h-16 rounded-lg object-cover" />
              <button
                onClick={() => setImagePreview(null)}
                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
              >
                <X className="w-3 h-3 text-white" />
              </button>
            </div>
          </div>
        )}

        {/* Reply Preview */}
        {replyingTo && (
          <div className="flex-shrink-0 p-2 border-t border-[#282828] bg-[#1a1a1a]">
            <div className="flex items-center justify-between bg-[#282828] px-3 py-2 rounded-lg">
              <div className="flex items-center gap-2 text-xs text-[#b3b3b3]">
                <Reply className="w-3 h-3" />
                <span>Jogap: {replyingTo.userName}</span>
              </div>
              <button onClick={() => setReplyingTo(null)}>
                <X className="w-4 h-4 text-[#b3b3b3] hover:text-white" />
              </button>
            </div>
          </div>
        )}

        {/* Emoji Picker */}
        {showEmojiPicker && (
          <div className="flex-shrink-0 p-2 border-t border-[#282828] bg-[#1a1a1a]">
            <div className="grid grid-cols-10 gap-1">
              {emojis.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => handleEmojiClick(emoji)}
                  className="w-7 h-7 flex items-center justify-center hover:bg-[#282828] rounded text-lg"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="flex-shrink-0 p-3 border-t border-[#282828] bg-[#181818]">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-2 hover:bg-[#282828] rounded-full transition-colors"
            >
              <Smile className="w-5 h-5 text-[#b3b3b3] hover:text-white" />
            </button>
            <label className="p-2 hover:bg-[#282828] rounded-full transition-colors cursor-pointer">
              <ImageIcon className="w-5 h-5 text-[#b3b3b3] hover:text-white" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Mesaj ýaz..."
              className="flex-1 bg-[#282828] text-white text-sm px-4 py-2 rounded-full border border-[#3e3e3e] focus:border-[#1DB954] focus:outline-none"
            />
            <button
              onClick={handleSendMessage}
              disabled={!newMessage.trim() && !imagePreview}
              className="w-9 h-9 bg-[#1DB954] rounded-full flex items-center justify-center hover:bg-[#1ed760] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4 text-black" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet - Sliding Panel from Right */}
      <AnimatePresence>
        {chatPanelOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeChatPanel}
              className="fixed inset-0 bg-black/80 z-40 xl:hidden"
            />
            
            {/* Sliding Chat Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-[320px] sm:w-[360px] bg-[#181818] z-50 xl:hidden flex flex-col border-l border-[#282828]"
            >
              {/* Header */}
              <div className="flex-shrink-0 p-4 border-b border-[#282828]">
                <div className="flex items-center justify-between">
                  <h2 className="text-white font-bold text-lg">Online Sohbet</h2>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-[#1DB954] text-sm">
                      <span className="w-2 h-2 bg-[#1DB954] rounded-full animate-pulse" />
                      <span>{onlineUsers.length} online</span>
                    </div>
                    <button
                      onClick={closeChatPanel}
                      className="p-1.5 hover:bg-[#282828] rounded-full transition-colors"
                    >
                      <X className="w-5 h-5 text-[#b3b3b3]" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Online Users */}
              <div className="flex-shrink-0 p-3 border-b border-[#282828]">
                <div className="flex gap-2 flex-wrap">
                  {onlineUsers.slice(0, 6).map((user) => (
                    <div key={user.id} className="relative flex-shrink-0 cursor-pointer group">
                      <img
                        src={user.imageUrl}
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-[#1DB954]"
                      />
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#1DB954] rounded-full border-2 border-[#181818]" />
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#282828] px-2 py-1 rounded text-xs text-white whitespace-nowrap z-10">
                        {user.name}
                      </div>
                    </div>
                  ))}
                  {onlineUsers.length > 6 && (
                    <div className="w-10 h-10 rounded-full bg-[#282828] flex items-center justify-center text-[#b3b3b3] text-xs font-semibold flex-shrink-0">
                      +{onlineUsers.length - 6}
                    </div>
                  )}
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-0">
                <AnimatePresence>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}
                    >
                      {!msg.isMe && (
                        <div className="flex items-center gap-2 mb-1">
                          <img
                            src={msg.userImage}
                            alt={msg.userName}
                            className="w-5 h-5 rounded-full object-cover"
                          />
                          <span className="text-xs text-[#b3b3b3]">{msg.userName}</span>
                        </div>
                      )}
                      
                      {/* Reply indicator */}
                      {msg.replyTo && (
                        <div className="mb-1 px-2 py-1 bg-[#282828] rounded text-[10px] text-[#b3b3b3] flex items-center gap-1">
                          <Reply className="w-3 h-3" />
                          <span className="font-semibold">{msg.replyTo.userName}:</span>
                          <span className="truncate max-w-[120px]">{msg.replyTo.text}</span>
                        </div>
                      )}
                      
                      <div className="flex items-end gap-1 group">
                        <div
                          className={`max-w-[200px] px-3 py-2 rounded-2xl text-sm ${
                            msg.isMe
                              ? 'bg-[#1DB954] text-black rounded-br-sm'
                              : 'bg-[#282828] text-white rounded-bl-sm'
                          }`}
                        >
                          {msg.text}
                        </div>
                        <button
                          onClick={() => setReplyingTo(msg)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[#282828] rounded transition-opacity"
                        >
                          <Reply className="w-3 h-3 text-[#b3b3b3]" />
                        </button>
                      </div>
                      <span className="text-[10px] text-[#b3b3b3] mt-1">{msg.time}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>

              {/* Image Preview */}
              {imagePreview && (
                <div className="flex-shrink-0 p-2 border-t border-[#282828]">
                  <div className="relative inline-block">
                    <img src={imagePreview} alt="Preview" className="h-16 rounded-lg object-cover" />
                    <button
                      onClick={() => setImagePreview(null)}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                  </div>
                </div>
              )}

              {/* Reply Preview */}
              {replyingTo && (
                <div className="flex-shrink-0 p-2 border-t border-[#282828] bg-[#1a1a1a]">
                  <div className="flex items-center justify-between bg-[#282828] px-3 py-2 rounded-lg">
                    <div className="flex items-center gap-2 text-xs text-[#b3b3b3]">
                      <Reply className="w-3 h-3" />
                      <span>Jogap: {replyingTo.userName}</span>
                    </div>
                    <button onClick={() => setReplyingTo(null)}>
                      <X className="w-4 h-4 text-[#b3b3b3] hover:text-white" />
                    </button>
                  </div>
                </div>
              )}

              {/* Emoji Picker */}
              {showEmojiPicker && (
                <div className="flex-shrink-0 p-2 border-t border-[#282828] bg-[#1a1a1a]">
                  <div className="grid grid-cols-10 gap-1">
                    {emojis.map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => handleEmojiClick(emoji)}
                        className="w-7 h-7 flex items-center justify-center hover:bg-[#282828] rounded text-lg"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="flex-shrink-0 p-3 border-t border-[#282828] bg-[#181818]">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    className="p-2 hover:bg-[#282828] rounded-full transition-colors"
                  >
                    <Smile className="w-5 h-5 text-[#b3b3b3] hover:text-white" />
                  </button>
                  <label className="p-2 hover:bg-[#282828] rounded-full transition-colors cursor-pointer">
                    <ImageIcon className="w-5 h-5 text-[#b3b3b3] hover:text-white" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Mesaj ýaz..."
                    className="flex-1 bg-[#282828] text-white text-sm px-4 py-2 rounded-full border border-[#3e3e3e] focus:border-[#1DB954] focus:outline-none"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim() && !imagePreview}
                    className="w-9 h-9 bg-[#1DB954] rounded-full flex items-center justify-center hover:bg-[#1ed760] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4 text-black" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
