'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Instagram,
  Youtube,
  Facebook,
  Save,
  ExternalLink,
  CheckCircle,
  Plus,
  Trash2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SocialAccount {
  id: string;
  name: string;
  icon: any;
  username: string;
  url: string;
  followers: string;
  color: string;
  bgColor: string;
  borderColor: string;
  isNew?: boolean;
}

interface SocialMediaEditModalProps {
  onClose: () => void;
}

// SVG Icons for platforms
const ImoIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
  </svg>
);

const TelegramIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const VkIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1.033-1.49-1.168-1.744-1.168-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4 8.316 4 7.876c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.847 2.456 2.27 4.606 2.862 4.606.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.644v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.15-3.574 2.15-3.574.119-.254.305-.491.745-.491h1.744c.525 0 .644.271.525.644-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.78 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.49-.085.744-.576.744z"/>
  </svg>
);

const XIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const OkIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
    <path d="M14.505 17.44a11.599 11.599 0 0 0 4.432-4.336 1.027 1.027 0 0 0-.348-1.389.986.986 0 0 0-1.36.346 9.611 9.611 0 0 1-3.678 3.593 9.426 9.426 0 0 1-4.693 1.246 9.426 9.426 0 0 1-4.693-1.246 9.611 9.611 0 0 1-3.678-3.593.986.986 0 0 0-1.36-.346 1.027 1.027 0 0 0-.348 1.389 11.599 11.599 0 0 0 4.432 4.336 11.426 11.426 0 0 0 4.647 1.499v3.6a1 1 0 0 0 2 0v-3.6a11.426 11.426 0 0 0 4.647-1.499zM12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>
  </svg>
);

const ThreadsIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.5 12.068V12c.015-3.58 1.205-6.376 3.538-8.316C6.987 1.958 9.701.924 12.6.924c1.587 0 3.139.26 4.616.773 1.47.51 2.79 1.278 3.922 2.282l.07.063.044.067c.034.052.07.105.098.16.027.05.05.1.068.153.02.058.036.118.048.178.01.056.018.114.02.172a.877.877 0 0 1-.008.142.832.832 0 0 1-.028.145.908.908 0 0 1-.093.207.997.997 0 0 1-.148.186 1.035 1.035 0 0 1-.177.144 1.103 1.103 0 0 1-.201.098 1.148 1.148 0 0 1-.438.056 1.1 1.1 0 0 1-.196-.038 1.053 1.053 0 0 1-.184-.078 1.01 1.01 0 0 1-.16-.113.96.96 0 0 1-.13-.143.91.91 0 0 1-.094-.168 6.91 6.91 0 0 0-.945-.89 9.075 9.075 0 0 0-2.815-1.573A9.77 9.77 0 0 0 12.6 3.02c-2.388 0-4.518.834-6.16 2.415C4.67 7.143 3.884 9.435 3.87 12.01v.058c0 2.942.691 5.292 2.055 6.98 1.408 1.741 3.5 2.65 6.22 2.704h.041c2.143 0 3.96-.568 5.403-1.69 1.486-1.154 2.283-2.748 2.283-4.564 0-1.213-.378-2.198-1.155-3.015-.758-.796-1.794-1.211-3.169-1.268-1.066 0-1.946.29-2.616.862-.628.536-.982 1.27-.982 2.04 0 .558.18 1.01.536 1.344.356.333.844.51 1.414.51.364 0 .707-.083 1.02-.247.302-.159.556-.378.735-.633a.94.94 0 0 1 .26-.225 1.002 1.002 0 0 1 .314-.128 1.05 1.05 0 0 1 .34-.02 1.016 1.016 0 0 1 .326.082.976.976 0 0 1 .28.177.936.936 0 0 1 .206.26.892.892 0 0 1 .1.323.86.86 0 0 1-.013.342.838.838 0 0 1-.133.316.868.868 0 0 1-.226.23 4.098 4.098 0 0 1-.78.51c-.585.297-1.252.46-1.929.47-.983 0-1.87-.316-2.561-.914-.715-.62-1.108-1.486-1.108-2.438 0-1.252.534-2.392 1.464-3.127.895-.707 2.085-1.08 3.44-1.08h.025c1.86.077 3.327.665 4.363 1.748 1.063 1.111 1.603 2.581 1.603 4.369 0 2.377-.994 4.422-2.878 5.918-1.807 1.432-4.16 2.158-6.991 2.158h-.05z"/>
  </svg>
);

