/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { Writeup, ProfileStats } from './types';
import { initialProfile, initialWriteups } from './data';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import WriteupDetail from './components/WriteupDetail';
import WriteupCreator from './components/WriteupCreator';
import PwnTools from './components/PwnTools';
import AboutView from './components/AboutView';
import { ShieldAlert, Terminal, Sparkles, AlertCircle, Lock, X, KeyRound } from 'lucide-react';

export default function App() {
  const [writeups, setWriteups] = useState<Writeup[]>([]);
  const [selectedWriteup, setSelectedWriteup] = useState<Writeup | null>(null);
  const [activeTab, setActiveTab] = useState<'writeups' | 'tools' | 'about'>('writeups');
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  const [isCreatorOpen, setIsCreatorOpen] = useState<boolean>(false);
  const [notify, setNotify] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);
  
  // States for password authorization
  const [isPasswordPromptOpen, setIsPasswordPromptOpen] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string | null>(null);
  
  const [profile, setProfile] = useState<ProfileStats>(initialProfile);
  const [isFetchingDreamhack, setIsFetchingDreamhack] = useState<boolean>(false);

  const fetchDreamhackStats = async (silent = false) => {
    if (!silent) setIsFetchingDreamhack(true);
    try {
      const response = await fetch(`/api/dreamhack?handle=${encodeURIComponent(profile.handle)}`);
      if (!response.ok) {
        throw new Error(`CORS/system error: ${response.status}`);
      }
      const data = await response.json();
      if (data && data.success) {
        setProfile((prev) => ({
          ...prev,
          ctfscore: data.score,
          rankGlobal: `#${data.rank}`,
        }));
        if (!silent) {
          triggerNotify(`Đã đồng bộ live từ DreamHack! Điểm: ${data.score} PTS, Rank: #${data.rank}`, 'success');
        }
      } else {
        throw new Error(data?.error || "Không có phản hồi hợp lệ");
      }
    } catch (err: any) {
      console.error("Dreamhack fetch error:", err);
      if (!silent) {
        triggerNotify(`Không thể kết nối API. Hiển thị mặc định: ${profile.ctfscore} PTS!`, 'error');
      }
    } finally {
      setIsFetchingDreamhack(false);
    }
  };

  // Load writeups from local storage / initial presets on mount, and try to sync Dreamhack
  useEffect(() => {
    const saved = localStorage.getItem('pwn_ctf_writeups');
    if (saved) {
      try {
        setWriteups(JSON.parse(saved));
      } catch (err) {
        setWriteups(initialWriteups);
        localStorage.setItem('pwn_ctf_writeups', JSON.stringify(initialWriteups));
      }
    } else {
      setWriteups(initialWriteups);
      localStorage.setItem('pwn_ctf_writeups', JSON.stringify(initialWriteups));
    }

    // Dynamic initial background sync 
    fetchDreamhackStats(true);
  }, []);

  const triggerNotify = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setNotify({ message, type });
    setTimeout(() => setNotify(null), 4000);
  };

  // Create new writer handler
  const handleSaveWriteup = (newWriteup: Writeup) => {
    const updated = [newWriteup, ...writeups];
    setWriteups(updated);
    localStorage.setItem('pwn_ctf_writeups', JSON.stringify(updated));
    setIsCreatorOpen(false);
    triggerNotify(`Đã đăng tải thành công bài viết: "${newWriteup.title}" !`, 'success');
  };

  // Delete writeup handler
  const handleDeleteWriteup = (id: string) => {
    const updated = writeups.filter((w) => w.id !== id);
    setWriteups(updated);
    localStorage.setItem('pwn_ctf_writeups', JSON.stringify(updated));
    setSelectedWriteup(null);
    triggerNotify('Đã gỡ bài viết thành công!', 'info');
  };

  // Reset default preset data
  const handleResetData = () => {
    setWriteups(initialWriteups);
    localStorage.setItem('pwn_ctf_writeups', JSON.stringify(initialWriteups));
    setSelectedWriteup(null);
    triggerNotify('Đã khôi phục danh sách bài viết mặc định.', 'info');
  };

  const handleAuthenticate = (e: FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'anhdadencudai15cm') {
      setIsAdminMode(true);
      setIsPasswordPromptOpen(false);
      setPasswordInput('');
      setPasswordError(null);
      triggerNotify('Xác thực ROOT thành công! Đã kích hoạt chế độ quản trị.', 'success');
    } else {
      setPasswordError('Mật khẩu không chính xác hoặc sai mã xác thực!');
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 font-sans flex flex-col justify-between selection:bg-emerald-500/30 selection:text-emerald-300">
      
      {/* Dynamic Toast System Notifications wrapper */}
      {notify && (
        <div className="fixed top-20 right-4 z-50 animate-scaleUp text-xs font-mono max-w-sm">
          <div className={`p-4 rounded-lg border shadow-xl flex items-start gap-2 text-left ${
            notify.type === 'success' 
              ? 'bg-[#0f1710]/95 border-emerald-500/40 text-emerald-300' 
              : notify.type === 'error' 
              ? 'bg-[#1c1010]/95 border-red-500/40 text-red-300' 
              : 'bg-[#0d131f]/95 border-blue-500/40 text-blue-300'
          }`}>
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-bold uppercase tracking-wider text-[10px]">THÔNG BÁO HỆ THỐNG</p>
              <p className="mt-1 font-sans leading-relaxed">{notify.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Primary header bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedWriteup(null); // Clear selected write-up when changing base view tab
        }}
        isAdminMode={isAdminMode}
        setIsAdminMode={(mode) => {
          if (mode) {
            setIsPasswordPromptOpen(true);
            setPasswordInput('');
            setPasswordError(null);
          } else {
            setIsAdminMode(false);
            triggerNotify('Đã quay về chế độ đọc an toàn.', 'info');
          }
        }}
        onOpenCreateModal={() => setIsCreatorOpen(true)}
      />

      {/* Immersive subtle banner background glowing orb */}
      <div className="relative flex-1 py-8 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-emerald-500/[0.015] rounded-full filter blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-emerald-500/[0.01] rounded-full filter blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Main conditional views layout engine */}
          {selectedWriteup ? (
            <WriteupDetail
              writeup={selectedWriteup}
              onBack={() => setSelectedWriteup(null)}
              isAdminMode={isAdminMode}
              onDelete={handleDeleteWriteup}
            />
          ) : (
            <>
              {activeTab === 'writeups' && (
                <Dashboard
                  writeups={writeups}
                  onSelectWriteup={(w) => setSelectedWriteup(w)}
                  profile={profile}
                  isAdminMode={isAdminMode}
                  onResetData={handleResetData}
                  isFetchingDreamhack={isFetchingDreamhack}
                  onRefreshDreamhack={() => fetchDreamhackStats(false)}
                />
              )}

              {activeTab === 'tools' && (
                <div className="space-y-6">
                  {/* Explanatory introduction banner */}
                  <div className="bg-[#0b0b0d] border border-[#1f1f23] p-6 rounded-lg text-left relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full filter blur-2xl pointer-events-none"></div>
                    <div className="flex items-center gap-2 mb-2">
                      <ShieldAlert className="w-5 h-5 text-emerald-400" />
                      <h2 className="text-sm font-bold font-mono text-emerald-400 uppercase tracking-widest">// PWN_PRACTICE_ENVIRONMENT</h2>
                    </div>
                    <h3 className="text-base font-bold text-white mb-2 leading-tight">Mô phỏng ngăn xếp bộ nhớ & Phụ tá tính toán</h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans max-w-4xl">
                      Công cụ của chúng tôi giúp bạn ôn tập kiến thức giải đề CTF một cách thực chiến: 
                      Trực quan hoá bộ nhớ ngăn xếp khi gánh chịu lỗ hổng tràn bộ đệm (Stack Buffer Overflow), 
                      tự động tính toán các hằng số địa chỉ dịch chuyển khi vượt mặt ASLR, 
                      và tập hợp bộ sưu tập các mã nhảy shellcode phổ biến.
                    </p>
                  </div>
                  
                  <PwnTools />
                </div>
              )}

              {activeTab === 'about' && (
                <AboutView onResetData={handleResetData} />
              )}
            </>
          )}

        </div>
      </div>

      {/* Minimalistic styled professional footer */}
      <footer className="bg-[#030303] border-t border-[#131d2e] py-6 text-center text-xs font-mono text-gray-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
            <span>NhanSigma © 2026 • Pwn Blog & Portfolio</span>
          </div>

          <div className="text-[11px] text-gray-600 flex gap-4 select-none">
            <span>Arch: ELF x86_64</span>
            <span>•</span>
            <span>Security context: No-Execute [NX]</span>
          </div>
        </div>
      </footer>

      {/* New writeup creator composer overlay dialog */}
      {isCreatorOpen && (
        <WriteupCreator
          onClose={() => setIsCreatorOpen(false)}
          onSave={handleSaveWriteup}
        />
      )}

      {/* Cyberpunk security admin authorization passkey modal */}
      {isPasswordPromptOpen && (
        <div className="fixed inset-0 bg-[#050505]/95 backdrop-blur-md flex items-center justify-center z-[100] p-4 font-mono">
          <div className="bg-[#0b0b0d] border border-[#1f1f23] rounded-lg max-w-sm w-full p-6 text-left relative overflow-hidden shadow-2xl animate-scaleUp">
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full filter blur-xl pointer-events-none"></div>
            
            <div className="flex items-center justify-between pb-3 border-b border-[#1f1f23] mb-4">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-emerald-400 tracking-wider">ROOT_AUTH_REQUIRED</span>
              </div>
              <button 
                onClick={() => setIsPasswordPromptOpen(false)}
                className="p-1 rounded text-gray-500 hover:text-white hover:bg-[#121215] transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <span className="text-[10px] text-gray-500 block uppercase tracking-widest mb-1">KIỂM SOÁT ĐỊA BÀN QUẢN TRỊ</span>
            <h4 className="text-white text-sm font-sans font-bold mb-3">Xác minh mã khoá hệ thống của NhanSigma</h4>
            
            <form onSubmit={handleAuthenticate} className="space-y-4">
              <div>
                <label className="text-[10px] text-emerald-400/80 block mb-1.5 uppercase tracking-wide">NHẬP SECURITY PASSKEY:</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="•••••••••••••••••••••"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (passwordError) setPasswordError(null);
                    }}
                    autoFocus
                    className="w-full bg-[#050505] border border-[#1f1f23] focus:border-emerald-500/50 text-white font-mono px-3 py-2.5 rounded-md focus:outline-none transition text-sm tracking-widest"
                  />
                </div>
                {passwordError && (
                  <p className="text-[11px] text-red-500 mt-2 font-mono flex items-center gap-1">
                    <span>⚡</span> {passwordError}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPasswordPromptOpen(false)}
                  className="px-3.5 py-2 hover:bg-[#121215] hover:text-white rounded text-xs select-none transition border border-transparent"
                >
                  HUỶ BỎ (ABORT)
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 text-[#050505] font-bold text-xs rounded hover:bg-emerald-400 active:scale-95 select-none transition flex items-center gap-1"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  XÁC THỰC
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
