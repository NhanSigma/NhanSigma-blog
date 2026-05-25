import { Trophy, HelpCircle, Terminal, Laptop, Hammer, History, Shield, CheckCircle } from 'lucide-react';

interface AboutViewProps {
  onResetData: () => void;
}

export default function AboutView({ onResetData }: AboutViewProps) {
  const tools = [
    {
      name: "IDA Pro / Ghidra",
      role: "Phân tích tĩnh (Static Analysis)",
      desc: "Trình rã dịch (Decompiler) & Phân tích cấu trúc file nhị phân ELF, khôi phục mã giả C cực kỳ chuẩn xác để tìm lỗ hổng logic."
    },
    {
      name: "GDB + GEF (GDB Enhanced Features)",
      role: "Phân tích động (Dynamic Analysis)",
      desc: "Debugger mạnh mẽ trên Linux giúp soi ô nhớ ngăn xếp (Stack), kiểm tra trạng thái các thanh ghi (Registers), và tìm khoảng cách bù offset."
    },
    {
      name: "pwntools (Python library)",
      role: "Phát triển mã khai thác (Exploitation Toolkit)",
      desc: "Thư viện Python tối thượng chuyên biệt cho CTF giúp kết nối socket, tương tác tiến trình, đóng gói ROP Chain và tính toán hằng số tự động."
    },
    {
      name: "seccomp-tools",
      role: "Đọc bộ lọc Sandbox Linux",
      desc: "Phân tích các luật Seccomp (Secure Computing Mode) bị cấm hoặc chỉ cho phép các syscall cụ thể (ví dụ: ORW - open, read, write)."
    }
  ];

  const milestones = [
    { 
      year: "2025", 
      title: "Chính thức gia nhập Học viện Kỹ thuật Mật mã (KMP)", 
      desc: "Trở thành sinh viên Học viện Kỹ thuật Mật mã, bước chân vào môi trường đào tạo bài bản về mật mã học và an toàn hệ thống để tiếp tục theo đuổi đam mê bảo mật chuyên sâu." 
    },
    { 
      year: "2024", 
      title: "Lọt vào Vòng loại Quốc gia - Olympic Tin học", 
      desc: "Tham gia giải quyết các bài toán giải thuật hóc búa ở cấp quốc gia, rèn luyện tư duy logic vững chắc trước khi chuyển trọng tâm sang thế giới Binary Exploitation." 
    },
    { 
      year: "2023", 
      title: "Huy chương Bạc - Olympic Tin học", 
      desc: "Đạt giải Nhì tại sân chơi Olympic Tin học Sinh viên, đánh dấu cột mốc quan trọng đầu tiên trong hành trình tư duy lập trình và kiểm soát hệ thống máy tính." 
    }
  ];

  return (
    <div className="space-y-8 text-left font-sans text-gray-300 animate-fadeIn">
      {/* Short Bio Banner */}
      <div className="bg-[#0c0c0e] border border-[#1f1f23] rounded-lg p-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

        <div className="flex items-center gap-2 mb-3">
          <Terminal className="w-5 h-5 text-emerald-400" />
          <h2 className="text-sm font-bold font-mono text-emerald-400 uppercase tracking-widest">// NhanSigma::BIOGRAPHY</h2>
        </div>

        <h1 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight leading-tight mb-4">
          Xin chào! Tôi là <span className="text-emerald-400 font-extrabold font-mono">NhanSigma</span> – Sinh viên mật mã & Pwnable enthusiast.
        </h1>

        <p className="text-sm text-gray-300 leading-relaxed font-sans max-w-4xl">
          Chào mừng quý bạn đọc ghé thăm không gian chia sẻ kỹ thuật nhỏ của tôi. Tôi hiện đang theo học tập tại trường <strong>Học viện kỹ thuật mật mã ( KMP )</strong>. 
          Lĩnh vực nghiên cứu cốt lõi của tôi là <strong>Pwnable / Binary Exploitation (Khai thác lỗ hổng phần mềm nhị phân)</strong>. 
          Dành sự yêu thích đặc biệt cho hợp ngữ, cấu trúc bộ nhớ và các kỹ thuật chuyển hướng luồng thực thi (instruction pointer manipulation), 
          trang web này đóng vai trò như một thư viện lưu trữ các bài Writeouts ghi lại quá trình giải đề và phân tích thực tiễn. 
          Hy vọng bạn sẽ tìm thấy nhiều tài liệu hữu ích!
        </p>

        <div className="flex gap-4 mt-6 pt-5 border-t border-[#1f1f23] text-xs font-mono">
          <span className="text-gray-500">Mục tiêu hiện tại:</span>
          <span className="text-emerald-400 font-bold">Lọt Top 10 Pwn thủ Việt Nam & Khai thác thành công Linux Kernel.</span>
        </div>
      </div>

      {/* Grid container with Arsenal and Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* ARSENAL TOOLS CARD */}
        <div className="bg-[#0c0c0e] border border-[#1f1f23] rounded-lg p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-[#1f1f23] pb-3 mb-4">
              <Hammer className="w-4 h-4 text-emerald-400" />
              <h3 className="font-sans font-bold text-white text-sm uppercase tracking-wider">Công cụ tác chiến (Arsenal)</h3>
            </div>

            <div className="space-y-4 font-mono text-xs">
              {tools.map((tl, idx) => (
                <div key={idx} className="p-3 bg-[#050505] border border-[#1f1f23] rounded text-left space-y-1">
                  <div className="flex justify-between font-bold text-white text-[11px]">
                    <span className="text-emerald-400">{tl.name}</span>
                    <span className="text-gray-550 text-[9px] uppercase">{tl.role}</span>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-[10px]">{tl.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[10px] text-gray-500 font-mono mt-4 pt-3 border-t border-[#1f1f23]">
            * Khai thác triệt để trên môi trường an toàn (Security Sandboxed Lab).
          </div>
        </div>

        {/* TIMELINE / HISTORY MILESTONES */}
        <div className="bg-[#0c0c0e] border border-[#1f1f23] rounded-lg p-6 shadow-md">
          <div className="flex items-center gap-2 border-b border-[#1f1f23] pb-3 mb-4">
            <History className="w-4 h-4 text-emerald-400" />
            <h3 className="font-sans font-bold text-white text-sm uppercase tracking-wider">Cột mốc hoạt động</h3>
          </div>

          <div className="relative border-l border-[#1f1f23] ml-2.5 pl-6 space-y-6 font-sans">
            {milestones.map((ms, idx) => (
              <div key={idx} className="relative text-left">
                {/* Visual bullet marker flag */}
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-[#050505] ring-4 ring-emerald-500/10"></div>
                
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                  {ms.year}
                </span>
                
                <h4 className="text-sm font-bold text-white mt-1.5 leading-tight">{ms.title}</h4>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed font-sans">{ms.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Troubleshooting and Help Resources */}
      <div className="bg-[#0c0c0e] border border-[#1f1f23] rounded-lg p-6 shadow-md text-left">
        <div className="flex items-center gap-2 border-b border-[#1f1f23] pb-3 mb-4">
          <Shield className="w-4 h-4 text-emerald-400" />
          <h3 className="font-sans font-bold text-white text-sm uppercase tracking-wider">Tài nguyên học tập Pwnable khuyến nghị</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="bg-[#050505] p-4 rounded border border-[#1f1f23] text-left space-y-1">
            <span className="text-emerald-400 font-bold block">1. pwnable.tw</span>
            <p className="text-[10px] text-gray-500 leading-relaxed">Website giải các thử thách Pwnable kinhдени từ dễ đến cực khó toàn cầu.</p>
          </div>
          <div className="bg-[#050505] p-4 rounded border border-[#1f1f23] text-left space-y-1">
            <span className="text-emerald-400 font-bold block">2. How2Heap (Shellphish)</span>
            <p className="text-[10px] text-gray-500 leading-relaxed">Bộ giáo trình thực tiễn học glibc heap allocation bypass qua từng phiên bản glibc.</p>
          </div>
          <div className="bg-[#050505] p-4 rounded border border-[#1f1f23] text-left space-y-1">
            <span className="text-emerald-400 font-bold block">3. Nightmarish Pwn</span>
            <p className="text-[10px] text-gray-500 leading-relaxed">Kho tổng hợp các kỹ thuật ROP, format string, heap cực kỳ chi tiết của sinh viên an toàn thông tin.</p>
          </div>
        </div>

        {/* Local state clear button warning */}
        <div className="border-t border-[#1f1f23] pt-4 mt-6 flex justify-between items-center text-xs font-mono text-gray-500 flex-wrap gap-2">
          <span>Hệ thống lưu trữ: Trình duyệt của bạn (Local Storage)</span>
          <button
            onClick={() => {
              if (window.confirm("Bạn có chắc chắn muốn khôi phục lại dữ liệu ban đầu? Mọi bài viết tự khởi tạo của bạn sẽ bị xóa.")) {
                onResetData();
              }
            }}
            className="text-red-400 hover:text-red-300 font-bold hover:underline transition-all text-xs cursor-pointer"
          >
            [DỌN SẠCH CƠ SỞ DỮ LIỆU & RESET]
          </button>
        </div>
      </div>
    </div>
  );
}
