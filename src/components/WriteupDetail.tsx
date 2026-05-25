import { useState } from 'react';
import { Writeup } from '../types';
import { ArrowLeft, Bug, Code, FileCode, Play, Award, Calendar, Layers, Trash2 } from 'lucide-react';

interface WriteupDetailProps {
  writeup: Writeup;
  onBack: () => void;
  isAdminMode: boolean;
  onDelete: (id: string) => void;
}

export default function WriteupDetail({
  writeup,
  onBack,
  isAdminMode,
  onDelete,
}: WriteupDetailProps) {
  const [activeTab, setActiveTab] = useState<'desc' | 'code' | 'exploit' | 'simulator'>('desc');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Stack simulator simulation parameter calculations SPECIFIC TO THE CHALLENGE!
  const bufferVal = writeup.retAddressOffset ? writeup.retAddressOffset - 8 : 64; 
  const [simPayloadSize, setSimPayloadSize] = useState<number>(0);

  // Difficulty tag style helper
  const getDiffStyle = (diff: string) => {
    switch (diff) {
      case 'Easy': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Medium': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Hard': return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      case 'Insane': return 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/30';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6 text-left animate-fadeIn">
      {/* Back Button and Header Actions */}
      <div className="flex items-center justify-between border-b border-[#1f1f23] pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-all bg-[#121215] border border-[#27272a] px-3.5 py-1.5 rounded-md"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Quay lại danh sách
        </button>

        {isAdminMode && (
          <button
            onClick={() => {
              if (window.confirm("Bạn có chắc chắn muốn xóa bài viết này không? Dữ liệu lưu cục bộ sẽ bị hủy.")) {
                onDelete(writeup.id);
              }
            }}
            className="flex items-center gap-1.5 text-xs font-mono text-red-400 hover:text-red-300 transition-all bg-red-950/10 border border-red-500/20 px-3.5 py-1.5 rounded-md"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Xóa bài write-up
          </button>
        )}
      </div>

      {/* Main Metadata Card */}
      <div className="bg-[#0c0c0e] border border-[#1f1f23] rounded-lg p-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-2 py-0.5 text-[10px] font-mono border rounded bg-[#050505] border-[#1f1f23] text-gray-400">
            {writeup.event}
          </span>
          <span className={`px-2 py-0.5 text-[10px] font-mono border rounded uppercase font-bold ${getDiffStyle(writeup.difficulty)}`}>
            {writeup.difficulty}
          </span>
          <span className="ml-auto text-xs font-mono text-emerald-400 flex items-center gap-1 font-bold">
            <Award className="w-4 h-4 text-emerald-400" />
            {writeup.score} PTS
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-sans leading-tight">
          {writeup.title}
        </h1>

        <div className="flex flex-wrap gap-4 mt-4 text-xs font-mono text-gray-500 border-t border-[#1f1f23] pt-4">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-zinc-400" />
            Ngày đăng: {writeup.date}
          </span>
          <span>•</span>
          <span>Tác giả: <strong className="text-emerald-400">{writeup.author}</strong></span>
        </div>

        {/* Tags summary */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {writeup.tags.map((tg, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono bg-[#050505] border border-[#1f1f23] text-emerald-450 text-emerald-400 px-2 py-0.5 rounded"
            >
              #{tg}
            </span>
          ))}
        </div>
      </div>

      {/* Tab Explorer Nav */}
      <div className="flex border-b border-[#1f1f23] bg-[#121215] rounded-t-lg overflow-x-auto">
        <button
          onClick={() => setActiveTab('desc')}
          className={`px-5 py-3.5 text-xs font-mono font-medium transition-all text-left border-b-2 flex items-center gap-2 ${
            activeTab === 'desc'
              ? 'border-emerald-450 text-emerald-400 bg-[#0c0c0e]'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Bug className="w-4 h-4 text-emerald-400" />
          Phân Tích Lỗ Hổng
        </button>

        <button
          onClick={() => setActiveTab('code')}
          className={`px-5 py-3.5 text-xs font-mono font-medium transition-all text-left border-b-2 flex items-center gap-2 ${
            activeTab === 'code'
              ? 'border-emerald-455 text-sky-400 bg-[#0c0c0e]'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Code className="w-4 h-4 text-sky-400" />
          Mã Nguồn Challenge (C)
        </button>

        <button
          onClick={() => setActiveTab('exploit')}
          className={`px-5 py-3.5 text-xs font-mono font-medium transition-all text-left border-b-2 flex items-center gap-2 ${
            activeTab === 'exploit'
              ? 'border-emerald-455 text-amber-400 bg-[#0c0c0e]'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <FileCode className="w-4 h-4 text-amber-400" />
          Kịch Bản Khai Thác (Python)
        </button>

        {writeup.memorySimulatorEnabled && writeup.retAddressOffset && (
          <button
            onClick={() => setActiveTab('simulator')}
            className={`px-5 py-3.5 text-xs font-mono font-medium transition-all text-left border-b-2 flex items-center gap-2 ${
              activeTab === 'simulator'
                ? 'border-emerald-455 text-rose-400 bg-[#0c0c0e]'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4 text-rose-400" />
            Mô Phỏng Tràn Bộ Đệm
          </button>
        )}
      </div>

      {/* Tab Contents */}
      <div className="bg-[#0c0c0e] border-x border-b border-[#1f1f23] rounded-b-lg p-6">
        
        {/* TAB 1: DESCRIPTION */}
        {activeTab === 'desc' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold font-mono text-zinc-200 border-l-2 border-emerald-500 pl-2.5 mb-3 uppercase tracking-wider">
                Tóm tắt thử thách
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed font-sans bg-[#050505] p-4 rounded border border-[#1f1f23]">
                {writeup.description}
              </p>
            </div>

            <div className="border-t border-[#1f1f23] pt-6">
              <h3 className="text-sm font-bold font-mono text-zinc-200 border-l-2 border-rose-500 pl-2.5 mb-3 uppercase tracking-wider">
                Cơ chế gây lỗi (Root Cause)
              </h3>
              <div className="text-sm text-gray-300 leading-relaxed font-sans bg-[#050505] p-5 rounded border border-[#1f1f23] space-y-3">
                <p className="whitespace-pre-wrap">{writeup.vulnSummary}</p>
              </div>
            </div>

            {/* Quick Summary Info Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#1f1f23] pt-6">
              <div className="bg-[#050505] p-4 rounded border border-[#1f1f23] text-xs font-mono space-y-1">
                <span className="text-gray-500">Bảo mật biên dịch dự tính:</span>
                <div className="text-zinc-200 font-bold">NX (No-Execute stack): <span className="text-emerald-400">ENABLED</span></div>
                <div className="text-zinc-200 font-bold">PIE (Position Independent Executable): <span className="text-emerald-400">ENABLED</span></div>
                <div className="text-zinc-200 font-bold">Stack Canary: <span className={writeup.canaryOffset ? 'text-emerald-400' : 'text-rose-500'}>{writeup.canaryOffset ? 'ENABLED' : 'DISABLED'}</span></div>
              </div>

              <div className="bg-[#050505] p-4 rounded border border-[#1f1f23] text-xs font-mono space-y-1">
                <span className="text-gray-500">Địa chỉ trả về dự kiến:</span>
                {writeup.retAddressOffset ? (
                  <>
                    <div className="text-zinc-200 font-bold">Offset Buffer tới RIP: <span className="text-amber-400 font-extrabold">{writeup.retAddressOffset} bytes</span></div>
                    <div className="text-gray-400 text-[10px] mt-2">Dữ liệu ghi đè: A * {writeup.retAddressOffset} + {'<return_ptr>'}</div>
                  </>
                ) : (
                  <>
                    <div className="text-zinc-200 font-bold">Dynamic Ghi đè GOT / con trỏ hàm</div>
                    <div className="text-gray-500 text-[10px] mt-2">Dữ liệu khai thác gián tiếp hoặc heap manipulation.</div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: C CODE */}
        {activeTab === 'code' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-[#121215] px-4 py-2 rounded border border-[#1f1f23] text-xs font-mono">
              <span className="text-sky-400 font-bold block">// vuln_chal.c</span>
              <button
                onClick={() => handleCopyText(writeup.sourceCode, 'c')}
                className="text-gray-400 hover:text-white transition-all text-[11px]"
              >
                {copiedCode === 'c' ? 'Đã sao chép!' : 'Sao chép code'}
              </button>
            </div>
            <div className="relative group">
              <pre className="p-4 bg-[#050505] border border-[#1f1f23] rounded-md overflow-x-auto text-xs font-mono text-gray-200 leading-relaxed max-h-[500px]">
                <code>{writeup.sourceCode}</code>
              </pre>
            </div>
          </div>
        )}

        {/* TAB 3: EXPLOIT PYTHON */}
        {activeTab === 'exploit' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-[#121215] px-4 py-2 rounded border border-[#1f1f23] text-xs font-mono">
              <span className="text-amber-400 font-bold block"># exploit_engine.py (pwntools)</span>
              <button
                onClick={() => handleCopyText(writeup.exploitScript, 'py')}
                className="text-gray-400 hover:text-white transition-all text-[11px]"
              >
                {copiedCode === 'py' ? 'Đã sao chép!' : 'Sao chép kịch bản Python'}
              </button>
            </div>
            <div className="relative">
              <pre className="p-4 bg-[#050505] border border-[#1f1f23] rounded-md overflow-x-auto text-xs font-mono text-amber-200 leading-relaxed max-h-[500px]">
                <code>{writeup.exploitScript}</code>
              </pre>
            </div>
          </div>
        )}

        {/* TAB 4: SIMULATOR (IF SPECIFIED IN WRITEUP) */}
        {activeTab === 'simulator' && writeup.retAddressOffset && (
          <div className="space-y-6">
            <div className="bg-[#121215] p-4 border border-[#1f1f23] rounded-md text-sm font-sans">
              <h4 className="font-bold text-rose-400 font-mono mb-1">MÔ PHỎNG TRÀN BỘ ĐỆM CHO: "{writeup.title}"</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-mono">
                Thử thách này yêu cầu ghi đè địa chỉ RIP bắt đầu tại byte thứ <strong>{writeup.retAddressOffset}</strong>. 
                Sử dụng thanh gạt dưới đây để đưa payload giả định của bạn vào chương trình và theo dõi trực quan các ô nhớ trên Stack bị ghi đè như thế nào dưới góc nhìn của bộ vi xử lý Linux x86-64.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              {/* Simulator Slider */}
              <div className="lg:col-span-12 xl:col-span-5 bg-[#050505] p-5 rounded-lg border border-[#1f1f23] space-y-4 text-xs font-mono">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-amber-400 font-bold">Độ dài payload gửi vào gets():</span>
                    <span className="text-white font-bold">{simPayloadSize} bytes</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={writeup.retAddressOffset + 16}
                    value={simPayloadSize}
                    onChange={(e) => setSimPayloadSize(parseInt(e.target.value))}
                    className="w-full h-1.5 accent-amber-500 bg-[#121215] rounded-md cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500">
                    <span>0 bytes</span>
                    <span>Buffer kết thúc ({bufferVal}B)</span>
                    <span>RIP Overwritten ({writeup.retAddressOffset}B)</span>
                  </div>
                </div>

                <div className="bg-[#050505] p-3 rounded font-mono border border-[#1f1f23] text-[11px] space-y-2">
                  <div className="text-gray-500">// system_verdict</div>
                  {simPayloadSize >= writeup.retAddressOffset ? (
                    <div className="text-emerald-400 animate-pulse bg-emerald-950/10 p-2 border border-emerald-900/30 rounded">
                      [+] SUCCESS: Trình điều khiển chương trình (RIP/EIP) đã bị ghi đè bằng địa chỉ mã khai thác thành công!
                    </div>
                  ) : simPayloadSize > bufferVal ? (
                    <div className="text-purple-400 bg-purple-950/10 p-2 border border-purple-900/30 rounded">
                      [~] WARNING: Tràn khỏi Buffer ({bufferVal} bytes), đang chèn đè lên các bản ghi phân bổ Stack Frame Pointer (RBP).
                    </div>
                  ) : (
                    <div className="text-gray-400">
                      [-] SAFE: Payload vẫn nằm gọn trong dải đệm buffer ({bufferVal} bytes). Chương trình thực thi an toàn.
                    </div>
                  )}
                </div>
              </div>

              {/* Memory Layout Grid */}
              <div className="lg:col-span-12 xl:col-span-7 bg-[#050505] p-5 rounded-lg border border-[#1f1f23] space-y-2">
                <div className="text-xs font-bold text-white border-b border-[#1f1f23] pb-2 mb-3 font-mono">
                  Mặt cắt bộ nhớ ngăn xếp (Stack Offset Map)
                </div>

                <div className="space-y-1 font-mono text-[11px]">
                  {/* RIP Row */}
                  <div className={`p-2 rounded flex justify-between items-center transition-all ${
                    simPayloadSize >= writeup.retAddressOffset ? 'bg-emerald-950/30 text-emerald-300 border border-emerald-500/30 font-bold' : 'bg-[#121215] text-red-300 border border-[#1f1f23]'
                  }`}>
                    <span>{'[+ Address high] RIP Pointer (Offset ' + writeup.retAddressOffset + ')'}</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-red-950/20 text-red-400 font-bold">
                      {simPayloadSize >= writeup.retAddressOffset ? '0x4011F6 (WIN)' : '0x7FFFF7D70A87'}
                    </span>
                  </div>

                  {/* RBP Row */}
                  <div className={`p-2 rounded flex justify-between items-center transition-all ${
                    simPayloadSize >= bufferVal + 8 ? 'bg-purple-950/35 text-purple-300 border border-purple-500/20' : 'bg-[#121215] text-purple-400 border border-[#1f1f23]'
                  }`}>
                    <span>{'[Offset ' + bufferVal + '] Saved RBP (Frame Pointer)'}</span>
                    <span>{simPayloadSize >= bufferVal + 8 ? '0x4141414141414141' : '0x7FFFFFFFE1F0'}</span>
                  </div>

                  {/* Buffer bytes representation row */}
                  <div className={`p-2.5 rounded flex justify-between items-center transition-all ${
                    simPayloadSize > 0 ? 'bg-[#141417] text-amber-350 border border-amber-600/20' : 'bg-[#121215] text-gray-400 border border-[#1f1f23]'
                  }`}>
                    <span>{'Buffer Cấp phát [' + bufferVal + ' bytes]'}</span>
                    <span className="font-bold">
                      {simPayloadSize === 0 ? 'EMPTY (0x00)' : `0x${'41'.repeat(Math.min(simPayloadSize, bufferVal))}${simPayloadSize > bufferVal ? '...' : ''}`}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
