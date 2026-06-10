import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  FolderPlus, 
  Shuffle, 
  HelpCircle,
  Plus,
  Users,
  ShieldCheck,
  Zap,
  CheckCircle,
  ChevronRight,
  User,
  Sliders,
  AlertCircle
} from 'lucide-react';
import { TeamState, UserProfile, Task, TeamMember, Message, SharedFile } from './types';
import Sidebar from './components/Sidebar';
import KanbanBoard from './components/KanbanBoard';
import AIChatPanel from './components/AIChatPanel';
import { getSimulatedResponse } from './utils/aiSimulator';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);

  // States
  const [teamState, setTeamState] = useState<TeamState>({
    name: '',
    color: '#8B5CF6',
    colorName: 'Cosmic Violet',
    deadline: '',
    assignmentDesc: '',
    inviteCode: 'US-7429'
  });

  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    skills: [],
    stressLevel: 3,
    stressText: '여유로움'
  });

  const [members, setMembers] = useState<TeamMember[]>([
    { 
      id: 'member-1', 
      name: '홍길동', 
      role: '기획 및 인문학 자료조사', 
      contribution: 30, 
      isOnline: true, 
      workloadText: '보통', 
      avatarColor: '#10B981', 
      avatarInitials: 'GD' 
    },
    { 
      id: 'member-2', 
      name: '나(사용자)', 
      role: 'UI/UX 디자인 및 페이지 설계', 
      contribution: 42, 
      isOnline: true, 
      workloadText: '높음', 
      avatarColor: '#8B5CF6', 
      avatarInitials: 'ME' 
    },
    { 
      id: 'member-3', 
      name: '김민수', 
      role: '발표 스크립트 도출 및 실태 정리', 
      contribution: 20, 
      isOnline: false, 
      workloadText: '낮음', 
      avatarColor: '#3B82F6', 
      avatarInitials: 'MS' 
    },
    { 
      id: 'member-4', 
      name: '박준영', 
      role: '중간 피드백 장표 정리', 
      contribution: 8, 
      isOnline: true, 
      workloadText: '여유', 
      avatarColor: '#F59E0B', 
      avatarInitials: 'JY' 
    }
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 'task-1',
      title: '과제 핵심 타켓층 심층 인터뷰 자료 수집',
      category: '기획',
      assignee: '홍길동',
      deadline: '6월 12일 까지',
      progress: 0,
      priority: 'high',
      column: 'todo'
    },
    {
      id: 'task-2',
      title: '발표 스토리보드 장표 레이아웃 기획서 구성',
      category: '기획',
      assignee: '김민수',
      deadline: '6월 14일 까지',
      progress: 100,
      priority: 'medium',
      column: 'done'
    },
    {
      id: 'task-3',
      title: '핵심 기능 와이어프레임 & 프로토타입 설계',
      category: '디자인',
      assignee: '나(사용자)',
      deadline: '6월 15일 까지',
      progress: 35,
      priority: 'high',
      column: 'progress'
    }
  ]);

  const [files, setFiles] = useState<SharedFile[]>([
    { id: 'f-1', name: '자료조사_설문_분석결과.pdf', type: 'pdf', date: '6월 5일', size: '2.4 MB' },
    { id: 'f-2', name: '중간_피드백_취합본.docx', type: 'doc', date: '6월 8일', size: '1.2 MB' }
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm-1',
      sender: 'system',
      text: 'UniSync AI 팀플 전담 플래너 스레드가 가동되었습니다.',
      timestamp: '오전 10:00'
    },
    {
      id: 'm-2',
      sender: 'ai',
      badge: 'notice',
      text: '🚨 [전체 긴급] 현재 최종 과제 중간 평가 마감일(6월 15일)까지 D-3입니다. 디자인 화면 설계의 선행 과제인 와이어프레임 진척도가 35%에 머물고 있습니다. 제가 우수 캡스톤 템플릿 정보를 기반으로 컴포넌트 프리셋 시안을 도출해 드릴까요?',
      timestamp: '오전 10:24'
    }
  ]);

  // Dynamic Styles Config
  const dynamicStyle = {
    '--brand-color': teamState.color,
    '--brand-color-glow': `${teamState.color}35`,
  } as React.CSSProperties;

  // Handlers
  const handleCreateTeam = (name: string, color: string, colorName: string, deadline: string, desc: string) => {
    // Generate a beautiful 6 digit invite code
    const randCode = 'US-' + Math.floor(1000 + Math.random() * 9000);
    setTeamState({
      name,
      color,
      colorName,
      deadline: deadline || new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignmentDesc: desc || '프로젝트 상세설계 및 AI 융합 솔루션 제언',
      inviteCode: randCode
    });
    
    // Update body brand color
    document.documentElement.style.setProperty('--brand-color', color);

    setCurrentScreen(3);
  };

  const handleCompleteUserProfile = (name: string, selectedSkills: string[], level: number, stressLabel: string) => {
    setUserProfile({
      name: name || '나(사용자)',
      skills: selectedSkills,
      stressLevel: level,
      stressText: stressLabel
    });

    // Dynamically tweak member list data to match selected name
    setMembers(prev => prev.map(m => {
      if (m.id === 'member-2') {
        return {
          ...m,
          name: name || '나(사용자)',
          role: `${selectedSkills.join(', ') || 'UI/UX'} 및 설계 실무 담당`,
          avatarInitials: (name || '나').substring(0, 2).toUpperCase()
        };
      }
      return m;
    }));

    setCurrentScreen(5);
  };

  const handleSwapRoles = () => {
    // Swap roles between user (member-2) and gildong (member-1) for dynamic interactive fun!
    setMembers(prev => {
      const gIdx = prev.findIndex(m => m.id === 'member-1');
      const uIdx = prev.findIndex(m => m.id === 'member-2');
      if (gIdx === -1 || uIdx === -1) return prev;

      const updated = [...prev];
      const tempRole = updated[gIdx].role;
      updated[gIdx].role = updated[uIdx].role;
      updated[uIdx].role = tempRole;

      return updated;
    });

    // Post local feedback
    alert('AI 알고리즘이 협업 밸런스를 재산정하였습니다! 나와 홍길동님의 역할 분담이 교체되었습니다.');
  };

  const handleSendMessage = (text: string) => {
    const timeNow = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: timeNow
    };

    setMessages(prev => [...prev, userMsg]);

    // Simulated Smart Responder
    setTimeout(() => {
      const reply = getSimulatedResponse(text, teamState, userProfile);
      const aiMsg: Message = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: reply,
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1800);
  };

  const handleExecuteProposal = () => {
    // Adds interactive file layout to shared storage
    const customFigmaFile: SharedFile = {
      id: `file-ai-${Date.now()}`,
      name: `캡스톤디자인_AI_디자인_시안.figma`,
      type: 'figma',
      date: '오전 10:25',
      size: '4.8 MB'
    };
    
    const customDocFile: SharedFile = {
      id: `file-ai-2-${Date.now()}`,
      name: `우수_디자인_레퍼런스_가이드.pdf`,
      type: 'pdf',
      date: '오전 10:25',
      size: '2.1 MB'
    };

    setFiles(prev => [customFigmaFile, customDocFile, ...prev]);

    // Update Design task from progress to done directly
    setTasks(prev => prev.map(t => {
      if (t.category === '디자인' && t.column === 'progress') {
        return {
          ...t,
          progress: 100,
          column: 'done',
          title: '핵심 기능 와이어프레임 & 프로토타입 설계 (AI 협업초안 반영됨)'
        };
      }
      return t;
    }));

    // Post to chat feed
    const timeNow = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [
      ...prev,
      {
        id: `msg-system-${Date.now()}`,
        sender: 'system',
        text: 'UniSync AI가 설계 템플릿 및 관련 레퍼런스를 성공적으로 업로드했습니다.',
        timestamp: timeNow
      },
      {
        id: `msg-ai-confirm-${Date.now()}`,
        sender: 'ai',
        text: '🪄 민수님! 요청하신 디자인 리소스를 업로드하고 칸반 태스크 상태를 [완료됨]으로 마이그레이션했습니다. 사이드바 파일목록에서 자료를 받아 피그마에 즉시 붙여넣어 편집해 보실 수 있습니다. 길동님의 문장 피드백 요약을 이어서 조력해 드릴까요?',
        timestamp: timeNow
      }
    ]);
  };

  const handleAddTask = (t: Task) => {
    setTasks(prev => [...prev, t]);
  };

  const handleUpdateTaskColumn = (id: string, col: Task['column']) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        return {
          ...t,
          column: col,
          progress: col === 'done' ? 100 : col === 'progress' ? 40 : 0
        };
      }
      return t;
    }));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div style={dynamicStyle} className="h-screen w-full select-none overflow-hidden relative font-sans text-zinc-300">
      
      {/* Decorative Grid or Cosmic Lights behind everything */}
      <div className="absolute inset-0 bg-[#09090C] bg-[radial-gradient(#1A1A24_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-35" />

      {/* RENDER SCREENS */}
      <AnimatePresence mode="wait">
        
        {/* Screen 1: Landing Page */}
        {currentScreen === 1 && (
          <motion.div 
            key="screen-1"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="h-full w-full flex flex-col justify-center items-center text-center px-4"
          >
            <div className="mb-10 text-center relative max-w-xl">
              <div 
                className="w-24 h-24 rounded-[32px] mx-auto mb-8 flex items-center justify-center relative custom-glow animate-bounce"
                style={{ 
                  backgroundColor: '#8B5CF6',
                  boxShadow: '0 0 35px rgba(139,92,246,0.6)' 
                }}
              >
                <span className="font-display font-extrabold text-4xl text-white">U</span>
                {/* Micro orbit particle */}
                <div className="absolute -inset-1.5 border border-purple-500/30 rounded-[38px] animate-spin p-2" />
              </div>

              <span className="font-mono text-xs text-purple-400 uppercase tracking-widest font-extrabold px-3 py-1 bg-purple-500/15 border border-purple-500/20 rounded-full">
                University Smart Collaboration Hub
              </span>

              <h1 className="font-display text-5xl font-black text-zinc-100 tracking-tight mt-6 mb-5">
                UniSync AI
              </h1>
              
              <p className="text-zinc-400 font-display text-lg font-medium tracking-tight">
                "우리 팀엔 능동적이고 똑똑한 <span className="text-purple-400 font-bold underline decoration-purple-500/50 decoration-wavy">AI 팀원</span>이 있어"
              </p>
            </div>

            <div className="flex gap-4.5 z-10">
              <button 
                onClick={() => setCurrentScreen(2)}
                className="bg-purple-600 hover:bg-purple-500 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] active:scale-95 text-white text-sm font-black tracking-tight px-9 py-4.5 rounded-2xl transition-all cursor-pointer flex items-center gap-2"
              >
                <span>팀 프로젝트 만들기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button 
                onClick={() => {
                  const inputVal = prompt('6자리 팀 초대코드를 입력하세요:');
                  if (inputVal) {
                    setTeamState(prev => ({ ...prev, inviteCode: inputVal.toUpperCase(), name: '경영마케팅 B조 과제방' }));
                    setCurrentScreen(4);
                  }
                }}
                className="bg-[#14141A] hover:bg-zinc-800 text-zinc-300 text-sm font-semibold border border-[#272733] px-9 py-4.5 rounded-2xl transition-all active:scale-95 cursor-pointer"
              >
                팀 참여하기 (초대코드)
              </button>
            </div>

            <p className="text-[11px] text-zinc-600 font-mono mt-14">
              Designed with precision for university team collaboration. v2.1.0 Offline Preview
            </p>
          </motion.div>
        )}

        {/* Screen 2: Create Team Profile */}
        {currentScreen === 2 && (
          <motion.div 
            key="screen-2"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="h-full w-full flex items-center justify-center p-4"
          >
            <div className="w-full max-w-md bg-[#111115] border border-[#23232C] p-8 md:p-10 rounded-[32px] shadow-2xl flex flex-col gap-6.5">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-zinc-100 tracking-tight leading-tighter">팀 프로젝트 환경 구축</h2>
                <p className="text-xs text-zinc-500 mt-1 font-medium">프로젝트의 핵심 목표와 AI 융합 아이덴티티를 설정합니다.</p>
              </div>

              <div className="flex flex-col gap-5">
                {/* Team Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">프로젝트/팀 이름</label>
                  <input 
                    id="teamNameInput"
                    defaultValue="캡스톤 디자인 A팀"
                    placeholder="예: 캡스톤 융합종합 B조"
                    className="bg-[#08080A] border border-[#1E1E24] px-4 py-3 rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-purple-500 transition-all font-medium"
                    type="text"
                  />
                </div>

                {/* Team Color presets */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">대표 협업 컬러 (AI 테마에 동시 반영)</label>
                  <div className="flex justify-between p-1.5 bg-[#08080A] rounded-xl border border-[#1E1E24]">
                    {[
                      { name: 'Cosmic Violet', hex: '#8B5CF6' },
                      { name: 'Hot Pink', hex: '#EC4899' },
                      { name: 'Tech Blue', hex: '#3B82F6' },
                      { name: 'Hyper Mint', hex: '#10B981' },
                      { name: 'Sunset Amber', hex: '#F59E0B' },
                      { name: 'Crimson Red', hex: '#EF4444' }
                    ].map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => setTeamState(prev => ({ ...prev, color: c.hex, colorName: c.name }))}
                        className={`w-8 h-8 rounded-full cursor-pointer relative transition-all duration-300 hover:scale-110`}
                        style={{ 
                          backgroundColor: c.hex,
                          boxShadow: teamState.color === c.hex ? `0 0 15px ${c.hex}95` : 'none',
                          border: teamState.color === c.hex ? '3px solid white' : 'none'
                        }}
                        title={c.name}
                      >
                        {teamState.color === c.hex && (
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white">✓</div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Deadline */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">제출 마감예정일</label>
                  <input 
                    id="deadlineInput"
                    type="date"
                    defaultValue="2026-06-15"
                    className="bg-[#08080A] border border-[#1E1E24] px-4 py-3 rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-purple-500 transition-all font-mono font-bold"
                  />
                </div>

                {/* Assignment brief description */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">과제 핵심 주제 설명</label>
                  <input 
                    id="descInput"
                    placeholder="예시: 중간 장표 작성 및 Figma 실생활 프로토타입 설계"
                    defaultValue="중간 평가 대비 설계 및 피그마 실증 프로토타입 제작"
                    className="bg-[#08080A] border border-[#1E1E24] px-4 py-3 rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-purple-500 transition-all font-medium"
                    type="text"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3.5 mt-2">
                <button 
                  onClick={() => setCurrentScreen(1)}
                  className="flex-1 bg-transparent hover:bg-zinc-800 text-zinc-400 text-xs font-bold py-3.5 rounded-xl transition-all cursor-pointer border border-[#1E1E24]"
                >
                  이전으로
                </button>
                <button 
                  onClick={() => {
                    const elName = document.getElementById('teamNameInput') as HTMLInputElement;
                    const elDate = document.getElementById('deadlineInput') as HTMLInputElement;
                    const elDesc = document.getElementById('descInput') as HTMLInputElement;
                    handleCreateTeam(
                      elName?.value || '캡스톤 과제 A팀',
                      teamState.color,
                      teamState.colorName,
                      elDate?.value || '2026-06-15',
                      elDesc?.value || '중간 평가 구체적 와이어프레임 설계'
                    );
                  }}
                  className="flex-[2] text-xs font-black py-3.5 rounded-xl text-white transition-all cursor-pointer hover:opacity-90 active:scale-95 text-center flex items-center justify-center gap-2 shadow-sm"
                  style={{ backgroundColor: teamState.color }}
                >
                  <span>팀 프로젝트 생성</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Screen 3: AI Onboarding and Character Introduction */}
        {currentScreen === 3 && (
          <motion.div 
            key="screen-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full flex flex-col justify-center items-center px-4 relative"
          >
            {/* Ambient colorful glow reflecting the team theme choice */}
            <div 
              className="absolute w-72 h-72 rounded-full filter blur-[100px] opacity-25 pointer-events-none transition-all duration-1000"
              style={{ backgroundColor: teamState.color }}
            />

            <div className="z-10 text-center flex flex-col items-center max-w-lg">
              {/* Elegant mascot loop */}
              <div 
                className="w-28 h-28 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-4xl mb-8 shadow-xl custom-glow relative group"
                style={{ 
                  '--brand-color': teamState.color,
                  '--brand-color-glow': `${teamState.color}35`,
                  boxShadow: `0 0 45px ${teamState.color}35`
                } as React.CSSProperties}
              >
                <span className="sparkle-pulse text-4xl select-none" style={{ '--brand-color': teamState.color } as React.CSSProperties}>✨</span>
                {/* Concentric waves */}
                <div className="absolute inset-0 bg-transparent rounded-full border border-dashed border-white/10 animate-spin p-2" />
                <div className="absolute inset-2 bg-transparent rounded-full border border-white/5 animate-pulse" />
              </div>

              <div className="bg-[#121217] border border-[#23232C] p-8 rounded-3xl relative flex flex-col gap-6 shadow-2xl">
                {/* Little speech bubble marker */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#121217] border-l border-t border-[#23232C] rotate-45" />

                <h3 className="text-sm font-bold text-zinc-400 font-mono tracking-wider">AI AGENT ONBOARDING</h3>
                
                <p className="text-base font-semibold leading-relaxed text-zinc-100">
                  "안녕하세요! 저는 <strong style={{ color: teamState.color }}>{teamState.name || '캡스톤 A팀'}</strong> 전임 AI입니다.<br />
                  과제목표와 마감 스펙트럼 분석이 진행되었습니다.<br />
                  지금 바로 <span className="underline decoration-wavy decoration-purple-400">최적의 역할 배분</span>을 조율할까요?"
                </p>

                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => setCurrentScreen(4)}
                    className="w-full py-4 rounded-xl text-white font-black text-sm transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                    style={{ backgroundColor: teamState.color }}
                  >
                    <span>내 정보 입력하고 배분하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-zinc-500 font-mono">
                    팀원 간 선호 강점 및 스트레스 지수를 기반으로 AI가 롤분배 최적해를 연산합니다.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Screen 4: Member details and Busy metrics */}
        {currentScreen === 4 && (
          <motion.div 
            key="screen-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="h-full w-full flex items-center justify-center p-4"
          >
            <div className="w-full max-w-xl bg-[#111116] border border-[#23232C] p-8 md:p-10 rounded-[32px] shadow-2xl flex flex-col gap-7">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-zinc-100 tracking-tight flex items-center gap-2">
                  <User className="w-5 h-5" style={{ color: teamState.color }} />
                  <span>나의 역량 & 리소스 현황 입력</span>
                </h2>
                <p className="text-xs text-zinc-500 mt-1">AI 롤 플래너가 작업 중복과 과적을 미연에 방지하기 위한 기초 진단 정보입니다.</p>
              </div>

              <div className="flex flex-col gap-6">
                {/* Core User Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">성명 (혹은 닉네임)</label>
                  <input 
                    id="memberInputName"
                    type="text"
                    placeholder="예: 김민수"
                    defaultValue="김민수"
                    className="bg-[#08080A] border border-[#1E1E24] px-4 py-3 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-purple-500 font-medium"
                  />
                </div>

                {/* Multiselect Tags for Skills */}
                <div className="flex flex-col gap-2.5">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">자신 있는 전공 분야 (복수 선택)</label>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {[
                      '학술 리서치',
                      '개념 기획',
                      '피그마 디자인',
                      '발표 및 스피치',
                      '대본 정리',
                      '통계 데이터 정형'
                    ].map((skill) => {
                      const isSelected = userProfile.skills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => {
                            setUserProfile(prev => {
                              const alreadyAdded = prev.skills.includes(skill);
                              return {
                                ...prev,
                                skills: alreadyAdded 
                                  ? prev.skills.filter(s => s !== skill)
                                  : [...prev.skills, skill]
                              };
                            });
                          }}
                          className={`px-4 py-2 text-xs rounded-full border cursor-pointer font-bold transition-all duration-300 active:scale-95 ${
                            isSelected 
                              ? 'text-white border-transparent' 
                              : 'bg-transparent text-zinc-400 border-[#202028] hover:border-zinc-700'
                          }`}
                          style={isSelected ? { backgroundColor: teamState.color } : undefined}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Slider bar with feedback */}
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">현재 주간 타 과목 로드 (스트레스 수치)</label>
                    <span 
                      className="text-xs font-mono font-bold px-3 py-1 bg-[#1A1A22] rounded-lg border border-[#25252F] text-zinc-200"
                    >
                      상태: <strong className="text-white">{userProfile.stressText}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-4 pt-1">
                    <span className="text-[10px] text-zinc-600 font-bold">쾌적/여유</span>
                    <input 
                      type="range" 
                      min="1" 
                      max="10" 
                      defaultValue={userProfile.stressLevel}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        let label = '여유로움';
                        if (val > 8) label = '임계 과부화 🤯';
                        else if (val > 6) label = '바쁘고 촉박함 ⚡';
                        else if (val > 3) label = '적정 로드 ⚖️';
                        
                        setUserProfile(prev => ({
                          ...prev,
                          stressLevel: val,
                          stressText: label
                        }));
                      }}
                      className="flex-1 accent-purple-500"
                      style={{ accentColor: teamState.color }}
                    />
                    <span className="text-[10px] text-zinc-600 font-bold">시험 급박</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-[#1C1C24]">
                <button 
                  onClick={() => setCurrentScreen(3)}
                  className="bg-transparent hover:bg-zinc-800 text-zinc-400 font-semibold px-6 py-4 rounded-xl text-xs border border-[#1E1E24] cursor-pointer"
                >
                  이전으로
                </button>
                <button 
                  onClick={() => {
                    const elName = document.getElementById('memberInputName') as HTMLInputElement;
                    const finalName = elName?.value || '김민수';
                    const finalSkills = userProfile.skills.length > 0 ? userProfile.skills : ['피그마 디자인', '개념 기획'];
                    
                    handleCompleteUserProfile(finalName, finalSkills, userProfile.stressLevel, userProfile.stressText);
                  }}
                  className="flex-1 font-black text-sm rounded-xl text-white transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  style={{ backgroundColor: teamState.color }}
                >
                  <span>강밀도 분석 및 생성 </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Screen 5: AI calculated role separation results */}
        {currentScreen === 5 && (
          <motion.div 
            key="screen-5"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="h-full w-full flex flex-col justify-center items-center px-4 max-w-4xl mx-auto"
          >
            {/* AI Advisor speech balloon */}
            <div className="flex items-center gap-4.5 mb-8 text-left bg-[#121217] border border-[#23232E] p-5 rounded-2xl relative w-full">
              <div 
                className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-xl shrink-0 border relative"
                style={{ borderColor: teamState.color }}
              >
                <span>✨</span>
                <div className="absolute inset-0 bg-purple-500/10 rounded-full animate-ping" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-zinc-500 font-mono tracking-widest uppercase">UniSync AI 분석 솔루션</span>
                <p className="text-sm font-semibold text-zinc-200 leading-snug mt-1">
                  "팀원별 강점 태그와 스트레스 지수를 정밀 연산하고 학과 DB 기준 이상적 기여도 밸런스를 매칭했습니다. 혹시 맘에 안 들거나 우선 조율할 부분이 있다면 언제든 '역할 상호교체' 셔플을 눌러보세요!"
                </p>
              </div>
            </div>

            {/* Recommendation list grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5.5 w-full mb-8">
              {members.filter(m => m.id !== 'member-4').map((member) => (
                <div 
                  key={member.id}
                  className="bg-[#121216] border border-[#202028] p-5 rounded-2xl relative flex flex-col gap-3.5 hover:border-zinc-700 transition-all shadow-md group overflow-hidden"
                >
                  {/* Small tag badge inside cards */}
                  <div className="flex items-center justify-between">
                    <span 
                      className="text-[9px] font-bold uppercase font-mono px-2 py-0.5 rounded"
                      style={{ backgroundColor: `${member.avatarColor}1A`, color: member.avatarColor }}
                    >
                      {member.id === 'member-2' ? '나(성향 맞춤)' : '팀 동료'}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">기여: {member.contribution}%</span>
                  </div>

                  <div>
                    <h4 className="text-zinc-100 font-display font-bold text-base">{member.name}</h4>
                    <p className="text-xs text-zinc-400 mt-1 font-medium min-h-[32px]">{member.role}</p>
                  </div>

                  {/* Meter graph list */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#1C1C23] mt-2 text-[10px] font-mono shrink-0">
                    <span className="text-zinc-500">배정 작업 로드:</span>
                    <span 
                      className="font-bold uppercase px-2 py-0.5 rounded text-[9px]"
                      style={{ 
                        backgroundColor: member.workloadText === '높음' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                        color: member.workloadText === '높음' ? '#EF4444' : '#10B981'
                      }}
                    >
                      {member.workloadText}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Sub-actions container */}
            <div className="flex flex-col gap-4.5 w-full items-center">
              <div className="flex gap-4">
                <button 
                  onClick={handleSwapRoles}
                  className="bg-[#15151C] hover:bg-zinc-800 text-zinc-300 text-xs font-bold border border-[#252530] px-6 py-3.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 active:scale-95"
                >
                  <Shuffle className="w-3.5 h-3.5 text-zinc-400" />
                  <span>AI 분할 업무 상호 교체 (나 ⇄ 홍길동)</span>
                </button>
              </div>

              <button 
                onClick={() => {
                  // Final setup, post a nice system greeting
                  const timeNow = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
                  setMessages(prev => [
                    ...prev,
                    {
                      id: `system-start-${Date.now()}`,
                      sender: 'system',
                      text: `"${teamState.name || '캡스톤 디자인 A팀'}" 채널의 온보딩 절차가 완료되었습니다.`,
                      timestamp: timeNow
                    }
                  ]);
                  setCurrentScreen(6);
                }}
                className="w-full py-4.5 rounded-2xl text-white font-black text-sm tracking-wide transition-all active:scale-95 cursor-pointer text-center shadow-lg hover:opacity-90 flex items-center justify-center gap-2"
                style={{ backgroundColor: teamState.color }}
              >
                <span>이 설계대로 확정하고 협업 시작하기</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Screen 6: Main Workspace Dashboard Dashboard */}
        {currentScreen === 6 && (
          <motion.div 
            key="screen-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full flex flex-col items-stretch overflow-hidden bg-[#0A0A0C]"
          >
            {/* Universal Top Nav Header bar */}
            <header className="h-14 bg-[#0F0F13] border-b border-[#222228] px-5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-4">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-display font-extrabold text-sm select-none"
                  style={{ backgroundColor: teamState.color }}
                >
                  U
                </div>
                <div className="h-4 w-[1px] bg-[#2E2E38]" />
                <h1 className="font-display font-semibold text-zinc-100 text-sm">
                  {teamState.name || '캡스톤 디자인 A팀'} <span className="text-zinc-500 font-mono text-xs font-normal">/ Workspace</span>
                </h1>
              </div>

              <div className="flex items-center gap-3">
                {/* Active user indicators */}
                <div className="flex -space-x-2 mr-2">
                  {members.map((m) => (
                    <div 
                      key={m.id}
                      className="w-7 h-7 rounded-full border-2 border-[#0F0F13] text-[9px] font-bold text-white flex items-center justify-center relative cursor-help"
                      style={{ backgroundColor: m.avatarColor }}
                      title={`${m.name} (${m.isOnline ? '접속 중' : '미접속'})`}
                    >
                      {m.avatarInitials}
                      {m.isOnline && (
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#0F0F13]" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="bg-[#1C1C24] border border-[#272733] py-1.5 px-3 rounded-xl text-[10px] text-zinc-400 font-mono">
                  서버 동기화 가동 중 (Offline Simulator)
                </div>
              </div>
            </header>

            {/* Split Main pane panels */}
            <div className="flex-1 flex overflow-hidden">
              
              {/* Left Sidebar */}
              <Sidebar 
                teamState={teamState}
                members={members}
                files={files}
                onAddFile={(newFile) => setFiles(prev => [newFile, ...prev])}
                onRemoveFile={(id) => setFiles(prev => prev.filter(f => f.id !== id))}
                onMemberClick={(m) => {
                  alert(`${m.name}님은 현재 지정 롤 [${m.role}] 업무를 열심히 가동 중입니다. (기여도: ${m.contribution}%)`);
                }}
              />

              {/* Center Canvas Kanban Board */}
              <KanbanBoard 
                tasks={tasks}
                members={members}
                teamState={teamState}
                userName={userProfile.name}
                onAddTask={handleAddTask}
                onUpdateTaskColumn={handleUpdateTaskColumn}
                onDeleteTask={handleDeleteTask}
              />

              {/* Right Sidebar Assistant Panel */}
              <AIChatPanel 
                messages={messages}
                onSendMessage={handleSendMessage}
                onExecuteProposal={handleExecuteProposal}
                teamState={teamState}
                userProfile={userProfile}
              />

            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
