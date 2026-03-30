'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Star,
  Heart,
  Gift,
  UserPlus,
  HeartHandshake,
  BadgeCheck,
  Crown,
  Shield,
  User,
  Edit3,
  Users,
  Clock,
  Sparkles,
  AlertCircle,
  Settings,
  Share2,
  Phone,
  Instagram,
  Facebook,
  Youtube,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { User as UserType, Gift as GiftType, availableGifts, platformUsers, currentUser, SocialMediaFollowers } from '@/lib/music-data';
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

interface UserProfileModalProps {
  user: UserType;
  isOwnProfile?: boolean;
  onClose: () => void;
  onEditProfile?: () => void;
  onAdminPanel?: () => void;
  onSocialMediaEdit?: () => void;
}

// Gift Selection Modal
function GiftSelectionModal({
  onSelect,
  onClose,
}: {
  onSelect: (gift: typeof availableGifts[0]) => void;
  onClose: () => void;
}) {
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
        className="bg-[#282828] rounded-xl p-6 max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-white text-lg font-bold mb-4">Hediye Seç</h3>
        <div className="grid grid-cols-3 gap-3">
          {availableGifts.map((gift) => (
            <button
              key={gift.id}
              onClick={() => onSelect(gift)}
              className="flex flex-col items-center gap-2 p-4 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors"
            >
              <span className="text-3xl">{gift.icon}</span>
              <span className="text-white text-sm font-medium">{gift.name}</span>
              <span className="text-[#1DB954] text-xs">{gift.price} puan</span>
            </button>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-4 w-full py-2 bg-[#3e3e3e] text-white rounded-lg hover:bg-[#4e4e4e] transition-colors"
        >
          Ýap
        </button>
      </motion.div>
    </motion.div>
  );
}

// Star Rating Component
function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            'w-4 h-4',
            star <= Math.round(rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'
          )}
        />
      ))}
      <span className="text-[#b3b3b3] text-sm ml-2">{rating.toFixed(1)} ({count} ses)</span>
    </div>
  );
}

