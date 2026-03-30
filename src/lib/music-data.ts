// Types for music data
export interface SongComment {
  id: string;
  userId: string;
  userName: string;
  userImage: string;
  content: string;
  date: string;
  likes: number;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  album: string;
  albumId: string;
  duration: number; // in seconds
  coverUrl: string;
  audioUrl?: string;
  liked?: boolean;
  likes: number;
  dislikes: number;
  downloads: number;
  lyrics?: string; // Şarkı sözleri
  studio?: string; // Kayıt stüdyosu
  comments?: SongComment[]; // Yorumlar
}

export interface AlbumComment {
  id: string;
  userId: string;
  userName: string;
  userImage: string;
  content: string;
  date: string;
  likes: number;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  coverUrl: string;
  releaseYear: number;
  tracks: string[]; // Song IDs
  type: 'album' | 'single' | 'ep';
  studio?: string; // Kayıt stüdyosu
  likes?: number;
  dislikes?: number;
  downloads?: number;
  comments?: AlbumComment[];
}

export interface Artist {
  id: string;
  name: string; // Stage name (Sahne ady)
  imageUrl: string;
  genres: string[];
  followers: number;
  monthlyListeners?: number;
  // Extended artist profile fields
  realName?: string; // Gerçek isim
  birthDate?: string; // Doğum tarihi
  origin?: string; // Nereli
  artType?: string; // Ne sanatı icra ediyor
  style?: string; // Ne tarz
  albumNames?: string[]; // Albüm isimleri
  biography?: string; // Hakkında biyografi
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  songs: string[]; // Song IDs
  createdBy: string;
  totalDuration?: number;
  isPublic: boolean;
}

export interface SocialMediaFollowers {
  username: string;
  followers?: number; // Takipçi sayısı
}

export interface SocialMedia {
  imo?: SocialMediaFollowers;
  instagram?: SocialMediaFollowers;
  telegram?: SocialMediaFollowers;
  tiktok?: SocialMediaFollowers;
  vk?: SocialMediaFollowers;
  x?: SocialMediaFollowers;
  ok?: SocialMediaFollowers;
  threads?: SocialMediaFollowers;
  facebook?: SocialMediaFollowers;
  youtube?: SocialMediaFollowers;
}

export interface User {
  id: string;
  name: string; // Username
  imageUrl: string;
  likedSongs: string[];
  followedArtists: string[];
  playlists: string[];
  // Profile fields
  subscription: 'free' | 'premium' | 'vip';
  role: 'user' | 'moderator' | 'admin';
  isVerified: boolean;
  bio?: string;
  joinDate: string;
  // New profile fields
  realName?: string; // Gerçek isim
  surname?: string; // Soy isim
  gender?: 'male' | 'female'; // Cinsiyet
  phone?: string; // Cep telefonu numarası
  socialMedia?: SocialMedia; // Sosyal medya hesapları
  hobbies?: string[]; // Hobiler
  badHabits?: string[]; // Kötü alışkanlıklar
  rating?: number; // Diğer kullanıcılardan aldığı puan (1-5)
  ratingCount?: number; // Kaç kişi oyladı
  friends?: string[]; // Arkadaş listesi (user IDs)
  friendRequests?: string[]; // Gelen arkadaşlık teklifleri
  marriageProposals?: string[]; // Gelen evlilik teklifleri (user IDs)
  gifts?: Gift[]; // Alınan hediyeler
  status?: 'online' | 'away' | 'offline';
}

export interface Gift {
  id: string;
  name: string;
  icon: string;
  fromUserId: string;
  fromUserName: string;
  date: string;
}

// Service item for Hyzmatlar
export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  price?: string;
  popular?: boolean;
}

// Shop item for Dukan
export interface ShopItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  price: string;
  category: 'subscription' | 'credits' | 'merchandise';
  popular?: boolean;
}

// Download category for Özün ýükle
export interface DownloadCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  itemCount: number;
  totalSize: string;
}

