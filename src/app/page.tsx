'use client';

import Sidebar from '@/components/spotify/Sidebar';
import MainContent from '@/components/spotify/MainContent';
import ChatPanel from '@/components/spotify/ChatPanel';

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-[#121212]">
      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Hidden on mobile, visible on desktop */}
        <Sidebar />
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden bg-gradient-to-b from-[#1a1a1a] to-[#121212]">
          {/* Mobile Header with Menu Button */}
          <div className="lg:hidden flex items-center justify-between p-3 bg-[#121212] border-b border-[#282828]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#1DB954] rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">H</span>
              </div>
              <span className="text-xl font-bold text-white">HALYPA</span>
            </div>
          </div>
          
          {/* Main Content */}
          <MainContent />
        </main>

        {/* Right Chat Panel - Only visible on extra large screens */}
        <ChatPanel />
      </div>
      
      {/* Footer */}
      <footer className="flex-shrink-0 py-3 px-4 bg-black border-t border-[#282828] text-center">
        <p className="text-[#b3b3b3] text-xs sm:text-sm">
          © {new Date().getFullYear()} All rights reserved <span className="text-[#1DB954] font-semibold">HALYPAinc</span>
        </p>
      </footer>
    </div>
  );
}
