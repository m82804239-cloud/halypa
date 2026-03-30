'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Music, 
  Disc, 
  Users, 
  Smartphone, 
  Book, 
  Video, 
  Share2,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Crown,
  Shield,
  User,
  CheckCircle,
  Image as ImageIcon,
  Youtube,
  Train,
  Plane,
  Wifi,
  Gem,
  Gamepad,
  Coins,
  Shirt,
  Mic,
  Drum,
  Download
} from 'lucide-react';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { services, shopItems, downloadCategories } from '@/lib/music-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'garysyk', label: 'Garysyk mp3', icon: Music, hasNew: true },
  { id: 'beat', label: 'Beat', icon: Drum, hasNew: true },
  { id: 'alboom', label: 'Alboom', icon: Disc },
  { id: 'artist', label: 'Artist', icon: Users },
  { id: 'android', label: 'Android', icon: Smartphone, hasNew: true },
  { id: 'kitaphana', label: 'Kitaphana', icon: Book, hasNew: true },
  { id: 'wideo', label: 'Wideo', icon: Video, hasNew: true },
  { id: 'kullanicilar', label: 'Kullanicilar', icon: Users },
  { id: 'sosial', label: 'Sosial media', icon: Share2 },
];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Image: ImageIcon,
  Video: Video,
  Youtube: Youtube,
  Train: Train,
  Plane: Plane,
  Smartphone: Smartphone,
  Wifi: Wifi,
  Gem: Gem,
  Gamepad: Gamepad,
  Crown: Crown,
  Coins: Coins,
  Shirt: Shirt,
  Mic: Mic,
  Drum: Drum,
  Music: Music,
  Disc: Disc,
  Book: Book,
};

export default function LeftSidebar() {
  const { currentUser, activeSection, setActiveSection, sidebarCollapsed, toggleSidebar, newItemsCount, openEditProfileModal } = useMusicPlayer();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'Admin': return <Crown className="w-3 h-3 text-yellow-500" />;
      case 'Moderator': return <Shield className="w-3 h-3 text-blue-500" />;
      default: return <User className="w-3 h-3 text-gray-400" />;
    }
  };

  const getSubscriptionBadge = (subscription: string) => {
    switch (subscription) {
      case 'VIP': return <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs">VIP</Badge>;
      case 'Premium': return <Badge className="bg-[#1DB954] text-white text-xs">Premium</Badge>;
      default: return <Badge variant="outline" className="text-gray-400 text-xs">Free</Badge>;
    }
  };

  const toggleExpand = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 80 : 280 }}
      className="bg-[#000000] h-full flex flex-col border-r border-gray-800/50 relative"
    >
      {/* User Profile Section */}
      <div 
        className="p-4 border-b border-gray-800/50 cursor-pointer hover:bg-gray-800/30 transition-colors"
        onClick={openEditProfileModal}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="w-12 h-12 border-2 border-[#1DB954]">
              <AvatarImage src={currentUser.avatar} alt={currentUser.username} />
              <AvatarFallback>{currentUser.username[0]}</AvatarFallback>
            </Avatar>
            {currentUser.isOnline && (
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-black" />
            )}
          </div>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="flex-1 min-w-0"
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white truncate">{currentUser.username}</span>
                  {currentUser.isVerified && <CheckCircle className="w-4 h-4 text-[#1DB954]" />}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  {getRoleIcon(currentUser.role)}
                  {getSubscriptionBadge(currentUser.subscription)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-2">
        <nav className="px-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const count = item.hasNew ? newItemsCount[item.id as keyof typeof newItemsCount] : 0;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                  isActive 
                    ? "bg-[#1DB954]/20 text-[#1DB954]" 
                    : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <AnimatePresence>
                  {!sidebarCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="flex-1 text-left truncate"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {!sidebarCollapsed && count > 0 && (
                  <Badge className="bg-[#1DB954] text-white text-xs">
                    YENİ {count}
                  </Badge>
                )}
              </button>
            );
          })}
        </nav>

        {/* Special Sections */}
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 px-2 space-y-2"
            >
              {/* Hyzmatlar (Services) */}
              <div className="bg-gray-900/50 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleExpand('hyzmatlar')}
                  className="w-full flex items-center justify-between p-3 text-white hover:bg-gray-800/50 transition-colors"
                >
                  <span className="font-medium text-sm">Hyzmatlar</span>
                  {expandedSection === 'hyzmatlar' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                <AnimatePresence>
                  {expandedSection === 'hyzmatlar' && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 pb-2 space-y-1">
                        {services.map((service) => {
                          const Icon = iconMap[service.icon] || ImageIcon;
                          return (
                            <button
                              key={service.id}
                              className="w-full flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-white hover:bg-gray-800/30 rounded transition-colors text-sm"
                            >
                              <Icon className="w-4 h-4" />
                              <span>{service.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Dukan (Shop) */}
              <div className="bg-gray-900/50 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleExpand('dukan')}
                  className="w-full flex items-center justify-between p-3 text-white hover:bg-gray-800/50 transition-colors"
                >
                  <span className="font-medium text-sm">Dukan</span>
                  {expandedSection === 'dukan' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                <AnimatePresence>
                  {expandedSection === 'dukan' && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 pb-2 space-y-1">
                        {shopItems.map((item) => {
                          const Icon = iconMap[item.icon] || Crown;
                          return (
                            <button
                              key={item.id}
                              className="w-full flex items-center justify-between px-3 py-2 text-gray-400 hover:text-white hover:bg-gray-800/30 rounded transition-colors text-sm"
                            >
                              <div className="flex items-center gap-2">
                                <Icon className="w-4 h-4" />
                                <span>{item.name}</span>
                              </div>
                              <span className="text-[#1DB954] font-medium">{item.price} M</span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Özün ýükle (Download yourself) */}
              <div className="bg-gray-900/50 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleExpand('download')}
                  className="w-full flex items-center justify-between p-3 text-white hover:bg-gray-800/50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    <span className="font-medium text-sm">Özün ýükle</span>
                  </div>
                  {expandedSection === 'download' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                <AnimatePresence>
                  {expandedSection === 'download' && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 pb-2 space-y-1">
                        {downloadCategories.map((category) => {
                          const Icon = iconMap[category.icon] || Download;
                          return (
                            <button
                              key={category.id}
                              className="w-full flex items-center justify-between px-3 py-2 text-gray-400 hover:text-white hover:bg-gray-800/30 rounded transition-colors text-sm"
                            >
                              <div className="flex items-center gap-2">
                                <Icon className="w-4 h-4" />
                                <span>{category.name}</span>
                              </div>
                              <Badge variant="outline" className="text-xs">{category.count}</Badge>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </ScrollArea>

      {/* Collapse Toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute top-1/2 -right-3 w-6 h-6 bg-[#1DB954] rounded-full flex items-center justify-center text-black hover:scale-110 transition-transform shadow-lg z-10"
      >
        <ChevronLeft className={cn("w-4 h-4 transition-transform", sidebarCollapsed && "rotate-180")} />
      </button>

      {/* Footer */}
      {!sidebarCollapsed && (
        <div className="p-4 border-t border-gray-800/50 text-center">
          <p className="text-xs text-gray-500">All rights reserved HALYPAinc</p>
        </div>
      )}
    </motion.aside>
  );
}