// Initial social media data with new order: IMO, Instagram, Telegram, TikTok, VK, X, OK, Threads, Facebook, YouTube
const initialSocialMediaData: SocialAccount[] = [
  {
    id: 'imo',
    name: 'IMO',
    icon: ImoIcon,
    username: '@halypa_tm',
    url: 'https://imo.im/halypa_tm',
    followers: '1.2K',
    color: 'from-cyan-400 to-blue-500',
    bgColor: 'bg-gradient-to-br from-cyan-400/20 to-blue-500/20',
    borderColor: 'border-cyan-400/30',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: Instagram,
    username: '@halypa_tm',
    url: 'https://instagram.com/halypa_tm',
    followers: '45.6K',
    color: 'from-purple-500 via-pink-500 to-orange-500',
    bgColor: 'bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-orange-600/20',
    borderColor: 'border-purple-500/30',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    icon: TelegramIcon,
    username: '@halypa_tm',
    url: 'https://t.me/halypa_tm',
    followers: '8.9K',
    color: 'from-blue-400 to-blue-500',
    bgColor: 'bg-gradient-to-br from-blue-400/20 to-blue-500/20',
    borderColor: 'border-blue-400/30',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: TikTokIcon,
    username: '@halypa_tm',
    url: 'https://tiktok.com/@halypa_tm',
    followers: '23.4K',
    color: 'from-gray-700 to-black',
    bgColor: 'bg-gradient-to-br from-gray-800/50 to-black/50',
    borderColor: 'border-gray-600/30',
  },
  {
    id: 'vk',
    name: 'VK',
    icon: VkIcon,
    username: '@halypa_tm',
    url: 'https://vk.com/halypa_tm',
    followers: '5.6K',
    color: 'from-blue-600 to-blue-700',
    bgColor: 'bg-gradient-to-br from-blue-600/20 to-blue-700/20',
    borderColor: 'border-blue-600/30',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    icon: XIcon,
    username: '@halypa_tm',
    url: 'https://x.com/halypa_tm',
    followers: '12.3K',
    color: 'from-gray-800 to-black',
    bgColor: 'bg-gradient-to-br from-gray-800/50 to-black/50',
    borderColor: 'border-gray-500/30',
  },
  {
    id: 'ok',
    name: 'OK.ru',
    icon: OkIcon,
    username: '@halypa_tm',
    url: 'https://ok.ru/halypa_tm',
    followers: '3.4K',
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-gradient-to-br from-orange-500/20 to-orange-600/20',
    borderColor: 'border-orange-500/30',
  },
  {
    id: 'threads',
    name: 'Threads',
    icon: ThreadsIcon,
    username: '@halypa_tm',
    url: 'https://threads.net/@halypa_tm',
    followers: '8.9K',
    color: 'from-gray-800 to-black',
    bgColor: 'bg-gradient-to-br from-gray-800/50 to-black/50',
    borderColor: 'border-gray-500/30',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: Facebook,
    username: 'halypa.tm',
    url: 'https://facebook.com/halypa.tm',
    followers: '15.6K',
    color: 'from-blue-600 to-blue-800',
    bgColor: 'bg-gradient-to-br from-blue-600/20 to-blue-800/20',
    borderColor: 'border-blue-600/30',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: Youtube,
    username: 'HALYPA Music',
    url: 'https://youtube.com/@halypa_tm',
    followers: '34.5K',
    color: 'from-red-600 to-red-800',
    bgColor: 'bg-gradient-to-br from-red-600/20 to-red-800/20',
    borderColor: 'border-red-500/30',
  },
];