export default function UserProfileModal({
  user,
  isOwnProfile = false,
  onClose,
  onEditProfile,
  onAdminPanel,
  onSocialMediaEdit,
}: UserProfileModalProps) {
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [sentGift, setSentGift] = useState(false);
  const [sentFriendRequest, setSentFriendRequest] = useState(false);
  const [sentMarriageProposal, setSentMarriageProposal] = useState(false);

  const role = roleConfig[user.role || 'user'];
  const subscription = subscriptionConfig[user.subscription || 'free'];
  const RoleIcon = role.icon;

  // Get friends info
  const friendsInfo = user.friends
    ?.map((friendId) => platformUsers.find((u) => u.id === friendId))
    .filter(Boolean) as UserType[] | undefined;

  // Check if opposite gender for marriage proposal
  const canProposeMarriage =
    !isOwnProfile &&
    currentUser.gender &&
    user.gender &&
    currentUser.gender !== user.gender;

  const handleSendGift = (gift: typeof availableGifts[0]) => {
    setSentGift(true);
    setShowGiftModal(false);
    // In real app, this would send to backend
  };

  const handleFriendRequest = () => {
    setSentFriendRequest(true);
  };

  const handleMarriageProposal = () => {
    setSentMarriageProposal(true);
  };

  return (
    <>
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
          <div className="relative p-6 pb-4">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-black/40 rounded-full hover:bg-black/60 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            {/* Profile Image */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <img
                  src={user.imageUrl}
                  alt={user.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-[#1DB954]"
                />
                {user.isVerified && (
                  <div className="absolute bottom-0 right-0 w-7 h-7 bg-[#1DB954] rounded-full flex items-center justify-center border-2 border-[#282828]">
                    <BadgeCheck className="w-4 h-4 text-black" />
                  </div>
                )}
                {/* Online Status */}
                <div
                  className={cn(
                    'absolute top-0 right-0 w-5 h-5 rounded-full border-2 border-[#282828]',
                    user.status === 'online'
                      ? 'bg-[#1DB954]'
                      : user.status === 'away'
                      ? 'bg-yellow-500'
                      : 'bg-gray-500'
                  )}
                />
              </div>

              {/* Username */}
              <div className="flex items-center gap-2 mt-3">
                <h2 className="text-white text-xl font-bold">{user.name}</h2>
                {user.isVerified && <BadgeCheck className="w-5 h-5 text-[#1DB954]" />}
              </div>

              {/* Real Name */}
              {(user.realName || user.surname) && (
                <p className="text-[#b3b3b3] text-sm mt-1">
                  {user.realName} {user.surname}
                </p>
              )}

              {/* Role & Subscription */}
              <div className="flex items-center gap-2 mt-2">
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

              {/* Rating */}
              {user.rating && (
                <div className="mt-2">
                  <StarRating rating={user.rating} count={user.ratingCount || 0} />
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="px-6 pb-6 space-y-4">
            {/* Phone Number */}
            {user.phone && (
              <div>
                <h3 className="text-white text-sm font-semibold mb-1 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#1DB954]" />
                  Telefon belgisi
                </h3>
                <p className="text-[#b3b3b3] text-sm">{user.phone}</p>
              </div>
            )}

            {/* Social Media - Only show if at least one has username */}
            {user.socialMedia && (
              (user.socialMedia.imo?.username) ||
              (user.socialMedia.instagram?.username) ||
              (user.socialMedia.telegram?.username) ||
              (user.socialMedia.tiktok?.username) ||
              (user.socialMedia.vk?.username) ||
              (user.socialMedia.x?.username) ||
              (user.socialMedia.ok?.username) ||
              (user.socialMedia.threads?.username) ||
              (user.socialMedia.facebook?.username) ||
              (user.socialMedia.youtube?.username)
            ) && (
              <div>
                <h3 className="text-white text-sm font-semibold mb-2">Sosial media</h3>
                <div className="space-y-2">
                  {/* IMO */}
                  {user.socialMedia.imo?.username && (
                    <a
                      href={`https://imo.im/${user.socialMedia.imo.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                          </svg>
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">IMO</span>
                          <p className="text-[#b3b3b3] text-xs">@{user.socialMedia.imo.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {user.socialMedia.imo.followers && (
                          <span className="text-[#1DB954] text-xs font-semibold">
                            {user.socialMedia.imo.followers.toLocaleString()} takipçi
                          </span>
                        )}
                        <ExternalLink className="w-3.5 h-3.5 text-[#b3b3b3] group-hover:text-white" />
                      </div>
                    </a>
                  )}
                  {/* Instagram */}
                  {user.socialMedia.instagram?.username && (
                    <a
                      href={`https://instagram.com/${user.socialMedia.instagram.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center">
                          <Instagram className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">Instagram</span>
                          <p className="text-[#b3b3b3] text-xs">@{user.socialMedia.instagram.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {user.socialMedia.instagram.followers && (
                          <span className="text-[#1DB954] text-xs font-semibold">
                            {user.socialMedia.instagram.followers.toLocaleString()} takipçi
                          </span>
                        )}
                        <ExternalLink className="w-3.5 h-3.5 text-[#b3b3b3] group-hover:text-white" />
                      </div>
                    </a>
                  )}
                  {/* Telegram */}
                  {user.socialMedia.telegram?.username && (
                    <a
                      href={`https://t.me/${user.socialMedia.telegram.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-400 flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                          </svg>
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">Telegram</span>
                          <p className="text-[#b3b3b3] text-xs">@{user.socialMedia.telegram.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {user.socialMedia.telegram.followers && (
                          <span className="text-[#1DB954] text-xs font-semibold">
                            {user.socialMedia.telegram.followers.toLocaleString()} takipçi
                          </span>
                        )}
                        <ExternalLink className="w-3.5 h-3.5 text-[#b3b3b3] group-hover:text-white" />
                      </div>
                    </a>
                  )}
                  {/* TikTok */}
                  {user.socialMedia.tiktok?.username && (
                    <a
                      href={`https://tiktok.com/@${user.socialMedia.tiktok.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-black border border-[#3e3e3e] flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                          </svg>
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">TikTok</span>
                          <p className="text-[#b3b3b3] text-xs">@{user.socialMedia.tiktok.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {user.socialMedia.tiktok.followers && (
                          <span className="text-[#1DB954] text-xs font-semibold">
                            {user.socialMedia.tiktok.followers.toLocaleString()} takipçi
                          </span>
                        )}
                        <ExternalLink className="w-3.5 h-3.5 text-[#b3b3b3] group-hover:text-white" />
                      </div>
                    </a>
                  )}
                  {/* VK */}
                  {user.socialMedia.vk?.username && (
                    <a
                      href={`https://vk.com/${user.socialMedia.vk.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1.033-1.49-1.168-1.744-1.168-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4 8.316 4 7.876c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.847 2.456 2.27 4.606 2.862 4.606.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.644v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.15-3.574 2.15-3.574.119-.254.305-.491.745-.491h1.744c.525 0 .644.271.525.644-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.78 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.49-.085.744-.576.744z"/>
                          </svg>
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">VK</span>
                          <p className="text-[#b3b3b3] text-xs">@{user.socialMedia.vk.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {user.socialMedia.vk.followers && (
                          <span className="text-[#1DB954] text-xs font-semibold">
                            {user.socialMedia.vk.followers.toLocaleString()} takipçi
                          </span>
                        )}
                        <ExternalLink className="w-3.5 h-3.5 text-[#b3b3b3] group-hover:text-white" />
                      </div>
                    </a>
                  )}
                  {/* X (Twitter) */}
                  {user.socialMedia.x?.username && (
                    <a
                      href={`https://x.com/${user.socialMedia.x.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                          </svg>
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">X (Twitter)</span>
                          <p className="text-[#b3b3b3] text-xs">@{user.socialMedia.x.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {user.socialMedia.x.followers && (
                          <span className="text-[#1DB954] text-xs font-semibold">
                            {user.socialMedia.x.followers.toLocaleString()} takipçi
                          </span>
                        )}
                        <ExternalLink className="w-3.5 h-3.5 text-[#b3b3b3] group-hover:text-white" />
                      </div>
                    </a>
                  )}
                  {/* OK.ru */}
                  {user.socialMedia.ok?.username && (
                    <a
                      href={`https://ok.ru/${user.socialMedia.ok.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M14.505 17.44a11.599 11.599 0 0 0 4.432-4.336 1.027 1.027 0 0 0-.348-1.389.986.986 0 0 0-1.36.346 9.611 9.611 0 0 1-3.678 3.593 9.426 9.426 0 0 1-4.693 1.246 9.426 9.426 0 0 1-4.693-1.246 9.611 9.611 0 0 1-3.678-3.593.986.986 0 0 0-1.36-.346 1.027 1.027 0 0 0-.348 1.389 11.599 11.599 0 0 0 4.432 4.336 11.426 11.426 0 0 0 4.647 1.499v3.6a1 1 0 0 0 2 0v-3.6a11.426 11.426 0 0 0 4.647-1.499zM12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>
                          </svg>
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">OK.ru</span>
                          <p className="text-[#b3b3b3] text-xs">@{user.socialMedia.ok.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {user.socialMedia.ok.followers && (
                          <span className="text-[#1DB954] text-xs font-semibold">
                            {user.socialMedia.ok.followers.toLocaleString()} takipçi
                          </span>
                        )}
                        <ExternalLink className="w-3.5 h-3.5 text-[#b3b3b3] group-hover:text-white" />
                      </div>
                    </a>
                  )}
                  {/* Threads */}
                  {user.socialMedia.threads?.username && (
                    <a
                      href={`https://threads.net/@${user.socialMedia.threads.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.5 12.068V12c.015-3.58 1.205-6.376 3.538-8.316C6.987 1.958 9.701.924 12.6.924c1.587 0 3.139.26 4.616.773 1.47.51 2.79 1.278 3.922 2.282l.07.063.044.067c.034.052.07.105.098.16.027.05.05.1.068.153.02.058.036.118.048.178.01.056.018.114.02.172a.877.877 0 0 1-.008.142.832.832 0 0 1-.028.145.908.908 0 0 1-.093.207.997.997 0 0 1-.148.186 1.035 1.035 0 0 1-.177.144 1.103 1.103 0 0 1-.201.098 1.148 1.148 0 0 1-.438.056 1.1 1.1 0 0 1-.196-.038 1.053 1.053 0 0 1-.184-.078 1.01 1.01 0 0 1-.16-.113.96.96 0 0 1-.13-.143.91.91 0 0 1-.094-.168 6.91 6.91 0 0 0-.945-.89 9.075 9.075 0 0 0-2.815-1.573A9.77 9.77 0 0 0 12.6 3.02c-2.388 0-4.518.834-6.16 2.415C4.67 7.143 3.884 9.435 3.87 12.01v.058c0 2.942.691 5.292 2.055 6.98 1.408 1.741 3.5 2.65 6.22 2.704h.041c2.143 0 3.96-.568 5.403-1.69 1.486-1.154 2.283-2.748 2.283-4.564 0-1.213-.378-2.198-1.155-3.015-.758-.796-1.794-1.211-3.169-1.268-1.066 0-1.946.29-2.616.862-.628.536-.982 1.27-.982 2.04 0 .558.18 1.01.536 1.344.356.333.844.51 1.414.51.364 0 .707-.083 1.02-.247.302-.159.556-.378.735-.633a.94.94 0 0 1 .26-.225 1.002 1.002 0 0 1 .314-.128 1.05 1.05 0 0 1 .34-.02 1.016 1.016 0 0 1 .326.082.976.976 0 0 1 .28.177.936.936 0 0 1 .206.26.892.892 0 0 1 .1.323.86.86 0 0 1-.013.342.838.838 0 0 1-.133.316.868.868 0 0 1-.226.23 4.098 4.098 0 0 1-.78.51c-.585.297-1.252.46-1.929.47-.983 0-1.87-.316-2.561-.914-.715-.62-1.108-1.486-1.108-2.438 0-1.252.534-2.392 1.464-3.127.895-.707 2.085-1.08 3.44-1.08h.025c1.86.077 3.327.665 4.363 1.748 1.063 1.111 1.603 2.581 1.603 4.369 0 2.377-.994 4.422-2.878 5.918-1.807 1.432-4.16 2.158-6.991 2.158h-.05z"/>
                          </svg>
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">Threads</span>
                          <p className="text-[#b3b3b3] text-xs">@{user.socialMedia.threads.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {user.socialMedia.threads.followers && (
                          <span className="text-[#1DB954] text-xs font-semibold">
                            {user.socialMedia.threads.followers.toLocaleString()} takipçi
                          </span>
                        )}
                        <ExternalLink className="w-3.5 h-3.5 text-[#b3b3b3] group-hover:text-white" />
                      </div>
                    </a>
                  )}
                  {/* Facebook */}
                  {user.socialMedia.facebook?.username && (
                    <a
                      href={`https://facebook.com/${user.socialMedia.facebook.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                          <Facebook className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">Facebook</span>
                          <p className="text-[#b3b3b3] text-xs">{user.socialMedia.facebook.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {user.socialMedia.facebook.followers && (
                          <span className="text-[#1DB954] text-xs font-semibold">
                            {user.socialMedia.facebook.followers.toLocaleString()} takipçi
                          </span>
                        )}
                        <ExternalLink className="w-3.5 h-3.5 text-[#b3b3b3] group-hover:text-white" />
                      </div>
                    </a>
                  )}
                  {/* YouTube */}
                  {user.socialMedia.youtube?.username && (
                    <a
                      href={`https://youtube.com/@${user.socialMedia.youtube.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2 bg-[#3e3e3e] rounded-lg hover:bg-[#4e4e4e] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center">
                          <Youtube className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">YouTube</span>
                          <p className="text-[#b3b3b3] text-xs">{user.socialMedia.youtube.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {user.socialMedia.youtube.followers && (
                          <span className="text-[#1DB954] text-xs font-semibold">
                            {user.socialMedia.youtube.followers.toLocaleString()} takipçi
                          </span>
                        )}
                        <ExternalLink className="w-3.5 h-3.5 text-[#b3b3b3] group-hover:text-white" />
                      </div>
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Bio */}
            {user.bio && (
              <div>
                <h3 className="text-white text-sm font-semibold mb-1">Biografiýa</h3>
                <p className="text-[#b3b3b3] text-sm">{user.bio}</p>
              </div>
            )}

            {/* Hobbies */}
            {user.hobbies && user.hobbies.length > 0 && (
              <div>
                <h3 className="text-white text-sm font-semibold mb-2">Hobiler</h3>
                <div className="flex flex-wrap gap-2">
                  {user.hobbies.map((hobby, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-[#1DB954]/20 text-[#1DB954] text-xs rounded-full"
                    >
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Bad Habits */}
            {user.badHabits && user.badHabits.length > 0 && (
              <div>
                <h3 className="text-white text-sm font-semibold mb-2 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 text-red-500" />
                  Kötü alışkanlyklar
                </h3>
                <div className="flex flex-wrap gap-2">
                  {user.badHabits.map((habit, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-red-500/20 text-red-400 text-xs rounded-full"
                    >
                      {habit}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Friends */}
            {isOwnProfile && friendsInfo && friendsInfo.length > 0 && (
              <div>
                <h3 className="text-white text-sm font-semibold mb-2 flex items-center gap-2">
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

            {/* Received Gifts */}
            {isOwnProfile && user.gifts && user.gifts.length > 0 && (
              <div>
                <h3 className="text-white text-sm font-semibold mb-2 flex items-center gap-2">
                  <Gift className="w-4 h-4" />
                  Alynan hediýeler ({user.gifts.length})
                </h3>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {user.gifts.map((gift) => (
                    <div
                      key={gift.id}
                      className="flex items-center gap-3 p-2 bg-[#3e3e3e] rounded-lg"
                    >
                      <span className="text-2xl">{gift.icon}</span>
                      <div className="flex-1">
                        <p className="text-white text-sm">{gift.name}</p>
                        <p className="text-[#b3b3b3] text-xs">from {gift.fromUserName}</p>
                      </div>
                      <span className="text-[#b3b3b3] text-xs">{gift.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Friend Requests (Own Profile) */}
            {isOwnProfile && user.friendRequests && user.friendRequests.length > 0 && (
              <div>
                <h3 className="text-white text-sm font-semibold mb-2 flex items-center gap-2">
                  <UserPlus className="w-4 h-4" />
                  Dostluk teklipleri ({user.friendRequests.length})
                </h3>
                <div className="space-y-2">
                  {user.friendRequests.map((requesterId) => {
                    const requester = platformUsers.find((u) => u.id === requesterId);
                    if (!requester) return null;
                    return (
                      <div
                        key={requesterId}
                        className="flex items-center gap-3 p-2 bg-[#3e3e3e] rounded-lg"
                      >
                        <img
                          src={requester.imageUrl}
                          alt={requester.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <span className="text-white text-sm flex-1">{requester.name}</span>
                        <button className="px-3 py-1 bg-[#1DB954] text-black text-xs font-semibold rounded-full">
                          Kabul
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Marriage Proposals (Own Profile) */}
            {isOwnProfile && user.marriageProposals && user.marriageProposals.length > 0 && (
              <div>
                <h3 className="text-white text-sm font-semibold mb-2 flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-pink-500" />
                  Öýlenmek teklipleri ({user.marriageProposals.length})
                </h3>
                <div className="space-y-2">
                  {user.marriageProposals.map((proposerId) => {
                    const proposer = platformUsers.find((u) => u.id === proposerId);
                    if (!proposer) return null;
                    return (
                      <div
                        key={proposerId}
                        className="flex items-center gap-3 p-2 bg-pink-500/10 rounded-lg border border-pink-500/30"
                      >
                        <img
                          src={proposer.imageUrl}
                          alt={proposer.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <span className="text-white text-sm flex-1">{proposer.name}</span>
                        <button className="px-3 py-1 bg-pink-500 text-white text-xs font-semibold rounded-full">
                          Kabul
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Join Date */}
            <div className="flex items-center gap-2 text-[#b3b3b3] text-xs">
              <Clock className="w-3 h-3" />
              <span>Agza boldy: {new Date(user.joinDate).toLocaleDateString('tr-TR')}</span>
            </div>

            {/* Action Buttons */}
            {!isOwnProfile && (
              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#3e3e3e]">
                {/* Friend Request Button */}
                <button
                  onClick={handleFriendRequest}
                  disabled={sentFriendRequest}
                  className={cn(
                    'flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-all',
                    sentFriendRequest
                      ? 'bg-[#3e3e3e] text-[#b3b3b3] cursor-not-allowed'
                      : 'bg-[#1DB954] text-black hover:bg-[#1ed760]'
                  )}
                >
                  <UserPlus className="w-4 h-4" />
                  {sentFriendRequest ? 'Teklip iberildi' : 'Dostluk teklip et'}
                </button>

                {/* Marriage Proposal Button (only for opposite gender) */}
                {canProposeMarriage && (
                  <button
                    onClick={handleMarriageProposal}
                    disabled={sentMarriageProposal}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-all',
                      sentMarriageProposal
                        ? 'bg-[#3e3e3e] text-[#b3b3b3] cursor-not-allowed'
                        : 'bg-pink-500 text-white hover:bg-pink-600'
                    )}
                  >
                    <HeartHandshake className="w-4 h-4" />
                    {sentMarriageProposal ? 'Teklip iberildi' : 'Öýlenmek teklip et'}
                  </button>
                )}

                {/* Send Gift Button */}
                <button
                  onClick={() => setShowGiftModal(true)}
                  disabled={sentGift}
                  className={cn(
                    'flex items-center justify-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-all',
                    sentGift
                      ? 'bg-[#3e3e3e] text-[#b3b3b3] cursor-not-allowed'
                      : 'bg-purple-500 text-white hover:bg-purple-600'
                  )}
                >
                  <Gift className="w-4 h-4" />
                  {sentGift ? 'Hediýe iberildi' : 'Hediýe'}
                </button>
              </div>
            )}

            {/* Admin Buttons (Own Profile & Admin Role) */}
            {isOwnProfile && user.role === 'admin' && (
              <div className="space-y-2 pt-2 border-t border-[#3e3e3e]">
                <button
                  onClick={onAdminPanel}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-500 text-white rounded-full font-semibold text-sm hover:bg-red-600 transition-all"
                >
                  <Settings className="w-4 h-4" />
                  Admin Panel
                </button>
                <button
                  onClick={onSocialMediaEdit}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-500 text-white rounded-full font-semibold text-sm hover:bg-purple-600 transition-all"
                >
                  <Share2 className="w-4 h-4" />
                  Sosial Media Düzet
                </button>
              </div>
            )}

            {/* Verification Request Button (Own Profile & Not Verified) */}
            {isOwnProfile && !user.isVerified && (
              <div className="pt-2 border-t border-[#3e3e3e]">
                <button
                  onClick={() => setShowVerificationModal(true)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold text-sm hover:from-blue-600 hover:to-purple-600 transition-all"
                >
                  <BadgeCheck className="w-4 h-4" />
                  Verificasiýa haýyş et
                </button>
                <p className="text-[#b3b3b3] text-xs text-center mt-2">
                  Profil belgisini almak üçin verificasiýa haýyş ediň
                </p>
              </div>
            )}

            {/* Edit Profile Button (Own Profile) */}
            {isOwnProfile && onEditProfile && (
              <button
                onClick={onEditProfile}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#1DB954] text-black rounded-full font-semibold text-sm hover:bg-[#1ed760] transition-all"
              >
                <Edit3 className="w-4 h-4" />
                Profili düzet
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* Gift Selection Modal */}
      <AnimatePresence>
        {showGiftModal && (
          <GiftSelectionModal
            onSelect={handleSendGift}
            onClose={() => setShowGiftModal(false)}
          />
        )}
      </AnimatePresence>

      {/* Verification Request Modal */}
      <AnimatePresence>
        {showVerificationModal && (
          <VerificationRequestModal
            onClose={() => setShowVerificationModal(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
