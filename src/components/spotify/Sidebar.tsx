'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Music,
  Disc3,
  Mic2,
  Users,
  Share2,
  Wrench,
  ShoppingCart,
  Download,
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
  Crown,
  Shield,
  User,
  X,
  Swords,
  Video,
  Drum,
  Smartphone,
  Puzzle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { Button } from '@/components/ui/button';
import { currentUser, User as UserType } from '@/lib/music-data';
import UserProfileModal from './UserProfileModal';
import EditProfileModal from './EditProfileModal';
import AdminPanelModal from './AdminPanelModal';
import SocialMediaEditModal from './SocialMediaEditModal';
import LoginModal from './LoginModal';
import { LogIn, UserPlus } from 'lucide-react';

// Days after which "NEW" badge should disappear
const NEW_BADGE_DURATION_DAYS = 7;

// Helper function to check if item is still "new"
function isNewItem(addedDate: string): boolean {
  const added = new Date(addedDate);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - added.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays <= NEW_BADGE_DURATION_DAYS;
}

// Navigation items with metadata
const navItems = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'garysyk-mp3', icon: Music, label: 'Garysyk mp3', addedDate: '2025-01-14', newCount: 12 },
  { id: 'beat', icon: Drum, label: 'Beat', addedDate: '2025-01-20', newCount: 5 },
  { id: 'alboom', icon: Disc3, label: 'Alboom' },
  { id: 'artist', icon: Mic2, label: 'Artist' },
  { id: 'duel', icon: Swords, label: 'Duel' },
  { id: 'uygulama', icon: Smartphone, label: 'Uygulama', addedDate: '2025-01-18', newCount: 3 },
  { id: 'wideo', icon: Video, label: 'Wideo', addedDate: '2025-01-19', newCount: 8 },
  { id: 'bulmaca', icon: Puzzle, label: 'Bulmaca', addedDate: '2026-03-22', newCount: 10 },
  { id: 'kullanicilar', icon: Users, label: 'Kullanicilar' },
  { id: 'sosial-media', icon: Share2, label: 'Sosial media' },
  { id: 'hyzmatlar', icon: Wrench, label: 'Hyzmatlar' },
  { id: 'dukan', icon: ShoppingCart, label: 'Dukan' },
  { id: 'ozun-yukle', icon: Download, label: 'Özün ýükle' },
];

const roleConfig = {
  admin: { label: 'Admin', color: 'text-red-500', bgColor: 'bg-red-500/20', icon: Shield },
  moderator: { label: 'Moderator', color: 'text-blue-500', bgColor: 'bg-blue-500/20', icon: Shield },
  user: { label: 'Ulanyjy', color: 'text-green-500', bgColor: 'bg-green-500/20', icon: User },
};

const subscriptionConfig = {
  free: { label: 'Free', color: 'text-gray-400' },
  premium: { label: 'Premium', color: 'text-[#1DB954]', icon: Crown },
  vip: { label: 'VIP', color: 'text-yellow-500', icon: Crown },
};

// Custom hook for managing viewed items
function useViewedItems() {
  const [viewedItems, setViewedItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Load viewed items from localStorage
    const stored = localStorage.getItem('halypa-viewed-items');
    if (stored) {
      setViewedItems(new Set(JSON.parse(stored)));
    }
  }, []);

  const markAsViewed = (itemId: string) => {
    setViewedItems(prev => {
      const updated = new Set(prev);
      updated.add(itemId);
      localStorage.setItem('halypa-viewed-items', JSON.stringify([...updated]));
      return updated;
    });
  };

  return { viewedItems, markAsViewed };
}

// Check if item should show "NEW" badge
function shouldShowNewBadge(item: typeof navItems[0], viewedItems: Set<string>): { show: boolean; count: number } {
  if (!item.addedDate || !item.newCount) {
    return { show: false, count: 0 };
  }
  
  // If user already viewed this item, don't show badge
  if (viewedItems.has(item.id)) {
    return { show: false, count: 0 };
  }
  
  // Check if item is still within the "new" period
  const isNew = isNewItem(item.addedDate);
  
  return { show: isNew, count: item.newCount };
}

// Mobile Menu Component
interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: string;
  onNavigate: (view: string) => void;
}