// Artists
export const artists: Artist[] = [
  {
    id: 'artist-1',
    name: 'Luna Wave',
    imageUrl: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300',
    genres: ['Electronic', 'Synthwave', 'Chillwave'],
    followers: 2400000,
    monthlyListeners: 1800000,
    realName: 'Selena Moon',
    birthDate: '1995-03-15',
    origin: 'Aşgabat, Türkmenistan',
    artType: 'Aýdymçy, Saz Prodyuseri',
    style: 'Electronic, Synthwave, Chill',
    albumNames: ['Midnight Sessions', 'Digital Dreams', 'Velvet Horizon'],
    biography: 'Luna Wave, 2018-nji ýylda "Midnight Sessions" albomy bilen дебют edip, electronic sahnasynda tanalyp başlady. Onuň sazynyň özboluşly synthwave we chillwave elemetleri, Türkmen halk sazynyň moderneňňiş bilelikde täsirli täsirini ýüze çykarýar. 2024-nji ýylda "Velvet Horizon" albomy bilen halkara bazaryna çykdy.',
  },
  {
    id: 'artist-2',
    name: 'The Midnight Echo',
    imageUrl: 'https://picsum.photos/seed/1516450360452-9312f5e86fc7/300/300',
    genres: ['Indie Rock', 'Alternative'],
    followers: 890000,
    monthlyListeners: 650000,
    realName: 'Ahmet Yılmaz',
    birthDate: '1992-07-22',
    origin: 'Daşoguz, Türkmenistan',
    artType: 'Aýdymçy, Gitarist, Saz ýazyjysy',
    style: 'Indie Rock, Alternative, Post-Punk',
    albumNames: ['Echoes of Tomorrow', 'Broken Compass', 'Lost in Translation'],
    biography: 'The Midnight Echo - indie rock toparynyň lideri Ahmet Yılmaz tarapyndan 2019-njy ýylda guruldy. Toparyň ady, gijeki sessiýalarda ýazylan ilkinji aýdymlaryndan gelip çykýar. Olaryň sazy, klassik indie rock elementlerini Türkmen poeziýasy bilen birleşdirýär.',
  },
  {
    id: 'artist-3',
    name: 'Neon Dreams',
    imageUrl: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300',
    genres: ['Pop', 'Electronic', 'Dance'],
    followers: 5600000,
    monthlyListeners: 4200000,
    realName: 'Maksat Gurbanov',
    birthDate: '1998-11-08',
    origin: 'Mary, Türkmenistan',
    artType: 'Aýdymçy, Tansçy, DJ',
    style: 'Pop, Electronic, Dance, EDM',
    albumNames: ['Neon Nights', 'Electric Pulse', 'City Lights', 'Dancing in Rain'],
    biography: 'Neon Dreams - Türkmen pop saznasyň iň meşhur aýdymçylaryndan biri. 2020-nji ýylda "Neon Nights" albomy bilen meşhurlyk gazandy. Onuň aýdymlary Türkmenistanyň hem-de Orta Aziýanyň radiolarynda hemişe ýagtylanýar. Sport we tans onuň sahnasynda esasy rol oýnaýar.',
  },
  {
    id: 'artist-4',
    name: 'Aurora Skies',
    imageUrl: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300',
    genres: ['Ambient', 'Electronic', 'Chillout'],
    followers: 1200000,
    monthlyListeners: 980000,
    realName: 'Ayşe Kaya',
    birthDate: '1997-01-30',
    origin: 'Balkanabat, Türkmenistan',
    artType: 'Aýdymçy, Saz Prodyuseri, Pianist',
    style: 'Ambient, Electronic, Chillout, Neo-Classical',
    albumNames: ['Aurora Borealis', 'Arctic Winds', 'Crystal Silence'],
    biography: 'Aurora Skies - ambient we electronic sazynyň ussady. Ol kiçi ýaşyndan pianino çalmagy öwrendi we klassik sazyň täsirinde bolanlygy üçin onuň sazy ÿumşak we lirik häsiýete eýedir. Onuň "Aurora Borealis" albomy, meditation we relaxasiýa üçin iň köp diňlenilýän albomlaryň biri.',
  },
  {
    id: 'artist-5',
    name: 'Phoenix Rising',
    imageUrl: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300',
    genres: ['Rock', 'Alternative', 'Indie'],
    followers: 3100000,
    monthlyListeners: 2300000,
    realName: 'Mehmet Demir',
    birthDate: '1990-05-18',
    origin: 'Türkmenabat, Türkmenistan',
    artType: 'Aýdymçy, Gitarist, Saz ýazyjysy',
    style: 'Rock, Alternative, Indie, Hard Rock',
    albumNames: ['From the Ashes', 'Rising From Ashes', 'Burning Sky', 'Flame of Hope'],
    biography: 'Phoenix Rising - Türkmen rock saznasyň pioneri. 2015-nji ýylda "From the Ashes" albomy bilen rock sahnasynda täsirli ornuny eýeledi. Onuň sazy, klassik rock elementlerini häzirki zaman alternative bilen birleşdirýär. Onuň aýdymlarynda köplenç güýç, azatlyk we wançarlyk temalary ýagtylanýar.',
  },
];

