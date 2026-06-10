import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Bot, 
  Users, 
  User, 
  Layers, 
  CheckCircle2, 
  Flame, 
  ChevronRight,
  RefreshCw,
  Clock
} from 'lucide-react';
import { Message, TeamState, UserProfile } from '../types';

interface AIChatPanelProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  onExecuteProposal: () => void;
  teamState: TeamState;
  userProfile: UserProfile;
}

export default function AIChatPanel({
  messages,
  onSendMessage,
  onExecuteProposal,
  teamState,
  userProfile
}: AIChatPanelProps) {
  const [activeTab, setActiveTab] = useState<'announcement' | 'personal'>('personal');
  const [inputText, setInputText] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [proposalExecuted, setProposalExecuted] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom on updates
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiThinking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    onSendMessage(inputText);
    setInputText('');

    // Trigger local smart response simulator
    setIsAiThinking(true);
    setTimeout(() => {
      setIsAiThinking(false);
    }, 1800);
  };

  const handleProposalClick = () => {
    setProposalExecuted(true);
    onExecuteProposal();
  };

  const filteredMessages = messages.filter(m => {
    if (activeTab === 'announcement') {
      return m.sender === 'system' || (m.sender === 'ai' && m.badge === 'notice');
    } else {
      return m.sender !== 'system' && m.badge !== 'notice';
    }
  });

  return (
    <aside className="w-80 border-l border-[#242429] flex flex-col bg-[#0F0F12] shrink-0 h-full relative overflow-hidden select-none">
      {/* AI Header */}
      <div className="p-4 border-b border-[#1F1F24] flex items-center justify-between bg-[#111116] shrink-0">
        <div className="flex items-center gap-2.5">
          <div 
            className="w-7 h-7 bg-purple-600 rounded-xl flex items-center justify-center text-white shadow-sm custom-glow animate-pulse shrink-0"
            style={{ 
              backgroundColor: teamState.color,
              boxShadow: `0 0 15px ${teamState.color}40`
            }}
          >
            <Sparkles className="w-4 h-4 text-white hover:scale-110 transition-transform" />
          </div>
          <div>
            <span className="font-display font-bold text-xs text-zinc-100">UniSync AI 어시스턴트</span>
            <p className="text-[9px] text-zinc-500 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animation-pulse" />
              <span>실시간 분석 중 (Active)</span>
            </p>
          </div>
        </div>

        {/* Small D-day alarm for visual tension */}
        <span className="text-[10px] bg-red-500/10 text-red-400 font-bold border border-red-500/15 py-1 px-2.5 rounded-lg font-mono">
          마감 D-3
        </span>
      </div>

      {/* Target Channel Tab Selector */}
      <div className="p-2 border-b border-[#1D1D22] bg-[#0E0E12]/80 shrink-0">
        <div className="flex bg-[#16161D] rounded-xl p-1 border border-[#23232C]">
          <button 
            onClick={() => setActiveTab('announcement')}
            className={`flex-1 text-[11px] font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'announcement'
                ? 'bg-[#22222E]/90 text-white font-bold shadow-sm' 
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
            style={activeTab === 'announcement' ? { color: teamState.color } : undefined}
          >
            <Users className="w-3.5 h-3.5" />
            <span>팀 전체 공지</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('personal')}
            className={`flex-1 text-[11px] font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'personal'
                ? 'bg-[#22222E]/90 text-white font-bold shadow-sm' 
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
            style={activeTab === 'personal' ? { color: teamState.color } : undefined}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI 개별 멘토</span>
          </button>
        </div>
      </div>

      {/* Main Chat Flow area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Dynamic proactive proposal popup banner inside AI Mentor feed */}
        {activeTab === 'personal' && !proposalExecuted && (
          <div className="relative overflow-hidden bg-gradient-to-br from-[#1B122F]/50 to-[#0F0A1A]/30 border border-purple-500/20 p-4 rounded-2xl rounded-tl-none pr-3 animate-fadeIn flex flex-col gap-3 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center text-xs shrink-0 mt-0.5">🚨</span>
              <div>
                <span className="text-xs font-bold text-purple-300">중간 상황 분석 리포트</span>
                <p className="text-[11px] leading-relaxed text-zinc-300 mt-1 font-medium">
                  "{userProfile.name || '민수'}님, 마감까지 3일밖에 안 남았는데 디자인 파트가 아직 시작 전이에요. {userProfile.stressLevel > 6 ? '지금 많이 바쁘신 상황 같으니, ' : ''}제가 지난 프로젝트 정보와 템플릿을 기반으로 Figma 피그마 기획 템플릿과 스타일가이드 초안을 즉시 잡아드릴까요?"
                </p>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button 
                onClick={() => setProposalExecuted(true)}
                className="text-[10px] text-zinc-400 hover:text-zinc-200 bg-zinc-800/40 hover:bg-zinc-800 border border-zinc-700/50 px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer"
              >
                닫기
              </button>
              <button 
                onClick={handleProposalClick}
                className="text-[10px] text-white bg-purple-600 hover:bg-purple-500 px-3.5 py-1.5 rounded-lg font-black transition-all cursor-pointer shadow-[0_0_10px_rgba(139,92,246,0.3)]"
                style={{ backgroundColor: teamState.color }}
              >
                초안 즉시 생성 요청 🪄
              </button>
            </div>
          </div>
        )}

        {/* Message bubble flow */}
        {filteredMessages.map((msg) => {
          const isAi = msg.sender === 'ai';
          const isSystem = msg.sender === 'system';

          if (isSystem) {
            return (
              <div key={msg.id} className="text-center py-2 animate-fadeIn shrink-0">
                <span className="bg-[#1A1A22] text-[9px] font-bold font-mono text-zinc-500 uppercase px-2.5 py-1 rounded-full border border-[#23232C]">
                  {msg.text}
                </span>
              </div>
            );
          }

          return (
            <div 
              key={msg.id} 
              className={`flex flex-col gap-1.5 max-w-[85%] animate-fadeIn ${
                isAi ? 'self-start mt-0.5' : 'self-end ml-auto'
              }`}
            >
              {/* Message Bubble container */}
              <div 
                className={`p-3.5 rounded-2xl text-xs leading-relaxed font-medium ${
                  isAi 
                    ? 'bg-[#18181F] border border-[#24242D] text-zinc-300 rounded-tl-sm' 
                    : 'text-white rounded-tr-sm shadow-md'
                }`}
                style={isAi ? undefined : { backgroundColor: teamState.color }}
              >
                {isAi && (
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span 
                      className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded font-mono" 
                      style={{ backgroundColor: `${teamState.color}15`, color: teamState.color }}
                    >
                      AI Assist
                    </span>
                  </div>
                )}
                {msg.text}
              </div>
              
              {/* Timestamp label */}
              <span className={`text-[9px] text-zinc-600 font-mono px-1.5 ${isAi ? 'self-start' : 'self-end'}`}>
                {msg.timestamp}
              </span>
            </div>
          );
        })}

        {/* Typing loader thinking state indicator */}
        {isAiThinking && (
          <div className="flex flex-col gap-1.5 max-w-[80%] self-start animate-fadeIn">
            <div className="bg-[#18181F] border border-[#24242D] p-3.5 rounded-2xl rounded-tl-sm flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '250ms' }} />
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '500ms' }} />
            </div>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Input Message panel */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-[#1F1F24] bg-[#111115] shrink-0">
        <div className="relative flex items-center">
          <input 
            type="text" 
            placeholder={activeTab === 'announcement' ? "전체 공지사항은 AI가 자동 작성합니다..." : "AI에게 질문하거나 명령하세요..."}
            disabled={activeTab === 'announcement'}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full bg-[#09090C] border border-[#23232C] rounded-xl py-3 pl-4 pr-11 text-xs text-zinc-200 focus:outline-none focus:border-purple-400 placeholder:text-zinc-600 transition-all disabled:opacity-50"
            style={{ '--brand-color': teamState.color } as React.CSSProperties}
          />
          <button 
            type="submit" 
            disabled={activeTab === 'announcement' || !inputText.trim()}
            className="absolute right-2 p-1.5 rounded-lg text-zinc-500 hover:text-white transition-all disabled:opacity-40 cursor-pointer"
            style={{ color: teamState.color }}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-zinc-600 text-center mt-2.5 font-mono">
          Enter를 누르면 AI 플래너가 대응 리포트를 제공합니다.
        </p>
      </form>
    </aside>
  );
}
