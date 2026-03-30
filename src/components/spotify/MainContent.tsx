'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Heart, ThumbsUp, ThumbsDown, Download, Clock, MessageCircle, X, Send, User as UserIcon,
  Image, Clapperboard, Youtube, TrainFront, Plane, Smartphone, Wifi, Gem, Gamepad2,
  Crown, Coins, Shirt, Music, Drum, Disc3, Mic2, BookOpen, Video, Sparkles, Star,
  ShoppingCart, Wrench, Check, ExternalLink, Share2, Instagram, Youtube as YoutubeIcon,
  Swords, Trophy, Timer, Vote, Headphones, Camera, Medal, Gift, TrendingUp, Facebook, Puzzle
} from 'lucide-react';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import {
  songs,
  albums,
  artists,
  platformUsers,
  currentUser,
  User,
  Artist,
  serviceItems,
  shopItems,
  downloadCategories,
  formatDuration,
} from '@/lib/music-data';
import Header from './Header';
import PhotoSlider from './PhotoSlider';
import UserProfileModal from './UserProfileModal';
import ArtistProfileModal from './ArtistProfileModal';
import UploadModal from './UploadModal';
import SongDetailModal from './SongDetailModal';
import AlbumDetailModal from './AlbumDetailModal';

// Icon mapping for dynamic icons
const iconMap: Record<string, typeof Music> = {
  Image, Clapperboard, Youtube, TrainFront, Plane, Smartphone, Wifi, Gem, Gamepad2,
  Crown, Coins, Shirt, Music, Drum, Disc3, Mic2, BookOpen, Video
};

// Format number with K/M suffix
function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

