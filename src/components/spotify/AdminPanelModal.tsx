'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Music,
  Drum,
  Disc3,
  Smartphone,
  BookOpen,
  Video,
  Users,
  MessageCircle,
  FileCheck,
  Clock,
  CheckCircle,
  XCircle,
  Settings,
  BadgeCheck,
  User,
  Calendar,
  MapPin,
  FileImage,
  AlertCircle,
  Eye,
  Shield,
  Crown,
  Mail,
  Phone,
  Trash2,
  UserPlus,
  Ban,
  Star,
  Plus,
  Edit3,
  Mic2,
  Swords,
  Share2,
  Wrench,
  ShoppingCart,
  Download,
  Save,
  FolderOpen,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { platformUsers, User as UserType, artists, songs, albums } from '@/lib/music-data';

// Pending upload categories
const uploadCategories = [
  { id: 'rap', name: 'Rap', icon: Music, count: 5, color: 'text-[#1DB954]' },
  { id: 'garysyk-mp3', name: 'Garysyk MP3', icon: Music, count: 8, color: 'text-blue-400' },
  { id: 'beat', name: 'Beat', icon: Drum, count: 3, color: 'text-purple-400' },
  { id: 'album', name: 'Albom', icon: Disc3, count: 2, color: 'text-yellow-400' },
  { id: 'uygulama', name: 'Uygulama', icon: Smartphone, count: 1, color: 'text-cyan-400' },
  { id: 'kitap', name: 'Kitap', icon: BookOpen, count: 4, color: 'text-orange-400' },
  { id: 'wideo', name: 'Wideo', icon: Video, count: 6, color: 'text-red-400' },
];

// Mock pending uploads
const mockPendingUploads = [
  { id: '1', title: 'Türkmen Stan 2024', user: 'Rapper Ali', category: 'rap', date: '2024-01-15' },
  { id: '2', title: 'Yeni Beat Instrumental', user: 'BeatMaster', category: 'beat', date: '2024-01-15' },
  { id: '3', title: 'Watan Aýdym', user: 'MC Batyr', category: 'rap', date: '2024-01-14' },
  { id: '4', title: 'Mobile App v2', user: 'Developer', category: 'uygulama', date: '2024-01-14' },
];

// Mock verification requests
const mockVerificationRequests = [
  {
    id: 'v1',
    userId: 'user-2',
    realName: 'Selena',
    surname: 'Moon',
    birthDate: '1995-03-15',
    residence: 'Aşgabat, Türkmenistan',
    passportImage: 'https://picsum.photos/seed/passport1/400/300',
    reason: 'Men meşhur aýdymçy, profil belgisi maňa kömek eder',
    date: '2024-01-15',
    status: 'pending',
  },
  {
    id: 'v2',
    userId: 'user-3',
    realName: 'Ahmet',
    surname: 'Yılmaz',
    birthDate: '1992-07-22',
    residence: 'Daşoguz, Türkmenistan',
    passportImage: 'https://picsum.photos/seed/passport2/400/300',
    reason: 'Toparyň lideri, has ypokylykly bolar',
    date: '2024-01-14',
    status: 'pending',
  },
  {
    id: 'v3',
    userId: 'user-4',
    realName: 'Ayşe',
    surname: 'Kaya',
    birthDate: '1997-01-30',
    residence: 'Balkanabat, Türkmenistan',
    passportImage: 'https://picsum.photos/seed/passport3/400/300',
    reason: 'Saz ussady, tanylygy artyrmak isleýärin',
    date: '2024-01-13',
    status: 'pending',
  },
];

// Helper role areas
const helperAreas = [
  { id: 'chat', name: 'Online Sohbet', icon: MessageCircle, description: 'Sohbatda tertibi saklamak' },
  { id: 'forum', name: 'Forum', icon: Users, description: 'Forumda postlary gözden geçirmek' },
  { id: 'uploads', name: 'Yüklemeler', icon: FileCheck, description: 'Yüklemeleri tassyklamak' },
];

// Mock pending users (kayıt bekleyen kullanıcılar)
const mockPendingUsers = [
  {
    id: 'pending-1',
    username: 'Gozel_Aydymsy',
    email: 'gozel@example.com',
    phone: '+993 61 111222',
    gender: 'female',
    joinDate: '2025-01-20',
    status: 'pending',
  },
  {
    id: 'pending-2',
    username: 'Rapper_TM',
    email: 'rapper@example.com',
    phone: '+993 62 333444',
    gender: 'male',
    joinDate: '2025-01-19',
    status: 'pending',
  },
  {
    id: 'pending-3',
    username: 'Sazly_Gyz',
    email: 'sazly@example.com',
    phone: '+993 63 555666',
    gender: 'female',
    joinDate: '2025-01-18',
    status: 'pending',
  },
];

