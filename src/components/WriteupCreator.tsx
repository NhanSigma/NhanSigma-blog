import React, { useState } from 'react';
import { Writeup } from '../types';
import { X, Save, ShieldAlert, Cpu, Terminal, BookOpen } from 'lucide-react';

interface WriteupCreatorProps {
  onClose: () => void;
  onSave: (writeup: Writeup) => void;
}

export default function WriteupCreator({ onClose, onSave }: WriteupCreatorProps) {
  const [title, setTitle] = useState('');
  const [event, setEvent] = useState('');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard' | 'Insane'>('Medium');
  const [tags, setTags] = useState('');
  const [score, setScore] = useState<number>(100);
  const [description, setDescription] = useState('');
  const [vulnSummary, setVulnSummary] = useState('');
  const [sourceCode, setSourceCode] = useState('');
  const [exploitScript, setExploitScript] = useState('');
  const [retAddressOffset, setRetAddressOffset] = useState<number>(72);
  const [hasSim, setHasSim] = useState<boolean>(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !event) {
      alert("Vui lòng điền tiêu đề bài viết và tên giải đấu CTF!");
      return;
    }

    const tagList = tags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const defaultSource = sourceCode || `// Chèn mã nguồn C của giải đấu vào đây\n#include <stdio.h>\nint main() {\n    // vuln block\n}`;
    const defaultExploit = exploitScript || `# Chèn mã khai thác pwntools Python vào đây\nfrom pwn import *\n# r = remote('target', 1337)\n# r.interactive()`;

    const newWriteup: Writeup = {
      id: Date.now().toString(),
      title,
      event,
      date: new Date().toISOString().split('T')[0],
      difficulty,
      tags: tagList.length ? tagList : ["Stack Overflow", "Linux x64"],
      score: score || 100,
      author: "NhanSigma",
      description: description || "Mô tả sơ lược về bài viết giải đề CTF.",
      vulnSummary: vulnSummary || "Mô tả chi tiết lỗ hổng bảo mật và phương án khai thác.",
      sourceCode: defaultSource,
      exploitScript: defaultExploit,
      retAddressOffset: hasSim ? Number(retAddressOffset) : undefined,
      canaryOffset: 0,
      memorySimulatorEnabled: hasSim,
    };

    onSave(newWriteup);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-[#0b0b0d] border border-[#1f1f23] rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl animate-scaleUp">
        {/* Header */}
        <div className="bg-[#121215] border-b border-[#1f1f23] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-white font-mono">Đăng bài Write-up CTF mới</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5 text-left text-xs font-mono">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Title */}
            <div className="md:col-span-8 space-y-1.5">
              <label className="text-gray-400 font-bold block">Tiêu đề bài viết Write-up:</label>
              <input
                type="text"
                placeholder="Ví dụ: SVATTT 2024 - warmup: Chèn Stack Overflow & Bypass NX"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#050505] border border-[#27272a] py-2 px-3 rounded text-white focus:outline-none focus:border-emerald-500 text-xs"
                required
              />
            </div>

            {/* CTF Event */}
            <div className="md:col-span-4 space-y-1.5">
              <label className="text-gray-400 font-bold block">Tên Giải CTF / Sự kiện:</label>
              <input
                type="text"
                placeholder="Ví dụ: SVATTT CTF 2024"
                value={event}
                onChange={(e) => setEvent(e.target.value)}
                className="w-full bg-[#050505] border border-[#27272a] py-2 px-3 rounded text-white focus:outline-none focus:border-emerald-500 text-xs"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Difficulty */}
            <div className="space-y-1.5">
              <label className="text-gray-400 font-bold block">Độ khó (Difficulty):</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full bg-[#050505] border border-[#27272a] py-2 px-3 rounded text-white focus:outline-none focus:border-emerald-500 text-xs"
              >
                <option value="Easy">Dễ (Easy)</option>
                <option value="Medium">Trung bình (Medium)</option>
                <option value="Hard">Khó (Hard)</option>
                <option value="Insane">Cực khó (Insane)</option>
              </select>
            </div>

            {/* Score PTS */}
            <div className="space-y-1.5">
              <label className="text-gray-400 font-bold block">Điểm số (PTS):</label>
              <input
                type="number"
                placeholder="100"
                value={score}
                onChange={(e) => setScore(Number(e.target.value))}
                className="w-full bg-[#050505] border border-[#27272a] py-2 px-3 rounded text-white focus:outline-none focus:border-emerald-500 text-xs"
              />
            </div>

            {/* Tags comma split */}
            <div className="space-y-1.5">
              <label className="text-gray-400 font-bold block">Tags (Ngăn cách bằng dấu phẩy):</label>
              <input
                type="text"
                placeholder="Stack Overflow, ret2libc, ROP"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full bg-[#050505] border border-[#27272a] py-2 px-3 rounded text-emerald-400 focus:outline-none focus:border-emerald-500 text-xs"
              />
            </div>
          </div>

          {/* Description summary */}
          <div className="space-y-1.5">
            <label className="text-gray-400 font-bold block flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              Tóm tắt tổng quan thử thách:
            </label>
            <textarea
              rows={2}
              placeholder="Một bài khởi động kinh điển minh họa lỗi Stack Buffer Overflow khi chương trình sử dụng..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#050505] border border-[#27272a] py-2 px-3 rounded text-white focus:outline-none focus:border-emerald-500 text-xs"
            />
          </div>

          {/* Root cause and explain */}
          <div className="space-y-1.5">
            <label className="text-gray-400 font-bold block flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
              Chi tiết lỗ hổng bảo mật & Phương pháp giải quyết:
            </label>
            <textarea
              rows={3}
              placeholder="Sử dụng hàm gets() cực kỳ nguy hiểm cho phép đọc ghi đè vô hạn,... ta build ROP chain để leak libc map sau đó quay về main..."
              value={vulnSummary}
              onChange={(e) => setVulnSummary(e.target.value)}
              className="w-full bg-[#050505] border border-[#27272a] py-2 px-3 rounded text-gray-300 focus:outline-none focus:border-emerald-500 text-xs"
            />
          </div>

          {/* Source Code and Script */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* C Source */}
            <div className="space-y-1.5">
              <label className="text-gray-400 font-bold block flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-sky-400" />
                Mã nguồn C bị lỗi của đề bài:
              </label>
              <textarea
                rows={6}
                placeholder={`#include <stdio.h>\nint main() {\n    char buffer[64];\n    gets(buffer);\n}`}
                value={sourceCode}
                onChange={(e) => setSourceCode(e.target.value)}
                className="w-full bg-[#050505] border border-[#27272a] p-2.5 rounded text-sky-300 focus:outline-none focus:border-emerald-500 font-mono text-[11px] h-[160px]"
              />
            </div>

            {/* Python script */}
            <div className="space-y-1.5">
              <label className="text-gray-400 font-bold block flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                Script Python khai thác (pwntools):
              </label>
              <textarea
                rows={6}
                placeholder={`from pwn import *\nr = process('./vuln')\npayload = b'A' * 72 + p64(win_addr)\nr.sendline(payload)\nr.interactive()`}
                value={exploitScript}
                onChange={(e) => setExploitScript(e.target.value)}
                className="w-full bg-[#050505] border border-[#27272a] p-2.5 rounded text-amber-300 focus:outline-none focus:border-emerald-500 font-mono text-[11px] h-[160px]"
              />
            </div>
          </div>

          {/* Offsets configuration for Stack Simulator */}
          <div className="p-4 bg-[#121215]/50 border border-[#1f1f23] rounded-md space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-white font-bold">
                <Cpu className="w-4 h-4 text-emerald-400" />
                Kích hoạt Bộ mô phỏng tràn bộ đệm (Stack Simulator) cho bài viết này?
              </div>
              <input
                type="checkbox"
                checked={hasSim}
                onChange={(e) => setHasSim(e.target.checked)}
                className="accent-emerald-500 w-4 h-4 cursor-pointer"
              />
            </div>

            {hasSim && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="text-xs text-gray-400 block font-bold text-left">Offset tới Địa chỉ trở về (Saved RIP offset):</span>
                  <input
                    type="number"
                    placeholder="72"
                    value={retAddressOffset}
                    onChange={(e) => setRetAddressOffset(Number(e.target.value))}
                    className="w-full bg-[#050505] border border-[#27272a] p-2 rounded text-emerald-300 focus:outline-none"
                  />
                  <span className="text-[10px] text-gray-500 block text-left">
                    Ví dụ: buffer 64B + 8B RBP = 72 bytes để đè lên RIP.
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="border-t border-[#1f1f23] pt-4 flex items-center justify-end gap-3 bg-[#0b0b0d] mt-2 pb-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-[#27272a] rounded text-gray-400 hover:text-white hover:bg-[#121215] font-bold text-xs"
            >
              Hủy bỏ (Discard)
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 outline-none text-slate-100/90 font-sans font-bold rounded flex items-center gap-1.5 text-xs shadow-lg shadow-emerald-500/10"
            >
              <Save className="w-4 h-4" />
              Lưu & Đăng bài viết
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
