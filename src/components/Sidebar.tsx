import React, { useState } from 'react';
import { 
  Users, 
  FileText, 
  Plus, 
  TrendingUp, 
  Paperclip, 
  FileDown, 
  FileLock, 
  Sparkles,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { TeamState, TeamMember, SharedFile } from '../types';

interface SidebarProps {
  teamState: TeamState;
  members: TeamMember[];
  files: SharedFile[];
  onAddFile: (file: SharedFile) => void;
  onRemoveFile: (id: string) => void;
  onMemberClick?: (member: TeamMember) => void;
}

export default function Sidebar({
  teamState,
  members,
  files,
  onAddFile,
  onRemoveFile,
  onMemberClick
}: SidebarProps) {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFileType, setNewFileType] = useState<'pdf' | 'doc' | 'figma' | 'image'>('pdf');

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim()) return;

    const extension = newFileType === 'pdf' ? '.pdf' : 
                      newFileType === 'doc' ? '.docx' : 
                      newFileType === 'figma' ? '.figma' : '.png';
    const completedName = newFileName.endsWith(extension) ? newFileName : `${newFileName}${extension}`;

    const newFile: SharedFile = {
      id: `file-${Date.now()}`,
      name: completedName,
      type: newFileType,
      date: new Date().toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' }),
      size: `${(Math.random() * 4 + 1).toFixed(1)} MB`
    };

    onAddFile(newFile);
    setNewFileName('');
    setShowUploadModal(false);
  };

  const getFileIcon = (type: SharedFile['type']) => {
    switch (type) {
      case 'pdf':
        return <span className="bg-red-500/10 text-red-400 font-bold px-1.5 py-0.5 rounded text-[9px] tracking-wide border border-red-500/15">PDF</span>;
      case 'doc':
        return <span className="bg-blue-500/10 text-blue-400 font-bold px-1.5 py-0.5 rounded text-[9px] tracking-wide border border-blue-500/15">DOC</span>;
      case 'figma':
        return <span className="bg-pink-500/10 text-pink-400 font-bold px-1.5 py-0.5 rounded text-[9px] tracking-wide border border-pink-500/15">FIG</span>;
      case 'image':
        return <span className="bg-emerald-500/10 text-emerald-400 font-bold px-1.5 py-0.5 rounded text-[9px] tracking-wide border border-emerald-500/15 font-mono">IMG</span>;
    }
  };

  return (
    <aside className="w-68 border-r border-[#242429] p-5 flex flex-col gap-6 bg-[#0E0E11] text-zinc-300 relative select-none shrink-0 h-full overflow-y-auto">
      {/* Team Header */}
      <div className="flex items-center gap-3 border-b border-[#1F1F24] pb-5">
        <div 
          className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white shadow-md relative group overflow-hidden"
          style={{ 
            backgroundColor: teamState.color,
            boxShadow: `0 0 20px ${teamState.color}35`
          }}
        >
          <span className="font-display text-lg tracking-wider transform group-hover:scale-110 transition-transform">
            {teamState.name ? teamState.name.substring(0, 1).toUpperCase() : 'U'}
          </span>
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display font-semibold text-zinc-100 text-sm truncate">{teamState.name || 'UniSync AI'}</h3>
          <p className="text-[11px] text-zinc-500 font-mono tracking-wider">CODE: {teamState.inviteCode}</p>
        </div>
      </div>

      {/* Team Members List */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-zinc-500" />
            <h4 className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest font-mono">Members ({members.length})</h4>
          </div>
          <span 
            className="text-[9px] font-mono px-1.5 py-0.5 bg-[#202025] rounded font-semibold"
            style={{ color: teamState.color }}
          >
            기여도
          </span>
        </div>

        <div className="space-y-2.5">
          {members.map((member) => (
            <div 
              key={member.id}
              onClick={() => onMemberClick?.(member)}
              className="p-2.5 rounded-xl hover:bg-[#18181D]/80 border border-transparent hover:border-[#222227] transition-all cursor-pointer flex flex-col gap-2 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <div 
                      className="w-8 h-8 rounded-full border border-zinc-700/50 flex items-center justify-center text-xs font-semibold text-zinc-200"
                      style={{ 
                        backgroundColor: member.avatarColor ? `${member.avatarColor}1A` : 'rgba(255,255,255,0.05)',
                        borderColor: member.avatarColor ? member.avatarColor : '#52525b',
                        color: member.avatarColor
                      }}
                    >
                      {member.avatarInitials}
                    </div>
                    {member.isOnline && (
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#0E0E11]" />
                    )}
                  </div>
                  <div>
                    <p className="text-zinc-200 text-xs font-semibold group-hover:text-white transition-colors">
                      {member.name}
                    </p>
                    <p className="text-[10px] text-zinc-500 max-w-[110px] truncate">{member.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-semibold" style={{ color: member.isOnline ? '#e4e4e7' : '#71717a' }}>
                    {member.contribution}%
                  </span>
                </div>
              </div>

              {/* Progress bar representing contribution */}
              <div className="w-full bg-[#18181D] h-1.5 rounded-full overflow-hidden border border-[#222227]">
                <div 
                  className="h-full rounded-full transition-all duration-1000"
                  style={{ 
                    width: `${member.contribution}%`,
                    backgroundColor: member.avatarColor 
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Progress Gauge */}
      <div className="bg-[#141419]/60 border border-[#222227] p-4 rounded-2xl flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs font-semibold">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-zinc-300 font-display">팀플 전체 진행률</span>
          </div>
          <span className="font-mono font-bold" style={{ color: teamState.color }}>65%</span>
        </div>

        {/* Progress bar visual ring or linear fill */}
        <div className="w-full bg-[#1A1A22] h-2.5 rounded-full overflow-hidden border border-[#272733] p-[1.5px]">
          <div 
            className="h-full rounded-full transition-all duration-1000 shadow-[0_0_12px_rgba(139,92,246,0.3)]"
            style={{ 
              width: '65%', 
              backgroundColor: teamState.color,
              boxShadow: `0 0 10px ${teamState.color}44`
            }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
          <span>IA 설계 완료</span>
          <span>디자인 시작대기</span>
        </div>
      </div>

      {/* Document/File Vault */}
      <div className="flex flex-col gap-3 mt-auto border-t border-[#1F1F24] pt-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Paperclip className="w-3.5 h-3.5 text-zinc-500" />
            <h4 className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest font-mono">Shared Files</h4>
          </div>
          <button 
            onClick={() => setShowUploadModal(true)}
            className="p-1 rounded-lg hover:bg-[#1E1E24] text-zinc-400 hover:text-white transition-all border border-[#222227] active:scale-95 cursor-pointer"
            style={{ '--brand-color': teamState.color } as React.CSSProperties}
          >
            <Plus className="w-3 h-3 text-medium" />
          </button>
        </div>

        {files.length === 0 ? (
          <div className="text-center py-6 text-[11px] text-zinc-600 border border-dashed border-[#222227] rounded-xl flex flex-col items-center gap-1.5">
             <FileLock className="w-5 h-5 opacity-40" />
             자료가 아직 없습니다
          </div>
        ) : (
          <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
            {files.map((file) => (
              <div 
                key={file.id} 
                className="p-2 rounded-xl bg-[#131317]/80 hover:bg-[#1A1A20] border border-[#202025] hover:border-[#2B2B33] flex items-center justify-between text-xs transition-all group"
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  {getFileIcon(file.type)}
                  <div className="min-w-0">
                    <p className="text-zinc-200 group-hover:text-white truncate pr-1 text-[11px] font-medium" title={file.name}>
                      {file.name}
                    </p>
                    <p className="text-[9px] text-zinc-500 font-mono">{file.size} · {file.date}</p>
                  </div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button 
                    onClick={() => {
                      alert(`"${file.name}" 파일을 다운로드합니다. (프로토타입 기능)`);
                    }}
                    className="p-1 rounded text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 cursor-pointer"
                    title="다운로드"
                  >
                    <FileDown className="w-3 h-3" />
                  </button>
                  <button 
                    onClick={() => onRemoveFile(file.id)}
                    className="p-1 rounded text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    title="삭제"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* File Upload Modal Overlay */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm bg-[#16161A] border border-[#25252F] p-5 rounded-2xl flex flex-col gap-4 shadow-xl custom-glow animate-fadeIn" style={{ '--brand-color-glow': teamState.color + '40' } as React.CSSProperties}>
            <div className="flex items-center gap-2 pb-2 border-b border-[#25252F]">
              <Sparkles className="w-4 h-4 text-purple-400" style={{ color: teamState.color }} />
              <h3 className="font-display font-bold text-zinc-100 text-sm">팀 공유 레퍼런스 업로드</h3>
            </div>
            
            <form onSubmit={handleUpload} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-zinc-500 uppercase font-mono">가상 파일 이름</label>
                <input 
                  type="text" 
                  autoFocus
                  placeholder="예: 과제_주제_리서치"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  className="bg-[#0C0C0E] border border-[#25252F] px-3.5 py-2.5 rounded-xl text-xs text-zinc-100 focus:outline-none focus:border-purple-400 transition-all font-medium"
                  style={{ '--brand-color': teamState.color } as React.CSSProperties}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-zinc-500 uppercase font-mono">문서 분류</label>
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  {(['pdf', 'doc', 'figma', 'image'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewFileType(t)}
                      className={`py-2 rounded-xl border font-bold capitalize transition-all cursor-pointer ${
                        newFileType === t
                          ? 'bg-[#1E1E2A] text-white border-zinc-500' 
                          : 'bg-[#0E0E12] text-zinc-500 border-[#222227] hover:bg-[#15151A]'
                      }`}
                      style={newFileType === t ? { borderColor: teamState.color, color: teamState.color } : undefined}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 justify-end mt-2 pt-3 border-t border-[#25252F]">
                <button 
                  type="button"
                  onClick={() => {
                    setShowUploadModal(false);
                    setNewFileName('');
                  }}
                  className="bg-transparent hover:bg-zinc-800 text-zinc-400 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  취소
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer hover:opacity-90"
                  style={{ backgroundColor: teamState.color }}
                >
                  등록하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </aside>
  );
}