// Song List Item Component
function SongListItem({ song, index }: { song: typeof songs[0]; index: number }) {
  const { playSong, toggleLike, likedSongs } = useMusicPlayer();
  const isLiked = likedSongs.has(song.id);
  const [showSongDetail, setShowSongDetail] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.01 }}
        className="group flex items-center gap-2 sm:gap-4 p-2 sm:p-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
        onClick={() => setShowSongDetail(true)}
      >
        <div className="w-6 sm:w-8 text-center flex-shrink-0">
          <span className="text-[#b3b3b3] text-sm group-hover:hidden">{index + 1}</span>
          <Play className="w-4 h-4 text-white hidden group-hover:block mx-auto" fill="white" />
        </div>
        <img src={song.coverUrl} alt={song.title} className="w-10 h-10 sm:w-12 sm:h-12 rounded object-cover flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <h3 className="text-white text-sm sm:text-base font-medium truncate">{song.title}</h3>
          <p className="text-[#b3b3b3] text-xs sm:text-sm truncate">{song.artist}</p>
        </div>
        <div className="hidden md:flex items-center gap-4 text-sm text-[#b3b3b3]">
          <div className="flex items-center gap-1"><ThumbsUp className="w-4 h-4 text-[#1DB954]" /><span>{formatNumber(song.likes)}</span></div>
          <div className="flex items-center gap-1"><ThumbsDown className="w-4 h-4 text-red-500" /><span>{formatNumber(song.dislikes)}</span></div>
          <div className="flex items-center gap-1"><Download className="w-4 h-4 text-blue-400" /><span>{formatNumber(song.downloads)}</span></div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-[#b3b3b3]">
          <Clock className="w-4 h-4" /><span>{formatDuration(song.duration)}</span>
        </div>
        <button onClick={(e) => { e.stopPropagation(); toggleLike(song.id); }} className="p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className={`w-5 h-5 ${isLiked ? 'text-[#1DB954]' : 'text-[#b3b3b3]'}`} fill={isLiked ? '#1DB954' : 'none'} />
        </button>
        <button onClick={(e) => e.stopPropagation()} className="px-4 py-1.5 bg-[#1DB954] text-black text-sm font-semibold rounded-full opacity-0 group-hover:opacity-100 transition-all hover:scale-105">
          Ýükle
        </button>
      </motion.div>

      <AnimatePresence>
        {showSongDetail && (
          <SongDetailModal song={song} onClose={() => setShowSongDetail(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

// User List Section
function UserListSection() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedUserProfile, setSelectedUserProfile] = useState<User | null>(null);
  const [messages, setMessages] = useState<{ id: string; text: string; isMe: boolean; time: string }[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [userRatings, setUserRatings] = useState<Record<string, { rating: number; count: number }>>({});
  const [showRatingModal, setShowRatingModal] = useState<User | null>(null);
  const [selectedRating, setSelectedRating] = useState(0);
  const users = platformUsers.filter(u => u.id !== currentUser.id);

  // Initialize ratings from user data
  useEffect(() => {
    const ratings: Record<string, { rating: number; count: number }> = {};
    users.forEach(user => {
      ratings[user.id] = {
        rating: user.rating || (Math.random() * 2 + 3), // 3-5 range
        count: user.ratingCount || Math.floor(Math.random() * 50) + 1
      };
    });
    setUserRatings(ratings);
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedUser) {
      setMessages([...messages, { id: Date.now().toString(), text: newMessage, isMe: true, time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) }]);
      setNewMessage('');
    }
  };

  const submitRating = (userId: string) => {
    if (selectedRating > 0) {
      const current = userRatings[userId] || { rating: 0, count: 0 };
      const newCount = current.count + 1;
      const newRating = ((current.rating * current.count) + selectedRating) / newCount;
      setUserRatings(prev => ({
        ...prev,
        [userId]: { rating: newRating, count: newCount }
      }));
      setShowRatingModal(null);
      setSelectedRating(0);
    }
  };

  // Get personality type based on rating
  const getPersonalityType = (rating: number) => {
    if (rating >= 4.5) return { label: 'Sosial Örän', color: 'text-[#1DB954]', icon: '🌟' };
    if (rating >= 4.0) return { label: 'Sosial', color: 'text-blue-400', icon: '✨' };
    if (rating >= 3.5) return { label: 'Garaşsyz', color: 'text-yellow-400', icon: '🌓' };
    if (rating >= 3.0) return { label: 'Birneme', color: 'text-orange-400', icon: '🌙' };
    return { label: 'Ýalňyz', color: 'text-red-400', icon: '🌑' };
  };

  // Gender display helper
  const getGenderDisplay = (gender?: string) => {
    if (!gender) return null;
    if (gender === 'male') {
      return { label: 'Erkek', icon: '♂', color: 'text-blue-400 bg-blue-400/20' };
    }
    if (gender === 'female') {
      return { label: 'Aýal', icon: '♀', color: 'text-pink-400 bg-pink-400/20' };
    }
    return null;
  };

  if (selectedUser) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-3 p-3 border-b border-[#282828] bg-[#181818]">
          <button onClick={() => setSelectedUser(null)} className="p-2 hover:bg-[#282828] rounded-full"><X className="w-5 h-5 text-white" /></button>
          <img src={selectedUser.imageUrl} alt={selectedUser.name} className="w-10 h-10 rounded-full object-cover cursor-pointer" onClick={() => setSelectedUserProfile(selectedUser)} />
          <div className="flex-1 cursor-pointer" onClick={() => setSelectedUserProfile(selectedUser)}>
            <h3 className="text-white font-semibold">{selectedUser.name}</h3>
            <span className="text-[#1DB954] text-xs">Online</span>
          </div>
          <button onClick={() => setSelectedUserProfile(selectedUser)} className="p-2 hover:bg-[#282828] rounded-full"><UserIcon className="w-5 h-5 text-white" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-[#b3b3b3]">
              <MessageCircle className="w-12 h-12 mb-2" />
              <p className="text-sm">{selectedUser.name} bilen hemme hatyňyz</p>
            </div>
          ) : messages.map(msg => (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[70%] px-3 py-2 rounded-2xl text-sm ${msg.isMe ? 'bg-[#1DB954] text-black rounded-br-sm' : 'bg-[#282828] text-white rounded-bl-sm'}`}>{msg.text}</div>
              <span className="text-[10px] text-[#b3b3b3] mt-1">{msg.time}</span>
            </motion.div>
          ))}
        </div>
        <div className="flex-shrink-0 p-3 border-t border-[#282828] bg-[#181818]">
          <div className="flex gap-2">
            <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Mesaj ýaz..." className="flex-1 bg-[#3e3e3e] text-white text-sm px-4 py-2.5 rounded-full border border-[#282828] focus:border-[#1DB954] focus:outline-none" />
            <button onClick={handleSendMessage} className="w-10 h-10 bg-[#1DB954] rounded-full flex items-center justify-center"><Send className="w-5 h-5 text-black" /></button>
          </div>
        </div>
        <AnimatePresence>{selectedUserProfile && <UserProfileModal user={selectedUserProfile} onClose={() => setSelectedUserProfile(null)} />}</AnimatePresence>
      </div>
    );
  }

  return (
    <>
      <div className="hidden md:flex items-center gap-4 px-3 py-2 text-[#b3b3b3] text-sm border-b border-[#282828] mb-2">
        <div className="w-8 text-center">#</div><div className="w-12"></div><div className="flex-1">Ulanyjy</div><div className="w-16">Cinsiyet</div><div className="w-20">Sosial</div><div className="w-24">Puan</div><div className="w-20">Profil</div><div className="w-20">Mesaj</div>
      </div>
      {users.map((user, index) => {
        const genderDisplay = getGenderDisplay(user.gender);
        const ratingData = userRatings[user.id] || { rating: user.rating || 0, count: user.ratingCount || 0 };
        const personality = getPersonalityType(ratingData.rating);
        
        return (
          <motion.div key={user.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.02 }} className="group flex items-center gap-2 sm:gap-4 p-2 sm:p-3 rounded-lg hover:bg-white/10 transition-colors">
            <div className="w-6 sm:w-8 text-center flex-shrink-0"><span className="text-[#b3b3b3] text-sm">{index + 1}</span></div>
            <div className="relative cursor-pointer" onClick={() => setSelectedUserProfile(user)}>
              <img src={user.imageUrl} alt={user.name} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover flex-shrink-0 hover:opacity-80 transition-opacity" />
              <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#121212] ${user.status === 'online' ? 'bg-[#1DB954]' : user.status === 'away' ? 'bg-yellow-500' : 'bg-gray-500'}`} />
            </div>
            <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setSelectedUserProfile(user)}>
              <h3 className="text-white text-sm sm:text-base font-medium truncate">{user.name}</h3>
              <p className="text-[#b3b3b3] text-xs sm:text-sm truncate">{user.realName && user.surname ? `${user.realName} ${user.surname}` : user.bio || 'Ulanyjy'}</p>
            </div>
            
            {/* Gender Badge */}
            <div className="hidden sm:flex w-16 items-center">
              {genderDisplay ? (
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${genderDisplay.color}`}>
                  {genderDisplay.icon} {genderDisplay.label}
                </span>
              ) : (
                <span className="text-[#b3b3b3] text-xs">-</span>
              )}
            </div>
            
            {/* Personality Type */}
            <div className="hidden sm:flex w-20 items-center">
              <span className={`text-xs font-semibold ${personality.color}`}>
                {personality.icon} {personality.label}
              </span>
            </div>
            
            {/* Rating */}
            <div className="hidden sm:flex items-center gap-1 w-24">
              <button 
                onClick={() => setShowRatingModal(user)}
                className="flex items-center gap-1 hover:scale-105 transition-transform"
              >
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-white font-semibold text-sm">{ratingData.rating.toFixed(1)}</span>
                <span className="text-[#b3b3b3] text-xs">({ratingData.count})</span>
              </button>
            </div>
            
            <button onClick={() => setSelectedUserProfile(user)} className="hidden sm:flex items-center gap-1 px-3 py-1.5 border border-[#b3b3b3] text-white text-xs sm:text-sm font-semibold rounded-full opacity-60 group-hover:opacity-100 transition-all hover:border-white"><UserIcon className="w-4 h-4" /></button>
            <button onClick={() => setSelectedUser(user)} className="flex items-center gap-1 px-3 py-1.5 bg-[#1DB954] text-black text-xs sm:text-sm font-semibold rounded-full opacity-60 group-hover:opacity-100 transition-all hover:scale-105"><MessageCircle className="w-4 h-4" /></button>
          </motion.div>
        );
      })}
      
      {/* Rating Modal */}
      <AnimatePresence>
        {showRatingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setShowRatingModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#282828] rounded-xl p-6 max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <img src={showRatingModal.imageUrl} alt={showRatingModal.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h3 className="text-white font-bold">{showRatingModal.name}</h3>
                  <p className="text-[#b3b3b3] text-xs">Ulanyjyny baha ber</p>
                </div>
              </div>
              
              <div className="flex justify-center gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setSelectedRating(star)}
                    className="p-2 hover:scale-110 transition-transform"
                  >
                    <Star 
                      className={`w-8 h-8 ${star <= selectedRating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-500'}`}
                    />
                  </button>
                ))}
              </div>
              
              <div className="text-center mb-4">
                <span className="text-white text-lg font-bold">{selectedRating}</span>
                <span className="text-[#b3b3b3] text-sm"> / 5</span>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setShowRatingModal(null)}
                  className="flex-1 py-2.5 bg-[#3e3e3e] text-white rounded-full font-semibold hover:bg-[#4e4e4e] transition-colors"
                >
                  Goýbolsun
                </button>
                <button
                  onClick={() => submitRating(showRatingModal.id)}
                  disabled={selectedRating === 0}
                  className={`flex-1 py-2.5 rounded-full font-semibold transition-colors ${
                    selectedRating > 0 
                      ? 'bg-[#1DB954] text-black hover:bg-[#1ed760]' 
                      : 'bg-[#3e3e3e] text-[#b3b3b3] cursor-not-allowed'
                  }`}
                >
                  Baha ber
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <AnimatePresence>{selectedUserProfile && <UserProfileModal user={selectedUserProfile} onClose={() => setSelectedUserProfile(null)} />}</AnimatePresence>
    </>
  );
}

// Hyzmatlar (Services) Section
function HyzmatlarSection() {
  return (
    <div className="space-y-2">
      <div className="hidden md:flex items-center gap-4 px-3 py-2 text-[#b3b3b3] text-sm border-b border-[#282828] mb-2">
        <div className="w-12"></div><div className="flex-1">Hyzmat</div><div className="w-32">Bahasy</div><div className="w-20"></div>
      </div>
      {serviceItems.map((service, index) => {
        const IconComponent = iconMap[service.icon] || Sparkles;
        return (
          <motion.div key={service.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="group flex items-center gap-3 sm:gap-4 p-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-[#1DB954]/30 to-[#1DB954]/10 flex items-center justify-center flex-shrink-0">
              <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-[#1DB954]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-white font-medium truncate">{service.name}</h3>
                {service.popular && <span className="text-[8px] bg-[#1DB954] text-black px-1.5 py-0.5 rounded font-bold">MEŞHUR</span>}
              </div>
              <p className="text-[#b3b3b3] text-xs sm:text-sm truncate">{service.description}</p>
            </div>
            <div className="hidden sm:block text-sm text-[#1DB954] font-semibold">{service.price}</div>
            <button className="flex items-center gap-1 px-4 py-1.5 bg-[#1DB954] text-black text-sm font-semibold rounded-full opacity-60 group-hover:opacity-100 transition-all hover:scale-105">
              Sargyt et
            </button>
          </motion.div>
        );
      })}
    </div>
  );
}

// Dukan (Shop) Section  
function DukanSection() {
  return (
    <div className="space-y-2">
      <div className="hidden md:flex items-center gap-4 px-3 py-2 text-[#b3b3b3] text-sm border-b border-[#282828] mb-2">
        <div className="w-12"></div><div className="flex-1">Haryt</div><div className="w-32">Bahasy</div><div className="w-20"></div>
      </div>
      {shopItems.map((item, index) => {
        const IconComponent = iconMap[item.icon] || Crown;
        return (
          <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="group flex items-center gap-3 sm:gap-4 p-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
              item.category === 'subscription' ? 'bg-gradient-to-br from-yellow-500/30 to-yellow-500/10' :
              item.category === 'credits' ? 'bg-gradient-to-br from-blue-500/30 to-blue-500/10' :
              'bg-gradient-to-br from-purple-500/30 to-purple-500/10'
            }`}>
              <IconComponent className={`w-5 h-5 sm:w-6 sm:h-6 ${
                item.category === 'subscription' ? 'text-yellow-500' :
                item.category === 'credits' ? 'text-blue-400' :
                'text-purple-400'
              }`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-white font-medium truncate">{item.name}</h3>
                {item.popular && <span className="text-[8px] bg-red-500 text-white px-1.5 py-0.5 rounded font-bold">ÖNÜM</span>}
              </div>
              <p className="text-[#b3b3b3] text-xs sm:text-sm truncate">{item.description}</p>
            </div>
            <div className="hidden sm:block text-sm text-[#1DB954] font-semibold">{item.price}</div>
            <button className="flex items-center gap-1 px-4 py-1.5 bg-[#1DB954] text-black text-sm font-semibold rounded-full opacity-60 group-hover:opacity-100 transition-all hover:scale-105">
              <ShoppingCart className="w-4 h-4" />
              Satyn al
            </button>
          </motion.div>
        );
      })}
    </div>
  );
}

// Özün ýükle (Downloads) Section
function OzyunYukleSection() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleCategoryClick = (categoryId: string) => {
    // Map download category IDs to upload category IDs
    const categoryMap: Record<string, string> = {
      'download-turkmen-rap': 'turkmen-rap',
      'download-mp3': 'garysyk-mp3',
      'download-beat': 'beat',
      'download-alboom': 'album',
      'download-android': 'android',
      'download-kitap': 'kitap',
      'download-wideo': 'wideo',
    };
    setSelectedCategory(categoryMap[categoryId] || null);
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {downloadCategories.map((category, index) => {
          const IconComponent = iconMap[category.icon] || Download;
          return (
            <motion.div 
              key={category.id} 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ delay: index * 0.05 }} 
              className="group p-4 bg-[#181818] rounded-xl hover:bg-[#282828] transition-colors cursor-pointer border border-[#282828] hover:border-[#1DB954]/50"
              onClick={() => handleCategoryClick(category.id)}
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#1DB954]/30 to-[#1DB954]/10 flex items-center justify-center flex-shrink-0">
                  <IconComponent className="w-6 h-6 text-[#1DB954]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold truncate group-hover:text-[#1DB954] transition-colors">{category.name}</h3>
                  <p className="text-[#b3b3b3] text-xs truncate mt-0.5">{category.description}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-[#b3b3b3]">
                    <span>{category.itemCount} sany</span>
                    <span>•</span>
                    <span>{category.totalSize}</span>
                  </div>
                </div>
              </div>
              <button className="w-full mt-3 flex items-center justify-center gap-2 py-2 bg-[#1DB954] text-black text-sm font-semibold rounded-lg opacity-60 group-hover:opacity-100 transition-all hover:scale-[1.02]">
                <Download className="w-4 h-4" />
                Ýükle
              </button>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedCategory && (
          <UploadModal 
            category={selectedCategory as 'turkmen-rap' | 'garysyk-mp3' | 'beat' | 'album' | 'android' | 'kitap' | 'wideo'} 
            onClose={() => setSelectedCategory(null)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}

// Artist Section
function ArtistSection() {
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);

  return (
    <>
      <div className="hidden md:flex items-center gap-4 px-3 py-2 text-[#b3b3b3] text-sm border-b border-[#282828] mb-2">
        <div className="w-8 text-center">#</div><div className="w-12"></div><div className="flex-1">Artist</div><div className="w-32">Genre</div><div className="w-24">Followers</div>
      </div>
      {artists.map((artist, index) => (
        <motion.div 
          key={artist.id} 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: index * 0.02 }} 
          className="group flex items-center gap-4 p-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          onClick={() => setSelectedArtist(artist)}
        >
          <div className="w-8 text-center flex-shrink-0"><span className="text-[#b3b3b3]">{index + 1}</span></div>
          <img src={artist.imageUrl} alt={artist.name} className="w-12 h-12 rounded-full object-cover flex-shrink-0 group-hover:scale-105 transition-transform" />
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-medium truncate group-hover:text-[#1DB954] transition-colors">{artist.name}</h3>
            <p className="text-[#b3b3b3] text-sm truncate">{artist.genres.join(', ')}</p>
          </div>
          <div className="hidden sm:block text-sm text-[#b3b3b3]">{formatNumber(artist.followers)} followers</div>
        </motion.div>
      ))}
      
      <AnimatePresence>
        {selectedArtist && (
          <ArtistProfileModal 
            artist={selectedArtist} 
            onClose={() => setSelectedArtist(null)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}

// Bulmaca (Puzzle) Section
function BulmacaSection() {
  const [selectedPuzzle, setSelectedPuzzle] = useState<string | null>(null);
  const [completedPuzzles, setCompletedPuzzles] = useState<Set<string>>(new Set());
  const [score, setScore] = useState(0);

  // Puzzle categories
  const puzzleCategories = [
    { 
      id: 'soz-bulmaca', 
      title: 'Söz Bulmaca', 
      description: 'Türkmen sözleryny tap',
      icon: '📝',
      color: 'from-blue-500/30 to-blue-600/10',
      borderColor: 'border-blue-500/50',
      count: 15,
      points: 10
    },
    { 
      id: 'surat-bulmaca', 
      title: 'Surat Bulmaca', 
      description: 'Suraty tan we adyny tap',
      icon: '🖼️',
      color: 'from-purple-500/30 to-purple-600/10',
      borderColor: 'border-purple-500/50',
      count: 20,
      points: 15
    },
    { 
      id: 'ses-bulmaca', 
      title: 'Ses Bulmaca', 
      description: 'Aýdymy diňle, adyny tap',
      icon: '🎵',
      color: 'from-green-500/30 to-green-600/10',
      borderColor: 'border-green-500/50',
      count: 25,
      points: 20
    },
    { 
      id: 'matematika', 
      title: 'Matematika', 
      description: 'Sanlary dogry ýerleşdir',
      icon: '🔢',
      color: 'from-orange-500/30 to-orange-600/10',
      borderColor: 'border-orange-500/50',
      count: 30,
      points: 25
    },
    { 
      id: 'menzur-bulmaca', 
      title: 'Menzur Bulmaca', 
      description: 'Bilimleriňizi synap görüň',
      icon: '🧠',
      color: 'from-pink-500/30 to-pink-600/10',
      borderColor: 'border-pink-500/50',
      count: 50,
      points: 30
    },
    { 
      id: 'jigsaw', 
      title: 'Jigsaw Puzzle', 
      description: 'Suratlary düzüň',
      icon: '🧩',
      color: 'from-cyan-500/30 to-cyan-600/10',
      borderColor: 'border-cyan-500/50',
      count: 12,
      points: 35
    },
  ];

  // Sample puzzles for demo
  const samplePuzzles = [
    {
      id: 'p1',
      question: 'Türkmenistanyň paýtagty nire?',
      options: ['Daşoguz', 'Aşgabat', 'Mary', 'Türkmenabat'],
      correct: 1,
      points: 10
    },
    {
      id: 'p2',
      question: '"Garagum" näme diýmek?',
      options: ['Ak kum', 'Gara kum', 'Gök kum', 'Gyzyl kum'],
      correct: 1,
      points: 10
    },
    {
      id: 'p3',
      question: 'Türkmenistanda näçe welaýat bar?',
      options: ['3', '4', '5', '6'],
      correct: 2,
      points: 15
    }
  ];

  const [currentPuzzle, setCurrentPuzzle] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === samplePuzzles[currentPuzzle].correct) {
      setScore(prev => prev + samplePuzzles[currentPuzzle].points);
      setCompletedPuzzles(prev => new Set([...prev, samplePuzzles[currentPuzzle].id]));
    }
  };

  const nextPuzzle = () => {
    if (currentPuzzle < samplePuzzles.length - 1) {
      setCurrentPuzzle(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setSelectedPuzzle(null);
      setCurrentPuzzle(0);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  // Puzzle playing view
  if (selectedPuzzle) {
    return (
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#282828]">
          <button 
            onClick={() => { setSelectedPuzzle(null); setCurrentPuzzle(0); setSelectedAnswer(null); setShowResult(false); }}
            className="p-2 hover:bg-[#282828] rounded-full"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 px-3 py-1 bg-[#1DB954]/20 rounded-full">
              <Star className="w-4 h-4 text-[#1DB954]" />
              <span className="text-[#1DB954] font-bold">{score}</span>
            </div>
            <span className="text-[#b3b3b3] text-sm">{currentPuzzle + 1} / {samplePuzzles.length}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-[#282828]">
          <div 
            className="h-full bg-[#1DB954] transition-all duration-300"
            style={{ width: `${((currentPuzzle + 1) / samplePuzzles.length) * 100}%` }}
          />
        </div>

        {/* Puzzle content */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <motion.div
            key={currentPuzzle}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full max-w-md"
          >
            <div className="bg-[#181818] rounded-2xl p-6 border border-[#282828]">
              <h3 className="text-white text-lg font-bold text-center mb-6">
                {samplePuzzles[currentPuzzle].question}
              </h3>

              <div className="space-y-3">
                {samplePuzzles[currentPuzzle].options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === samplePuzzles[currentPuzzle].correct;
                  const showCorrect = showResult && isCorrect;
                  const showWrong = showResult && isSelected && !isCorrect;

                  return (
                    <motion.button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      disabled={selectedAnswer !== null}
                      whileHover={{ scale: selectedAnswer === null ? 1.02 : 1 }}
                      whileTap={{ scale: selectedAnswer === null ? 0.98 : 1 }}
                      className={`w-full p-4 rounded-xl text-left transition-all ${
                        showCorrect 
                          ? 'bg-green-500/30 border-2 border-green-500' 
                          : showWrong 
                            ? 'bg-red-500/30 border-2 border-red-500' 
                            : isSelected 
                              ? 'bg-[#1DB954]/20 border-2 border-[#1DB954]' 
                              : 'bg-[#282828] border-2 border-transparent hover:border-[#1DB954]/50'
                      }`}
                    >
                      <span className="text-white font-medium">{option}</span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Result message */}
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 p-3 rounded-lg text-center ${
                    selectedAnswer === samplePuzzles[currentPuzzle].correct 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {selectedAnswer === samplePuzzles[currentPuzzle].correct 
                    ? `✓ Dogry! +${samplePuzzles[currentPuzzle].points} nokat` 
                    : '✓ Ýalňyş! Dogry jogap: ' + samplePuzzles[currentPuzzle].options[samplePuzzles[currentPuzzle].correct]}
                </motion.div>
              )}

              {/* Next button */}
              {showResult && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={nextPuzzle}
                  className="w-full mt-4 py-3 bg-[#1DB954] text-black font-bold rounded-xl hover:bg-[#1ed760] transition-colors"
                >
                  {currentPuzzle < samplePuzzles.length - 1 ? 'Indiki' : 'Tamamla'}
                </motion.button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Puzzle categories view
  return (
    <>
      <div className="mb-4">
        <h2 className="text-white text-xl sm:text-2xl font-bold flex items-center gap-2">
          <Puzzle className="w-6 h-6 sm:w-8 sm:h-8 text-[#1DB954]" />
          Bulmaca
        </h2>
        <p className="text-[#b3b3b3] text-sm mt-1">Bilimleriňizi synap, nokat kazanyň!</p>
      </div>

      {/* Score display */}
      <div className="mb-4 bg-gradient-to-r from-[#1DB954]/20 to-purple-600/20 rounded-xl p-4 border border-[#1DB954]/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <span className="text-white font-bold">Jemi nokat</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-[#1DB954]/20 rounded-full">
            <Star className="w-5 h-5 text-[#1DB954]" fill="#1DB954" />
            <span className="text-[#1DB954] font-bold text-xl">{score}</span>
          </div>
        </div>
      </div>

      {/* Puzzle categories grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {puzzleCategories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => setSelectedPuzzle(category.id)}
            className={`group p-4 bg-gradient-to-br ${category.color} rounded-xl border ${category.borderColor} hover:border-white/50 transition-all cursor-pointer`}
          >
            <div className="flex items-start gap-3">
              <div className="text-4xl">{category.icon}</div>
              <div className="flex-1">
                <h3 className="text-white font-bold group-hover:text-[#1DB954] transition-colors">
                  {category.title}
                </h3>
                <p className="text-[#b3b3b3] text-sm mt-0.5">{category.description}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-[#b3b3b3]">
                  <span>{category.count} sorag</span>
                  <span>•</span>
                  <span className="text-[#1DB954]">{category.points} nokat</span>
                </div>
              </div>
            </div>
            <button className="w-full mt-3 flex items-center justify-center gap-2 py-2 bg-[#1DB954] text-black text-sm font-semibold rounded-lg opacity-60 group-hover:opacity-100 transition-all hover:scale-[1.02]">
              <Play className="w-4 h-4" fill="black" />
              Oýna
            </button>
          </motion.div>
        ))}
      </div>

      {/* Leaderboard section */}
      <div className="mt-6">
        <div className="flex items-center gap-2 mb-3">
          <Medal className="w-5 h-5 text-yellow-500" />
          <h3 className="text-white font-bold">Liderler</h3>
        </div>
        <div className="bg-[#181818] rounded-xl border border-[#282828] overflow-hidden">
          {[
            { name: 'Maksat', score: 2450, avatar: 'https://picsum.photos/seed/user1/100/100' },
            { name: 'Selbi', score: 2280, avatar: 'https://picsum.photos/seed/user2/100/100' },
            { name: 'Batyr', score: 2150, avatar: 'https://picsum.photos/seed/user3/100/100' },
            { name: 'Myahri', score: 1980, avatar: 'https://picsum.photos/seed/user4/100/100' },
            { name: 'Dovlet', score: 1820, avatar: 'https://picsum.photos/seed/user5/100/100' },
          ].map((player, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 p-3 border-b border-[#282828] last:border-0 hover:bg-[#282828]/50 transition-colors"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                index === 0 ? 'bg-yellow-500 text-black' :
                index === 1 ? 'bg-gray-400 text-black' :
                index === 2 ? 'bg-orange-600 text-white' :
                'bg-[#282828] text-[#b3b3b3]'
              }`}>
                {index + 1}
              </div>
              <img src={player.avatar} alt={player.name} className="w-10 h-10 rounded-full object-cover" />
              <div className="flex-1">
                <span className="text-white font-medium">{player.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-[#1DB954]" />
                <span className="text-white font-bold">{player.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// Duel Competition Data
interface DuelParticipant {
  id: string;
  name: string;
  imageUrl: string;
  songTitle?: string;
  songUrl?: string;
  photoUrl?: string;
  votes: number;
  hasVoted?: boolean;
}

interface DuelMatch {
  id: string;
  participant1: DuelParticipant;
  participant2: DuelParticipant;
  winner?: string;
}

// Mock duel data - in production this would come from an API
const rapDuelMatches: DuelMatch[] = [
  {
    id: 'rap-1',
    participant1: {
      id: 'u1',
      name: 'Rapper Ali',
      imageUrl: 'https://picsum.photos/seed/rapper1/100/100',
      songTitle: 'Turkmen Stan',
      songUrl: '#',
      votes: 156
    },
    participant2: {
      id: 'u2',
      name: 'MC Batyr',
      imageUrl: 'https://picsum.photos/seed/rapper2/100/100',
      songTitle: 'Gara Gonur',
      songUrl: '#',
      votes: 142
    }
  },
  {
    id: 'rap-2',
    participant1: {
      id: 'u3',
      name: 'Maksat Flow',
      imageUrl: 'https://picsum.photos/seed/rapper3/100/100',
      songTitle: 'Watan',
      songUrl: '#',
      votes: 98
    },
    participant2: {
      id: 'u4',
      name: 'Dovlet MC',
      imageUrl: 'https://picsum.photos/seed/rapper4/100/100',
      songTitle: 'Dogduk Yeri',
      songUrl: '#',
      votes: 87
    }
  },
  {
    id: 'rap-3',
    participant1: {
      id: 'u5',
      name: 'Serdar Rap',
      imageUrl: 'https://picsum.photos/seed/rapper5/100/100',
      songTitle: 'Yashlyk',
      songUrl: '#',
      votes: 201
    },
    participant2: {
      id: 'u6',
      name: 'Bayram MC',
      imageUrl: 'https://picsum.photos/seed/rapper6/100/100',
      songTitle: 'Mekan',
      songUrl: '#',
      votes: 178
    }
  }
];

const photoDuelMatches: DuelMatch[] = [
  {
    id: 'photo-1',
    participant1: {
      id: 'p1',
      name: 'Myahri Photo',
      imageUrl: 'https://picsum.photos/seed/userp1/100/100',
      photoUrl: 'https://picsum.photos/seed/photo1/400/300',
      votes: 234
    },
    participant2: {
      id: 'p2',
      name: 'Selbi Studio',
      imageUrl: 'https://picsum.photos/seed/userp2/100/100',
      photoUrl: 'https://picsum.photos/seed/photo2/400/300',
      votes: 198
    }
  },
  {
    id: 'photo-2',
    participant1: {
      id: 'p3',
      name: 'Amanjahan',
      imageUrl: 'https://picsum.photos/seed/userp3/100/100',
      photoUrl: 'https://picsum.photos/seed/photo3/400/300',
      votes: 167
    },
    participant2: {
      id: 'p4',
      name: 'Gulnur Art',
      imageUrl: 'https://picsum.photos/seed/userp4/100/100',
      photoUrl: 'https://picsum.photos/seed/photo4/400/300',
      votes: 145
    }
  },
  {
    id: 'photo-3',
    participant1: {
      id: 'p5',
      name: 'Memedof',
      imageUrl: 'https://picsum.photos/seed/userp5/100/100',
      photoUrl: 'https://picsum.photos/seed/photo5/400/300',
      votes: 289
    },
    participant2: {
      id: 'p6',
      name: 'Charyyev',
      imageUrl: 'https://picsum.photos/seed/userp6/100/100',
      photoUrl: 'https://picsum.photos/seed/photo6/400/300',
      votes: 212
    }
  }
];

// Duel Section Component
function DuelSection() {
  const [activeTab, setActiveTab] = useState<'rap' | 'photo'>('rap');
  const [votedMatches, setVotedMatches] = useState<Set<string>>(new Set());
  const [rapMatches, setRapMatches] = useState<DuelMatch[]>(rapDuelMatches);
  const [photoMatches, setPhotoMatches] = useState<DuelMatch[]>(photoDuelMatches);
  const [timeLeft, setTimeLeft] = useState({ days: 23, hours: 14, minutes: 35, seconds: 0 });

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          days--;
        }
        if (days < 0) {
          days = 0; hours = 0; minutes = 0; seconds = 0;
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Get top 3 participants
  const getTop3 = (matches: DuelMatch[]) => {
    const allParticipants: DuelParticipant[] = [];
    matches.forEach(m => {
      allParticipants.push(m.participant1);
      allParticipants.push(m.participant2);
    });
    return allParticipants.sort((a, b) => b.votes - a.votes).slice(0, 3);
  };

  const handleVote = (matchId: string, participantId: string, type: 'rap' | 'photo') => {
    if (votedMatches.has(matchId)) return;
    setVotedMatches(prev => new Set([...prev, matchId]));
    if (type === 'rap') {
      setRapMatches(prev => prev.map(match => {
        if (match.id === matchId) {
          return {
            ...match,
            participant1: match.participant1.id === participantId 
              ? { ...match.participant1, votes: match.participant1.votes + 1 }
              : match.participant1,
            participant2: match.participant2.id === participantId 
              ? { ...match.participant2, votes: match.participant2.votes + 1 }
              : match.participant2
          };
        }
        return match;
      }));
    } else {
      setPhotoMatches(prev => prev.map(match => {
        if (match.id === matchId) {
          return {
            ...match,
            participant1: match.participant1.id === participantId 
              ? { ...match.participant1, votes: match.participant1.votes + 1 }
              : match.participant1,
            participant2: match.participant2.id === participantId 
              ? { ...match.participant2, votes: match.participant2.votes + 1 }
              : match.participant2
          };
        }
        return match;
      }));
    }
  };

  const currentMatches = activeTab === 'rap' ? rapMatches : photoMatches;
  const top3 = getTop3(currentMatches);

  return (
    <div className="flex flex-col h-full overflow-y-auto p-3 sm:p-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-white text-xl sm:text-2xl font-bold flex items-center gap-2">
          <Swords className="w-6 h-6 sm:w-8 sm:h-8 text-[#1DB954]" />
          Duel Yaryşy
        </h2>
        <p className="text-[#b3b3b3] text-sm mt-1">1 aý dowam edýän ýaryş! Iň köp oy alan 3 ulanyjy baýrak alar</p>
      </div>

      {/* Liderlik Tablosu - Top 3 in Order */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-3">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <h3 className="text-white font-bold">{activeTab === 'rap' ? 'Rap' : 'Photo'} Liderligi</h3>
        </div>
        
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {/* 2nd Place - Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative p-2 sm:p-3 rounded-xl text-center bg-gradient-to-br from-gray-400/30 to-gray-500/10 border-2 border-gray-400/50 order-1"
          >
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-bold text-xs bg-gray-400 text-black">
              2
            </div>
            <div className="mt-2">
              <img src={top3[1]?.imageUrl} alt={top3[1]?.name} className="w-10 h-10 sm:w-14 sm:h-14 rounded-full object-cover mx-auto border-2 border-gray-400" />
              <div className="text-white font-medium text-[10px] sm:text-sm mt-2 truncate">{top3[1]?.name}</div>
              <div className="text-[#1DB954] text-[10px] sm:text-xs font-bold mt-1">{top3[1]?.votes} oy</div>
              <div className="flex items-center justify-center gap-1 mt-1">
                <Gift className="w-3 h-3 text-gray-400" />
                <span className="text-gray-400 text-[10px] font-bold">100 M</span>
              </div>
            </div>
          </motion.div>

          {/* 1st Place - Center (Biggest) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative p-2 sm:p-4 rounded-xl text-center bg-gradient-to-br from-yellow-500/30 to-yellow-600/10 border-2 border-yellow-500/50 order-0 sm:order-1 sm:-mt-4"
          >
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm bg-yellow-500 text-black">
              1
            </div>
            <div className="mt-2 sm:mt-3">
              <img src={top3[0]?.imageUrl} alt={top3[0]?.name} className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover mx-auto border-2 sm:border-3 border-yellow-500" />
              <div className="text-white font-bold text-xs sm:text-base mt-2 truncate">{top3[0]?.name}</div>
              <div className="text-[#1DB954] text-xs sm:text-sm font-bold mt-1">{top3[0]?.votes} oy</div>
              <div className="flex items-center justify-center gap-1 mt-1">
                <Gift className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
                <span className="text-yellow-500 text-[10px] sm:text-xs font-bold">150 M</span>
              </div>
            </div>
          </motion.div>

          {/* 3rd Place - Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative p-2 sm:p-3 rounded-xl text-center bg-gradient-to-br from-orange-600/30 to-orange-700/10 border-2 border-orange-600/50 order-2"
          >
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-bold text-xs bg-orange-600 text-white">
              3
            </div>
            <div className="mt-2">
              <img src={top3[2]?.imageUrl} alt={top3[2]?.name} className="w-10 h-10 sm:w-14 sm:h-14 rounded-full object-cover mx-auto border-2 border-orange-600" />
              <div className="text-white font-medium text-[10px] sm:text-sm mt-2 truncate">{top3[2]?.name}</div>
              <div className="text-[#1DB954] text-[10px] sm:text-xs font-bold mt-1">{top3[2]?.votes} oy</div>
              <div className="flex items-center justify-center gap-1 mt-1">
                <Gift className="w-3 h-3 text-orange-500" />
                <span className="text-orange-500 text-[10px] font-bold">50 M</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Countdown Timer - Below Leaderboard */}
      <div className="mb-4 bg-gradient-to-r from-[#1DB954]/20 to-purple-600/20 rounded-xl p-3 sm:p-4 border border-[#1DB954]/30">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Timer className="w-4 h-4 sm:w-5 sm:h-5 text-[#1DB954]" />
          <span className="text-white font-semibold text-sm sm:text-base">Galany wagt</span>
        </div>
        <div className="flex justify-center gap-1 sm:gap-3">
          <div className="text-center bg-black/30 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 min-w-[40px] sm:min-w-[50px]">
            <div className="text-lg sm:text-2xl font-bold text-white">{timeLeft.days}</div>
            <div className="text-[8px] sm:text-[10px] text-[#b3b3b3]">gün</div>
          </div>
          <div className="text-white text-lg sm:text-2xl font-bold self-center">:</div>
          <div className="text-center bg-black/30 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 min-w-[40px] sm:min-w-[50px]">
            <div className="text-lg sm:text-2xl font-bold text-white">{String(timeLeft.hours).padStart(2, '0')}</div>
            <div className="text-[8px] sm:text-[10px] text-[#b3b3b3]">sagat</div>
          </div>
          <div className="text-white text-lg sm:text-2xl font-bold self-center">:</div>
          <div className="text-center bg-black/30 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 min-w-[40px] sm:min-w-[50px]">
            <div className="text-lg sm:text-2xl font-bold text-white">{String(timeLeft.minutes).padStart(2, '0')}</div>
            <div className="text-[8px] sm:text-[10px] text-[#b3b3b3]">min</div>
          </div>
          <div className="text-white text-lg sm:text-2xl font-bold self-center">:</div>
          <div className="text-center bg-black/30 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 min-w-[40px] sm:min-w-[50px]">
            <div className="text-lg sm:text-2xl font-bold text-white">{String(timeLeft.seconds).padStart(2, '0')}</div>
            <div className="text-[8px] sm:text-[10px] text-[#b3b3b3]">sek</div>
          </div>
        </div>
      </div>

      {/* Tab Buttons */}
      <div className="flex gap-2 mb-4">
        <button onClick={() => setActiveTab('rap')} className={`flex-1 flex items-center justify-center gap-2 py-2.5 sm:py-3 rounded-lg font-semibold transition-all text-sm ${activeTab === 'rap' ? 'bg-[#1DB954] text-black' : 'bg-[#282828] text-white hover:bg-[#3e3e3e]'}`}>
          <Mic2 className="w-4 h-4 sm:w-5 sm:h-5" />
          Rap Yaryşy
        </button>
        <button onClick={() => setActiveTab('photo')} className={`flex-1 flex items-center justify-center gap-2 py-2.5 sm:py-3 rounded-lg font-semibold transition-all text-sm ${activeTab === 'photo' ? 'bg-[#1DB954] text-black' : 'bg-[#282828] text-white hover:bg-[#3e3e3e]'}`}>
          <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
          Photo Yaryşy
        </button>
      </div>

      {/* Matches */}
      <div className="space-y-3 sm:space-y-4">
        {currentMatches.map((match, index) => {
          const hasVoted = votedMatches.has(match.id);
          return (
            <motion.div key={match.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="bg-[#181818] rounded-xl border border-[#282828] overflow-hidden">
              <div className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <span className="text-[#b3b3b3] text-xs sm:text-sm">Ýaryş {index + 1}</span>
                  {hasVoted && <span className="text-[#1DB954] text-[10px] sm:text-xs flex items-center gap-1"><Check className="w-3 h-3 sm:w-4 sm:h-4" /> Oy berildi</span>}
                </div>
                <div className="flex items-center gap-2 sm:gap-4">
                  {/* Participant 1 */}
                  <div className="flex-1">
                    <div className="flex flex-col items-center">
                      <img src={match.participant1.imageUrl} alt={match.participant1.name} className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-[#282828] mb-1 sm:mb-2" />
                      <span className="text-white font-medium text-[10px] sm:text-sm text-center truncate w-full">{match.participant1.name}</span>
                      {activeTab === 'rap' && match.participant1.songTitle && <span className="text-[#b3b3b3] text-[8px] sm:text-xs mt-0.5 truncate w-full text-center">{match.participant1.songTitle}</span>}
                      {activeTab === 'photo' && match.participant1.photoUrl && <img src={match.participant1.photoUrl} alt="Photo" className="w-full h-16 sm:h-24 object-cover rounded-lg mt-1 sm:mt-2" />}
                      <div className="flex items-center gap-1 mt-1 sm:mt-2">
                        <span className="text-[#1DB954] font-bold text-xs sm:text-sm">{match.participant1.votes}</span>
                        <span className="text-[#b3b3b3] text-[8px] sm:text-xs">oy</span>
                      </div>
                      <div className="flex gap-1 sm:gap-2 mt-1 sm:mt-2">
                        {activeTab === 'rap' && <button className="flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 bg-[#282828] text-white text-[8px] sm:text-xs rounded-full hover:bg-[#3e3e3e]"><Headphones className="w-2.5 h-2.5 sm:w-3 sm:h-3" /><span className="hidden sm:inline">Dinle</span></button>}
                        <button onClick={() => handleVote(match.id, match.participant1.id, activeTab)} disabled={hasVoted} className={`flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs rounded-full font-semibold transition-all ${hasVoted ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-[#1DB954] text-black hover:scale-105'}`}><Vote className="w-2.5 h-2.5 sm:w-3 sm:h-3" />Oy ver</button>
                      </div>
                    </div>
                  </div>
                  {/* VS */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Swords className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <span className="text-white font-bold text-xs sm:text-lg mt-0.5 sm:mt-1">VS</span>
                  </div>
                  {/* Participant 2 */}
                  <div className="flex-1">
                    <div className="flex flex-col items-center">
                      <img src={match.participant2.imageUrl} alt={match.participant2.name} className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-[#282828] mb-1 sm:mb-2" />
                      <span className="text-white font-medium text-[10px] sm:text-sm text-center truncate w-full">{match.participant2.name}</span>
                      {activeTab === 'rap' && match.participant2.songTitle && <span className="text-[#b3b3b3] text-[8px] sm:text-xs mt-0.5 truncate w-full text-center">{match.participant2.songTitle}</span>}
                      {activeTab === 'photo' && match.participant2.photoUrl && <img src={match.participant2.photoUrl} alt="Photo" className="w-full h-16 sm:h-24 object-cover rounded-lg mt-1 sm:mt-2" />}
                      <div className="flex items-center gap-1 mt-1 sm:mt-2">
                        <span className="text-[#1DB954] font-bold text-xs sm:text-sm">{match.participant2.votes}</span>
                        <span className="text-[#b3b3b3] text-[8px] sm:text-xs">oy</span>
                      </div>
                      <div className="flex gap-1 sm:gap-2 mt-1 sm:mt-2">
                        {activeTab === 'rap' && <button className="flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 bg-[#282828] text-white text-[8px] sm:text-xs rounded-full hover:bg-[#3e3e3e]"><Headphones className="w-2.5 h-2.5 sm:w-3 sm:h-3" /><span className="hidden sm:inline">Dinle</span></button>}
                        <button onClick={() => handleVote(match.id, match.participant2.id, activeTab)} disabled={hasVoted} className={`flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs rounded-full font-semibold transition-all ${hasVoted ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-[#1DB954] text-black hover:scale-105'}`}><Vote className="w-2.5 h-2.5 sm:w-3 sm:h-3" />Oy ver</button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Vote Progress Bar */}
                <div className="mt-3 sm:mt-4">
                  <div className="h-1.5 sm:h-2 bg-[#282828] rounded-full overflow-hidden flex">
                    <motion.div initial={{ width: '50%' }} animate={{ width: `${(match.participant1.votes / (match.participant1.votes + match.participant2.votes)) * 100}%` }} className="bg-gradient-to-r from-[#1DB954] to-green-400" />
                    <motion.div initial={{ width: '50%' }} animate={{ width: `${(match.participant2.votes / (match.participant1.votes + match.participant2.votes)) * 100}%` }} className="bg-gradient-to-r from-purple-500 to-pink-500" />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
export default function MainContent() {
  const { currentView } = useMusicPlayer();
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);

  const renderContent = () => {
    switch (currentView) {
      case 'kullanicilar':
        return <UserListSection />;
      case 'hyzmatlar':
        return <HyzmatlarSection />;
      case 'dukan':
        return <DukanSection />;
      case 'ozun-yukle':
        return <OzyunYukleSection />;
      case 'duel':
        return <DuelSection />;
      case 'sosial-media':
        return (
          <div className="p-4">
            <div className="mb-6">
              <h2 className="text-white text-2xl font-bold mb-2">Sosial Media</h2>
              <p className="text-[#b3b3b3]">Bizi sosial mediada yzarlaň we täze aýdymlardan habarly boluň!</p>
            </div>
            
            {/* Social Media List */}
            <div className="space-y-3 max-w-2xl">
              {/* IMO */}
              <motion.a
                href="https://imo.im/halypa_tm"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/30 hover:border-cyan-400 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-white font-semibold text-lg">IMO</span>
                    <p className="text-[#b3b3b3] text-sm">@halypa_tm</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-cyan-400 font-bold text-lg">1.2K</span>
                  <span className="text-[#b3b3b3] text-sm">takipçi</span>
                  <ExternalLink className="w-5 h-5 text-[#b3b3b3] group-hover:text-cyan-400 transition-colors" />
                </div>
              </motion.a>

              {/* Instagram */}
              <motion.a
                href="https://instagram.com/halypa_tm"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/30 hover:border-pink-400 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-white font-semibold text-lg">Instagram</span>
                    <p className="text-[#b3b3b3] text-sm">@halypa_tm</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-pink-400 font-bold text-lg">125K</span>
                  <span className="text-[#b3b3b3] text-sm">takipçi</span>
                  <ExternalLink className="w-5 h-5 text-[#b3b3b3] group-hover:text-pink-400 transition-colors" />
                </div>
              </motion.a>

              {/* Telegram */}
              <motion.a
                href="https://t.me/halypa_tm"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-400/10 to-blue-500/10 rounded-xl border border-blue-400/30 hover:border-blue-400 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-400 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-white font-semibold text-lg">Telegram</span>
                    <p className="text-[#b3b3b3] text-sm">@halypa_tm</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-blue-400 font-bold text-lg">42K</span>
                  <span className="text-[#b3b3b3] text-sm">takipçi</span>
                  <ExternalLink className="w-5 h-5 text-[#b3b3b3] group-hover:text-blue-400 transition-colors" />
                </div>
              </motion.a>

              {/* TikTok */}
              <motion.a
                href="https://tiktok.com/@halypa_tm"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-800/50 to-black/50 rounded-xl border border-gray-600/30 hover:border-gray-500 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center border-2 border-cyan-400">
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-white font-semibold text-lg">TikTok</span>
                    <p className="text-[#b3b3b3] text-sm">@halypa_tm</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-cyan-400 font-bold text-lg">89K</span>
                  <span className="text-[#b3b3b3] text-sm">takipçi</span>
                  <ExternalLink className="w-5 h-5 text-[#b3b3b3] group-hover:text-cyan-400 transition-colors" />
                </div>
              </motion.a>

              {/* VK */}
              <motion.a
                href="https://vk.com/halypa_tm"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-600/10 to-blue-700/10 rounded-xl border border-blue-600/30 hover:border-blue-500 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1.033-1.49-1.168-1.744-1.168-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4 8.316 4 7.876c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.847 2.456 2.27 4.606 2.862 4.606.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.644v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.15-3.574 2.15-3.574.119-.254.305-.491.745-.491h1.744c.525 0 .644.271.525.644-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.78 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.49-.085.744-.576.744z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-white font-semibold text-lg">VK</span>
                    <p className="text-[#b3b3b3] text-sm">@halypa_tm</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-blue-500 font-bold text-lg">5.6K</span>
                  <span className="text-[#b3b3b3] text-sm">takipçi</span>
                  <ExternalLink className="w-5 h-5 text-[#b3b3b3] group-hover:text-blue-500 transition-colors" />
                </div>
              </motion.a>

              {/* X (Twitter) */}
              <motion.a
                href="https://x.com/halypa_tm"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-800/50 to-black/50 rounded-xl border border-gray-500/30 hover:border-gray-400 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-white font-semibold text-lg">X (Twitter)</span>
                    <p className="text-[#b3b3b3] text-sm">@halypa_tm</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-gray-300 font-bold text-lg">12.3K</span>
                  <span className="text-[#b3b3b3] text-sm">takipçi</span>
                  <ExternalLink className="w-5 h-5 text-[#b3b3b3] group-hover:text-white transition-colors" />
                </div>
              </motion.a>

              {/* OK.ru */}
              <motion.a
                href="https://ok.ru/halypa_tm"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-xl border border-orange-500/30 hover:border-orange-400 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14.505 17.44a11.599 11.599 0 0 0 4.432-4.336 1.027 1.027 0 0 0-.348-1.389.986.986 0 0 0-1.36.346 9.611 9.611 0 0 1-3.678 3.593 9.426 9.426 0 0 1-4.693 1.246 9.426 9.426 0 0 1-4.693-1.246 9.611 9.611 0 0 1-3.678-3.593.986.986 0 0 0-1.36-.346 1.027 1.027 0 0 0-.348 1.389 11.599 11.599 0 0 0 4.432 4.336 11.426 11.426 0 0 0 4.647 1.499v3.6a1 1 0 0 0 2 0v-3.6a11.426 11.426 0 0 0 4.647-1.499zM12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-white font-semibold text-lg">OK.ru</span>
                    <p className="text-[#b3b3b3] text-sm">@halypa_tm</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-orange-400 font-bold text-lg">3.4K</span>
                  <span className="text-[#b3b3b3] text-sm">takipçi</span>
                  <ExternalLink className="w-5 h-5 text-[#b3b3b3] group-hover:text-orange-400 transition-colors" />
                </div>
              </motion.a>

              {/* Threads */}
              <motion.a
                href="https://threads.net/@halypa_tm"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-800/50 to-black/50 rounded-xl border border-gray-500/30 hover:border-gray-400 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center border border-white/20">
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.5 12.068V12c.015-3.58 1.205-6.376 3.538-8.316C6.987 1.958 9.701.924 12.6.924c1.587 0 3.139.26 4.616.773 1.47.51 2.79 1.278 3.922 2.282l.07.063.044.067c.034.052.07.105.098.16.027.05.05.1.068.153.02.058.036.118.048.178.01.056.018.114.02.172a.877.877 0 0 1-.008.142.832.832 0 0 1-.028.145.908.908 0 0 1-.093.207.997.997 0 0 1-.148.186 1.035 1.035 0 0 1-.177.144 1.103 1.103 0 0 1-.201.098 1.148 1.148 0 0 1-.438.056 1.1 1.1 0 0 1-.196-.038 1.053 1.053 0 0 1-.184-.078 1.01 1.01 0 0 1-.16-.113.96.96 0 0 1-.13-.143.91.91 0 0 1-.094-.168 6.91 6.91 0 0 0-.945-.89 9.075 9.075 0 0 0-2.815-1.573A9.77 9.77 0 0 0 12.6 3.02c-2.388 0-4.518.834-6.16 2.415C4.67 7.143 3.884 9.435 3.87 12.01v.058c0 2.942.691 5.292 2.055 6.98 1.408 1.741 3.5 2.65 6.22 2.704h.041c2.143 0 3.96-.568 5.403-1.69 1.486-1.154 2.283-2.748 2.283-4.564 0-1.213-.378-2.198-1.155-3.015-.758-.796-1.794-1.211-3.169-1.268-1.066 0-1.946.29-2.616.862-.628.536-.982 1.27-.982 2.04 0 .558.18 1.01.536 1.344.356.333.844.51 1.414.51.364 0 .707-.083 1.02-.247.302-.159.556-.378.735-.633a.94.94 0 0 1 .26-.225 1.002 1.002 0 0 1 .314-.128 1.05 1.05 0 0 1 .34-.02 1.016 1.016 0 0 1 .326.082.976.976 0 0 1 .28.177.936.936 0 0 1 .206.26.892.892 0 0 1 .1.323.86.86 0 0 1-.013.342.838.838 0 0 1-.133.316.868.868 0 0 1-.226.23 4.098 4.098 0 0 1-.78.51c-.585.297-1.252.46-1.929.47-.983 0-1.87-.316-2.561-.914-.715-.62-1.108-1.486-1.108-2.438 0-1.252.534-2.392 1.464-3.127.895-.707 2.085-1.08 3.44-1.08h.025c1.86.077 3.327.665 4.363 1.748 1.063 1.111 1.603 2.581 1.603 4.369 0 2.377-.994 4.422-2.878 5.918-1.807 1.432-4.16 2.158-6.991 2.158h-.05z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-white font-semibold text-lg">Threads</span>
                    <p className="text-[#b3b3b3] text-sm">@halypa_tm</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-gray-300 font-bold text-lg">8.9K</span>
                  <span className="text-[#b3b3b3] text-sm">takipçi</span>
                  <ExternalLink className="w-5 h-5 text-[#b3b3b3] group-hover:text-white transition-colors" />
                </div>
              </motion.a>

              {/* Facebook */}
              <motion.a
                href="https://facebook.com/halypa.tm"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-600/10 to-blue-800/10 rounded-xl border border-blue-600/30 hover:border-blue-500 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                    <Facebook className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-white font-semibold text-lg">Facebook</span>
                    <p className="text-[#b3b3b3] text-sm">halypa.tm</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-blue-500 font-bold text-lg">15.6K</span>
                  <span className="text-[#b3b3b3] text-sm">takipçi</span>
                  <ExternalLink className="w-5 h-5 text-[#b3b3b3] group-hover:text-blue-500 transition-colors" />
                </div>
              </motion.a>

              {/* YouTube */}
              <motion.a
                href="https://youtube.com/@halypa_tm"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-red-600/10 to-red-800/10 rounded-xl border border-red-500/30 hover:border-red-500 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center">
                    <YoutubeIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-white font-semibold text-lg">YouTube</span>
                    <p className="text-[#b3b3b3] text-sm">HALYPA Music</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-red-500 font-bold text-lg">56K</span>
                  <span className="text-[#b3b3b3] text-sm">abone</span>
                  <ExternalLink className="w-5 h-5 text-[#b3b3b3] group-hover:text-red-500 transition-colors" />
                </div>
              </motion.a>
            </div>
          </div>
        );
      case 'garysyk-mp3':
        return (
          <>
            <div className="hidden md:flex items-center gap-4 px-3 py-2 text-[#b3b3b3] text-sm border-b border-[#282828] mb-2">
              <div className="w-8 text-center">#</div><div className="w-12"></div><div className="flex-1">Aýdym</div><div className="flex items-center gap-4"><ThumbsUp className="w-4 h-4" /><ThumbsDown className="w-4 h-4" /><Download className="w-4 h-4" /></div><Clock className="w-4 h-4" /><div className="w-10"></div>
            </div>
            {songs.map((song, index) => <SongListItem key={song.id} song={song} index={index} />)}
          </>
        );
      case 'alboom':
        return (
          <>
            <div className="hidden md:flex items-center gap-4 px-3 py-2 text-[#b3b3b3] text-sm border-b border-[#282828] mb-2">
              <div className="w-8 text-center">#</div><div className="w-12"></div><div className="flex-1">Albom</div><div className="w-24">Aýdym</div><div className="w-10"></div>
            </div>
            {albums.map((album, index) => (
              <motion.div key={album.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.02 }} className="group flex items-center gap-4 p-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
                <div className="w-8 text-center flex-shrink-0"><span className="text-[#b3b3b3] group-hover:hidden">{index + 1}</span><Play className="w-4 h-4 text-white hidden group-hover:block mx-auto" fill="white" /></div>
                <img src={album.coverUrl} alt={album.title} className="w-12 h-12 rounded object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium truncate">{album.title}</h3>
                  <p className="text-[#b3b3b3] text-sm truncate">{album.artist} • {album.releaseYear}</p>
                </div>
                <div className="hidden sm:block text-sm text-[#b3b3b3]">{album.tracks.length} aýdym</div>
                <button className="px-4 py-1.5 bg-[#1DB954] text-black text-sm font-semibold rounded-full opacity-0 group-hover:opacity-100 transition-all">Ýükle</button>
              </motion.div>
            ))}
          </>
        );
      case 'beat':
        return (
          <>
            <div className="mb-4">
              <h2 className="text-white text-xl sm:text-2xl font-bold flex items-center gap-2">
                <Drum className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />
                Beatlar
              </h2>
              <p className="text-[#b3b3b3] text-sm mt-1">Professionallar üçin yüksek hilli beatlar</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-4 bg-[#181818] rounded-xl border border-[#282828] hover:border-purple-500/50 transition-all cursor-pointer"
                >
                  <div className="relative mb-3">
                    <img 
                      src={`https://picsum.photos/seed/beat${i}/300/300`}
                      alt={`Beat ${i}`}
                      className="w-full aspect-square rounded-lg object-cover"
                    />
                    <button className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 bg-[#1DB954] rounded-full flex items-center justify-center">
                        <Play className="w-6 h-6 text-black" fill="black" />
                      </div>
                    </button>
                  </div>
                  <h3 className="text-white font-semibold truncate">Beat Instrumental {i}</h3>
                  <p className="text-[#b3b3b3] text-sm">Producer {i} • {90 + i * 10} BPM</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-purple-400 font-bold">{i * 5} M</span>
                    <button className="px-3 py-1.5 bg-purple-500 text-white text-xs font-semibold rounded-full hover:bg-purple-400 transition-colors">
                      Ýükle
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        );
      case 'uygulama':
        return (
          <>
            <div className="mb-4">
              <h2 className="text-white text-xl sm:text-2xl font-bold flex items-center gap-2">
                <Smartphone className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-400" />
                Uygulamalar
              </h2>
              <p className="text-[#b3b3b3] text-sm mt-1">Türkmenistan üçin eller ýazylan uygulamalar</p>
            </div>
            <div className="space-y-3">
              {[
                { name: 'HALYPA Music', desc: 'Türkmen musluki platformasy', size: '45 MB', version: '2.1.0' },
                { name: 'Türkmen Radio', desc: 'Türkmen radiolaryny diňlemek üçin', size: '12 MB', version: '1.5.0' },
                { name: 'Saz Öwren', desc: 'Saz gurallaryny öwrenmek üçin', size: '28 MB', version: '3.0.0' },
                { name: 'Türkmen Klip', desc: 'Türkmen klip jübgeleri', size: '35 MB', version: '1.2.0' },
              ].map((app, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex items-center gap-4 p-4 bg-[#181818] rounded-xl border border-[#282828] hover:border-cyan-500/50 transition-all cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center flex-shrink-0">
                    <Smartphone className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold">{app.name}</h3>
                    <p className="text-[#b3b3b3] text-sm truncate">{app.desc}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-[#b3b3b3]">
                      <span>{app.size}</span>
                      <span>•</span>
                      <span>v{app.version}</span>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-cyan-500 text-white text-sm font-semibold rounded-full hover:bg-cyan-400 transition-colors opacity-60 group-hover:opacity-100">
                    Ýükle
                  </button>
                </motion.div>
              ))}
            </div>
          </>
        );
      case 'wideo':
        return (
          <>
            <div className="mb-4">
              <h2 className="text-white text-xl sm:text-2xl font-bold flex items-center gap-2">
                <Video className="w-6 h-6 sm:w-8 sm:h-8 text-red-400" />
                Wideo
              </h2>
              <p className="text-[#b3b3b3] text-sm mt-1">Klip, film we beýleki wideolar</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: 'Türkmen Klip 2024', type: 'Klip', duration: '3:45', views: '125K' },
                { title: 'Yashlyk Hakynda', type: 'Film', duration: '1:45:00', views: '45K' },
                { title: 'Saz Dersleri', type: 'Sargyt', duration: '15:30', views: '8.5K' },
                { title: 'Konsert 2024', type: 'Konsert', duration: '2:30:00', views: '78K' },
                { title: 'Türkmen Tansy', type: 'Tans', duration: '5:20', views: '32K' },
                { title: 'Mähribanlar', type: 'Film', duration: '2:10:00', views: '56K' },
              ].map((video, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-3 bg-[#181818] rounded-xl border border-[#282828] hover:border-red-500/50 transition-all cursor-pointer"
                >
                  <div className="relative mb-3">
                    <img 
                      src={`https://picsum.photos/seed/video${i}/400/225`}
                      alt={video.title}
                      className="w-full aspect-video rounded-lg object-cover"
                    />
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-white text-xs">
                      {video.duration}
                    </div>
                    <button className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                      <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                        <Play className="w-6 h-6 text-white" fill="white" />
                      </div>
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full">{video.type}</span>
                  </div>
                  <h3 className="text-white font-semibold truncate">{video.title}</h3>
                  <p className="text-[#b3b3b3] text-sm">{video.views} görülen</p>
                </motion.div>
              ))}
            </div>
          </>
        );
      case 'bulmaca':
        return <BulmacaSection />;
      case 'artist':
        return <ArtistSection />;
      default:
        return (
          <>
            <section className="mb-6"><PhotoSlider /></section>
            
            {/* Turkmen Rap Section */}
            <section className="mb-4">
              <div className="bg-gradient-to-r from-[#1DB954]/20 to-purple-600/20 rounded-lg p-3 sm:p-4 border border-[#1DB954]/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Mic2 className="w-5 h-5 text-[#1DB954]" />
                    <h2 className="text-white text-base sm:text-lg font-bold">Turkmen Rap</h2>
                  </div>
                  <span className="text-[#1DB954] text-xs bg-[#1DB954]/20 px-2 py-1 rounded-full">Täze</span>
                </div>
                <div className="hidden md:flex items-center gap-4 px-3 py-2 text-[#b3b3b3] text-sm border-b border-[#282828] mb-2">
                  <div className="w-8 text-center">#</div><div className="w-12"></div><div className="flex-1">Aýdym</div><div className="flex items-center gap-4"><ThumbsUp className="w-4 h-4" /><ThumbsDown className="w-4 h-4" /><Download className="w-4 h-4" /></div><Clock className="w-4 h-4" /><div className="w-10"></div>
                </div>
                {songs.map((song, index) => <SongListItem key={song.id} song={song} index={index} />)}
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header />
      <div className="flex-1 overflow-y-auto p-2 sm:p-4">{renderContent()}</div>
    </div>
  );
}
