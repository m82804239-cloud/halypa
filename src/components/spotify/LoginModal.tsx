'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  LogIn,
  UserPlus,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Phone,
  CheckCircle,
  Scale,
  ChevronRight,
  AlertTriangle,
  Shield,
  Users,
  Ban,
  Copyright,
  MessageSquare,
  Heart,
  Star,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { currentUser, platformUsers } from '@/lib/music-data';
import type { User } from '@/lib/music-data';

// Kanunlar / Düzgünler - 7 madda
const platformLaws = [
  {
    id: 1,
    icon: Shield,
    title: 'Hasap howpsuzlygy',
    content: 'Ulanyjylar öz hasaplarynyň howpsuzlygy üçin jogapkärdir. Açar sözüňizi başga birine bermeň we hasabyňyzy goramak üçin güýçli açar sözi ulanyň. Şüpheli hereketler barada administrasiýa habar beriň.',
  },
  {
    id: 2,
    icon: Users,
    title: 'Hormatly aragatnaşyk',
    content: 'Platformada başga ulanyjylara hormatly gatnaşyň. Kemsitýän, nyşýan ýa-da ynjytk ediji sözler, suratlar we başga mazmunlar gadagan. Deşdirmek, howp etmek ýa-da pestirmek rugsat berilmeýär.',
  },
  {
    id: 3,
    icon: Ban,
    title: 'Gadagan mazmun',
    content: 'Zyna, zorluk, narkotik, terorizm we beýleki gadagan mazmunlary paşlamak ýa-da ýaýratmak ygtybarlyga degýär. Munuň üçin hasabyňyz öçürilip biler we degişli edaralara habar berilip biler.',
  },
  {
    id: 4,
    icon: Copyright,
    title: 'Awtorlyk hukuklary',
    content: 'Başkanyň musluki, suratlary, wideo ýazgylary ýa-da beýleki mazmunlary rugsatsyz paşlamak awtorlyk hukuklaryny bozýar. Diňe öz mazmunyňyzy ýa-da rugsat berilen mazmunlary ulanyň.',
  },
  {
    id: 5,
    icon: MessageSquare,
    title: 'Dogry maglumatlar',
    content: 'Hasap döredende dogry maglumatlary ulanyň. Ýalňyş, aldawçylyk maglumatlary hasabyňyzyň öçürilmagine getirip biler. Profil suraty we maglumatlary tüýslik bilen gabat gelmeli.',
  },
  {
    id: 6,
    icon: Heart,
    title: 'Özara kömek',
    content: 'Platformada täze ulanyjylara kömek ediň. Sowal berenlere jogap bermek, maslahat bermek we göwnüni almak ýagşy niýet belgisidir. Biziň jemgyýetimiz biri-birine kömek edýär.',
  },
  {
    id: 7,
    icon: Star,
    title: 'Platformany baha bermek',
    content: 'Başga ulanyjylary adalatly bil baglaň. Profilinde görkezilen maglumatlar boýunça olary gowulandyrmak ýa-da peseltmek ýalňyş. Her ulanyjyny öz işleri we netijeleri boýunça baha beriň.',
  },
];

