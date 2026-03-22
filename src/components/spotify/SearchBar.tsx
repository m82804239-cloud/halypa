'use client';

import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { useMusicPlayer } from '@/hooks/useMusicPlayer';
import { songs, albums, artists, playlists, Song, Album, Artist, Playlist } from '@/lib/music-data';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchResult {
  songs: Song[];
  albums: Album[];
  artists: Artist[];
  playlists: Playlist[];
}

export default function SearchBar() {
  const { searchQuery, setSearchQuery, setCurrentView } = useMusicPlayer();
  const [isFocused, setIsFocused] = useState(false);

  // Use useMemo to compute results based on searchQuery
  const results: SearchResult = useMemo(() => {
    if (!searchQuery.trim()) {
      return { songs: [], albums: [], artists: [], playlists: [] };
    }

    const query = searchQuery.toLowerCase();
    
    return {
      songs: songs.filter(s => 
        s.title.toLowerCase().includes(query) || 
        s.artist.toLowerCase().includes(query)
      ).slice(0, 4),
      albums: albums.filter(a => 
        a.title.toLowerCase().includes(query) || 
        a.artist.toLowerCase().includes(query)
      ).slice(0, 4),
      artists: artists.filter(a => 
        a.name.toLowerCase().includes(query)
      ).slice(0, 4),
      playlists: playlists.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      ).slice(0, 4),
    };
  }, [searchQuery]);

  const hasResults = results.songs.length > 0 || 
    results.albums.length > 0 || 
    results.artists.length > 0 || 
    results.playlists.length > 0;

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
        <input
          type="text"
          placeholder="What do you want to listen to?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => {
            setIsFocused(true);
            setCurrentView('search');
          }}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          className="w-full bg-[#242424] text-white placeholder-[#b3b3b3] rounded-full py-3 pl-10 pr-10 outline-none focus:ring-2 focus:ring-white"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b3b3b3] hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      <AnimatePresence>
        {isFocused && searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-[#242424] rounded-lg shadow-xl overflow-hidden z-50 max-h-[70vh] overflow-y-auto"
          >
            {!hasResults ? (
              <div className="p-4 text-center text-[#b3b3b3]">
                No results found for &quot;{searchQuery}&quot;
              </div>
            ) : (
              <div className="p-2">
                {results.songs.length > 0 && (
                  <div className="mb-2">
                    <h3 className="text-sm font-semibold text-[#b3b3b3] px-2 py-1">Songs</h3>
                    {results.songs.map((song) => (
                      <ResultItem
                        key={song.id}
                        title={song.title}
                        subtitle={song.artist}
                        image={song.coverUrl}
                        type="Song"
                      />
                    ))}
                  </div>
                )}
                {results.artists.length > 0 && (
                  <div className="mb-2">
                    <h3 className="text-sm font-semibold text-[#b3b3b3] px-2 py-1">Artists</h3>
                    {results.artists.map((artist) => (
                      <ResultItem
                        key={artist.id}
                        title={artist.name}
                        subtitle={artist.genres.join(', ')}
                        image={artist.imageUrl}
                        type="Artist"
                        isCircle
                      />
                    ))}
                  </div>
                )}
                {results.albums.length > 0 && (
                  <div className="mb-2">
                    <h3 className="text-sm font-semibold text-[#b3b3b3] px-2 py-1">Albums</h3>
                    {results.albums.map((album) => (
                      <ResultItem
                        key={album.id}
                        title={album.title}
                        subtitle={album.artist}
                        image={album.coverUrl}
                        type="Album"
                      />
                    ))}
                  </div>
                )}
                {results.playlists.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-[#b3b3b3] px-2 py-1">Playlists</h3>
                    {results.playlists.map((playlist) => (
                      <ResultItem
                        key={playlist.id}
                        title={playlist.name}
                        subtitle={playlist.description}
                        image={playlist.coverUrl}
                        type="Playlist"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface ResultItemProps {
  title: string;
  subtitle: string;
  image: string;
  type: string;
  isCircle?: boolean;
}

function ResultItem({ title, subtitle, image, type, isCircle = false }: ResultItemProps) {
  return (
    <div className="flex items-center gap-3 p-2 rounded-md hover:bg-[#3e3e3e] cursor-pointer">
      <img
        src={image}
        alt={title}
        className={`w-12 h-12 object-cover ${isCircle ? 'rounded-full' : 'rounded'}`}
      />
      <div className="min-w-0">
        <p className="text-white font-medium truncate">{title}</p>
        <p className="text-sm text-[#b3b3b3] truncate">{type} • {subtitle}</p>
      </div>
    </div>
  );
}