function MobileMenu({ isOpen, onClose, currentView, onNavigate }: MobileMenuProps) {
  const { isLoggedIn, loggedInUser, openLoginModal, logout } = useMusicPlayer();
  const user = isLoggedIn && loggedInUser ? loggedInUser : currentUser;
  const role = roleConfig[user.role];
  const subscription = subscriptionConfig[user.subscription];
  const RoleIcon = role.icon;
  const { viewedItems, markAsViewed } = useViewedItems();
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showSocialMediaEdit, setShowSocialMediaEdit] = useState(false);

  const handleNavClick = (itemId: string) => {
    markAsViewed(itemId);
    onNavigate(itemId);
  };

  const handleProfileClick = () => {
    setShowProfileModal(true);
  };

  const handleEditProfile = () => {
    setShowProfileModal(false);
    setShowEditModal(true);
  };

  const handleSaveProfile = (updatedData: Partial<UserType>) => {
    console.log('Saving profile:', updatedData);
  };

  const handleAdminPanel = () => {
    setShowProfileModal(false);
    setShowAdminPanel(true);
  };

  const handleSocialMediaEdit = () => {
    setShowProfileModal(false);
    setShowSocialMediaEdit(true);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/80 z-40 lg:hidden"
            />
            
            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-[280px] bg-black z-50 lg:hidden flex flex-col"
            >
              {/* Close Button */}
              <div className="flex items-center justify-between p-4 border-b border-[#282828]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#1DB954] rounded-lg flex items-center justify-center">
                    <span className="text-black font-bold text-lg">H</span>
                  </div>
                  <span className="text-xl font-bold text-white">HALYPA</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="text-white hover:bg-[#282828]"
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>

              {/* User Profile - Clickable OR Login/Register Buttons */}
              <div className="p-4 border-b border-[#282828]">
                {isLoggedIn ? (
                  <div 
                    className="cursor-pointer hover:bg-[#282828]/50 rounded-lg p-1 -m-1 transition-colors"
                    onClick={handleProfileClick}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={user.imageUrl}
                          alt={user.name}
                          className="w-12 h-12 rounded-full object-cover border-2 border-[#1DB954]"
                        />
                        {user.isVerified && (
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#1DB954] rounded-full flex items-center justify-center">
                            <BadgeCheck className="w-3 h-3 text-black" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-white truncate">{user.name}</span>
                          {user.isVerified && (
                            <BadgeCheck className="w-4 h-4 text-[#1DB954] flex-shrink-0" />
                          )}
                        </div>
                        <div className={cn(
                          "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold mt-1",
                          role.bgColor, role.color
                        )}>
                          <RoleIcon className="w-3 h-3" />
                          {role.label}
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          {subscription.icon && (
                            <subscription.icon className={cn("w-3 h-3", subscription.color)} />
                          )}
                          <span className={cn("text-[10px] font-semibold", subscription.color)}>
                            {subscription.label}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <button
                      onClick={openLoginModal}
                      className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#1DB954] text-black rounded-full font-semibold text-sm hover:bg-[#1ed760] transition-colors"
                    >
                      <LogIn className="w-4 h-4" />
                      Giriş et
                    </button>
                    <button
                      onClick={openLoginModal}
                      className="w-full flex items-center justify-center gap-2 py-2.5 bg-transparent border border-[#b3b3b3] text-white rounded-full font-semibold text-sm hover:border-white hover:bg-[#282828] transition-colors"
                    >
                      <UserPlus className="w-4 h-4" />
                      Agza bol
                    </button>
                  </div>
                )}
              </div>

              {/* Navigation */}
              <nav className="flex-1 overflow-y-auto px-2 py-2">
                <div className="space-y-1">
                  {navItems.map((item) => {
                    const badgeInfo = shouldShowNewBadge(item, viewedItems);
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={cn(
                          'flex items-center gap-4 w-full px-3 py-3 rounded-lg transition-colors duration-200',
                          currentView === item.id 
                            ? 'bg-[#282828] text-white' 
                            : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]/50'
                        )}
                      >
                        <item.icon className="w-6 h-6 flex-shrink-0" />
                        <span className="font-semibold flex-1 text-left">{item.label}</span>
                        {badgeInfo.show && (
                          <span className="flex items-center gap-1 text-[8px] bg-red-500 text-white px-1.5 py-0.5 rounded font-bold">
                            YENİ {badgeInfo.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* User Profile Modal (Own Profile) */}
      <AnimatePresence>
        {showProfileModal && (
          <UserProfileModal
            user={user}
            isOwnProfile={true}
            onClose={() => setShowProfileModal(false)}
            onEditProfile={handleEditProfile}
            onAdminPanel={handleAdminPanel}
            onSocialMediaEdit={handleSocialMediaEdit}
          />
        )}
      </AnimatePresence>

      {/* Admin Panel Modal */}
      <AnimatePresence>
        {showAdminPanel && (
          <AdminPanelModal
            onClose={() => setShowAdminPanel(false)}
          />
        )}
      </AnimatePresence>

      {/* Social Media Edit Modal */}
      <AnimatePresence>
        {showSocialMediaEdit && (
          <SocialMediaEditModal
            onClose={() => setShowSocialMediaEdit(false)}
          />
        )}
      </AnimatePresence>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {showEditModal && (
          <EditProfileModal
            user={user}
            onClose={() => setShowEditModal(false)}
            onSave={handleSaveProfile}
          />
        )}
      </AnimatePresence>

      {/* Login Modal */}
      <LoginModal />
    </>
  );
}

export default function Sidebar() {
  const { 
    currentView, 
    setCurrentView, 
    sidebarCollapsed,
    toggleSidebar,
    mobileMenuOpen,
    closeMobileMenu,
    isLoggedIn,
    loggedInUser,
    openLoginModal,
    logout,
  } = useMusicPlayer();
  
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showSocialMediaEdit, setShowSocialMediaEdit] = useState(false);
  const user = isLoggedIn && loggedInUser ? loggedInUser : currentUser;
  const role = roleConfig[user.role];
  const subscription = subscriptionConfig[user.subscription];
  const RoleIcon = role.icon;
  const { viewedItems, markAsViewed } = useViewedItems();

  const handleNavClick = (viewId: string) => {
    markAsViewed(viewId);
    setCurrentView(viewId);
    closeMobileMenu();
  };

  const handleProfileClick = () => {
    setShowProfileModal(true);
  };

  const handleEditProfile = () => {
    setShowProfileModal(false);
    setShowEditModal(true);
  };

  const handleSaveProfile = (updatedData: Partial<UserType>) => {
    console.log('Saving profile:', updatedData);
  };

  const handleAdminPanel = () => {
    setShowProfileModal(false);
    setShowAdminPanel(true);
  };

  const handleSocialMediaEdit = () => {
    setShowProfileModal(false);
    setShowSocialMediaEdit(true);
  };

  return (
    <>
      {/* Mobile Menu */}
      <MobileMenu 
        isOpen={mobileMenuOpen}
        onClose={closeMobileMenu}
        currentView={currentView}
        onNavigate={handleNavClick}
      />

      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarCollapsed ? 80 : 280 }}
        transition={{ duration: 0.2 }}
        className="hidden lg:flex flex-col h-full bg-black text-white"
      >
        {/* User Profile Section - Clickable OR Login/Register Buttons */}
        <div className="flex-shrink-0 p-4 border-b border-[#282828]">
          {isLoggedIn ? (
            <div 
              className="cursor-pointer hover:bg-[#282828]/50 rounded-lg p-1 -m-1 transition-colors"
              onClick={handleProfileClick}
            >
              {!sidebarCollapsed ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3"
                >
                  {/* User Avatar */}
                  <div className="relative">
                    <img
                      src={user.imageUrl}
                      alt={user.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#1DB954]"
                    />
                    {user.isVerified && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#1DB954] rounded-full flex items-center justify-center">
                        <BadgeCheck className="w-3 h-3 text-black" />
                      </div>
                    )}
                  </div>
                  
                  {/* User Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-white truncate">{user.name}</span>
                      {user.isVerified && (
                        <BadgeCheck className="w-4 h-4 text-[#1DB954] flex-shrink-0" />
                      )}
                    </div>
                    
                    {/* Role Badge */}
                    <div className={cn(
                      "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold mt-1",
                      role.bgColor, role.color
                    )}>
                      <RoleIcon className="w-3 h-3" />
                      {role.label}
                    </div>
                    
                    {/* Subscription */}
                    <div className="flex items-center gap-1 mt-1">
                      {subscription.icon && (
                        <subscription.icon className={cn("w-3 h-3", subscription.color)} />
                      )}
                      <span className={cn("text-[10px] font-semibold", subscription.color)}>
                        {subscription.label}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Collapsed Profile */
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <img
                      src={user.imageUrl}
                      alt={user.name}
                      className="w-10 h-10 rounded-full object-cover border-2 border-[#1DB954]"
                    />
                    {user.isVerified && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[#1DB954] rounded-full flex items-center justify-center">
                        <BadgeCheck className="w-2.5 h-2.5 text-black" />
                      </div>
                    )}
                  </div>
                  {user.role === 'admin' && (
                    <Shield className="w-3 h-3 text-red-500 mt-1" />
                  )}
                </div>
              )}
            </div>
          ) : (
            /* Login/Register Buttons */
            !sidebarCollapsed ? (
              <div className="space-y-2">
                <button
                  onClick={openLoginModal}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#1DB954] text-black rounded-full font-semibold text-sm hover:bg-[#1ed760] transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  Giriş et
                </button>
                <button
                  onClick={openLoginModal}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-transparent border border-[#b3b3b3] text-white rounded-full font-semibold text-sm hover:border-white hover:bg-[#282828] transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  Agza bol
                </button>
              </div>
            ) : (
              /* Collapsed Login Button */
              <div className="flex flex-col items-center gap-2">
                <button
                  onClick={openLoginModal}
                  className="w-10 h-10 bg-[#1DB954] rounded-full flex items-center justify-center hover:bg-[#1ed760] transition-colors"
                >
                  <LogIn className="w-5 h-5 text-black" />
                </button>
              </div>
            )
          )}
        </div>

        {/* Navigation - Scrollable */}
        <nav className="flex-1 overflow-y-auto px-2 min-h-0">
          <div className="space-y-1">
            {navItems.map((item) => {
              const badgeInfo = shouldShowNewBadge(item, viewedItems);
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={cn(
                    'relative flex items-center gap-4 w-full px-3 py-3 rounded-lg transition-colors duration-200',
                    currentView === item.id 
                      ? 'bg-[#282828] text-white' 
                      : 'text-[#b3b3b3] hover:text-white',
                    sidebarCollapsed && 'justify-center'
                  )}
                >
                  <item.icon className="w-6 h-6 flex-shrink-0" />
                  {!sidebarCollapsed && (
                    <>
                      <span className="font-semibold flex-1 text-left">{item.label}</span>
                      {badgeInfo.show && (
                        <span className="flex items-center gap-1 text-[8px] bg-red-500 text-white px-1.5 py-0.5 rounded font-bold whitespace-nowrap">
                          YENİ {badgeInfo.count}
                        </span>
                      )}
                    </>
                  )}
                  {sidebarCollapsed && badgeInfo.show && (
                    <div className="absolute top-1.5 right-1.5 flex items-center justify-center min-w-[14px] h-3.5 bg-red-500 rounded-full">
                      <span className="text-[7px] text-white font-bold px-1">{badgeInfo.count}</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </motion.aside>

      {/* User Profile Modal (Own Profile) - Desktop */}
      <AnimatePresence>
        {showProfileModal && (
          <UserProfileModal
            user={user}
            isOwnProfile={true}
            onClose={() => setShowProfileModal(false)}
            onEditProfile={handleEditProfile}
            onAdminPanel={handleAdminPanel}
            onSocialMediaEdit={handleSocialMediaEdit}
          />
        )}
      </AnimatePresence>

      {/* Admin Panel Modal */}
      <AnimatePresence>
        {showAdminPanel && (
          <AdminPanelModal
            onClose={() => setShowAdminPanel(false)}
          />
        )}
      </AnimatePresence>

      {/* Social Media Edit Modal */}
      <AnimatePresence>
        {showSocialMediaEdit && (
          <SocialMediaEditModal
            onClose={() => setShowSocialMediaEdit(false)}
          />
        )}
      </AnimatePresence>

      {/* Edit Profile Modal - Desktop */}
      <AnimatePresence>
        {showEditModal && (
          <EditProfileModal
            user={user}
            onClose={() => setShowEditModal(false)}
            onSave={handleSaveProfile}
          />
        )}
      </AnimatePresence>

      {/* Login Modal */}
      <LoginModal />
    </>
  );
}
