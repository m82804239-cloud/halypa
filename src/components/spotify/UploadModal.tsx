'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Upload,
  Image as ImageIcon,
  Music,
  Disc3,
  Mic2,
  FileText,
  Video,
  Smartphone,
  BookOpen,
  Clock,
  User,
  Building,
  FileAudio,
  DollarSign,
  Gauge,
  Layers,
  Package,
  Info,
  Calendar,
  Hash,
  Check,
} from 'lucide-react';

type UploadCategory = 'turkmen-rap' | 'garysyk-mp3' | 'beat' | 'album' | 'android' | 'kitap' | 'wideo';

interface UploadModalProps {
  category: UploadCategory;
  onClose: () => void;
}

interface UploadFormState {
  // Common fields
  mainFile: File | null;
  coverImage: File | null;
  name: string;
  creatorName: string;
  description: string;
  
  // Music specific
  lyrics: string;
  studio: string;
  
  // Beat specific
  bpm: string;
  style: string;
  appUsed: string;
  price: string;
  
  // Album specific
  artistNames: string;
  songCount: string;
  
  // Android specific
  version: string;
  
  // Book specific
  author: string;
  pageCount: string;
  publishDate: string;
  genre: string;
  
  // Video specific
  ownerName: string;
  duration: string;
}

const categoryConfig: Record<UploadCategory, {
  title: string;
  titleTr: string;
  icon: typeof Music;
  color: string;
  mainFileLabel: string;
  mainFileAccept: string;
}> = {
  'turkmen-rap': {
    title: 'Turkmen Rap',
    titleTr: 'Turkmen Rap Ýüklemek',
    icon: Mic2,
    color: 'from-purple-500 to-pink-500',
    mainFileLabel: 'Aýdym faýly',
    mainFileAccept: '.mp3,.wav,.flac',
  },
  'garysyk-mp3': {
    title: 'Garysyk MP3',
    titleTr: 'Garysyk MP3 Ýüklemek',
    icon: Music,
    color: 'from-blue-500 to-cyan-500',
    mainFileLabel: 'Aýdym faýly',
    mainFileAccept: '.mp3,.wav,.flac',
  },
  'beat': {
    title: 'Beat',
    titleTr: 'Beat Ýüklemek',
    icon: Disc3,
    color: 'from-orange-500 to-red-500',
    mainFileLabel: 'Beat faýly',
    mainFileAccept: '.mp3,.wav,.flac,.mid',
  },
  'album': {
    title: 'Albom',
    titleTr: 'Albom Ýüklemek',
    icon: Package,
    color: 'from-green-500 to-teal-500',
    mainFileLabel: 'Albom faýly (ZIP/RAR)',
    mainFileAccept: '.zip,.rar',
  },
  'android': {
    title: 'Android',
    titleTr: 'Android Programmasy Ýüklemek',
    icon: Smartphone,
    color: 'from-lime-500 to-green-500',
    mainFileLabel: 'APK faýly',
    mainFileAccept: '.apk',
  },
  'kitap': {
    title: 'Kitap',
    titleTr: 'Kitap Ýüklemek',
    icon: BookOpen,
    color: 'from-amber-500 to-orange-500',
    mainFileLabel: 'Kitap faýly (PDF)',
    mainFileAccept: '.pdf',
  },
  'wideo': {
    title: 'Wideo',
    titleTr: 'Wideo Ýüklemek',
    icon: Video,
    color: 'from-red-500 to-rose-500',
    mainFileLabel: 'Wideo faýly',
    mainFileAccept: '.mp4,.avi,.mov,.mkv',
  },
};

