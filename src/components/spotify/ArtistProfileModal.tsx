'use client';

import { motion } from 'framer-motion';
import {
  X,
  BadgeCheck,
  Calendar,
  MapPin,
  Music,
  Mic2,
  Disc3,
  Share2,
  ExternalLink,
} from 'lucide-react';
import { Artist } from '@/lib/music-data';

// Calculate age from birthdate
function calculateAge(birthDate: string): number {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

// Format date for display
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

interface ArtistProfileModalProps {
  artist: Artist;
  onClose: () => void;
}

export default function ArtistProfileModal({
  artist,
  onClose,
}: ArtistProfileModalProps) {
  const handleShare = async () => {
    const shareData = {
      title: `${artist.name} - HALYPA`,
      text: `${artist.name} profilini görüň. ${artist.style} saz ussady.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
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
        {/* Header with Cover */}
        <div className="relative">
          {/* Cover Background */}
          <div className="h-32 sm:h-40 bg-gradient-to-br from-[#1DB954]/40 via-purple-600/30 to-[#1DB954]/20" />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/40 rounded-full hover:bg-black/60 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          {/* Profile Image */}
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
            <div className="relative">
              <img
                src={artist.imageUrl}
                alt={artist.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-[#181818]"
              />
              <div className="absolute bottom-1 right-1 w-6 h-6 bg-[#1DB954] rounded-full flex items-center justify-center border-2 border-[#181818]">
                <BadgeCheck className="w-3.5 h-3.5 text-black" />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-16 px-6 pb-6">
          {/* Stage Name */}
          <div className="text-center mb-4">
            <div className="flex items-center justify-center gap-2">
              <h2 className="text-white text-xl sm:text-2xl font-bold">{artist.name}</h2>
              <BadgeCheck className="w-5 h-5 text-[#1DB954]" />
            </div>
            <p className="text-[#b3b3b3] text-sm mt-1">Sahne ady</p>
          </div>

          {/* Info Grid */}
          <div className="space-y-3 mb-6">
            {/* Real Name */}
            {artist.realName && (
              <div className="flex items-start gap-3 p-3 bg-[#3e3e3e]/30 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-[#1DB954]/20 flex items-center justify-center flex-shrink-0">
                  <Mic2 className="w-4 h-4 text-[#1DB954]" />
                </div>
                <div>
                  <p className="text-[#b3b3b3] text-xs">Hakyky ady</p>
                  <p className="text-white font-medium">{artist.realName}</p>
                </div>
              </div>
            )}

            {/* Birth Date */}
            {artist.birthDate && (
              <div className="flex items-start gap-3 p-3 bg-[#3e3e3e]/30 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <p className="text-[#b3b3b3] text-xs">Dogum senesi</p>
                  <p className="text-white font-medium">{formatDate(artist.birthDate)} ({calculateAge(artist.birthDate)} ýaş)</p>
                </div>
              </div>
            )}

            {/* Origin */}
            {artist.origin && (
              <div className="flex items-start gap-3 p-3 bg-[#3e3e3e]/30 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-[#b3b3b3] text-xs">Nereli</p>
                  <p className="text-white font-medium">{artist.origin}</p>
                </div>
              </div>
            )}

            {/* Art Type */}
            {artist.artType && (
              <div className="flex items-start gap-3 p-3 bg-[#3e3e3e]/30 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                  <Music className="w-4 h-4 text-yellow-400" />
                </div>
                <div>
                  <p className="text-[#b3b3b3] text-xs">Sahna derejesi</p>
                  <p className="text-white font-medium">{artist.artType}</p>
                </div>
              </div>
            )}

            {/* Style */}
            {artist.style && (
              <div className="flex items-start gap-3 p-3 bg-[#3e3e3e]/30 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <Mic2 className="w-4 h-4 text-orange-400" />
                </div>
                <div>
                  <p className="text-[#b3b3b3] text-xs">Saz stili</p>
                  <p className="text-white font-medium">{artist.style}</p>
                </div>
              </div>
            )}
          </div>

          {/* Genres */}
          <div className="mb-6">
            <h3 className="text-white text-sm font-semibold mb-2">Žanrlar</h3>
            <div className="flex flex-wrap gap-2">
              {artist.genres.map((genre, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-[#1DB954]/20 text-[#1DB954] text-xs font-medium rounded-full"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>

          {/* Albums */}
          {artist.albumNames && artist.albumNames.length > 0 && (
            <div className="mb-6">
              <h3 className="text-white text-sm font-semibold mb-3 flex items-center gap-2">
                <Disc3 className="w-4 h-4 text-[#1DB954]" />
                Albomlary ({artist.albumNames.length})
              </h3>
              <div className="space-y-2">
                {artist.albumNames.map((albumName, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-[#3e3e3e]/30 rounded-lg hover:bg-[#3e3e3e]/50 transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded bg-gradient-to-br from-[#1DB954]/30 to-purple-600/30 flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{albumName}</p>
                      <p className="text-[#b3b3b3] text-xs">Albom</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#b3b3b3]" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Biography */}
          {artist.biography && (
            <div className="mb-6">
              <h3 className="text-white text-sm font-semibold mb-2 flex items-center gap-2">
                <Music className="w-4 h-4 text-[#1DB954]" />
                Biografiýasy
              </h3>
              <div className="bg-[#3e3e3e]/30 rounded-lg p-4">
                <p className="text-[#b3b3b3] text-sm leading-relaxed">{artist.biography}</p>
              </div>
            </div>
          )}

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#1DB954] text-black rounded-full font-semibold text-sm hover:bg-[#1ed760] transition-all"
          >
            <Share2 className="w-4 h-4" />
            Paýlaş
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
