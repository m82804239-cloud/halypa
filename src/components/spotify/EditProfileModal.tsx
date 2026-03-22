'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Camera,
  BadgeCheck,
  Crown,
  Shield,
  User,
  Plus,
  Trash2,
  Users,
  Gift,
  HeartHandshake,
  UserPlus,
  AlertCircle,
  Phone,
  Instagram,
  Facebook,
  Youtube,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { User as UserType, platformUsers, SocialMedia, SocialMediaFollowers } from '@/lib/music-data';
import VerificationRequestModal from './VerificationRequestModal';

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

interface EditProfileModalProps {
  user: UserType;
  onClose: () => void;
  onSave: (updatedUser: Partial<UserType>) => void;
}

export default function EditProfileModal({ user, onClose, onSave }: EditProfileModalProps) {
  const [formData, setFormData] = useState({
    name: user.name,
    realName: user.realName || '',
    surname: user.surname || '',
    bio: user.bio || '',
    gender: user.gender || 'male',
    phone: user.phone || '',
    socialMedia: {
      imo: user.socialMedia?.imo || undefined,
      instagram: user.socialMedia?.instagram || undefined,
      telegram: user.socialMedia?.telegram || undefined,
      tiktok: user.socialMedia?.tiktok || undefined,
      vk: user.socialMedia?.vk || undefined,
      x: user.socialMedia?.x || undefined,
      ok: user.socialMedia?.ok || undefined,
      threads: user.socialMedia?.threads || undefined,
      facebook: user.socialMedia?.facebook || undefined,
      youtube: user.socialMedia?.youtube || undefined,
    } as SocialMedia,
    hobbies: user.hobbies || [],
    badHabits: user.badHabits || [],
  });
  const [newHobby, setNewHobby] = useState('');
  const [newBadHabit, setNewBadHabit] = useState('');
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const role = roleConfig[user.role || 'user'];
  const subscription = subscriptionConfig[user.subscription || 'free'];
  const RoleIcon = role.icon;

  // Get friends info
  const friendsInfo = user.friends
    ?.map((friendId) => platformUsers.find((u) => u.id === friendId))
    .filter(Boolean) as UserType[] | undefined;

  const handleAddHobby = () => {
    if (newHobby.trim() && !formData.hobbies.includes(newHobby.trim())) {
      setFormData({ ...formData, hobbies: [...formData.hobbies, newHobby.trim()] });
      setNewHobby('');
    }
  };

  const handleRemoveHobby = (hobby: string) => {
    setFormData({ ...formData, hobbies: formData.hobbies.filter((h) => h !== hobby) });
  };

  const handleAddBadHabit = () => {
    if (newBadHabit.trim() && !formData.badHabits.includes(newBadHabit.trim())) {
      setFormData({ ...formData, badHabits: [...formData.badHabits, newBadHabit.trim()] });
      setNewBadHabit('');
    }
  };

  const handleRemoveBadHabit = (habit: string) => {
    setFormData({ ...formData, badHabits: formData.badHabits.filter((h) => h !== habit) });
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-gradient-to-b from-[#282828] to-[#181818] rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-b from-[#282828] to-[#282828]/95 z-10 p-6 pb-4 border-b border-[#3e3e3e]">
          <div className="flex items-center justify-between">
            <h2 className="text-white text-xl font-bold">Profili düzet</h2>
            <button
              onClick={onClose}
              className="p-2 bg-black/40 rounded-full hover:bg-black/60 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Profile Image */}
          <div className="flex flex-col items-center">
            <div className="relative group">
              <img
                src={user.imageUrl}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-[#1DB954]"
              />
              <button
                className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Camera className="w-6 h-6 text-white" />
              </button>
              {user.isVerified && (
                <div className="absolute bottom-0 right-0 w-7 h-7 bg-[#1DB954] rounded-full flex items-center justify-center border-2 border-[#282828]">
                  <BadgeCheck className="w-4 h-4 text-black" />
                </div>
              )}
            </div>

            {/* Role & Subscription (Read-only) */}
            <div className="flex items-center gap-2 mt-3">
              <div
                className={cn(
                  'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold',
                  role.bgColor,
                  role.color
                )}
              >
                <RoleIcon className="w-3 h-3" />
                {role.label}
              </div>
              {subscription.icon && (
                <div className="flex items-center gap-1">
                  <subscription.icon className={cn('w-4 h-4', subscription.color)} />
                  <span className={cn('text-xs font-semibold', subscription.color)}>
                    {subscription.label}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Username */}
          <div>
            <label className="text-[#b3b3b3] text-sm mb-1 block">Ulanyjy ady</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#3e3e3e] text-white px-4 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
            />
          </div>

          {/* Real Name */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[#b3b3b3] text-sm mb-1 block">Hakyky ady</label>
              <input
                type="text"
                value={formData.realName}
                onChange={(e) => setFormData({ ...formData, realName: e.target.value })}
                className="w-full bg-[#3e3e3e] text-white px-4 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[#b3b3b3] text-sm mb-1 block">Familýasy</label>
              <input
                type="text"
                value={formData.surname}
                onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
                className="w-full bg-[#3e3e3e] text-white px-4 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
              />
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="text-[#b3b3b3] text-sm mb-1 block">Jynsy</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, gender: 'male' })}
                className={cn(
                  'flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  formData.gender === 'male'
                    ? 'bg-[#1DB954] text-black'
                    : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
                )}
              >
                Erkek
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, gender: 'female' })}
                className={cn(
                  'flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  formData.gender === 'female'
                    ? 'bg-pink-500 text-white'
                    : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
                )}
              >
                Zenan
              </button>
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label className="text-[#b3b3b3] text-sm mb-1 block flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Telefon belgisi
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-[#3e3e3e] text-white px-4 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
              placeholder="+993 6X XXXXXX"
            />
          </div>

          {/* Social Media */}
          <div>
            <label className="text-[#b3b3b3] text-sm mb-2 block">Sosial media</label>
            <div className="space-y-3">
              {/* IMO */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <input
                  type="text"
                  value={formData.socialMedia.imo?.username || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialMedia: { ...formData.socialMedia, imo: { username: e.target.value } }
                  })}
                  className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
                  placeholder="IMO ulanyjy ady"
                />
              </div>
              {/* Instagram */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-4 h-4 text-white" />
                </div>
                <input
                  type="text"
                  value={formData.socialMedia.instagram?.username || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialMedia: { ...formData.socialMedia, instagram: { username: e.target.value } }
                  })}
                  className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
                  placeholder="Instagram ulanyjy ady"
                />
              </div>
              {/* Telegram */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-400 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </div>
                <input
                  type="text"
                  value={formData.socialMedia.telegram?.username || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialMedia: { ...formData.socialMedia, telegram: { username: e.target.value } }
                  })}
                  className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
                  placeholder="Telegram ulanyjy ady"
                />
              </div>
              {/* TikTok */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-black border border-[#3e3e3e] flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </div>
                <input
                  type="text"
                  value={formData.socialMedia.tiktok?.username || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialMedia: { ...formData.socialMedia, tiktok: { username: e.target.value } }
                  })}
                  className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
                  placeholder="TikTok ulanyjy ady"
                />
              </div>
              {/* VK */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1.033-1.49-1.168-1.744-1.168-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4 8.316 4 7.876c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.847 2.456 2.27 4.606 2.862 4.606.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.644v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.15-3.574 2.15-3.574.119-.254.305-.491.745-.491h1.744c.525 0 .644.271.525.644-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.78 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.49-.085.744-.576.744z"/>
                  </svg>
                </div>
                <input
                  type="text"
                  value={formData.socialMedia.vk?.username || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialMedia: { ...formData.socialMedia, vk: { username: e.target.value } }
                  })}
                  className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
                  placeholder="VK ulanyjy ady"
                />
              </div>
              {/* X (Twitter) */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </div>
                <input
                  type="text"
                  value={formData.socialMedia.x?.username || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialMedia: { ...formData.socialMedia, x: { username: e.target.value } }
                  })}
                  className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
                  placeholder="X (Twitter) ulanyjy ady"
                />
              </div>
              {/* OK.ru */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.505 17.44a11.599 11.599 0 0 0 4.432-4.336 1.027 1.027 0 0 0-.348-1.389.986.986 0 0 0-1.36.346 9.611 9.611 0 0 1-3.678 3.593 9.426 9.426 0 0 1-4.693 1.246 9.426 9.426 0 0 1-4.693-1.246 9.611 9.611 0 0 1-3.678-3.593.986.986 0 0 0-1.36-.346 1.027 1.027 0 0 0-.348 1.389 11.599 11.599 0 0 0 4.432 4.336 11.426 11.426 0 0 0 4.647 1.499v3.6a1 1 0 0 0 2 0v-3.6a11.426 11.426 0 0 0 4.647-1.499zM12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>
                  </svg>
                </div>
                <input
                  type="text"
                  value={formData.socialMedia.ok?.username || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialMedia: { ...formData.socialMedia, ok: { username: e.target.value } }
                  })}
                  className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
                  placeholder="OK.ru ulanyjy ady"
                />
              </div>
              {/* Threads */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.5 12.068V12c.015-3.58 1.205-6.376 3.538-8.316C6.987 1.958 9.701.924 12.6.924c1.587 0 3.139.26 4.616.773 1.47.51 2.79 1.278 3.922 2.282l.07.063.044.067c.034.052.07.105.098.16.027.05.05.1.068.153.02.058.036.118.048.178.01.056.018.114.02.172a.877.877 0 0 1-.008.142.832.832 0 0 1-.028.145.908.908 0 0 1-.093.207.997.997 0 0 1-.148.186 1.035 1.035 0 0 1-.177.144 1.103 1.103 0 0 1-.201.098 1.148 1.148 0 0 1-.438.056 1.1 1.1 0 0 1-.196-.038 1.053 1.053 0 0 1-.184-.078 1.01 1.01 0 0 1-.16-.113.96.96 0 0 1-.13-.143.91.91 0 0 1-.094-.168 6.91 6.91 0 0 0-.945-.89 9.075 9.075 0 0 0-2.815-1.573A9.77 9.77 0 0 0 12.6 3.02c-2.388 0-4.518.834-6.16 2.415C4.67 7.143 3.884 9.435 3.87 12.01v.058c0 2.942.691 5.292 2.055 6.98 1.408 1.741 3.5 2.65 6.22 2.704h.041c2.143 0 3.96-.568 5.403-1.69 1.486-1.154 2.283-2.748 2.283-4.564 0-1.213-.378-2.198-1.155-3.015-.758-.796-1.794-1.211-3.169-1.268-1.066 0-1.946.29-2.616.862-.628.536-.982 1.27-.982 2.04 0 .558.18 1.01.536 1.344.356.333.844.51 1.414.51.364 0 .707-.083 1.02-.247.302-.159.556-.378.735-.633a.94.94 0 0 1 .26-.225 1.002 1.002 0 0 1 .314-.128 1.05 1.05 0 0 1 .34-.02 1.016 1.016 0 0 1 .326.082.976.976 0 0 1 .28.177.936.936 0 0 1 .206.26.892.892 0 0 1 .1.323.86.86 0 0 1-.013.342.838.838 0 0 1-.133.316.868.868 0 0 1-.226.23 4.098 4.098 0 0 1-.78.51c-.585.297-1.252.46-1.929.47-.983 0-1.87-.316-2.561-.914-.715-.62-1.108-1.486-1.108-2.438 0-1.252.534-2.392 1.464-3.127.895-.707 2.085-1.08 3.44-1.08h.025c1.86.077 3.327.665 4.363 1.748 1.063 1.111 1.603 2.581 1.603 4.369 0 2.377-.994 4.422-2.878 5.918-1.807 1.432-4.16 2.158-6.991 2.158h-.05z"/>
                  </svg>
                </div>
                <input
                  type="text"
                  value={formData.socialMedia.threads?.username || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialMedia: { ...formData.socialMedia, threads: { username: e.target.value } }
                  })}
                  className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
                  placeholder="Threads ulanyjy ady"
                />
              </div>
              {/* Facebook */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                  <Facebook className="w-4 h-4 text-white" />
                </div>
                <input
                  type="text"
                  value={formData.socialMedia.facebook?.username || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialMedia: { ...formData.socialMedia, facebook: { username: e.target.value } }
                  })}
                  className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
                  placeholder="Facebook ulanyjy ady"
                />
              </div>
              {/* YouTube */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center flex-shrink-0">
                  <Youtube className="w-4 h-4 text-white" />
                </div>
                <input
                  type="text"
                  value={formData.socialMedia.youtube?.username || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialMedia: { ...formData.socialMedia, youtube: { username: e.target.value } }
                  })}
                  className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
                  placeholder="YouTube kanal ady"
                />
              </div>
            </div>
          </div>

          {/* Bio */}
          <div>
            <label className="text-[#b3b3b3] text-sm mb-1 block">Biografiýa</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={3}
              className="w-full bg-[#3e3e3e] text-white px-4 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none resize-none"
              placeholder="Özüň barada gürrüň ber..."
            />
          </div>

          {/* Hobbies */}
          <div>
            <label className="text-[#b3b3b3] text-sm mb-2 block">Hobiler</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {formData.hobbies.map((hobby, index) => (
                <span
                  key={index}
                  className="flex items-center gap-1 px-3 py-1 bg-[#1DB954]/20 text-[#1DB954] text-xs rounded-full"
                >
                  {hobby}
                  <button
                    type="button"
                    onClick={() => handleRemoveHobby(hobby)}
                    className="ml-1 hover:text-red-400"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newHobby}
                onChange={(e) => setNewHobby(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddHobby()}
                placeholder="Täze hobi goş..."
                className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
              />
              <button
                type="button"
                onClick={handleAddHobby}
                className="px-4 py-2 bg-[#1DB954] text-black rounded-lg hover:bg-[#1ed760] transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bad Habits */}
          <div>
            <label className="text-[#b3b3b3] text-sm mb-2 block flex items-center gap-1">
              <AlertCircle className="w-4 h-4 text-red-500" />
              Kötü alışkanlyklar
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {formData.badHabits.map((habit, index) => (
                <span
                  key={index}
                  className="flex items-center gap-1 px-3 py-1 bg-red-500/20 text-red-400 text-xs rounded-full"
                >
                  {habit}
                  <button
                    type="button"
                    onClick={() => handleRemoveBadHabit(habit)}
                    className="ml-1 hover:text-white"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newBadHabit}
                onChange={(e) => setNewBadHabit(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddBadHabit()}
                placeholder="Kötü alışkanlyk goş..."
                className="flex-1 bg-[#3e3e3e] text-white px-4 py-2 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none text-sm"
              />
              <button
                type="button"
                onClick={handleAddBadHabit}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Friends (Read-only) */}
          {friendsInfo && friendsInfo.length > 0 && (
            <div>
              <h3 className="text-[#b3b3b3] text-sm mb-2 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Dostlar ({friendsInfo.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {friendsInfo.slice(0, 5).map((friend) => (
                  <div
                    key={friend.id}
                    className="flex items-center gap-2 px-2 py-1 bg-[#3e3e3e] rounded-full"
                  >
                    <img
                      src={friend.imageUrl}
                      alt={friend.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-white text-xs">{friend.name}</span>
                  </div>
                ))}
                {friendsInfo.length > 5 && (
                  <span className="text-[#b3b3b3] text-xs self-center">
                    +{friendsInfo.length - 5} has
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Received Gifts (Read-only) */}
          {user.gifts && user.gifts.length > 0 && (
            <div>
              <h3 className="text-[#b3b3b3] text-sm mb-2 flex items-center gap-2">
                <Gift className="w-4 h-4" />
                Alynan hediýeler ({user.gifts.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {user.gifts.slice(0, 5).map((gift) => (
                  <div
                    key={gift.id}
                    className="flex items-center gap-2 px-2 py-1 bg-purple-500/20 rounded-full"
                  >
                    <span className="text-lg">{gift.icon}</span>
                    <span className="text-white text-xs">{gift.fromUserName}</span>
                  </div>
                ))}
                {user.gifts.length > 5 && (
                  <span className="text-[#b3b3b3] text-xs self-center">
                    +{user.gifts.length - 5} has
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Friend Requests (Read-only) */}
          {user.friendRequests && user.friendRequests.length > 0 && (
            <div>
              <h3 className="text-[#b3b3b3] text-sm mb-2 flex items-center gap-2">
                <UserPlus className="w-4 h-4" />
                Dostluk teklipleri ({user.friendRequests.length})
              </h3>
              <p className="text-[#b3b3b3] text-xs">
                Dostluk tekliplerini görmek üçin profiliňizi ýapyň we bildirişlere gidip görüň.
              </p>
            </div>
          )}

          {/* Marriage Proposals (Read-only) */}
          {user.marriageProposals && user.marriageProposals.length > 0 && (
            <div>
              <h3 className="text-[#b3b3b3] text-sm mb-2 flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-pink-500" />
                Öýlenmek teklipleri ({user.marriageProposals.length})
              </h3>
              <p className="text-[#b3b3b3] text-xs">
                Öýlenmek tekliplerini görmek üçin profiliňizi ýapyň we bildirişlere gidip görüň.
              </p>
            </div>
          )}

          {/* Verification Request Section */}
          <div className="pt-4 border-t border-[#3e3e3e]">
            {user.isVerified ? (
              <div className="flex items-center gap-3 p-4 bg-[#1DB954]/10 rounded-lg">
                <BadgeCheck className="w-6 h-6 text-[#1DB954]" />
                <div>
                  <p className="text-white font-semibold">Verificasiýa edilen ulanyjy</p>
                  <p className="text-[#b3b3b3] text-xs">Siziň verifying belgisi bar</p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-blue-500/10 rounded-lg border border-blue-500/30">
                  <AlertCircle className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-white text-sm font-medium">Verificasiýa haýyş etmediňiz</p>
                    <p className="text-[#b3b3b3] text-xs">Profil belgisini almak üçin verificasiýa haýyş ediň</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowVerificationModal(true)}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold text-sm hover:from-blue-600 hover:to-purple-600 transition-all"
                >
                  <BadgeCheck className="w-4 h-4" />
                  Verificasiýa haýyş et
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gradient-to-t from-[#181818] to-[#181818]/95 p-4 border-t border-[#3e3e3e]">
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 bg-[#3e3e3e] text-white rounded-full font-semibold text-sm hover:bg-[#4e4e4e] transition-colors"
            >
              Goýbolsun et
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-2.5 bg-[#1DB954] text-black rounded-full font-semibold text-sm hover:bg-[#1ed760] transition-colors"
            >
              Ýatda sakla
            </button>
          </div>
        </div>
      </motion.div>

      {/* Verification Request Modal */}
      <AnimatePresence>
        {showVerificationModal && (
          <VerificationRequestModal onClose={() => setShowVerificationModal(false)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
