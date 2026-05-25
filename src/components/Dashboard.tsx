import { useState } from 'react';
import { Writeup, ProfileStats } from '../types';
import { Search, Trophy, Terminal, Award, Tag, Briefcase, ChevronRight, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';

interface DashboardProps {
  writeups: Writeup[];
  onSelectWriteup: (writeup: Writeup) => void;
  profile: ProfileStats;
  isAdminMode: boolean;
  onResetData: () => void;
  isFetchingDreamhack?: boolean;
  onRefreshDreamhack?: () => void;
}

export default function Dashboard({
  writeups,
  onSelectWriteup,
  profile,
  isAdminMode,
  onResetData,
  isFetchingDreamhack = false,
  onRefreshDreamhack,
}: DashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedDiff, setSelectedDiff] = useState<string | null>(null);

  // Extract all unique tags
  const allTags = Array.from(new Set(writeups.flatMap((w) => w.tags)));
  const difficulties = ['Easy', 'Medium', 'Hard', 'Insane'];

  // Filter logic
  const filteredWriteups = writeups.filter((w) => {
    const matchesSearch =
      w.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTag = selectedTag ? w.tags.includes(selectedTag) : true;
    const matchesDiff = selectedDiff ? w.difficulty === selectedDiff : true;

    return matchesSearch && matchesTag && matchesDiff;
  });

  const getDiffColor = (diff: string) => {
    switch (diff) {
      case 'Easy': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Medium': return 'bg-amber-400/10 text-amber-400 border-amber-400/20';
      case 'Hard': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'Insane': return 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/25';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
      {/* LEFT COLUMN: Main list search and filters */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Search and Filters Hub */}
        <div className="bg-[#0c0c0e] border border-[#1f1f23] p-5 rounded-lg space-y-4 shadow-md">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Tìm bài viết, kỹ thuật (ROP, heap, tcache) hoặc giải đấu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs font-mono bg-[#050505] border border-[#27272a] py-2.5 pl-10 pr-4 rounded-md text-emerald-350 placeholder-zinc-550 focus:outline-none focus:border-emerald-500 transition-all text-emerald-400 placeholder-zinc-650"
              />
            </div>

            {/* Clear filters trigger */}
            {(selectedTag || selectedDiff || searchTerm) && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedTag(null);
                  setSelectedDiff(null);
                }}
                className="text-xs font-mono text-emerald-400 hover:text-emerald-300 bg-emerald-500/5 border border-emerald-500/20 px-3 py-2 rounded-md transition"
              >
                Xóa Bộ Lọc
              </button>
            )}
          </div>

          {/* Quick difficulty select pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#1f1f23] text-xs font-mono">
            <span className="text-gray-500 mr-1.5 selection:bg-transparent">Độ khó:</span>
            {difficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDiff(selectedDiff === diff ? null : diff)}
                className={`px-3 py-1 rounded text-[11px] border transition ${
                  selectedDiff === diff
                    ? 'bg-emerald-500 text-slate-950 border-emerald-500 font-bold'
                    : 'bg-[#050505] border-[#27272a] text-gray-400 hover:text-gray-200'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

          {/* Quick Tag Select list */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs font-mono">
            <span className="text-gray-500 mr-1.5 select-none text-[11px]">Tags phổ biến:</span>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`px-2 py-0.5 rounded text-[10px] border transition ${
                  selectedTag === tag
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400'
                    : 'bg-[#050505] border-[#1f1f23] text-gray-400 hover:text-zinc-200'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter / Title */}
        <div className="flex justify-between items-center px-1 font-mono text-xs">
          <span className="text-gray-400">
            Tổng số: <strong className="text-emerald-400 font-bold">{filteredWriteups.length}</strong> bài viết tìm thấy
          </span>
          {isAdminMode && (
            <button
              onClick={onResetData}
              className="text-red-400 hover:text-red-300 transition text-[11px] font-bold"
            >
              [Khôi phục bài mẫu]
            </button>
          )}
        </div>

        {/* Writeups List */}
        <div className="space-y-4">
          {filteredWriteups.length === 0 ? (
            <div className="bg-[#0c0c0e] border border-[#1f1f23] rounded-lg p-12 text-center text-gray-400 font-mono space-y-3">
              <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto animate-bounce" />
              <p className="text-sm">Không tìm thấy bài viết nào tương ứng với bộ lọc của bạn.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedTag(null);
                  setSelectedDiff(null);
                }}
                className="text-xs text-emerald-400 underline"
              >
                Bấm vào đây để reset bộ lọc
              </button>
            </div>
          ) : (
            filteredWriteups.map((w) => (
              <article
                key={w.id}
                onClick={() => onSelectWriteup(w)}
                className="group bg-[#0c0c0e] border border-[#1f1f23] rounded-lg p-5 hover:border-emerald-500/40 hover:bg-[#121215] transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between shadow-md"
              >
                {/* Visual hover pulse border */}
                <div className="absolute top-0 left-0 w-1 h-full bg-transparent group-hover:bg-emerald-400 transition-all"></div>

                <div>
                  {/* Event, Score, Difficulty */}
                  <div className="flex flex-wrap items-center justify-between gap-y-2 text-xs font-mono text-gray-500 mb-2 border-b border-[#1f1f23] pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold border border-emerald-500/10 px-1.5 py-0.5 rounded bg-[#050505]">
                        {w.event}
                      </span>
                      <span>•</span>
                      <span>{w.date}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold border ${getDiffColor(w.difficulty)}`}>
                        {w.difficulty}
                      </span>
                      <span className="font-bold text-amber-400 flex items-center gap-0.5">
                        <Award className="w-3.5 h-3.5" />
                        {w.score}
                      </span>
                    </div>
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="text-base font-bold text-white group-hover:text-emerald-400 tracking-tight transition font-sans mb-2">
                    {w.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans line-clamp-2">
                    {w.description}
                  </p>
                </div>

                {/* Sub Tags footer bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3 border-t border-[#1f1f23]">
                  <div className="flex flex-wrap gap-1.5">
                    {w.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] font-mono bg-[#050505] border border-[#1f1f23] text-gray-400 px-1.5 py-0.5 rounded"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-0.5 group-hover:translate-x-1 transition-all">
                    Xem bài viết <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Player detailed biography card and rankings */}
      <div className="lg:col-span-4 space-y-6">
        {/* Profile Card */}
        <div className="bg-[#0c0c0e] border border-[#1f1f23] rounded-lg p-5 shadow-lg relative overflow-hidden">
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full filter blur-xl pointer-events-none"></div>

          <div className="flex items-center justify-between gap-3 border-b border-[#1f1f23] pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#050505] border border-emerald-500/20 rounded-md flex items-center justify-center text-emerald-400 font-mono font-bold text-lg shadow-inner">
                {profile.handle.substring(0, 2).toUpperCase()}
              </div>
              
              <div className="text-left">
                <h3 className="font-sans font-bold text-white text-base leading-tight flex items-center gap-1.5">
                  {profile.handle}
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </h3>
                <p className="text-[10px] text-gray-400 font-mono mt-0.5">{profile.team}</p>
              </div>
            </div>

            {onRefreshDreamhack && (
              <button 
                onClick={onRefreshDreamhack}
                disabled={isFetchingDreamhack}
                title="Đồng bộ điểm và thứ hạng với DreamHack thực tế"
                className="p-1.5 px-2 rounded-md bg-[#050505] border border-[#1f1f23] hover:border-emerald-500/30 text-gray-400 hover:text-emerald-400 active:scale-95 transition-all flex items-center gap-1 text-[10px] font-mono cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed select-none"
              >
                <RefreshCw className={`w-2.5 h-2.5 ${isFetchingDreamhack ? 'animate-spin text-emerald-400' : ''}`} />
                {isFetchingDreamhack ? 'Đồng bộ...' : 'Đồng bộ Live'}
              </button>
            )}
          </div>

          <div className="space-y-4 font-mono text-xs">
            {/* Status Quote */}
            <div className="bg-[#050505] p-3 rounded border border-[#1f1f23] text-gray-400 italic text-left text-[11px] break-all">
              {profile.customStatus}
            </div>

            {/* CTF stats list */}
            <div className="space-y-2 border-t border-[#1f1f23] pt-4">
              <div className="flex justify-between items-center text-left py-1 hover:bg-[#121215]/50 px-1 rounded transition">
                <span className="text-gray-500">Xếp hạng DreamHack:</span>
                <span className="text-emerald-400 font-bold">{profile.rankGlobal}</span>
              </div>
              <div className="flex justify-between items-center text-left py-1 hover:bg-[#121215]/50 px-1 rounded transition">
                <span className="text-gray-500">Tổng điểm tích lũy:</span>
                <span className="text-yellow-400 font-extrabold">{profile.ctfscore} PTS</span>
              </div>
              <div className="flex justify-between items-center text-left py-1 hover:bg-[#121215]/50 px-1 rounded transition">
                <span className="text-gray-500">Nhánh thế mạnh:</span>
                <span className="text-rose-400 font-bold">Linux Pwn, Kernel, Heap</span>
              </div>
            </div>

            {/* Social linkages */}
            <div className="border-t border-[#1f1f23] pt-4 space-y-1.5 text-left">
              <span className="text-gray-500 block text-[10px] mb-1 select-none">THÔNG TIN LIÊN HỆ:</span>
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="block text-emerald-400 hover:underline hover:text-emerald-300">
                &gt; github.com/NhanSigma
              </a>
              <a href={profile.socials.ctftime} target="_blank" rel="noopener noreferrer" className="block text-emerald-400 hover:underline hover:text-emerald-300">
                &gt; dreamhack.io/mypage
              </a>
              <a href={`mailto:${profile.socials.email}`} className="block text-emerald-400 hover:underline hover:text-emerald-300">
                &gt; {profile.socials.email}
              </a>
            </div>
          </div>
        </div>

        {/* CTF Achievements Card */}
        <div className="bg-[#0c0c0e] border border-[#1f1f23] rounded-lg p-5 shadow-lg">
          <div className="flex items-center gap-1.5 border-b border-[#1f1f23] pb-3 mb-4">
            <Trophy className="w-4 h-4 text-yellow-400" />
            <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wider text-left">Thành tích nổi bật</h4>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {profile.achievements.length > 0 ? (
              profile.achievements.map((ach) => (
                <div key={ach.id} className="p-3 bg-[#050505] border border-[#1f1f23] rounded flex items-start gap-2 text-left">
                  <div className="p-1 px-1.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-[10px] font-bold rounded">
                    #{ach.rank}
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-bold leading-tight text-[11px]">{ach.title}</div>
                    <div className="flex justify-between text-[10px] text-gray-550 mt-1">
                      <span>{ach.event}</span>
                      <span>{ach.year}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 bg-[#050505] border border-[#1f1f23] border-dashed rounded text-center text-gray-500 select-none">
                <span className="font-bold tracking-wider block text-xs text-yellow-400">WIP</span>
                <span className="text-[10px] text-gray-600 mt-1 block">Coming soon...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