// Role config
const roleConfig = {
  admin: { label: 'Admin', color: 'text-red-500', bgColor: 'bg-red-500/20', icon: Shield },
  moderator: { label: 'Moderator', color: 'text-blue-500', bgColor: 'bg-blue-500/20', icon: Shield },
  user: { label: 'Ulanyjy', color: 'text-green-500', bgColor: 'bg-green-500/20', icon: User },
};

// Subscription config
const subscriptionConfig = {
  free: { label: 'Free', color: 'text-gray-400' },
  premium: { label: 'Premium', color: 'text-[#1DB954]', icon: Crown },
  vip: { label: 'VIP', color: 'text-yellow-500', icon: Crown },
};

// Content management categories
const contentCategories = [
  { id: 'songs', name: 'Aýdymlar', icon: Music, color: 'text-[#1DB954]' },
  { id: 'beats', name: 'Beatlar', icon: Drum, color: 'text-purple-400' },
  { id: 'albums', name: 'Albomlar', icon: Disc3, color: 'text-yellow-400' },
  { id: 'apps', name: 'Uygulamalar', icon: Smartphone, color: 'text-cyan-400' },
  { id: 'videos', name: 'Wideo', icon: Video, color: 'text-red-400' },
];

// Page management categories
const pageCategories = [
  { id: 'artists', name: 'Artistler', icon: Mic2, color: 'text-[#1DB954]' },
  { id: 'duels', name: 'Dueller', icon: Swords, color: 'text-red-400' },
  { id: 'social', name: 'Sosial media', icon: Share2, color: 'text-blue-400' },
  { id: 'services', name: 'Hyzmatlar', icon: Wrench, color: 'text-orange-400' },
  { id: 'shop', name: 'Dukan', icon: ShoppingCart, color: 'text-pink-400' },
  { id: 'downloads', name: 'Özün ýükle', icon: Download, color: 'text-cyan-400' },
];

interface AdminPanelModalProps {
  onClose: () => void;
}