// All available platforms for adding new ones
const socialMediaOptions = [
  { name: 'IMO', icon: ImoIcon, color: 'from-cyan-400 to-blue-500', bgColor: 'bg-gradient-to-br from-cyan-400/20 to-blue-500/20', borderColor: 'border-cyan-400/30' },
  { name: 'Instagram', icon: Instagram, color: 'from-purple-500 via-pink-500 to-orange-500', bgColor: 'bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-orange-600/20', borderColor: 'border-purple-500/30' },
  { name: 'Telegram', icon: TelegramIcon, color: 'from-blue-400 to-blue-500', bgColor: 'bg-gradient-to-br from-blue-400/20 to-blue-500/20', borderColor: 'border-blue-400/30' },
  { name: 'TikTok', icon: TikTokIcon, color: 'from-gray-700 to-black', bgColor: 'bg-gradient-to-br from-gray-800/50 to-black/50', borderColor: 'border-gray-600/30' },
  { name: 'VK', icon: VkIcon, color: 'from-blue-600 to-blue-700', bgColor: 'bg-gradient-to-br from-blue-600/20 to-blue-700/20', borderColor: 'border-blue-600/30' },
  { name: 'X', icon: XIcon, color: 'from-gray-800 to-black', bgColor: 'bg-gradient-to-br from-gray-800/50 to-black/50', borderColor: 'border-gray-500/30' },
  { name: 'OK.ru', icon: OkIcon, color: 'from-orange-500 to-orange-600', bgColor: 'bg-gradient-to-br from-orange-500/20 to-orange-600/20', borderColor: 'border-orange-500/30' },
  { name: 'Threads', icon: ThreadsIcon, color: 'from-gray-800 to-black', bgColor: 'bg-gradient-to-br from-gray-800/50 to-black/50', borderColor: 'border-gray-500/30' },
  { name: 'Facebook', icon: Facebook, color: 'from-blue-600 to-blue-800', bgColor: 'bg-gradient-to-br from-blue-600/20 to-blue-800/20', borderColor: 'border-blue-600/30' },
  { name: 'YouTube', icon: Youtube, color: 'from-red-600 to-red-800', bgColor: 'bg-gradient-to-br from-red-600/20 to-red-800/20', borderColor: 'border-red-500/30' },
];