export default function UploadModal({ category, onClose }: UploadModalProps) {
  const config = categoryConfig[category];
  const IconComponent = config.icon;
  
  const mainFileRef = useRef<HTMLInputElement>(null);
  const coverRef = useRef<HTMLInputElement>(null);
  
  const [form, setForm] = useState<UploadFormState>({
    mainFile: null,
    coverImage: null,
    name: '',
    creatorName: '',
    description: '',
    lyrics: '',
    studio: '',
    bpm: '',
    style: '',
    appUsed: '',
    price: '',
    artistNames: '',
    songCount: '',
    version: '',
    author: '',
    pageCount: '',
    publishDate: '',
    genre: '',
    ownerName: '',
    duration: '',
  });
  
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  const handleMainFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm(prev => ({ ...prev, mainFile: file }));
    }
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm(prev => ({ ...prev, coverImage: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    setUploading(true);
    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 2000));
    setUploading(false);
    setSuccess(true);
  };

  const isFormValid = () => {
    if (!form.mainFile || !form.name) return false;
    if (category === 'turkmen-rap' || category === 'garysyk-mp3') {
      return form.creatorName.length > 0;
    }
    if (category === 'beat') {
      return form.creatorName.length > 0 && form.bpm.length > 0;
    }
    if (category === 'album') {
      return form.artistNames.length > 0;
    }
    if (category === 'android') {
      return form.version.length > 0;
    }
    if (category === 'kitap') {
      return form.author.length > 0;
    }
    return true;
  };

  if (success) {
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
          className="bg-gradient-to-b from-[#282828] to-[#181818] rounded-xl max-w-md w-full p-8 text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-20 h-20 rounded-full bg-[#1DB954] flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10 text-black" />
          </div>
          <h2 className="text-white text-xl font-bold mb-2">Üstünlikli ýüklendi!</h2>
          <p className="text-[#b3b3b3] text-sm mb-6">Ýüklemeňiz admin tarapyndan barlanýar</p>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-[#1DB954] text-black rounded-full font-semibold hover:bg-[#1ed760] transition-colors"
          >
            Ýap
          </button>
        </motion.div>
      </motion.div>
    );
  }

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
        <div className={`sticky top-0 z-10 bg-gradient-to-r ${config.color} p-4 flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <IconComponent className="w-6 h-6 text-white" />
            <h2 className="text-white text-lg font-bold">{config.titleTr}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-black/20 rounded-full hover:bg-black/40 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Form */}
        <div className="p-4 space-y-4">
          {/* Main File Upload */}
          <div
            onClick={() => mainFileRef.current?.click()}
            className="border-2 border-dashed border-[#3e3e3e] rounded-xl p-6 text-center cursor-pointer hover:border-[#1DB954] transition-colors"
          >
            <input
              ref={mainFileRef}
              type="file"
              accept={config.mainFileAccept}
              onChange={handleMainFileChange}
              className="hidden"
            />
            <Upload className="w-10 h-10 text-[#b3b3b3] mx-auto mb-2" />
            {form.mainFile ? (
              <div>
                <p className="text-[#1DB954] font-medium">{form.mainFile.name}</p>
                <p className="text-[#b3b3b3] text-xs mt-1">{(form.mainFile.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            ) : (
              <div>
                <p className="text-white font-medium">{config.mainFileLabel}</p>
                <p className="text-[#b3b3b3] text-xs mt-1">Faýly saýlaň</p>
              </div>
            )}
          </div>

          {/* Cover Image Upload */}
          <div
            onClick={() => coverRef.current?.click()}
            className="border-2 border-dashed border-[#3e3e3e] rounded-xl p-4 text-center cursor-pointer hover:border-[#1DB954] transition-colors"
          >
            <input
              ref={coverRef}
              type="file"
              accept="image/*"
              onChange={handleCoverChange}
              className="hidden"
            />
            {coverPreview ? (
              <div className="flex items-center gap-4">
                <img src={coverPreview} alt="Cover" className="w-20 h-20 rounded-lg object-cover" />
                <div className="text-left">
                  <p className="text-[#1DB954] font-medium">Surat saýlandy</p>
                  <p className="text-[#b3b3b3] text-xs">Başka surat üçin bassyň</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3">
                <ImageIcon className="w-8 h-8 text-[#b3b3b3]" />
                <div className="text-left">
                  <p className="text-white font-medium">Surat goş</p>
                  <p className="text-[#b3b3b3] text-xs">Ýa-da sürüp göter</p>
                </div>
              </div>
            )}
          </div>

          {/* Name Field - Common to all */}
          <div className="space-y-1">
            <label className="text-white text-sm font-medium flex items-center gap-2">
              {category === 'turkmen-rap' || category === 'garysyk-mp3' ? (
                <><Music className="w-4 h-4 text-[#1DB954]" /> Aýdym ady</>
              ) : category === 'beat' ? (
                <><Disc3 className="w-4 h-4 text-[#1DB954]" /> Beat ady</>
              ) : category === 'album' ? (
                <><Package className="w-4 h-4 text-[#1DB954]" /> Albom ady</>
              ) : category === 'android' ? (
                <><Smartphone className="w-4 h-4 text-[#1DB954]" /> Programmanyň ady</>
              ) : category === 'kitap' ? (
                <><BookOpen className="w-4 h-4 text-[#1DB954]" /> Kitabyň ady</>
              ) : (
                <><Video className="w-4 h-4 text-[#1DB954]" /> Wideo ady</>
              )}
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Adyny ýazyň..."
              className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
            />
          </div>

          {/* Music fields (Turkmen Rap & Garysyk MP3) */}
          {(category === 'turkmen-rap' || category === 'garysyk-mp3') && (
            <>
              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-[#1DB954]" /> Aýdymçynyň ady
                </label>
                <input
                  type="text"
                  value={form.creatorName}
                  onChange={(e) => setForm(prev => ({ ...prev, creatorName: e.target.value }))}
                  placeholder="Aýdymçynyň adyny ýazyň..."
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#1DB954]" /> Aýdymyň sözleri (bar bolsa)
                </label>
                <textarea
                  value={form.lyrics}
                  onChange={(e) => setForm(prev => ({ ...prev, lyrics: e.target.value }))}
                  placeholder="Aýdymyň sözlerini ýazyň..."
                  rows={4}
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none resize-none"
                />
              </div>
            </>
          )}

          {/* Studio field - only for Turkmen Rap */}
          {category === 'turkmen-rap' && (
            <div className="space-y-1">
              <label className="text-white text-sm font-medium flex items-center gap-2">
                <Building className="w-4 h-4 text-[#1DB954]" /> Ýazdyrylan studia
              </label>
              <input
                type="text"
                value={form.studio}
                onChange={(e) => setForm(prev => ({ ...prev, studio: e.target.value }))}
                placeholder="Studia adyny ýazyň..."
                className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
              />
            </div>
          )}

          {/* Beat specific fields */}
          {category === 'beat' && (
            <>
              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-[#1DB954]" /> Beatmaker ady
                </label>
                <input
                  type="text"
                  value={form.creatorName}
                  onChange={(e) => setForm(prev => ({ ...prev, creatorName: e.target.value }))}
                  placeholder="Beatmaker adyny ýazyň..."
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-white text-sm font-medium flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-[#1DB954]" /> BPM
                  </label>
                  <input
                    type="number"
                    value={form.bpm}
                    onChange={(e) => setForm(prev => ({ ...prev, bpm: e.target.value }))}
                    placeholder="120"
                    className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-white text-sm font-medium flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-[#1DB954]" /> Bahasy
                  </label>
                  <input
                    type="text"
                    value={form.price}
                    onChange={(e) => setForm(prev => ({ ...prev, price: e.target.value }))}
                    placeholder="50 M"
                    className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-white text-sm font-medium flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#1DB954]" /> Tarz
                  </label>
                  <select
                    value={form.style}
                    onChange={(e) => setForm(prev => ({ ...prev, style: e.target.value }))}
                    className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                  >
                    <option value="">Saýla...</option>
                    <option value="trap">Trap</option>
                    <option value="hiphop">Hip-Hop</option>
                    <option value="rnb">R&B</option>
                    <option value="pop">Pop</option>
                    <option value="electronic">Electronic</option>
                    <option value="chill">Chill</option>
                    <option value="ambient">Ambient</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-white text-sm font-medium flex items-center gap-2">
                    <FileAudio className="w-4 h-4 text-[#1DB954]" /> Programmasy
                  </label>
                  <select
                    value={form.appUsed}
                    onChange={(e) => setForm(prev => ({ ...prev, appUsed: e.target.value }))}
                    className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                  >
                    <option value="">Saýla...</option>
                    <option value="fl-studio">FL Studio</option>
                    <option value="ableton">Ableton Live</option>
                    <option value="logic">Logic Pro</option>
                    <option value="cubase">Cubase</option>
                    <option value="reason">Reason</option>
                    <option value="other">Başga</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {/* Album specific fields */}
          {category === 'album' && (
            <>
              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-[#1DB954]" /> Aýdymçy(lar) ady
                </label>
                <input
                  type="text"
                  value={form.artistNames}
                  onChange={(e) => setForm(prev => ({ ...prev, artistNames: e.target.value }))}
                  placeholder="Aýdymçylaryň adlary..."
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-white text-sm font-medium flex items-center gap-2">
                    <Hash className="w-4 h-4 text-[#1DB954]" /> Aýdym sany
                  </label>
                  <input
                    type="number"
                    value={form.songCount}
                    onChange={(e) => setForm(prev => ({ ...prev, songCount: e.target.value }))}
                    placeholder="10"
                    className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-white text-sm font-medium flex items-center gap-2">
                    <Building className="w-4 h-4 text-[#1DB954]" /> Ýazdyrylan studia
                  </label>
                  <input
                    type="text"
                    value={form.studio}
                    onChange={(e) => setForm(prev => ({ ...prev, studio: e.target.value }))}
                    placeholder="Studia ady..."
                    className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          {/* Android specific fields */}
          {category === 'android' && (
            <>
              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-[#1DB954]" /> Ýasalan kompaniýa
                </label>
                <input
                  type="text"
                  value={form.creatorName}
                  onChange={(e) => setForm(prev => ({ ...prev, creatorName: e.target.value }))}
                  placeholder="Kompaniýa ady..."
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <Hash className="w-4 h-4 text-[#1DB954]" /> Wersiýasy
                </label>
                <input
                  type="text"
                  value={form.version}
                  onChange={(e) => setForm(prev => ({ ...prev, version: e.target.value }))}
                  placeholder="1.0.0"
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <Info className="w-4 h-4 text-[#1DB954]" /> Barada gyssa maglumat
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Programma barada..."
                  rows={3}
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none resize-none"
                />
              </div>
            </>
          )}

          {/* Book specific fields */}
          {category === 'kitap' && (
            <>
              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-[#1DB954]" /> Awtor
                </label>
                <input
                  type="text"
                  value={form.author}
                  onChange={(e) => setForm(prev => ({ ...prev, author: e.target.value }))}
                  placeholder="Awtoryň ady..."
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-white text-sm font-medium flex items-center gap-2">
                    <Hash className="w-4 h-4 text-[#1DB954]" /> Sahypa sany
                  </label>
                  <input
                    type="number"
                    value={form.pageCount}
                    onChange={(e) => setForm(prev => ({ ...prev, pageCount: e.target.value }))}
                    placeholder="200"
                    className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-white text-sm font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#1DB954]" /> Ýazylan senesi
                  </label>
                  <input
                    type="text"
                    value={form.publishDate}
                    onChange={(e) => setForm(prev => ({ ...prev, publishDate: e.target.value }))}
                    placeholder="2024"
                    className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#1DB954]" /> Žanry
                </label>
                <select
                  value={form.genre}
                  onChange={(e) => setForm(prev => ({ ...prev, genre: e.target.value }))}
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                >
                  <option value="">Saýla...</option>
                  <option value="roman">Roman</option>
                  <option value="povest">Povest</option>
                  <option value="hekaýa">Hekaýa</option>
                  <option value="şygir">Şygir</option>
                  <option value="dusluk">Dusluk</option>
                  <option value="taryhy">Taryhy</option>
                  <option value="ylymy">Ylymy</option>
                  <option value="biografiya">Biografiýa</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <Info className="w-4 h-4 text-[#1DB954]" /> Barada gyssa maglumat
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Kitap barada..."
                  rows={3}
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none resize-none"
                />
              </div>
            </>
          )}

          {/* Video specific fields */}
          {category === 'wideo' && (
            <>
              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-[#1DB954]" /> Wideo eýesi
                </label>
                <input
                  type="text"
                  value={form.ownerName}
                  onChange={(e) => setForm(prev => ({ ...prev, ownerName: e.target.value }))}
                  placeholder="Wideo eýesiniň ady..."
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#1DB954]" /> Dowamlygy
                </label>
                <input
                  type="text"
                  value={form.duration}
                  onChange={(e) => setForm(prev => ({ ...prev, duration: e.target.value }))}
                  placeholder="3:45"
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-white text-sm font-medium flex items-center gap-2">
                  <Info className="w-4 h-4 text-[#1DB954]" /> Barada gyssa maglumat
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Wideo barada..."
                  rows={3}
                  className="w-full bg-[#3e3e3e] text-white px-4 py-3 rounded-lg border border-[#282828] focus:border-[#1DB954] focus:outline-none resize-none"
                />
              </div>
            </>
          )}

          {/* Submit Button */}
          <div className="pt-4 space-y-3">
            <button
              onClick={handleSubmit}
              disabled={!isFormValid() || uploading}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold transition-all ${
                isFormValid() && !uploading
                  ? 'bg-[#1DB954] text-black hover:bg-[#1ed760]'
                  : 'bg-[#3e3e3e] text-[#b3b3b3] cursor-not-allowed'
              }`}
            >
              {uploading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                  />
                  Ýüklenilýär...
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5" />
                  Ýükle
                </>
              )}
            </button>
            <p className="text-[#b3b3b3] text-xs text-center">
              Ýüklemeňiz admin tarapyndan barlanandan soň公开发布 edilýär
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
