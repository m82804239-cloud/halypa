import { create } from 'zustand';
import { Song, User } from '@/lib/music-data';

interface MusicPlayerState {
  // Current playback state
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffled: boolean;
  repeatMode: 'off' | 'all' | 'one';
  
  // Queue
  queue: Song[];
  queueIndex: number;
  
  // Liked songs
  likedSongs: Set<string>;
  
  // Navigation state
  currentView: string;
  selectedPlaylistId: string | null;
  selectedAlbumId: string | null;
  selectedArtistId: string | null;
  searchQuery: string;
  
  // Sidebar state
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  chatPanelOpen: boolean;
  
  // Authentication state
  isLoggedIn: boolean;
  loggedInUser: User | null;
  showLoginModal: boolean;
  
  // Actions
  playSong: (song: Song) => void;
  playPlaylist: (songs: Song[], startIndex: number) => void;
  pauseSong: () => void;
  resumeSong: () => void;
  nextSong: () => void;
  prevSong: () => void;
  seekTo: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  toggleLike: (songId: string) => void;
  
  // Navigation actions
  setCurrentView: (view: string) => void;
  setSelectedPlaylist: (id: string | null) => void;
  setSelectedAlbum: (id: string | null) => void;
  setSelectedArtist: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  
  // Sidebar actions
  toggleSidebar: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleChatPanel: () => void;
  closeChatPanel: () => void;
  
  // Authentication actions
  login: (user: User) => void;
  logout: () => void;
  openLoginModal: () => void;
  closeLoginModal: () => void;
}

export const useMusicPlayer = create<MusicPlayerState>((set, get) => ({
  // Initial state
  currentSong: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  isMuted: false,
  isShuffled: false,
  repeatMode: 'off',
  queue: [],
  queueIndex: -1,
  likedSongs: new Set(['song-1', 'song-4', 'song-6', 'song-9', 'song-12', 'song-14', 'song-17']),
  currentView: 'home',
  selectedPlaylistId: null,
  selectedAlbumId: null,
  selectedArtistId: null,
  searchQuery: '',
  sidebarCollapsed: false,
  mobileMenuOpen: false,
  chatPanelOpen: false,
  
  // Authentication state
  isLoggedIn: false,
  loggedInUser: null,
  showLoginModal: false,
  
  // Actions
  playSong: (song) => set({ currentSong: song, isPlaying: true, currentTime: 0, duration: song.duration }),
  
  playPlaylist: (songs, startIndex) => set({ 
    queue: songs, 
    queueIndex: startIndex, 
    currentSong: songs[startIndex], 
    isPlaying: true,
    currentTime: 0,
    duration: songs[startIndex]?.duration || 0
  }),
  
  pauseSong: () => set({ isPlaying: false }),
  resumeSong: () => set({ isPlaying: true }),
  
  nextSong: () => {
    const { queue, queueIndex, repeatMode, isShuffled } = get();
    if (queue.length === 0) return;
    
    let nextIndex: number;
    if (isShuffled) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else if (queueIndex < queue.length - 1) {
      nextIndex = queueIndex + 1;
    } else if (repeatMode === 'all') {
      nextIndex = 0;
    } else {
      return;
    }
    
    const nextSong = queue[nextIndex];
    set({ 
      queueIndex: nextIndex, 
      currentSong: nextSong, 
      currentTime: 0, 
      duration: nextSong.duration,
      isPlaying: true
    });
  },
  
  prevSong: () => {
    const { queue, queueIndex, currentTime } = get();
    if (queue.length === 0) return;
    
    // If more than 3 seconds into song, restart it
    if (currentTime > 3) {
      set({ currentTime: 0 });
      return;
    }
    
    const prevIndex = queueIndex > 0 ? queueIndex - 1 : queue.length - 1;
    const prevSong = queue[prevIndex];
    set({ 
      queueIndex: prevIndex, 
      currentSong: prevSong, 
      currentTime: 0, 
      duration: prevSong.duration,
      isPlaying: true
    });
  },
  
  seekTo: (time) => set({ currentTime: time }),
  setVolume: (volume) => set({ volume, isMuted: volume === 0 }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  toggleShuffle: () => set((state) => ({ isShuffled: !state.isShuffled })),
  toggleRepeat: () => set((state) => {
    const modes: ('off' | 'all' | 'one')[] = ['off', 'all', 'one'];
    const currentIndex = modes.indexOf(state.repeatMode);
    return { repeatMode: modes[(currentIndex + 1) % modes.length] };
  }),
  
  toggleLike: (songId) => set((state) => {
    const newLiked = new Set(state.likedSongs);
    if (newLiked.has(songId)) {
      newLiked.delete(songId);
    } else {
      newLiked.add(songId);
    }
    return { likedSongs: newLiked };
  }),
  
  // Navigation actions
  setCurrentView: (view) => set({ 
    currentView: view, 
    selectedPlaylistId: null, 
    selectedAlbumId: null, 
    selectedArtistId: null,
    searchQuery: ''
  }),
  
  setSelectedPlaylist: (id) => set({ 
    selectedPlaylistId: id, 
    currentView: id ? 'playlist' : get().currentView 
  }),
  
  setSelectedAlbum: (id) => set({ 
    selectedAlbumId: id, 
    currentView: id ? 'album' : get().currentView 
  }),
  
  setSelectedArtist: (id) => set({ 
    selectedArtistId: id, 
    currentView: id ? 'artist' : get().currentView 
  }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  // Sidebar actions
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  openMobileMenu: () => set({ mobileMenuOpen: true }),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  toggleChatPanel: () => set((state) => ({ chatPanelOpen: !state.chatPanelOpen })),
  closeChatPanel: () => set({ chatPanelOpen: false }),
  
  // Authentication actions
  login: (user) => set({ 
    isLoggedIn: true, 
    loggedInUser: user, 
    showLoginModal: false 
  }),
  logout: () => set({ 
    isLoggedIn: false, 
    loggedInUser: null 
  }),
  openLoginModal: () => set({ showLoginModal: true }),
  closeLoginModal: () => set({ showLoginModal: false }),
}));