export default function SocialMediaEditModal({ onClose }: SocialMediaEditModalProps) {
  const [accounts, setAccounts] = useState<SocialAccount[]>(initialSocialMediaData);
  const [saved, setSaved] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAccount, setNewAccount] = useState({
    name: '',
    username: '',
    url: '',
    followers: '',
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  const updateAccount = (id: string, field: string, value: string) => {
    setAccounts(prev => prev.map(acc => 
      acc.id === id ? { ...acc, [field]: value } : acc
    ));
  };

  const removeAccount = (id: string) => {
    setAccounts(prev => prev.filter(acc => acc.id !== id));
  };

  const addNewAccount = () => {
    if (!newAccount.name || !newAccount.url) return;
    
    const option = socialMediaOptions.find(o => o.name === newAccount.name);
    if (!option) return;

    const account: SocialAccount = {
      id: `new-${Date.now()}`,
      name: newAccount.name,
      icon: option.icon,
      username: newAccount.username,
      url: newAccount.url,
      followers: newAccount.followers || '0',
      color: option.color,
      bgColor: option.bgColor,
      borderColor: option.borderColor,
      isNew: true,
    };

    setAccounts(prev => [...prev, account]);
    setNewAccount({ name: '', username: '', url: '', followers: '' });
    setShowAddModal(false);
  };

  return (
    <>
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
          className="bg-gradient-to-b from-[#282828] to-[#181818] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[#3e3e3e]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-white text-xl font-bold">Sosial Media Düzet</h2>
                <p className="text-[#b3b3b3] text-xs">Hasaplary we linkleri täzele</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-black/40 rounded-full hover:bg-black/60 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {accounts.map((account) => {
              const IconComponent = account.icon;
              return (
                <div
                  key={account.id}
                  className={cn(
                    'p-4 rounded-xl border relative',
                    account.bgColor,
                    account.borderColor
                  )}
                >
                  {/* Delete Button */}
                  {account.isNew && (
                    <button
                      onClick={() => removeAccount(account.id)}
                      className="absolute top-2 right-2 p-1.5 bg-red-500/20 rounded-full hover:bg-red-500/40 transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  )}
                  
                  <div className="flex items-center gap-3 mb-4">
                    <div className={cn('w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center', account.color)}>
                      <IconComponent />
                    </div>
                    <div>
                      <div className="text-white font-semibold">{account.name}</div>
                      <div className="text-[#b3b3b3] text-xs">{account.followers} takipçi</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {/* Username */}
                    <div>
                      <label className="text-[#b3b3b3] text-xs block mb-1">Ulanyjy ady</label>
                      <input
                        type="text"
                        value={account.username}
                        onChange={(e) => updateAccount(account.id, 'username', e.target.value)}
                        className="w-full bg-[#181818] border border-[#3e3e3e] rounded-lg px-3 py-2 text-white text-sm focus:border-[#1DB954] focus:outline-none"
                      />
                    </div>

                    {/* URL */}
                    <div>
                      <label className="text-[#b3b3b3] text-xs block mb-1">Link</label>
                      <input
                        type="text"
                        value={account.url}
                        onChange={(e) => updateAccount(account.id, 'url', e.target.value)}
                        className="w-full bg-[#181818] border border-[#3e3e3e] rounded-lg px-3 py-2 text-white text-sm focus:border-[#1DB954] focus:outline-none"
                      />
                    </div>

                    {/* Followers */}
                    <div>
                      <label className="text-[#b3b3b3] text-xs block mb-1">Takipçi sany</label>
                      <input
                        type="text"
                        value={account.followers}
                        onChange={(e) => updateAccount(account.id, 'followers', e.target.value)}
                        className="w-full bg-[#181818] border border-[#3e3e3e] rounded-lg px-3 py-2 text-white text-sm focus:border-[#1DB954] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#3e3e3e] space-y-2">
            {/* Add New Button */}
            <button
              onClick={() => setShowAddModal(true)}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#3e3e3e] text-white rounded-full font-semibold hover:bg-[#4e4e4e] transition-all"
            >
              <Plus className="w-5 h-5" />
              Täze Sosial Media Goş
            </button>
            
            {/* Save Button */}
            <button
              onClick={handleSave}
              className={cn(
                'w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold transition-all',
                saved
                  ? 'bg-[#1DB954] text-black'
                  : 'bg-[#1DB954] text-black hover:bg-[#1ed760]'
              )}
            >
              {saved ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Ýatda saklanyldy!
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Ýatda sakla
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Add New Social Media Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-[70] flex items-center justify-center p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#282828] rounded-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Täze Sosial Media Goş
              </h3>

              <div className="space-y-4">
                {/* Platform Select */}
                <div>
                  <label className="text-[#b3b3b3] text-xs block mb-2">Platform</label>
                  <div className="grid grid-cols-3 gap-2">
                    {socialMediaOptions.map((option) => {
                      const IconComponent = option.icon;
                      return (
                        <button
                          key={option.name}
                          onClick={() => setNewAccount(prev => ({ ...prev, name: option.name }))}
                          className={cn(
                            'p-3 rounded-lg border flex flex-col items-center gap-2 transition-all',
                            newAccount.name === option.name
                              ? 'border-[#1DB954] bg-[#1DB954]/20'
                              : 'border-[#3e3e3e] bg-[#181818] hover:border-[#4e4e4e]'
                          )}
                        >
                          <div className={cn('w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center', option.color)}>
                            <IconComponent />
                          </div>
                          <span className="text-white text-xs">{option.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Username */}
                <div>
                  <label className="text-[#b3b3b3] text-xs block mb-1">Ulanyjy ady</label>
                  <input
                    type="text"
                    value={newAccount.username}
                    onChange={(e) => setNewAccount(prev => ({ ...prev, username: e.target.value }))}
                    placeholder="@username"
                    className="w-full bg-[#181818] border border-[#3e3e3e] rounded-lg px-3 py-2 text-white text-sm focus:border-[#1DB954] focus:outline-none"
                  />
                </div>

                {/* URL */}
                <div>
                  <label className="text-[#b3b3b3] text-xs block mb-1">Link URL</label>
                  <input
                    type="text"
                    value={newAccount.url}
                    onChange={(e) => setNewAccount(prev => ({ ...prev, url: e.target.value }))}
                    placeholder="https://..."
                    className="w-full bg-[#181818] border border-[#3e3e3e] rounded-lg px-3 py-2 text-white text-sm focus:border-[#1DB954] focus:outline-none"
                  />
                </div>

                {/* Followers */}
                <div>
                  <label className="text-[#b3b3b3] text-xs block mb-1">Takipçi sany</label>
                  <input
                    type="text"
                    value={newAccount.followers}
                    onChange={(e) => setNewAccount(prev => ({ ...prev, followers: e.target.value }))}
                    placeholder="10K"
                    className="w-full bg-[#181818] border border-[#3e3e3e] rounded-lg px-3 py-2 text-white text-sm focus:border-[#1DB954] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-2 mt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 bg-[#3e3e3e] text-white rounded-full font-semibold hover:bg-[#4e4e4e] transition-colors"
                >
                  Goýbolsun
                </button>
                <button
                  onClick={addNewAccount}
                  disabled={!newAccount.name || !newAccount.url}
                  className={cn(
                    'flex-1 py-2.5 rounded-full font-semibold transition-colors',
                    newAccount.name && newAccount.url
                      ? 'bg-[#1DB954] text-black hover:bg-[#1ed760]'
                      : 'bg-[#3e3e3e] text-[#b3b3b3] cursor-not-allowed'
                  )}
                >
                  Goş
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
