import { Terminal, ShieldAlert, Layers, Trophy, Key, PlusCircle, HelpCircle } from 'lucide-react';

interface NavbarProps {
  activeTab: 'writeups' | 'tools' | 'about';
  setActiveTab: (tab: 'writeups' | 'tools' | 'about') => void;
  isAdminMode: boolean;
  setIsAdminMode: (admin: boolean) => void;
  onOpenCreateModal: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  isAdminMode,
  setIsAdminMode,
  onOpenCreateModal,
}: NavbarProps) {
  return (
    <header className="bg-[#09090b] border-b border-[#1f1f23] sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand/Identity */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-emerald-500/10 border border-emerald-500/30 rounded flex items-center justify-center text-emerald-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-sm font-bold font-mono text-white tracking-widest block font-bold text-emerald-400">
                NhanSigma::PWN
              </span>
              <span className="text-[10px] font-mono text-emerald-400 font-medium tracking-tight">
                system("cat /flag.txt")
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center space-x-1.5">
            <button
              onClick={() => setActiveTab('writeups')}
              className={`px-4 py-2 rounded text-xs font-mono transition-all flex items-center gap-1.5 ${
                activeTab === 'writeups'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'text-gray-400 hover:text-white border border-transparent hover:bg-[#121215]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Write-ups CTF
            </button>

            <button
              onClick={() => setActiveTab('tools')}
              className={`px-4 py-2 rounded text-xs font-mono transition-all flex items-center gap-1.5 ${
                activeTab === 'tools'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'text-gray-400 hover:text-white border border-transparent hover:bg-[#121215]'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Hộp Công Cụ Pwn
            </button>

            <button
              onClick={() => setActiveTab('about')}
              className={`px-4 py-2 rounded text-xs font-mono transition-all flex items-center gap-1.5 ${
                activeTab === 'about'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'text-gray-400 hover:text-white border border-transparent hover:bg-[#121215]'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              Tiểu Sử & Kết Quả
            </button>
          </nav>

          {/* Quick Action & Admin Controller */}
          <div className="flex items-center gap-3">
            {/* Local Admin Status Indicator */}
            <div className="flex items-center gap-1 bg-[#050505] border border-[#1f1f23] px-3 py-1.5 rounded-md">
              <div className="flex items-center gap-1.5 text-left">
                <span className={`w-2 h-2 rounded-full ${isAdminMode ? 'bg-emerald-500 animate-pulse' : 'bg-amber-600'}`}></span>
                <span className="text-[10px] font-mono text-gray-400">
                  {isAdminMode ? 'Chế độ Admin' : 'Chế độ Đọc'}
                </span>
              </div>
              
              <button
                onClick={() => setIsAdminMode(!isAdminMode)}
                title="Bật/Tắt chế độ thêm bài viết"
                className={`ml-2 p-1 rounded transition ${
                  isAdminMode 
                    ? 'hover:bg-emerald-500/20 text-emerald-400' 
                    : 'hover:bg-amber-500/20 text-amber-500'
                }`}
              >
                <Key className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Post button for local users */}
            {isAdminMode && (
              <button
                onClick={onOpenCreateModal}
                className="bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-100/90 px-3 py-1.5 rounded-md text-xs font-sans font-bold flex items-center gap-1 shadow-lg shadow-emerald-500/10 transition duration-150"
              >
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Đăng Bài Mới</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Submenu Navigation Bar */}
        <div className="flex md:hidden items-center justify-around border-t border-[#1f1f23] py-2 gap-1 overflow-x-auto">
          <button
            onClick={() => setActiveTab('writeups')}
            className={`flex-1 text-center py-1.5 rounded text-[11px] font-mono transition-all flex flex-col items-center gap-1 ${
              activeTab === 'writeups' ? 'text-emerald-400' : 'text-gray-400'
            }`}
          >
            <Layers className="w-4 h-4" />
            Write-ups
          </button>
          <button
            onClick={() => setActiveTab('tools')}
            className={`flex-1 text-center py-1.5 rounded text-[11px] font-mono transition-all flex flex-col items-center gap-1 ${
              activeTab === 'tools' ? 'text-emerald-400' : 'text-gray-400'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            Hộp Công Cụ
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`flex-1 text-center py-1.5 rounded text-[11px] font-mono transition-all flex flex-col items-center gap-1 ${
              activeTab === 'about' ? 'text-emerald-400' : 'text-gray-400'
            }`}
          >
            <Trophy className="w-4 h-4" />
            Tiểu Sử
          </button>
        </div>
      </div>
    </header>
  );
}