export default function AdminPanelModal({ onClose }: AdminPanelModalProps) {
  const [activeSection, setActiveSection] = useState<'uploads' | 'verification' | 'helpers' | 'users' | 'content' | 'pages'>('uploads');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedHelperArea, setSelectedHelperArea] = useState<string | null>(null);
  const [verificationRequests, setVerificationRequests] = useState(mockVerificationRequests);
  const [viewingPassport, setViewingPassport] = useState<string | null>(null);
  const [helpers, setHelpers] = useState<Record<string, UserType[]>>({
    chat: [platformUsers[1], platformUsers[2]],
    forum: [platformUsers[3]],
    uploads: [platformUsers[4], platformUsers[5]],
  });
  const [pendingUsers, setPendingUsers] = useState(mockPendingUsers);
  
  // Content management state
  const [selectedContentCategory, setSelectedContentCategory] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState<string | null>(null);
  
  // Page management state
  const [selectedPageCategory, setSelectedPageCategory] = useState<string | null>(null);

  const admins = platformUsers.filter(u => u.role === 'admin');
  const moderators = platformUsers.filter(u => u.role === 'moderator');
  const regularUsers = platformUsers.filter(u => u.role === 'user');

  const addHelper = (area: string, userId: string) => {
    const user = platformUsers.find(u => u.id === userId);
    if (user && !helpers[area]?.find(h => h.id === userId)) {
      setHelpers(prev => ({
        ...prev,
        [area]: [...(prev[area] || []), user]
      }));
    }
  };

  const removeHelper = (area: string, userId: string) => {
    setHelpers(prev => ({
      ...prev,
      [area]: prev[area]?.filter(h => h.id !== userId) || []
    }));
  };

  const handleVerification = (requestId: string, approve: boolean) => {
    setVerificationRequests(prev => 
      prev.filter(r => r.id !== requestId)
    );
  };

  const handleUserApproval = (userId: string, approve: boolean) => {
    setPendingUsers(prev => prev.filter(u => u.id !== userId));
  };

  const pendingCount = verificationRequests.filter(r => r.status === 'pending').length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-gradient-to-b from-[#282828] to-[#181818] rounded-xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#3e3e3e]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-white text-xl font-bold">Admin Panel</h2>
              <p className="text-[#b3b3b3] text-xs">Ulgamyň hemme zadyny dolandyryň</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-black/40 rounded-full hover:bg-black/60 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex gap-1 p-2 border-b border-[#3e3e3e] overflow-x-auto">
          <button
            onClick={() => setActiveSection('uploads')}
            className={cn(
              'flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg font-semibold transition-all whitespace-nowrap text-sm',
              activeSection === 'uploads'
                ? 'bg-[#1DB954] text-black'
                : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
            )}
          >
            <FileCheck className="w-4 h-4" />
            Kabul bekleyän
          </button>
          <button
            onClick={() => setActiveSection('verification')}
            className={cn(
              'flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg font-semibold transition-all whitespace-nowrap text-sm relative',
              activeSection === 'verification'
                ? 'bg-blue-500 text-white'
                : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
            )}
          >
            <BadgeCheck className="w-4 h-4" />
            Verificasiýa
            {pendingCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                {pendingCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveSection('helpers')}
            className={cn(
              'flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg font-semibold transition-all whitespace-nowrap text-sm',
              activeSection === 'helpers'
                ? 'bg-purple-500 text-white'
                : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
            )}
          >
            <Users className="w-4 h-4" />
            Yardymçylar
          </button>
          <button
            onClick={() => setActiveSection('users')}
            className={cn(
              'flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg font-semibold transition-all whitespace-nowrap text-sm relative',
              activeSection === 'users'
                ? 'bg-amber-500 text-black'
                : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
            )}
          >
            <UserPlus className="w-4 h-4" />
            Ulanyjylar
            {pendingUsers.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
                {pendingUsers.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveSection('content')}
            className={cn(
              'flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg font-semibold transition-all whitespace-nowrap text-sm',
              activeSection === 'content'
                ? 'bg-pink-500 text-white'
                : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
            )}
          >
            <FolderOpen className="w-4 h-4" />
            Mazmun
          </button>
          <button
            onClick={() => setActiveSection('pages')}
            className={cn(
              'flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg font-semibold transition-all whitespace-nowrap text-sm',
              activeSection === 'pages'
                ? 'bg-cyan-500 text-black'
                : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
            )}
          >
            <Settings className="w-4 h-4" />
            Sahypalar
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {activeSection === 'uploads' && (
            <div className="space-y-4">
              {/* Category Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {uploadCategories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
                      className={cn(
                        'p-4 rounded-xl border transition-all text-left',
                        selectedCategory === category.id
                          ? 'bg-[#1DB954]/20 border-[#1DB954]'
                          : 'bg-[#181818] border-[#282828] hover:border-[#3e3e3e]'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <IconComponent className={cn('w-6 h-6', category.color)} />
                        <div>
                          <div className="text-white font-medium text-sm">{category.name}</div>
                          <div className="text-[#b3b3b3] text-xs">{category.count} sany</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Pending Uploads List */}
              {selectedCategory && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 space-y-2"
                >
                  <h3 className="text-white font-semibold mb-3">
                    {uploadCategories.find(c => c.id === selectedCategory)?.name} - Kabul bekleyän
                  </h3>
                  {mockPendingUploads
                    .filter(upload => upload.category === selectedCategory)
                    .map((upload) => (
                      <div
                        key={upload.id}
                        className="flex items-center gap-4 p-3 bg-[#181818] rounded-lg border border-[#282828]"
                      >
                        <div className="flex-1">
                          <div className="text-white font-medium">{upload.title}</div>
                          <div className="text-[#b3b3b3] text-sm">{upload.user} • {upload.date}</div>
                        </div>
                        <div className="flex gap-2">
                          <button className="flex items-center gap-1 px-3 py-1.5 bg-[#1DB954] text-black rounded-full text-sm font-semibold hover:bg-[#1ed760] transition-colors">
                            <CheckCircle className="w-4 h-4" />
                            Kabul
                          </button>
                          <button className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white rounded-full text-sm font-semibold hover:bg-red-600 transition-colors">
                            <XCircle className="w-4 h-4" />
                            Ret
                          </button>
                        </div>
                      </div>
                    ))}
                </motion.div>
              )}
            </div>
          )}

          {activeSection === 'verification' && (
            <div className="space-y-4">
              {/* Verification Requests Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold">Verificasiýa haýyşlary</h3>
                <span className="text-[#b3b3b3] text-sm">{verificationRequests.length} sany haýyş</span>
              </div>

              {verificationRequests.length === 0 ? (
                <div className="text-center py-12">
                  <BadgeCheck className="w-16 h-16 text-[#3e3e3e] mx-auto mb-4" />
                  <p className="text-[#b3b3b3]">Verificasiýa haýyşlary ýok</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {verificationRequests.map((request) => {
                    const requestUser = platformUsers.find(u => u.id === request.userId);
                    return (
                      <motion.div
                        key={request.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-[#181818] rounded-xl border border-[#282828] overflow-hidden"
                      >
                        {/* User Header */}
                        <div className="p-4 border-b border-[#282828] flex items-center gap-3">
                          <img
                            src={requestUser?.imageUrl || 'https://picsum.photos/seed/user/100/100'}
                            alt={requestUser?.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="text-white font-semibold">{requestUser?.name || 'Ulanyjy'}</div>
                            <div className="text-[#b3b3b3] text-xs">{request.date} senesinde haýyş</div>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/20 rounded-full">
                            <Clock className="w-4 h-4 text-blue-400" />
                            <span className="text-blue-400 text-sm">Garşylyar</span>
                          </div>
                        </div>

                        {/* Request Details */}
                        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4 text-[#1DB954]" />
                              <span className="text-[#b3b3b3] text-sm">Ady:</span>
                              <span className="text-white text-sm">{request.realName} {request.surname}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-[#1DB954]" />
                              <span className="text-[#b3b3b3] text-sm">Dogum senesi:</span>
                              <span className="text-white text-sm">{request.birthDate}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-[#1DB954]" />
                              <span className="text-[#b3b3b3] text-sm">Ýaşaýan ýeri:</span>
                              <span className="text-white text-sm">{request.residence}</span>
                            </div>
                          </div>

                          <div className="space-y-3">
                            {/* Passport Image */}
                            <div className="flex items-start gap-2">
                              <FileImage className="w-4 h-4 text-[#1DB954] mt-0.5" />
                              <div>
                                <span className="text-[#b3b3b3] text-sm block mb-2">Pasport suraty:</span>
                                <button
                                  onClick={() => setViewingPassport(request.passportImage)}
                                  className="flex items-center gap-2 px-3 py-2 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors"
                                >
                                  <Eye className="w-4 h-4 text-[#b3b3b3]" />
                                  <span className="text-white text-sm">Pasporty gör</span>
                                </button>
                              </div>
                            </div>

                            {/* Reason */}
                            <div className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-[#1DB954] mt-0.5" />
                              <div>
                                <span className="text-[#b3b3b3] text-sm block">Sebäbi:</span>
                                <span className="text-white text-sm">{request.reason}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="p-4 border-t border-[#282828] flex gap-3">
                          <button
                            onClick={() => handleVerification(request.id, true)}
                            className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#1DB954] text-black rounded-lg font-semibold hover:bg-[#1ed760] transition-colors"
                          >
                            <CheckCircle className="w-5 h-5" />
                            Tassykla
                          </button>
                          <button
                            onClick={() => handleVerification(request.id, false)}
                            className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
                          >
                            <XCircle className="w-5 h-5" />
                            Ret et
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeSection === 'helpers' && (
            <div className="space-y-4">
              {/* Helper Areas */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {helperAreas.map((area) => {
                  const IconComponent = area.icon;
                  const areaHelpers = helpers[area.id] || [];
                  return (
                    <button
                      key={area.id}
                      onClick={() => setSelectedHelperArea(selectedHelperArea === area.id ? null : area.id)}
                      className={cn(
                        'p-4 rounded-xl border transition-all text-left',
                        selectedHelperArea === area.id
                          ? 'bg-purple-500/20 border-purple-500'
                          : 'bg-[#181818] border-[#282828] hover:border-[#3e3e3e]'
                      )}
                    >
                      <IconComponent className="w-6 h-6 text-purple-400 mb-2" />
                      <div className="text-white font-medium">{area.name}</div>
                      <div className="text-[#b3b3b3] text-xs mt-1">{area.description}</div>
                      <div className="text-purple-400 text-sm mt-2">
                        {areaHelpers.length} yardymçy
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Helper Management */}
              {selectedHelperArea && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4"
                >
                  <h3 className="text-white font-semibold mb-3">
                    {helperAreas.find(a => a.id === selectedHelperArea)?.name} - Yardymçylar
                  </h3>
                  
                  {/* Current Helpers */}
                  <div className="mb-4">
                    <div className="text-[#b3b3b3] text-sm mb-2">Hazyrki yardymçylar:</div>
                    <div className="flex flex-wrap gap-2">
                      {helpers[selectedHelperArea]?.map((helper) => (
                        <div
                          key={helper.id}
                          className="flex items-center gap-2 px-3 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full"
                        >
                          <img
                            src={helper.imageUrl}
                            alt={helper.name}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                          <span className="text-white text-sm">{helper.name}</span>
                          <button
                            onClick={() => removeHelper(selectedHelperArea, helper.id)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      {(!helpers[selectedHelperArea] || helpers[selectedHelperArea].length === 0) && (
                        <span className="text-[#b3b3b3] text-sm">Yardymçy ýok</span>
                      )}
                    </div>
                  </div>

                  {/* Add Helper */}
                  <div>
                    <div className="text-[#b3b3b3] text-sm mb-2">Yardymçy goş:</div>
                    <div className="flex flex-wrap gap-2">
                      {regularUsers.slice(0, 6).map((user) => (
                        <button
                          key={user.id}
                          onClick={() => addHelper(selectedHelperArea, user.id)}
                          disabled={helpers[selectedHelperArea]?.find(h => h.id === user.id)}
                          className={cn(
                            'flex items-center gap-2 px-3 py-2 rounded-full transition-all',
                            helpers[selectedHelperArea]?.find(h => h.id === user.id)
                              ? 'bg-[#3e3e3e] text-[#b3b3b3] cursor-not-allowed'
                              : 'bg-[#282828] text-white hover:bg-[#3e3e3e]'
                          )}
                        >
                          <img
                            src={user.imageUrl}
                            alt={user.name}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                          <span className="text-sm">{user.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {activeSection === 'users' && (
            <div className="space-y-6">
              {/* Pending Users Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-400" />
                    Kabul bekleyän ulanyjylar
                  </h3>
                  <span className="text-[#b3b3b3] text-sm">{pendingUsers.length} sany haýyş</span>
                </div>

                {pendingUsers.length === 0 ? (
                  <div className="text-center py-8 bg-[#181818] rounded-xl border border-[#282828]">
                    <UserPlus className="w-12 h-12 text-[#3e3e3e] mx-auto mb-3" />
                    <p className="text-[#b3b3b3]">Kabul bekleyän ulanyjy ýok</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pendingUsers.map((pendingUser) => (
                      <motion.div
                        key={pendingUser.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-[#181818] rounded-xl border border-[#282828] p-4"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                            <User className="w-6 h-6 text-amber-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-white font-semibold">{pendingUser.username}</span>
                              <span className={cn(
                                'px-2 py-0.5 rounded-full text-xs',
                                pendingUser.gender === 'male' ? 'bg-blue-500/20 text-blue-400' : 'bg-pink-500/20 text-pink-400'
                              )}>
                                {pendingUser.gender === 'male' ? 'Erkek' : 'Zenan'}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                              <div className="flex items-center gap-2 text-[#b3b3b3]">
                                <Mail className="w-4 h-4" />
                                {pendingUser.email}
                              </div>
                              <div className="flex items-center gap-2 text-[#b3b3b3]">
                                <Phone className="w-4 h-4" />
                                {pendingUser.phone}
                              </div>
                            </div>
                            <div className="text-[#b3b3b3] text-xs mt-2">
                              {pendingUser.joinDate} senesinde hasap döretdi
                            </div>
                          </div>
                          <div className="flex gap-2 flex-shrink-0">
                            <button
                              onClick={() => handleUserApproval(pendingUser.id, true)}
                              className="flex items-center gap-1 px-3 py-2 bg-[#1DB954] text-black rounded-lg text-sm font-semibold hover:bg-[#1ed760] transition-colors"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Kabul
                            </button>
                            <button
                              onClick={() => handleUserApproval(pendingUser.id, false)}
                              className="flex items-center gap-1 px-3 py-2 bg-red-500 text-white rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors"
                            >
                              <XCircle className="w-4 h-4" />
                              Ret
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Admins Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold flex items-center gap-2">
                    <Shield className="w-5 h-5 text-red-400" />
                    Administratorlar
                  </h3>
                  <span className="text-[#b3b3b3] text-sm">{admins.length} sany</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {admins.map((admin) => {
                    const subConfig = subscriptionConfig[admin.subscription];
                    return (
                      <div
                        key={admin.id}
                        className="bg-[#181818] rounded-xl border border-red-500/30 p-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <img
                              src={admin.imageUrl}
                              alt={admin.name}
                              className="w-12 h-12 rounded-full object-cover border-2 border-red-500"
                            />
                            {admin.isVerified && (
                              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#1DB954] rounded-full flex items-center justify-center">
                                <BadgeCheck className="w-3 h-3 text-black" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-white font-semibold truncate">{admin.name}</span>
                              <Shield className="w-4 h-4 text-red-400 flex-shrink-0" />
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="px-2 py-0.5 bg-red-500/20 text-red-400 rounded-full text-xs">
                                Admin
                              </span>
                              {subConfig.icon && (
                                <subConfig.icon className={cn('w-3 h-3', subConfig.color)} />
                              )}
                              <span className={cn('text-xs', subConfig.color)}>{subConfig.label}</span>
                            </div>
                            {admin.rating && (
                              <div className="flex items-center gap-1 mt-1">
                                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                <span className="text-xs text-[#b3b3b3]">{admin.rating.toFixed(1)} ({admin.ratingCount})</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* All Users Table */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold flex items-center gap-2">
                    <User className="w-5 h-5 text-green-400" />
                    Ähli ulanyjylar
                  </h3>
                  <span className="text-[#b3b3b3] text-sm">{platformUsers.length} sany ulanyjy</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-[#b3b3b3] text-xs border-b border-[#282828]">
                        <th className="text-left py-3 px-2">Ulanyjy</th>
                        <th className="text-left py-3 px-2">Rol</th>
                        <th className="text-left py-3 px-2">Abonelik</th>
                        <th className="text-left py-3 px-2">Status</th>
                        <th className="text-left py-3 px-2">Rating</th>
                        <th className="text-right py-3 px-2">Hereket</th>
                      </tr>
                    </thead>
                    <tbody>
                      {platformUsers.map((user) => {
                        const role = roleConfig[user.role];
                        const subConfig = subscriptionConfig[user.subscription];
                        const RoleIcon = role.icon;
                        return (
                          <tr key={user.id} className="border-b border-[#282828] hover:bg-[#181818]">
                            <td className="py-3 px-2">
                              <div className="flex items-center gap-2">
                                <div className="relative">
                                  <img
                                    src={user.imageUrl}
                                    alt={user.name}
                                    className="w-8 h-8 rounded-full object-cover"
                                  />
                                  {user.isVerified && (
                                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#1DB954] rounded-full flex items-center justify-center">
                                      <BadgeCheck className="w-2 h-2 text-black" />
                                    </div>
                                  )}
                                </div>
                                <div>
                                  <div className="text-white text-sm font-medium">{user.name}</div>
                                  <div className="text-[#b3b3b3] text-xs">{user.joinDate}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-2">
                              <span className={cn(
                                'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs',
                                role.bgColor, role.color
                              )}>
                                <RoleIcon className="w-3 h-3" />
                                {role.label}
                              </span>
                            </td>
                            <td className="py-3 px-2">
                              <div className="flex items-center gap-1">
                                {subConfig.icon && (
                                  <subConfig.icon className={cn('w-3 h-3', subConfig.color)} />
                                )}
                                <span className={cn('text-xs', subConfig.color)}>{subConfig.label}</span>
                              </div>
                            </td>
                            <td className="py-3 px-2">
                              <span className={cn(
                                'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs',
                                user.status === 'online' ? 'bg-green-500/20 text-green-400' :
                                user.status === 'away' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-gray-500/20 text-gray-400'
                              )}>
                                <div className={cn(
                                  'w-1.5 h-1.5 rounded-full',
                                  user.status === 'online' ? 'bg-green-400' :
                                  user.status === 'away' ? 'bg-yellow-400' :
                                  'bg-gray-400'
                                )} />
                                {user.status === 'online' ? 'Online' :
                                 user.status === 'away' ? 'Away' : 'Offline'}
                              </span>
                            </td>
                            <td className="py-3 px-2">
                              {user.rating ? (
                                <div className="flex items-center gap-1">
                                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                  <span className="text-xs text-white">{user.rating.toFixed(1)}</span>
                                  <span className="text-xs text-[#b3b3b3]">({user.ratingCount})</span>
                                </div>
                              ) : (
                                <span className="text-xs text-[#b3b3b3]">-</span>
                              )}
                            </td>
                            <td className="py-3 px-2 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <button className="p-1.5 rounded-lg hover:bg-[#282828] transition-colors text-[#b3b3b3] hover:text-white">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button className="p-1.5 rounded-lg hover:bg-[#282828] transition-colors text-[#b3b3b3] hover:text-amber-400">
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button className="p-1.5 rounded-lg hover:bg-[#282828] transition-colors text-[#b3b3b3] hover:text-red-400">
                                  <Ban className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'content' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold">Mazmuny dolandyrmak</h3>
                <p className="text-[#b3b3b3] text-xs">Aýdymlar, Beatlar, Albomlar, Uygulamalar, Wideo</p>
              </div>

              {/* Content Categories */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {contentCategories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedContentCategory(selectedContentCategory === category.id ? null : category.id)}
                      className={cn(
                        'p-4 rounded-xl border transition-all text-center',
                        selectedContentCategory === category.id
                          ? 'bg-pink-500/20 border-pink-500'
                          : 'bg-[#181818] border-[#282828] hover:border-[#3e3e3e]'
                      )}
                    >
                      <IconComponent className={cn('w-8 h-8 mx-auto mb-2', category.color)} />
                      <div className="text-white font-medium text-sm">{category.name}</div>
                    </button>
                  );
                })}
              </div>

              {/* Content Management */}
              {selectedContentCategory && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-semibold">
                      {contentCategories.find(c => c.id === selectedContentCategory)?.name}
                    </h4>
                    <button
                      onClick={() => setShowAddForm(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded-lg font-semibold text-sm hover:bg-pink-600 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Täze goş
                    </button>
                  </div>

                  {/* Add Form */}
                  {showAddForm && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-[#181818] rounded-xl border border-[#282828] p-4"
                    >
                      <h5 className="text-white font-semibold mb-4">Täze mazmun goş</h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {selectedContentCategory === 'songs' && (
                          <>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Aýdym ady</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="Aýdym adyny ýazyň" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Artist</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="Artist adyny ýazyň" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Albom</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="Albom adyny ýazyň" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Faýl URL</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="https://..." />
                            </div>
                          </>
                        )}
                        {selectedContentCategory === 'beats' && (
                          <>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Beat ady</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="Beat adyny ýazyň" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Producer</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="Producer adyny ýazyň" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">BPM</label>
                              <input type="number" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="120" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Faýl URL</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="https://..." />
                            </div>
                          </>
                        )}
                        {selectedContentCategory === 'albums' && (
                          <>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Albom ady</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="Albom adyny ýazyň" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Artist</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="Artist adyny ýazyň" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Ýyl</label>
                              <input type="number" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="2025" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Cap URL</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="https://..." />
                            </div>
                          </>
                        )}
                        {selectedContentCategory === 'apps' && (
                          <>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Uygulama ady</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="Uygulama adyny ýazyň" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Wersiýa</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="1.0.0" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Boyut</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="50 MB" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Faýl URL</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="https://..." />
                            </div>
                          </>
                        )}
                        {selectedContentCategory === 'videos' && (
                          <>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Wideo ady</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="Wideo adyny ýazyň" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Kategoriýa</label>
                              <select className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none">
                                <option>Klip</option>
                                <option>Film</option>
                                <option>Sargyt</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Uzynlyk</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="3:45" />
                            </div>
                            <div>
                              <label className="text-[#b3b3b3] text-sm block mb-1">Faýl URL</label>
                              <input type="text" className="w-full bg-[#282828] text-white px-3 py-2 rounded-lg border border-[#3e3e3e] focus:border-pink-500 outline-none" placeholder="https://..." />
                            </div>
                          </>
                        )}
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button
                          onClick={() => setShowAddForm(false)}
                          className="px-4 py-2 bg-[#3e3e3e] text-white rounded-lg font-semibold text-sm hover:bg-[#4e4e4e] transition-colors"
                        >
                          Goýbolsun
                        </button>
                        <button
                          onClick={() => setShowAddForm(false)}
                          className="flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded-lg font-semibold text-sm hover:bg-pink-600 transition-colors"
                        >
                          <Save className="w-4 h-4" />
                          Ýatda sakla
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Content List */}
                  <div className="space-y-2">
                    {selectedContentCategory === 'songs' && songs.slice(0, 5).map((song) => (
                      <div key={song.id} className="flex items-center gap-3 p-3 bg-[#181818] rounded-lg border border-[#282828]">
                        <img src={song.coverUrl} alt={song.title} className="w-12 h-12 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="text-white font-medium truncate">{song.title}</div>
                          <div className="text-[#b3b3b3] text-sm">{song.artist}</div>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 rounded-lg hover:bg-[#282828] transition-colors text-[#b3b3b3] hover:text-amber-400">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-[#282828] transition-colors text-[#b3b3b3] hover:text-red-400">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                    {selectedContentCategory === 'albums' && albums.slice(0, 5).map((album) => (
                      <div key={album.id} className="flex items-center gap-3 p-3 bg-[#181818] rounded-lg border border-[#282828]">
                        <img src={album.coverUrl} alt={album.title} className="w-12 h-12 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="text-white font-medium truncate">{album.title}</div>
                          <div className="text-[#b3b3b3] text-sm">{album.artist} • {album.releaseYear}</div>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 rounded-lg hover:bg-[#282828] transition-colors text-[#b3b3b3] hover:text-amber-400">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-[#282828] transition-colors text-[#b3b3b3] hover:text-red-400">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                    {(selectedContentCategory === 'beats' || selectedContentCategory === 'apps' || selectedContentCategory === 'videos') && (
                      <div className="text-center py-8 bg-[#181818] rounded-xl border border-[#282828]">
                        <p className="text-[#b3b3b3]">Heniz mazmun ýok. Täze mazmun goşuň.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {activeSection === 'pages' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold">Sahypalary dolandyrmak</h3>
                <p className="text-[#b3b3b3] text-xs">Artistler, Dueller, Sosial media, Hyzmatlar, Dukan, Özün ýükle</p>
              </div>

              {/* Page Categories */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {pageCategories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedPageCategory(selectedPageCategory === category.id ? null : category.id)}
                      className={cn(
                        'p-4 rounded-xl border transition-all text-center',
                        selectedPageCategory === category.id
                          ? 'bg-cyan-500/20 border-cyan-500'
                          : 'bg-[#181818] border-[#282828] hover:border-[#3e3e3e]'
                      )}
                    >
                      <IconComponent className={cn('w-8 h-8 mx-auto mb-2', category.color)} />
                      <div className="text-white font-medium text-sm">{category.name}</div>
                    </button>
                  );
                })}
              </div>

              {/* Page Management */}
              {selectedPageCategory && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-semibold">
                      {pageCategories.find(c => c.id === selectedPageCategory)?.name}
                    </h4>
                    <button
                      className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-black rounded-lg font-semibold text-sm hover:bg-cyan-400 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Täze goş
                    </button>
                  </div>

                  {/* Artists List */}
                  {selectedPageCategory === 'artists' && artists.map((artist) => (
                    <div key={artist.id} className="flex items-center gap-3 p-3 bg-[#181818] rounded-lg border border-[#282828]">
                      <img src={artist.imageUrl} alt={artist.name} className="w-12 h-12 rounded-full object-cover" />
                      <div className="flex-1 min-w-0">
                        <div className="text-white font-medium truncate">{artist.name}</div>
                        <div className="text-[#b3b3b3] text-sm">{artist.followers.toLocaleString()} followers</div>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 rounded-lg hover:bg-[#282828] transition-colors text-[#b3b3b3] hover:text-amber-400">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-[#282828] transition-colors text-[#b3b3b3] hover:text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Other Pages */}
                  {selectedPageCategory !== 'artists' && (
                    <div className="text-center py-8 bg-[#181818] rounded-xl border border-[#282828]">
                      <p className="text-[#b3b3b3]">Bu sahypanyň mazmunyny düzlemek üçin redaktora geçiň.</p>
                      <button className="mt-4 flex items-center gap-2 mx-auto px-4 py-2 bg-cyan-500 text-black rounded-lg font-semibold text-sm hover:bg-cyan-400 transition-colors">
                        <Edit3 className="w-4 h-4" />
                        Sahypany düzle
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          )}
        </div>

        {/* Passport View Modal */}
        <AnimatePresence>
          {viewingPassport && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-[70] flex items-center justify-center p-4"
              onClick={() => setViewingPassport(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-2xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setViewingPassport(null)}
                  className="absolute -top-10 right-0 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
                <img
                  src={viewingPassport}
                  alt="Pasport"
                  className="w-full rounded-lg object-contain"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                  <p className="text-white text-sm text-center">
                    Pasport suraty - Diňe administrasiýa üçin
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