// Albums
export const albums: Album[] = [
  {
    id: 'album-1',
    title: 'Midnight Sessions',
    artist: 'Luna Wave',
    artistId: 'artist-1',
    coverUrl: 'https://picsum.photos/seed/1614149162883-504ce4d13909/300/300',
    releaseYear: 2024,
    tracks: ['song-1', 'song-2', 'song-3', 'song-4'],
    type: 'album',
    studio: 'Midnight Studio, Aşgabat',
    likes: 24500,
    dislikes: 312,
    downloads: 12500,
    comments: [
      { id: 'ac1', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Bu albom electronic sahnasynda täsirli! 🎹', date: '2025-01-10', likes: 234 },
      { id: 'ac2', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Synthwave üçin iň gowy albom!', date: '2025-01-09', likes: 178 },
      { id: 'ac3', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Luna Wave örän ussat! 👏', date: '2025-01-08', likes: 156 },
      { id: 'ac4', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Bu albom üçin köp işledim, hemmä söýýänine şat!', date: '2025-01-07', likes: 345 },
      { id: 'ac5', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Platformanyň iň meşhur albomy! 🏆', date: '2025-01-06', likes: 456 },
    ],
  },
  {
    id: 'album-2',
    title: 'Echoes of Tomorrow',
    artist: 'The Midnight Echo',
    artistId: 'artist-2',
    coverUrl: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300',
    releaseYear: 2023,
    tracks: ['song-5', 'song-6', 'song-7', 'song-8'],
    type: 'album',
    studio: 'Rock Basement Studio, Daşoguz',
    likes: 18760,
    dislikes: 289,
    downloads: 9800,
    comments: [
      { id: 'ac6', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Indie rockyň şaheseri! 🎸', date: '2025-01-10', likes: 289 },
      { id: 'ac7', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Ahmet bilen işläp bäşe örän lezzetli!', date: '2025-01-09', likes: 198 },
      { id: 'ac8', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Lirikalar çuňňur, oýlandyrýar', date: '2025-01-08', likes: 145 },
      { id: 'ac9', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Bu albom özüni tapsaň, höküm diňle! 🔥', date: '2025-01-07', likes: 234 },
      { id: 'ac10', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Indie sahypasynda iň gowy albomlaryň biri!', date: '2025-01-06', likes: 312 },
    ],
  },
  {
    id: 'album-3',
    title: 'Neon Nights',
    artist: 'Neon Dreams',
    artistId: 'artist-3',
    coverUrl: 'https://picsum.photos/seed/1571974599782-87624638275e/300/300',
    releaseYear: 2024,
    tracks: ['song-9', 'song-10', 'song-11', 'song-12'],
    type: 'album',
    studio: 'Neon Studio, Mary',
    likes: 45670,
    dislikes: 567,
    downloads: 23400,
    comments: [
      { id: 'ac11', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'EDM alenide iň energik albom! 💃', date: '2025-01-10', likes: 345 },
      { id: 'ac12', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Klub üçin ideýal, her aýdym hit!', date: '2025-01-09', likes: 234 },
      { id: 'ac13', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Tans etmek iskleýän! 🕺', date: '2025-01-08', likes: 189 },
      { id: 'ac14', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Bu albom bilen köp konsertler berip boldum! 🎤', date: '2025-01-07', likes: 456 },
      { id: 'ac15', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Ýylyň iň meşhur albomy! 🏆', date: '2025-01-06', likes: 534 },
    ],
  },
  {
    id: 'album-4',
    title: 'Aurora Borealis',
    artist: 'Aurora Skies',
    artistId: 'artist-4',
    coverUrl: 'https://picsum.photos/seed/1504898770365-14faca6a7320/300/300',
    releaseYear: 2023,
    tracks: ['song-13', 'song-14', 'song-15', 'song-16'],
    type: 'album',
    studio: 'Arctic Sound Studios, Balkanabat',
    likes: 21340,
    dislikes: 267,
    downloads: 8900,
    comments: [
      { id: 'ac16', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Ambient sazyň šaheseri! 🌌', date: '2025-01-10', likes: 267 },
      { id: 'ac17', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Meditasiýa üçin iň gowy', date: '2025-01-09', likes: 178 },
      { id: 'ac18', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Aýşäniň piyanosy äjem! 🎹', date: '2025-01-08', likes: 234 },
      { id: 'ac19', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Bu albomy ýazanda polýar ÿyldyzy gördüm ⭐', date: '2025-01-07', likes: 345 },
      { id: 'ac20', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Relax diňlemek üçin iň oňat albom!', date: '2025-01-06', likes: 289 },
    ],
  },
  {
    id: 'album-5',
    title: 'From the Ashes',
    artist: 'Phoenix Rising',
    artistId: 'artist-5',
    coverUrl: 'https://picsum.photos/seed/1446057032654-9d8885db76c6/300/300',
    releaseYear: 2024,
    tracks: ['song-17', 'song-18', 'song-19', 'song-20'],
    type: 'album',
    studio: 'Fire House Studio, Türkmenabat',
    likes: 38900,
    dislikes: 478,
    downloads: 19200,
    comments: [
      { id: 'ac21', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Rock müziň küýçüsi! 🔥', date: '2025-01-10', likes: 378 },
      { id: 'ac22', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Gitara sololary äjem!', date: '2025-01-09', likes: 234 },
      { id: 'ac23', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Mehmediň sesi bu albomda iň gowy!', date: '2025-01-08', likes: 189 },
      { id: 'ac24', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Bu albom meniň durmuşymyň işi! 🎸', date: '2025-01-07', likes: 512 },
      { id: 'ac25', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Türkmen rocky üçin täsirli albom! 🏆', date: '2025-01-06', likes: 423 },
    ],
  },
];

// Songs
export const songs: Song[] = [
  {
    id: 'song-1',
    title: 'Starlight Serenade',
    artist: 'Luna Wave',
    artistId: 'artist-1',
    album: 'Midnight Sessions',
    albumId: 'album-1',
    duration: 234,
    coverUrl: 'https://picsum.photos/seed/1614149162883-504ce4d13909/300/300',
    liked: true,
    likes: 15420,
    dislikes: 234,
    downloads: 8521,
    studio: 'Midnight Studio, Aşgabat',
    lyrics: `Gije ädim-ädim ýyldyzlar agýar
Ýagtylykda seniň ýüziň güleň
Starlight, starlight, bizi ýagtylat
Ýüregimde söýgü çäk bolýar...

[Verse 1]
Gijäň süzülişi, aýyň parlawy
Seniň bilen bu dünýä kämil
Ýyldyzlar bize aýdýar
Söýgi hemişelik, söýgi täze...

[Chorus]
Starlight serenade, ýüregimi al
Gije bol-ýa-da gün, seni söýýän
Starlight serenade, ýaşamak iskle
Birlikde biziň, älemde...`,
    comments: [
      { id: 'c1', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Bu aýdym üçin köp işledim! Ýüzümde gözel günler...', date: '2025-01-10', likes: 234 },
      { id: 'c2', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Ajaýyp aýdym! Melodiýasy ýüregime degdi 🔥', date: '2025-01-09', likes: 156 },
      { id: 'c3', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Şeýle owazly aýdym, diňleýände rahatlanýaryn', date: '2025-01-08', likes: 89 },
      { id: 'c4', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Electronika we Türkmen sazynyň utgaşygy örän başarýar! 👏', date: '2025-01-07', likes: 67 },
      { id: 'c5', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Platformada iň köp diňlenilýän aýdym! Barabary!', date: '2025-01-06', likes: 412 },
    ],
  },
  {
    id: 'song-2',
    title: 'Digital Dreams',
    artist: 'Luna Wave',
    artistId: 'artist-1',
    album: 'Midnight Sessions',
    albumId: 'album-1',
    duration: 198,
    coverUrl: 'https://picsum.photos/seed/1614149162883-504ce4d13909/300/300',
    likes: 12350,
    dislikes: 189,
    downloads: 6780,
    studio: 'Digital Sound Lab, Mary',
    lyrics: `Digital dünýäde ýaşaýan güýşler
Ekranyň içinden sana seredýän
Her bit, her baýt, söýgüniň symy...

[Verse 1]
Sanly dünýä, hakyky duýgular
Biri-birine bagly, diger dünýä
Kodlaryň içinde gizlenen söýgi...`,
    comments: [
      { id: 'c6', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Synthwave style-da iň sow aýdym! 🎹', date: '2025-01-10', likes: 123 },
      { id: 'c7', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Bu ritim tansa etmäge isledýär!', date: '2025-01-09', likes: 78 },
      { id: 'c8', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Electronikanyň täsiri duýulýar, gowy iş!', date: '2025-01-08', likes: 56 },
      { id: 'c9', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Hemmesini söýýänine şat! 💜', date: '2025-01-07', likes: 201 },
      { id: 'c10', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Bu aýdym hemişe radioda ýagtylanýar!', date: '2025-01-06', likes: 89 },
    ],
  },
  {
    id: 'song-3',
    title: 'Velvet Horizon',
    artist: 'Luna Wave',
    artistId: 'artist-1',
    album: 'Midnight Sessions',
    albumId: 'album-1',
    duration: 267,
    coverUrl: 'https://picsum.photos/seed/1614149162883-504ce4d13909/300/300',
    likes: 9870,
    dislikes: 156,
    downloads: 5230,
    studio: 'Midnight Studio, Aşgabat',
    lyrics: `Horizonta seret, gün batanda
Ala reňkler, gök asman...
Velvet horizonym, ýumşak guçak...`,
    comments: [
      { id: 'c11', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Gün batanda diňlemek üçin iň oňat aýdym 🌅', date: '2025-01-10', likes: 145 },
      { id: 'c12', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Ambient chill vibes, süýji!', date: '2025-01-09', likes: 98 },
      { id: 'c13', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Relax diňlemek üçin ideýal', date: '2025-01-08', likes: 67 },
      { id: 'c14', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Bu aýdymy ýazanda gün batanda ismledim', date: '2025-01-07', likes: 234 },
      { id: 'c15', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Täze albomyň iň owadyny!', date: '2025-01-06', likes: 156 },
    ],
  },
  {
    id: 'song-4',
    title: 'Synthetic Hearts',
    artist: 'Luna Wave',
    artistId: 'artist-1',
    album: 'Midnight Sessions',
    albumId: 'album-1',
    duration: 312,
    coverUrl: 'https://picsum.photos/seed/1614149162883-504ce4d13909/300/300',
    liked: true,
    likes: 18900,
    dislikes: 298,
    downloads: 9870,
    studio: 'Digital Sound Lab, Mary',
    lyrics: `Robat ýürek, emociýa söýgi
Synthetic düýşler, hakyky duýgular
Biri-birine meňzeýän iki dünýä...`,
    comments: [
      { id: 'c16', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Tekstleri çuňňur we manyly! 🎵', date: '2025-01-10', likes: 189 },
      { id: 'c17', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Cyberpunk wiby bar, gowy!', date: '2025-01-09', likes: 134 },
      { id: 'c18', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Her diňleýişimde täze many tapýaryn', date: '2025-01-08', likes: 89 },
      { id: 'c19', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Bu aýdym meniň iň gowy işlerimden biri!', date: '2025-01-07', likes: 312 },
      { id: 'c20', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Bu aýdymyň klipline gyzyklanma köp!', date: '2025-01-06', likes: 245 },
    ],
  },
  {
    id: 'song-5',
    title: 'Fading Light',
    artist: 'The Midnight Echo',
    artistId: 'artist-2',
    album: 'Echoes of Tomorrow',
    albumId: 'album-2',
    duration: 289,
    coverUrl: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300',
    likes: 21450,
    dislikes: 412,
    downloads: 11230,
    studio: 'Rock Basement Studio, Daşoguz',
    lyrics: `Ýagtylyk soňlanýar, garaňgy gelýär
Ýaşaýşymyň ýagty tarapy, injekler...
Fading light, içimde söýgi...`,
    comments: [
      { id: 'c21', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Indie rockyň iň owadan nusgasy! 🎸', date: '2025-01-10', likes: 278 },
      { id: 'c22', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Gitara partiýalary äjem!', date: '2025-01-09', likes: 189 },
      { id: 'c23', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Lirikalar kän many berýär', date: '2025-01-08', likes: 134 },
      { id: 'c24', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Rock we elektronika täsiri birleşen!', date: '2025-01-07', likes: 167 },
      { id: 'c25', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Indie edebiýat bilen bagly aýdym!', date: '2025-01-06', likes: 198 },
    ],
  },
  {
    id: 'song-6',
    title: 'Broken Compass',
    artist: 'The Midnight Echo',
    artistId: 'artist-2',
    album: 'Echoes of Tomorrow',
    albumId: 'album-2',
    duration: 245,
    coverUrl: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300',
    liked: true,
    likes: 16780,
    dislikes: 267,
    downloads: 8920,
    studio: 'Rock Basement Studio, Daşoguz',
    lyrics: `Kompasym ýaragy, ugur ýitiren
Dünýäniň uçlarynda, özüm tapmaly...`,
    comments: [
      { id: 'c26', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Bu aýdym meniň durmuşyma täsir etdi!', date: '2025-01-10', likes: 234 },
      { id: 'c27', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Gitar solo äjem! 🎸🔥', date: '2025-01-09', likes: 178 },
      { id: 'c28', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Ýol tapmak tema örän yakyn', date: '2025-01-08', likes: 123 },
      { id: 'c29', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Ahmetyň sesi bu aýdymda ajaýyp!', date: '2025-01-07', likes: 189 },
      { id: 'c30', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Iň köp düşnükli aýdym!', date: '2025-01-06', likes: 156 },
    ],
  },
  {
    id: 'song-7',
    title: 'Lost in Translation',
    artist: 'The Midnight Echo',
    artistId: 'artist-2',
    album: 'Echoes of Tomorrow',
    albumId: 'album-2',
    duration: 278,
    coverUrl: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300',
    likes: 13450,
    dislikes: 198,
    downloads: 7560,
    studio: 'Echo Chamber Studios, Türkmenabat',
    lyrics: `Dilleriň arasynda, sözler ýitiren
Terjime edip bolmaýan duýgular...`,
    comments: [
      { id: 'c31', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Dil bilen bagly tema örän gyzykly!', date: '2025-01-10', likes: 145 },
      { id: 'c32', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Filosofik aýdym, kän oýlandyrdy', date: '2025-01-09', likes: 167 },
      { id: 'c33', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Bu aýdymy her gün diňleýärin', date: '2025-01-08', likes: 89 },
      { id: 'c34', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Melodiýa ýüregime degdi', date: '2025-01-07', likes: 234 },
      { id: 'c35', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Halkara temada aýdym, kämil!', date: '2025-01-06', likes: 178 },
    ],
  },
  {
    id: 'song-8',
    title: 'Midnight Wanderer',
    artist: 'The Midnight Echo',
    artistId: 'artist-2',
    album: 'Echoes of Tomorrow',
    albumId: 'album-2',
    duration: 301,
    coverUrl: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300',
    likes: 11200,
    dislikes: 178,
    downloads: 6340,
    studio: 'Rock Basement Studio, Daşoguz',
    lyrics: `Gijäňorta, köçeler boýunça
Ýaşaýyş gözlegi, ýalňyz ýol...`,
    comments: [
      { id: 'c36', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Gijäniň äýýgyny ýaşadýan aýdym 🌙', date: '2025-01-10', likes: 189 },
      { id: 'c37', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Atmosferik dərinliýi bar!', date: '2025-01-09', likes: 134 },
      { id: 'c38', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Relaks diňlemek üçin ideýal', date: '2025-01-08', likes: 78 },
      { id: 'c39', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Bu aýdymyň klibi kinematografik!', date: '2025-01-07', likes: 156 },
      { id: 'c40', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Albomyň iň uzyn aýdymy, kämil!', date: '2025-01-06', likes: 123 },
    ],
  },
  {
    id: 'song-9',
    title: 'Electric Pulse',
    artist: 'Neon Dreams',
    artistId: 'artist-3',
    album: 'Neon Nights',
    albumId: 'album-3',
    duration: 203,
    coverUrl: 'https://picsum.photos/seed/1571974599782-87624638275e/300/300',
    liked: true,
    likes: 32100,
    dislikes: 523,
    downloads: 15670,
    studio: 'Neon Studio, Mary',
    lyrics: `Elektrik impulslary, ýüregimde
Tans meýdany, neon çyralary...
Electric pulse, özüňi boşat!`,
    comments: [
      { id: 'c41', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Bu aýdym tans için äjem! 💃🕺', date: '2025-01-10', likes: 345 },
      { id: 'c42', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'EDM style-da iň owadan aýdym!', date: '2025-01-09', likes: 234 },
      { id: 'c43', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Energiýa dolu! Klub üçin ideýal 🔥', date: '2025-01-08', likes: 189 },
      { id: 'c44', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Bu aýdym üçin köp işledim, sagoň! 🎵', date: '2025-01-07', likes: 456 },
      { id: 'c45', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Platformada iň köp like alan aýdym!', date: '2025-01-06', likes: 312 },
    ],
  },
  {
    id: 'song-10',
    title: 'Dancing in Rain',
    artist: 'Neon Dreams',
    artistId: 'artist-3',
    album: 'Neon Nights',
    albumId: 'album-3',
    duration: 218,
    coverUrl: 'https://picsum.photos/seed/1571974599782-87624638275e/300/300',
    likes: 28760,
    dislikes: 445,
    downloads: 13450,
    studio: 'Neon Studio, Mary',
    lyrics: `Ýagmurda tans, gök göziň içinda
Neon şäher, ýagtylyklar...
Dancing in rain, azatlyk!`,
    comments: [
      { id: 'c46', userId: 'user-5', userName: 'Phoenix Rising', userImage: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300', content: 'Ýagmurda tans etmek iskleýän aýdym! 🌧️', date: '2025-01-10', likes: 267 },
      { id: 'c47', userId: 'user-2', userName: 'Luna Wave', userImage: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300', content: 'Romantik we energik, kämil utgaşyk!', date: '2025-01-09', likes: 198 },
      { id: 'c48', userId: 'user-4', userName: 'Aurora Skies', userImage: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300', content: 'Bu aýdymyň klibi äjem! 🎬', date: '2025-01-08', likes: 145 },
      { id: 'c49', userId: 'user-3', userName: 'Neon Dreams', userImage: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300', content: 'Ýagmur ýaganda bu aýdym diňle! 💜', date: '2025-01-07', likes: 389 },
      { id: 'c50', userId: 'user-1', userName: 'Aman Halypa', userImage: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', content: 'Şeýle owazly aýdym, iň söýülýän!', date: '2025-01-06', likes: 234 },
    ],
  },
  {
    id: 'song-11',
    title: 'City Lights',
    artist: 'Neon Dreams',
    artistId: 'artist-3',
    album: 'Neon Nights',
    albumId: 'album-3',
    duration: 256,
    coverUrl: 'https://picsum.photos/seed/1571974599782-87624638275e/300/300',
    likes: 25340,
    dislikes: 389,
    downloads: 11890,
  },
  {
    id: 'song-12',
    title: 'Neon Sunrise',
    artist: 'Neon Dreams',
    artistId: 'artist-3',
    album: 'Neon Nights',
    albumId: 'album-3',
    duration: 234,
    coverUrl: 'https://picsum.photos/seed/1571974599782-87624638275e/300/300',
    liked: true,
    likes: 29870,
    dislikes: 467,
    downloads: 14230,
  },
  {
    id: 'song-13',
    title: 'Arctic Winds',
    artist: 'Aurora Skies',
    artistId: 'artist-4',
    album: 'Aurora Borealis',
    albumId: 'album-4',
    duration: 342,
    coverUrl: 'https://picsum.photos/seed/1504898770365-14faca6a7320/300/300',
    likes: 18450,
    dislikes: 287,
    downloads: 9670,
  },
  {
    id: 'song-14',
    title: 'Crystal Silence',
    artist: 'Aurora Skies',
    artistId: 'artist-4',
    album: 'Aurora Borealis',
    albumId: 'album-4',
    duration: 289,
    coverUrl: 'https://picsum.photos/seed/1504898770365-14faca6a7320/300/300',
    liked: true,
    likes: 22340,
    dislikes: 356,
    downloads: 10890,
  },
  {
    id: 'song-15',
    title: 'Northern Lights',
    artist: 'Aurora Skies',
    artistId: 'artist-4',
    album: 'Aurora Borealis',
    albumId: 'album-4',
    duration: 378,
    coverUrl: 'https://picsum.photos/seed/1504898770365-14faca6a7320/300/300',
    likes: 19870,
    dislikes: 312,
    downloads: 10230,
  },
  {
    id: 'song-16',
    title: 'Polar Dream',
    artist: 'Aurora Skies',
    artistId: 'artist-4',
    album: 'Aurora Borealis',
    albumId: 'album-4',
    duration: 312,
    coverUrl: 'https://picsum.photos/seed/1504898770365-14faca6a7320/300/300',
    likes: 16540,
    dislikes: 245,
    downloads: 8450,
  },
  {
    id: 'song-17',
    title: 'Rising From Ashes',
    artist: 'Phoenix Rising',
    artistId: 'artist-5',
    album: 'From the Ashes',
    albumId: 'album-5',
    duration: 267,
    coverUrl: 'https://picsum.photos/seed/1446057032654-9d8885db76c6/300/300',
    liked: true,
    likes: 35670,
    dislikes: 589,
    downloads: 17890,
  },
  {
    id: 'song-18',
    title: 'Burning Sky',
    artist: 'Phoenix Rising',
    artistId: 'artist-5',
    album: 'From the Ashes',
    albumId: 'album-5',
    duration: 234,
    coverUrl: 'https://picsum.photos/seed/1446057032654-9d8885db76c6/300/300',
    likes: 31240,
    dislikes: 478,
    downloads: 15460,
  },
  {
    id: 'song-19',
    title: 'Flame of Hope',
    artist: 'Phoenix Rising',
    artistId: 'artist-5',
    album: 'From the Ashes',
    albumId: 'album-5',
    duration: 289,
    coverUrl: 'https://picsum.photos/seed/1446057032654-9d8885db76c6/300/300',
    likes: 27890,
    downloads: 13240,
    dislikes: 423,
  },
  {
    id: 'song-20',
    title: 'Rebirth',
    artist: 'Phoenix Rising',
    artistId: 'artist-5',
    album: 'From the Ashes',
    albumId: 'album-5',
    duration: 345,
    coverUrl: 'https://picsum.photos/seed/1446057032654-9d8885db76c6/300/300',
    likes: 24120,
    dislikes: 367,
    downloads: 12150,
  },
];

// Playlists
export const playlists: Playlist[] = [
  {
    id: 'playlist-1',
    name: 'Today\'s Top Hits',
    description: 'The hottest tracks right now',
    coverUrl: 'https://picsum.photos/seed/1470225620780-dba8ba36b745/300/300',
    songs: ['song-1', 'song-5', 'song-9', 'song-17', 'song-11'],
    createdBy: 'Spotify',
    isPublic: true,
  },
  {
    id: 'playlist-2',
    name: 'Chill Vibes',
    description: 'Kick back and relax with these mellow tunes',
    coverUrl: 'https://picsum.photos/seed/1459749411175-04bf5292ceea/300/300',
    songs: ['song-2', 'song-13', 'song-14', 'song-15', 'song-3'],
    createdBy: 'Spotify',
    isPublic: true,
  },
  {
    id: 'playlist-3',
    name: 'Rock Classics',
    description: 'Rock legends & epic guitar solos',
    coverUrl: 'https://picsum.photos/seed/1498038432885-c6f3f1b912ee/300/300',
    songs: ['song-17', 'song-18', 'song-19', 'song-20', 'song-5'],
    createdBy: 'Spotify',
    isPublic: true,
  },
  {
    id: 'playlist-4',
    name: 'Electronic Dreams',
    description: 'Journey through electronic soundscapes',
    coverUrl: 'https://picsum.photos/seed/1518770660439-4636190af475/300/300',
    songs: ['song-9', 'song-10', 'song-11', 'song-1', 'song-2'],
    createdBy: 'Spotify',
    isPublic: true,
  },
  {
    id: 'playlist-5',
    name: 'Indie Essentials',
    description: 'The best of indie music',
    coverUrl: 'https://picsum.photos/seed/1485579149621-3123dd979885/300/300',
    songs: ['song-5', 'song-6', 'song-7', 'song-8', 'song-17'],
    createdBy: 'Spotify',
    isPublic: true,
  },
  {
    id: 'playlist-liked',
    name: 'Liked Songs',
    description: 'Your favorite tracks',
    coverUrl: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300',
    songs: ['song-1', 'song-4', 'song-6', 'song-9', 'song-12', 'song-14', 'song-17'],
    createdBy: 'You',
    isPublic: false,
  },
];

// Current user
export const currentUser: User = {
  id: 'user-1',
  name: 'Aman Halypa',
  imageUrl: 'https://picsum.photos/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
  likedSongs: ['song-1', 'song-4', 'song-6', 'song-9', 'song-12', 'song-14', 'song-17'],
  followedArtists: ['artist-1', 'artist-3', 'artist-5'],
  playlists: ['playlist-liked'],
  subscription: 'premium',
  role: 'admin',
  isVerified: true,
  bio: 'Türkmen halypa platformasynyň administratory',
  joinDate: '2024-01-15',
  realName: 'Aman',
  surname: 'Geldiyev',
  gender: 'male',
  phone: '+993 61 12345',
  socialMedia: {
    imo: { username: 'aman_halypa', followers: 1250 },
    instagram: { username: 'aman_halypa', followers: 45600 },
    telegram: { username: 'aman_halypa', followers: 8900 },
    tiktok: { username: 'aman_halypa', followers: 23400 },
    youtube: { username: 'AmanHalypa', followers: 34500 },
  },
  hobbies: ['Muzik', 'Saz', 'Sport', 'Okuw'],
  badHabits: [],
  rating: 4.8,
  ratingCount: 156,
  friends: ['user-2', 'user-3', 'user-4'],
  friendRequests: ['user-5'],
  marriageProposals: [],
  gifts: [
    { id: 'gift-1', name: 'Gül', icon: '🌹', fromUserId: 'user-2', fromUserName: 'Luna Wave', date: '2025-01-10' },
    { id: 'gift-2', name: 'Kalp', icon: '❤️', fromUserId: 'user-3', fromUserName: 'Neon Dreams', date: '2025-01-08' },
  ],
  status: 'online',
};

// All platform users
export const platformUsers: User[] = [
  currentUser,
  {
    id: 'user-2',
    name: 'Luna Wave',
    imageUrl: 'https://picsum.photos/seed/1493225457124-a3eb161ffa5f/300/300',
    likedSongs: ['song-1', 'song-2'],
    followedArtists: ['artist-1'],
    playlists: [],
    subscription: 'vip',
    role: 'user',
    isVerified: true,
    bio: 'Electronic music lover & producer',
    joinDate: '2023-06-15',
    realName: 'Selena',
    surname: 'Moon',
    gender: 'female',
    phone: '+993 62 555123',
    socialMedia: {
      instagram: { username: 'luna_wave_official', followers: 125000 },
      telegram: { username: 'lunawave_music', followers: 45000 },
      tiktok: { username: 'lunawave_music', followers: 89000 },
      vk: { username: 'lunawave', followers: 12300 },
      youtube: { username: 'LunaWaveMusic', followers: 156000 },
    },
    hobbies: ['Muzik', 'Saz', 'Resim', 'Seyahat'],
    badHabits: ['Sigara'],
    rating: 4.5,
    ratingCount: 89,
    friends: ['user-1', 'user-3'],
    friendRequests: [],
    marriageProposals: ['user-4'],
    gifts: [
      { id: 'gift-3', name: 'Gül', icon: '🌹', fromUserId: 'user-1', fromUserName: 'Aman Halypa', date: '2025-01-12' },
    ],
    status: 'online',
  },
  {
    id: 'user-3',
    name: 'Neon Dreams',
    imageUrl: 'https://picsum.photos/seed/1598387993441-a364f854c3e1/300/300',
    likedSongs: ['song-9', 'song-10', 'song-11'],
    followedArtists: ['artist-3'],
    playlists: [],
    subscription: 'premium',
    role: 'moderator',
    isVerified: true,
    bio: 'Pop & Electronic music enthusiast',
    joinDate: '2023-08-20',
    realName: 'Ahmet',
    surname: 'Yılmaz',
    gender: 'male',
    phone: '+993 65 789456',
    socialMedia: {
      imo: { username: 'neon_dreams', followers: 890 },
      instagram: { username: 'neon_dreams_tm', followers: 67000 },
      x: { username: 'neondreams', followers: 34000 },
      threads: { username: 'neondreams', followers: 21000 },
      youtube: { username: 'NeonDreamsTM', followers: 89000 },
    },
    hobbies: ['Muzik', 'Dans', 'Spor'],
    badHabits: [],
    rating: 4.2,
    ratingCount: 45,
    friends: ['user-1', 'user-2'],
    friendRequests: [],
    marriageProposals: [],
    gifts: [],
    status: 'online',
  },
  {
    id: 'user-4',
    name: 'Aurora Skies',
    imageUrl: 'https://picsum.photos/seed/1511671782779-c97d3d27a1d4/300/300',
    likedSongs: ['song-13', 'song-14'],
    followedArtists: ['artist-4'],
    playlists: [],
    subscription: 'free',
    role: 'user',
    isVerified: false,
    bio: 'Ambient music fan',
    joinDate: '2024-01-10',
    realName: 'Ayşe',
    surname: 'Kaya',
    gender: 'female',
    phone: '+993 63 321654',
    socialMedia: {
      instagram: { username: 'aurora_skies_', followers: 34000 },
      facebook: { username: 'aurora.skies.music', followers: 28000 },
      youtube: { username: 'AuroraSkiesMusic', followers: 45000 },
    },
    hobbies: ['Okuw', 'Film', 'Muzik'],
    badHabits: [],
    rating: 3.8,
    ratingCount: 23,
    friends: ['user-1'],
    friendRequests: [],
    marriageProposals: ['user-5'],
    gifts: [],
    status: 'away',
  },
  {
    id: 'user-5',
    name: 'Phoenix Rising',
    imageUrl: 'https://picsum.photos/seed/1501612780327-45045538702b/300/300',
    likedSongs: ['song-17', 'song-18', 'song-19', 'song-20'],
    followedArtists: ['artist-5'],
    playlists: [],
    subscription: 'premium',
    role: 'user',
    isVerified: true,
    bio: 'Rock music forever!',
    joinDate: '2023-12-05',
    realName: 'Mehmet',
    surname: 'Demir',
    gender: 'male',
    phone: '+993 64 987321',
    socialMedia: {
      instagram: { username: 'phoenix_rising_rock', followers: 89000 },
      telegram: { username: 'phoenix_rising', followers: 34000 },
      tiktok: { username: 'phoenix_rising_band', followers: 56000 },
      x: { username: 'phoenixrising', followers: 45000 },
      youtube: { username: 'PhoenixRisingBand', followers: 123000 },
    },
    hobbies: ['Gitar', 'Rock', 'Konser'],
    badHabits: ['Sigara', 'Alkol'],
    rating: 4.0,
    ratingCount: 67,
    friends: [],
    friendRequests: [],
    marriageProposals: [],
    gifts: [],
    status: 'offline',
  },
  {
    id: 'user-6',
    name: 'Masta khalypa',
    imageUrl: 'https://picsum.photos/seed/masta-khalypa-admin/300/300',
    likedSongs: ['song-1', 'song-5', 'song-9', 'song-17'],
    followedArtists: ['artist-1', 'artist-3', 'artist-5'],
    playlists: [],
    subscription: 'vip',
    role: 'admin',
    isVerified: true,
    bio: 'HALYPA platformasynyň baş administratory',
    joinDate: '2024-01-01',
    realName: 'Masta',
    surname: 'Halypa',
    gender: 'male',
    phone: '+993 66 000000',
    socialMedia: {
      imo: { username: 'masta_khalypa', followers: 5000 },
      instagram: { username: 'masta_khalypa', followers: 100000 },
      telegram: { username: 'masta_khalypa', followers: 50000 },
      tiktok: { username: 'masta_khalypa', followers: 75000 },
      youtube: { username: 'MastaKhalypa', followers: 200000 },
    },
    hobbies: ['Muzik', 'Saz', 'Administrasiya', 'Seyahat'],
    badHabits: [],
    rating: 5.0,
    ratingCount: 500,
    friends: ['user-1', 'user-2', 'user-3', 'user-4', 'user-5'],
    friendRequests: [],
    marriageProposals: [],
    gifts: [
      { id: 'gift-masta-1', name: 'Taç', icon: '👑', fromUserId: 'user-2', fromUserName: 'Luna Wave', date: '2025-01-15' },
      { id: 'gift-masta-2', name: 'Elmas', icon: '💎', fromUserId: 'user-3', fromUserName: 'Neon Dreams', date: '2025-01-14' },
    ],
    status: 'online',
  },
];

// Available gifts
export const availableGifts = [
  { id: 'gift-rose', name: 'Gül', icon: '🌹', price: 10 },
  { id: 'gift-heart', name: 'Kalp', icon: '❤️', price: 15 },
  { id: 'gift-star', name: 'Yıldız', icon: '⭐', price: 20 },
  { id: 'gift-crown', name: 'Taç', icon: '👑', price: 50 },
  { id: 'gift-diamond', name: 'Elmas', icon: '💎', price: 100 },
  { id: 'gift-music', name: 'Nota', icon: '🎵', price: 5 },
];

// Services for Hyzmatlar section
export const serviceItems: ServiceItem[] = [
  {
    id: 'service-cover',
    name: 'Şarkı kapağı',
    description: 'Professional şarkı kapağı tasarımı',
    icon: 'Image',
    price: '50 manat',
    popular: true,
  },
  {
    id: 'service-animation',
    name: 'Resmi animasyon',
    description: 'Klip ve tanıtım için profesyonel animasyon',
    icon: 'Clapperboard',
    price: '200 manat',
  },
  {
    id: 'service-lyric',
    name: 'Lirik video',
    description: 'YouTube için lirik video hazırlama',
    icon: 'Youtube',
    price: '150 manat',
    popular: true,
  },
  {
    id: 'service-train',
    name: 'Tren bileti',
    description: 'Türkmenistan içi ve dışı tren biletleri',
    icon: 'TrainFront',
    price: 'Değişken',
  },
  {
    id: 'service-plane',
    name: 'Uçak bileti',
    description: 'Uluslararası ve iç hat uçak biletleri',
    icon: 'Plane',
    price: 'Değişken',
  },
  {
    id: 'service-tmcell',
    name: 'Tmcell kontör',
    description: 'Rusya\'dan Tmcell\'e kontör yükleme',
    icon: 'Smartphone',
    price: '10 manat+',
  },
  {
    id: 'service-wifi',
    name: 'WiFi ödeme',
    description: 'TürkmenTelecom WiFi ödemesi',
    icon: 'Wifi',
    price: '20 manat/ay',
  },
  {
    id: 'service-imo',
    name: 'IMO kristal',
    description: 'IMO uygulaması için kristal satın alma',
    icon: 'Gem',
    price: '5 manat+',
  },
  {
    id: 'service-pubg',
    name: 'PUBG para',
    description: 'PUBG Mobile UC satın alma',
    icon: 'Gamepad2',
    price: '10 manat+',
    popular: true,
  },
];

// Shop items for Dukan section
export const shopItems: ShopItem[] = [
  {
    id: 'shop-premium',
    name: 'Premium',
    description: 'Aylık Premium aboneliği - reklamsız dinleme',
    icon: 'Crown',
    price: '100 manat/ay',
    category: 'subscription',
    popular: true,
  },
  {
    id: 'shop-manat',
    name: 'Manat',
    description: 'Platform içi kredi - hediye ve hizmetler için',
    icon: 'Coins',
    price: '1 manat = 100 kredi',
    category: 'credits',
  },
  {
    id: 'shop-tshirt',
    name: 'Halypa t-shirt',
    description: 'Resmi HALYPA tişörtü - tüm bedenler',
    icon: 'Shirt',
    price: '150 manat',
    category: 'merchandise',
    popular: true,
  },
  {
    id: 'shop-cap',
    name: 'Halypa cap',
    description: 'Resmi HALYPA şapkası',
    icon: 'Crown',
    price: '80 manat',
    category: 'merchandise',
  },
];

// Download categories for Özün ýükle section
export const downloadCategories: DownloadCategory[] = [
  {
    id: 'download-turkmen-rap',
    name: 'Turkmen Rap',
    description: 'Türkmen rap aýdymlary',
    icon: 'Mic2',
    itemCount: 156,
    totalSize: '1.2 GB',
  },
  {
    id: 'download-mp3',
    name: 'Garysyk mp3',
    description: 'Türkmen hanalarynyň MP3 formatda',
    icon: 'Music',
    itemCount: 523,
    totalSize: '4.8 GB',
  },
  {
    id: 'download-beat',
    name: 'Beat',
    description: 'Professional bitler we aýdym-saz eskizleri',
    icon: 'Drum',
    itemCount: 89,
    totalSize: '890 MB',
  },
  {
    id: 'download-alboom',
    name: 'Alboom',
    description: 'Türkmen artistleriniň albomlary',
    icon: 'Disc3',
    itemCount: 45,
    totalSize: '3.2 GB',
  },
  {
    id: 'download-android',
    name: 'Android',
    description: 'Android programmalar we oýunlar',
    icon: 'Smartphone',
    itemCount: 78,
    totalSize: '2.1 GB',
  },
  {
    id: 'download-kitap',
    name: 'Kitap',
    description: 'Elektron kitaplar - Türkmen we halkara',
    icon: 'BookOpen',
    itemCount: 234,
    totalSize: '560 MB',
  },
  {
    id: 'download-wideo',
    name: 'Wideo',
    description: 'Klipler we dokumental filmler',
    icon: 'Video',
    itemCount: 167,
    totalSize: '12.5 GB',
  },
];

// Slider images for photo slider
export const sliderImages = [
  {
    id: 'slide-1',
    url: 'https://picsum.photos/photo-1511671782779-c97d3d27a1d4?w=777&h=216&fit=crop',
    title: 'Türkmen muslukçylygy',
    description: 'Iň owadan aýdymlar',
  },
  {
    id: 'slide-2',
    url: 'https://picsum.photos/photo-1493225457124-a3eb161ffa5f?w=777&h=216&fit=crop',
    title: 'Täze albomlar',
    description: 'Bu hepde çykan täze albomlar',
  },
  {
    id: 'slide-3',
    url: 'https://picsum.photos/photo-1514320291840-2e0a9bf2a9ae?w=777&h=216&fit=crop',
    title: 'Halypa Premium',
    description: 'Reklamsyz diňlemek üçin Premium al',
  },
  {
    id: 'slide-4',
    url: 'https://picsum.photos/photo-1470225620780-dba8ba36b745?w=777&h=216&fit=crop',
    title: 'Türkmen Rap',
    description: 'Iň meşhur Türkmen raplar',
  },
];

// Helper functions
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function formatTotalDuration(songs: Song[]): string {
  const totalSeconds = songs.reduce((acc, song) => acc + song.duration, 0);
  const hours = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  if (hours > 0) {
    return `${hours} hr ${mins} min`;
  }
  return `${mins} min`;
}

export function getSongById(id: string): Song | undefined {
  return songs.find(song => song.id === id);
}

export function getAlbumById(id: string): Album | undefined {
  return albums.find(album => album.id === id);
}

export function getArtistById(id: string): Artist | undefined {
  return artists.find(artist => artist.id === id);
}

export function getPlaylistById(id: string): Playlist | undefined {
  return playlists.find(playlist => playlist.id === id);
}

export function getSongsByAlbum(albumId: string): Song[] {
  return songs.filter(song => song.albumId === albumId);
}

export function getSongsByArtist(artistId: string): Song[] {
  return songs.filter(song => song.artistId === artistId);
}

export function getAlbumsByArtist(artistId: string): Album[] {
  return albums.filter(album => album.artistId === artistId);
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

// Recently played (mock data)
export const recentlyPlayed: Song[] = [
  songs[0], songs[4], songs[8], songs[16], songs[2], songs[10],
];

// Featured playlists
export const featuredPlaylists: Playlist[] = [
  playlists[0], playlists[1], playlists[2], playlists[3], playlists[4],
];

// New releases (albums from this year)
export const newReleases: Album[] = albums.filter(album => album.releaseYear === 2024);