// Kanunlar Modal Komponenti
function LawsModal({ onClose, onAccept }: { onClose: () => void; onAccept: () => void }) {
  const [readAll, setReadAll] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const handleCheckItem = (id: number) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedItems(newChecked);
    setReadAll(newChecked.size === platformLaws.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-gradient-to-b from-[#282828] to-[#181818] rounded-xl max-w-lg w-full max-h-[85vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-amber-600 to-orange-500 p-4 text-center">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 bg-black/20 rounded-full hover:bg-black/40 transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>
          <div className="flex items-center justify-center gap-2 mb-1">
            <Scale className="w-6 h-6 text-white" />
            <h2 className="text-white text-xl font-bold">HALYPA Kanunlary</h2>
          </div>
          <p className="text-white/80 text-xs">7 madda düzgün - okap, kabul ediň</p>
        </div>

        {/* Laws List */}
        <div className="overflow-y-auto max-h-[50vh] p-4 space-y-3">
          {platformLaws.map((law, index) => {
            const IconComponent = law.icon;
            const isChecked = checkedItems.has(law.id);
            return (
              <motion.div
                key={law.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  'p-3 rounded-lg border transition-all cursor-pointer',
                  isChecked
                    ? 'bg-[#1DB954]/10 border-[#1DB954]/50'
                    : 'bg-[#3e3e3e]/50 border-[#282828] hover:border-[#1DB954]/30'
                )}
                onClick={() => handleCheckItem(law.id)}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors',
                    isChecked ? 'bg-[#1DB954]' : 'bg-[#282828]'
                  )}>
                    {isChecked ? (
                      <CheckCircle className="w-4 h-4 text-black" />
                    ) : (
                      <IconComponent className="w-4 h-4 text-[#b3b3b3]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[#1DB954] text-xs font-bold">Madda {law.id}</span>
                      <h3 className="text-white font-semibold text-sm">{law.title}</h3>
                    </div>
                    <p className="text-[#b3b3b3] text-xs mt-1 leading-relaxed">{law.content}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Progress */}
        <div className="px-4 pb-2">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-[#b3b3b3]">Okan maddalaryňyz</span>
            <span className={cn(
              'font-bold',
              readAll ? 'text-[#1DB954]' : 'text-[#b3b3b3]'
            )}>
              {checkedItems.size} / {platformLaws.length}
            </span>
          </div>
          <div className="w-full h-1.5 bg-[#282828] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(checkedItems.size / platformLaws.length) * 100}%` }}
              className="h-full bg-[#1DB954] rounded-full"
            />
          </div>
        </div>

        {/* Warning */}
        {!readAll && (
          <div className="px-4 pb-2">
            <div className="flex items-center gap-2 p-2 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <p className="text-amber-400 text-xs">Ähli maddalary okamanyňyzdan soň agza bolup bilersiňiz</p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="p-4 border-t border-[#282828]">
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 bg-[#3e3e3e] text-white rounded-full font-semibold text-sm hover:bg-[#4e4e4e] transition-colors"
            >
              Goýbolsun
            </button>
            <button
              onClick={onAccept}
              disabled={!readAll}
              className={cn(
                'flex-1 py-2.5 rounded-full font-semibold text-sm transition-all flex items-center justify-center gap-2',
                readAll
                  ? 'bg-[#1DB954] text-black hover:bg-[#1ed760]'
                  : 'bg-[#282828] text-[#b3b3b3] cursor-not-allowed'
              )}
            >
              {readAll ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Kabul et
                </>
              ) : (
                'Ähli maddany okaň'
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function LoginModal() {
  const { showLoginModal, closeLoginModal, login } = useMusicPlayer();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showLawsModal, setShowLawsModal] = useState(false);
  const [lawsAccepted, setLawsAccepted] = useState(false);

  // Login form state
  const [loginForm, setLoginForm] = useState({
    username: '',
    password: '',
  });

  // Register form state
  const [registerForm, setRegisterForm] = useState({
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    gender: 'male',
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check if user exists in platformUsers or use default currentUser
    const foundUser = platformUsers.find(
      (u) => u.name.toLowerCase() === loginForm.username.toLowerCase()
    );

    if (foundUser || loginForm.username.toLowerCase() === currentUser.name.toLowerCase()) {
      const userToLogin = foundUser || currentUser;
      login(userToLogin);
      setIsLoading(false);
      // Reset form
      setLoginForm({ username: '', password: '' });
    } else {
      setError('Ulanyjy ady ýa-da açar sözi nädogry');
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!lawsAccepted) {
      setError('Kanunlary okap, kabul etmeli');
      return;
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Açar sözi gabat gelmedi');
      return;
    }

    if (registerForm.password.length < 6) {
      setError('Açar sözi iň az 6 harpdan ybarat bolmaly');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Create new user (mock)
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: registerForm.username,
      imageUrl: 'https://picsum.photos/seed/newuser/200/200',
      bio: '',
      role: 'user',
      subscription: 'free',
      status: 'online',
      isVerified: false,
      gender: registerForm.gender as 'male' | 'female',
      realName: '',
      surname: '',
      phone: registerForm.phone,
      socialMedia: {},
      hobbies: [],
      badHabits: [],
    };

    login(newUser);
    setIsLoading(false);
    // Reset form
    setRegisterForm({
      username: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      gender: 'male',
    });
    setLawsAccepted(false);
  };

  const switchMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setError('');
  };

  const handleOpenLaws = () => {
    setShowLawsModal(true);
  };

  const handleAcceptLaws = () => {
    setLawsAccepted(true);
    setShowLawsModal(false);
  };

  const handleCloseLaws = () => {
    setShowLawsModal(false);
  };

  return (
    <>
      <AnimatePresence>
        {showLoginModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={closeLoginModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-b from-[#282828] to-[#181818] rounded-xl max-w-md w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="relative bg-gradient-to-r from-[#1DB954] to-[#1ed760] p-6 text-center">
                <button
                  onClick={closeLoginModal}
                  className="absolute top-4 right-4 p-2 bg-black/20 rounded-full hover:bg-black/40 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-[#1DB954] font-bold text-3xl">H</span>
                </div>
                <h2 className="text-white text-2xl font-bold">HALYPA</h2>
                <p className="text-white/80 text-sm mt-1">
                  {mode === 'login' ? 'Hasabyňyza girin' : 'Täze hasap dörediň'}
                </p>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Mode Tabs */}
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setMode('login')}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm transition-all',
                      mode === 'login'
                        ? 'bg-[#1DB954] text-black'
                        : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
                    )}
                  >
                    <LogIn className="w-4 h-4" />
                    Giriş
                  </button>
                  <button
                    onClick={() => setMode('register')}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm transition-all',
                      mode === 'register'
                        ? 'bg-[#1DB954] text-black'
                        : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
                    )}
                  >
                    <UserPlus className="w-4 h-4" />
                    Agza bol
                  </button>
                </div>

                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm text-center"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Login Form */}
                {mode === 'login' && (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label className="text-[#b3b3b3] text-sm mb-1 block">Ulanyjy ady</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
                        <input
                          type="text"
                          value={loginForm.username}
                          onChange={(e) =>
                            setLoginForm({ ...loginForm, username: e.target.value })
                          }
                          className="w-full bg-[#3e3e3e] text-white pl-11 pr-4 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                          placeholder="Ulanyjy adyny ýazyň"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[#b3b3b3] text-sm mb-1 block">Açar sözi</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={loginForm.password}
                          onChange={(e) =>
                            setLoginForm({ ...loginForm, password: e.target.value })
                          }
                          className="w-full bg-[#3e3e3e] text-white pl-11 pr-11 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                          placeholder="Açar sözi ýazyň"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b3b3b3] hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2 text-[#b3b3b3] cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-[#282828] bg-[#3e3e3e] text-[#1DB954] focus:ring-[#1DB954]"
                        />
                        Ýatda sakla
                      </label>
                      <button type="button" className="text-[#1DB954] hover:underline">
                        Açar sözi unutdym
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className={cn(
                        'w-full py-3 rounded-full font-semibold text-sm transition-all',
                        isLoading
                          ? 'bg-[#3e3e3e] text-[#b3b3b3] cursor-not-allowed'
                          : 'bg-[#1DB954] text-black hover:bg-[#1ed760]'
                      )}
                    >
                      {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg
                            className="animate-spin w-4 h-4"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Giriş edilýär...
                        </span>
                      ) : (
                        'Giriş et'
                      )}
                    </button>

                    {/* Demo login hint */}
                    <div className="mt-4 p-3 bg-[#1DB954]/10 rounded-lg border border-[#1DB954]/30">
                      <p className="text-[#b3b3b3] text-xs text-center">
                        <span className="text-[#1DB954]">Demo:</span> Ulanyjy ady: <span className="text-white">Masta khalypa</span>, <span className="text-white">Aman Halypa</span> ýa-da islendik ulanyjy ady
                      </p>
                    </div>
                  </form>
                )}

                {/* Register Form */}
                {mode === 'register' && (
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                      <label className="text-[#b3b3b3] text-sm mb-1 block">Ulanyjy ady</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
                        <input
                          type="text"
                          value={registerForm.username}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, username: e.target.value })
                          }
                          className="w-full bg-[#3e3e3e] text-white pl-11 pr-4 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                          placeholder="Ulanyjy adyny ýazyň"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[#b3b3b3] text-sm mb-1 block">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
                        <input
                          type="email"
                          value={registerForm.email}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, email: e.target.value })
                          }
                          className="w-full bg-[#3e3e3e] text-white pl-11 pr-4 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                          placeholder="Email adresiňizi ýazyň"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[#b3b3b3] text-sm mb-1 block">Telefon belgisi</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
                        <input
                          type="tel"
                          value={registerForm.phone}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, phone: e.target.value })
                          }
                          className="w-full bg-[#3e3e3e] text-white pl-11 pr-4 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                          placeholder="+993 6X XXXXXX"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[#b3b3b3] text-sm mb-1 block">Jynsy</label>
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setRegisterForm({ ...registerForm, gender: 'male' })}
                          className={cn(
                            'flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors',
                            registerForm.gender === 'male'
                              ? 'bg-[#1DB954] text-black'
                              : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
                          )}
                        >
                          Erkek
                        </button>
                        <button
                          type="button"
                          onClick={() => setRegisterForm({ ...registerForm, gender: 'female' })}
                          className={cn(
                            'flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors',
                            registerForm.gender === 'female'
                              ? 'bg-pink-500 text-white'
                              : 'bg-[#3e3e3e] text-white hover:bg-[#4e4e4e]'
                          )}
                        >
                          Zenan
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-[#b3b3b3] text-sm mb-1 block">Açar sözi</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={registerForm.password}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, password: e.target.value })
                          }
                          className="w-full bg-[#3e3e3e] text-white pl-11 pr-11 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                          placeholder="Açar sözi dörediň"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b3b3b3] hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-[#b3b3b3] text-sm mb-1 block">Açar sözi tassyklamak</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={registerForm.confirmPassword}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, confirmPassword: e.target.value })
                          }
                          className="w-full bg-[#3e3e3e] text-white pl-11 pr-11 py-2.5 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                          placeholder="Açar sözi gaýtalaň"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b3b3b3] hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Laws Accept Section */}
                    <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={handleOpenLaws}
                          className={cn(
                            'flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all',
                            lawsAccepted
                              ? 'bg-[#1DB954] border-[#1DB954]'
                              : 'border-[#b3b3b3] hover:border-[#1DB954]'
                          )}
                        >
                          {lawsAccepted && <CheckCircle className="w-4 h-4 text-black" />}
                        </button>
                        <div className="flex-1">
                          <p className="text-white text-sm">
                            <button
                              type="button"
                              onClick={handleOpenLaws}
                              className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                            >
                              <Scale className="w-4 h-4" />
                              HALYPA Kanunlaryny
                            </button>
                            {' '}okap, kabul edýärin
                          </p>
                          <p className="text-[#b3b3b3] text-xs mt-1">
                            Agza bolmak üçin 7 madda düzgüni okamaly we kabul etmeli
                          </p>
                        </div>
                      </div>
                      {lawsAccepted && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-2 flex items-center gap-2 text-[#1DB954] text-xs"
                        >
                          <CheckCircle className="w-3 h-3" />
                          Ähli kanunlar kabul edildi
                        </motion.div>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading || !lawsAccepted}
                      className={cn(
                        'w-full py-3 rounded-full font-semibold text-sm transition-all',
                        isLoading || !lawsAccepted
                          ? 'bg-[#3e3e3e] text-[#b3b3b3] cursor-not-allowed'
                          : 'bg-[#1DB954] text-black hover:bg-[#1ed760]'
                      )}
                    >
                      {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg
                            className="animate-spin w-4 h-4"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Hasap döredilýär...
                        </span>
                      ) : (
                        'Agza bol'
                      )}
                    </button>
                  </form>
                )}

                {/* Bottom text */}
                <div className="mt-6 text-center">
                  <p className="text-[#b3b3b3] text-sm">
                    {mode === 'login' ? (
                      <>
                        Hasabyňyz ýok my?{' '}
                        <button
                          type="button"
                          onClick={switchMode}
                          className="text-[#1DB954] hover:underline font-semibold"
                        >
                          Agza boluň
                        </button>
                      </>
                    ) : (
                      <>
                        Eýýäm hasabyňyz barmy?{' '}
                        <button
                          type="button"
                          onClick={switchMode}
                          className="text-[#1DB954] hover:underline font-semibold"
                        >
                          Giriş ediň
                        </button>
                      </>
                    )}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Laws Modal */}
      <AnimatePresence>
        {showLawsModal && (
          <LawsModal onClose={handleCloseLaws} onAccept={handleAcceptLaws} />
        )}
      </AnimatePresence>
    </>
  );
}
