'use client';

import { motion } from 'framer-motion';
import { Artist } from '@/lib/music-data';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  const { setSelectedArtist } = useMusicPlayer();

  const handleClick = () => {
    setSelectedArtist(artist.id);
  };

  const formatFollowers = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M followers`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(0)}K followers`;
    }
    return `${count} followers`;
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={handleClick}
      className="bg-[#181818] p-4 rounded-lg cursor-pointer hover:bg-[#282828] transition-colors duration-300 group"
    >
      <div className="relative mb-4">
        <img
          src={artist.imageUrl}
          alt={artist.name}
          className="w-full aspect-square object-cover rounded-full shadow-lg"
        />
      </div>
      <h3 className="font-semibold text-white truncate">{artist.name}</h3>
      <p className="text-sm text-[#b3b3b3] mt-1 truncate">
        Artist • {formatFollowers(artist.followers)}
      </p>
    </motion.div>
  );
}
