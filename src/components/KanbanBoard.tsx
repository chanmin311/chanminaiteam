import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Calendar, 
  CheckCircle, 
  Clock, 
  ArrowRight, 
  UserPlus, 
  Check, 
  ChevronRight,
  AlertCircle,
  Hash
} from 'lucide-react';
import { Task, TeamMember, TeamState } from '../types';

interface KanbanBoardProps {
  tasks: Task[];
  members: TeamMember[];
  teamState: TeamState;
  userName: string;
  onAddTask: (task: Task) => void;
  onUpdateTaskColumn: (id: string, newCol: Task['column']) => void;
  onDeleteTask: (id: string) => void;
  onToggleTaskStatus?: (id: string) => void;
}

export default function KanbanBoard({
  tasks,
  members,
  teamState,
  userName,
  onAddTask,
  onUpdateTaskColumn,
  onDeleteTask
}: KanbanBoardProps) {
  const [activeFormCol, setActiveFormCol] = useState<Task['column'] | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newAssignee, setNewAssignee] = useState('');
  const [newPriority, setNewPriority] = useState<Task['priority']>('medium');
  const [newDeadline, setNewDeadline] = useState('');

  // Floating simulated cursors position
  const [cursor1, setCursor1] = useState({ x: 28, y: 35 });
  const [cursor2, setCursor2] = useState({ x: 62, y: 55 });

  // Move cursors on interval to mimic figma-like real-time collaboration
  useEffect(() => {
    const interval = setInterval(() => {
      setCursor1((prev) => ({
        x: Math.min(Math.max(prev.x + (Math.random() * 20 - 10), 15), 85),
        y: Math.min(Math.max(prev.y + (Math.random() * 20 - 10), 20), 80),
      }));
      setCursor2((prev) => ({
        x: Math.min(Math.max(prev.x + (Math.random() * 20 - 10), 15), 85),
        y: Math.min(Math.max(prev.y + (Math.random() * 20 - 10), 20), 80),
      }));
    }, 2400);

    return () => clearInterval(interval);
  }, []);

  const handleCreateTask = (e: React.FormEvent, col: Task['column']) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: newTitle,
      category: newCategory.trim() || '기획',
      assignee: newAssignee || userName || '나',
      deadline: newDeadline || '6월 18일 까지',
      progress: col === 'done' ? 100 : col === 'progress' ? 30 : 0,
      priority: newPriority,
      column: col
    };

    onAddTask(newTask);
    setNewTitle('');
    setNewCategory('');
    setNewAssignee('');
    setNewPriority('medium');
    setNewDeadline('');
    setActiveFormCol(null);
  };

  const getPriorityBadge = (p: Task['priority']) => {
    switch (p) {
      case 'high':
        return <span className="bg-red-500/10 text-red-400 border border-red-500/15 text-[9px] px-2 py-0.5 rounded-full font-bold">긴급</span>;
      case 'medium':
        return <span className="bg-amber-500/10 text-amber-500 border border-amber-500/15 text-[9px] px-2 py-0.5 rounded-full font-bold">보통</span>;
      case 'low':
        return <span className="bg-zinc-800 text-zinc-400 text-[9px] px-2 py-0.5 rounded-full font-medium">여유</span>;
    }
  };

  const getMemberInitials = (name: string) => {
    const uppercaseInitials = name.substring(0, 2).toUpperCase();
    return uppercaseInitials;
  };

  const getAssigneeAvatar = (name: string) => {
    const match = members.find(m => m.name === name || (name === '나' && m.name === userName));
    const initials = getMemberInitials(name);
    const mColor = match?.avatarColor || teamState.color;

    return (
      <div 
        className="w-5.5 h-5.5 rounded-full text-[9px] font-bold border flex items-center justify-center shrink-0 cursor-help"
        style={{ 
          backgroundColor: `${mColor}18`, 
          borderColor: mColor, 
          color: mColor 
        }}
        title={`담당자: ${name}`}
      >
        {initials}
      </div>
    );
  };

  const renderColumn = (colType: Task['column'], colLabel: string, colDotColor: string) => {
    const colTasks = tasks.filter(t => t.column === colType);

    return (
      <div className="flex-1 flex flex-col min-w-[280px] max-w-[340px] bg-[#0E0E12] border border-[#1E1E23] p-4 rounded-2xl h-[calc(100vh-190px)] overflow-hidden">
        {/* Column Header */}
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: colDotColor }} />
            <span className="font-display font-bold text-sm text-zinc-200">{colLabel}</span>
            <span className="bg-[#1C1C22] text-[10px] px-2 py-0.5 rounded-full text-zinc-400 font-mono font-bold">
              {colTasks.length}
            </span>
          </div>
          <button 
            onClick={() => {
              setActiveFormCol(activeFormCol === colType ? null : colType);
            }}
            className="p-1 rounded-lg hover:bg-[#1C1C22] text-zinc-500 hover:text-zinc-200 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Add Card Form */}
        {activeFormCol === colType && (
          <form 
            onSubmit={(e) => handleCreateTask(e, colType)} 
            className="mb-3 p-3 bg-[#131317] border border-[#23232C] rounded-xl flex flex-col gap-2.5 animate-fadeIn shrink-0"
          >
            <input 
              type="text" 
              autoFocus
              required
              placeholder="태스크 이름 입력..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full bg-[#08080A] border border-[#1E1E24] px-3 py-2 rounded-lg text-xs text-zinc-100 focus:outline-none focus:border-purple-400"
              style={{ '--brand-color': teamState.color } as React.CSSProperties}
            />
            
            <div className="grid grid-cols-2 gap-2">
              <input 
                type="text" 
                placeholder="분야 (디자인, 기획...)"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="bg-[#08080A] border border-[#1E1E24] px-2.5 py-1.5 rounded-lg text-[10px] text-zinc-300 focus:outline-none"
              />
              <select 
                value={newAssignee}
                onChange={(e) => setNewAssignee(e.target.value)}
                className="bg-[#08080A] border border-[#1E1E24] px-2 py-1.5 rounded-lg text-[10px] text-zinc-300 focus:outline-none"
              >
                <option value="">담당 지정</option>
                <option value={userName || '나'}>{userName || '나'} (나)</option>
                {members.filter(m => m.name !== userName).map(m => (
                  <option key={m.id} value={m.name}>{m.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select 
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as Task['priority'])}
                className="bg-[#08080A] border border-[#1E1E24] px-2 py-1.5 rounded-lg text-[10px] text-zinc-300 focus:outline-none font-semibold"
              >
                <option value="high">긴급 (High)</option>
                <option value="medium">보통 (Medium)</option>
                <option value="low">여유 (Low)</option>
              </select>
              <input 
                type="text" 
                placeholder="기한 (6월 15일 까지)"
                value={newDeadline}
                onChange={(e) => setNewDeadline(e.target.value)}
                className="bg-[#08080A] border border-[#1E1E24] px-2.5 py-1.5 rounded-lg text-[10px] text-zinc-300 focus:outline-none"
              />
            </div>

            <div className="flex gap-2 justify-end mt-1">
              <button 
                type="button" 
                onClick={() => setActiveFormCol(null)}
                className="px-2 py-1 bg-transparent hover:bg-zinc-800 text-[10px] text-zinc-400 rounded cursor-pointer"
              >
                취소
              </button>
              <button 
                type="submit" 
                className="px-3 py-1 rounded text-[10px] text-white font-bold cursor-pointer"
                style={{ backgroundColor: teamState.color }}
              >
                추가
              </button>
            </div>
          </form>
        )}

        {/* Task Cards Container */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-3">
          {colTasks.length === 0 ? (
            <div className="text-center py-10 text-[11px] text-zinc-600 border border-dashed border-[#1B1B20] rounded-xl flex flex-col items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-zinc-600 opacity-30" />
              업무가 비어 있습니다
            </div>
          ) : (
            colTasks.map((task) => (
              <div 
                key={task.id} 
                className="task-card group relative p-4 bg-[#141419]/90 border border-[#202025]/80 hover:border-[#2F2F3D] rounded-xl flex flex-col gap-3.5 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-[1px]"
              >
                {/* Category & Move Handles */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 font-mono text-[9px] text-zinc-500 font-bold uppercase tracking-wide">
                    <Hash className="w-2.5 h-2.5 text-zinc-600" />
                    <span>{task.category}</span>
                  </div>
                  
                  {/* Action Quick Move buttons */}
                  <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    {colType !== 'todo' && (
                      <button 
                        onClick={() => onUpdateTaskColumn(task.id, colType === 'done' ? 'progress' : 'todo')}
                        className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white text-[9px] cursor-pointer"
                        title="이전 단계로"
                      >
                        ◀
                      </button>
                    )}
                    {colType !== 'done' && (
                      <button 
                        onClick={() => onUpdateTaskColumn(task.id, colType === 'todo' ? 'progress' : 'done')}
                        className="py-0.5 px-1 bg-[#1E1E26] hover:bg-zinc-800 text-[#AC9FFF] font-bold rounded text-[9px] cursor-pointer flex items-center gap-0.5"
                        style={{ color: teamState.color }}
                        title="다음 단계로"
                      >
                        <span>진행</span>
                        <ArrowRight className="w-2 h-2" />
                      </button>
                    )}
                    <button 
                      onClick={() => onDeleteTask(task.id)}
                      className="p-1 text-zinc-600 hover:text-rose-400 hover:bg-rose-500/10 rounded cursor-pointer text-[10px]"
                      title="삭제"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Task Title */}
                <p className="text-sm font-semibold text-zinc-100 leading-snug break-all group-hover:text-white transition-colors">
                  {task.title}
                </p>

                {/* Progress bar (if applicable) */}
                {task.progress > 0 && task.progress < 100 && (
                  <div className="w-full flex flex-col gap-1 shrink-0">
                    <div className="flex justify-between text-[8px] font-mono text-zinc-500 font-bold">
                      <span>완성도</span>
                      <span>{task.progress}%</span>
                    </div>
                    <div className="w-full bg-[#18181D] h-1 rounded-full overflow-hidden border border-[#202025]">
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${task.progress}%`, backgroundColor: teamState.color }}
                      />
                    </div>
                  </div>
                )}

                {/* Footer specs */}
                <div className="flex items-center justify-between mt-1 shrink-0">
                  <div className="flex items-center gap-1.5 text-zinc-500">
                    <Calendar className="w-3 h-3 text-zinc-600" />
                    <span className="text-[10px] font-medium font-mono">{task.deadline}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {getPriorityBadge(task.priority)}
                    {getAssigneeAvatar(task.assignee)}
                  </div>
                </div>

                {/* Glowing subtle border when in progress */}
                {colType === 'progress' && (
                  <div 
                    className="absolute inset-y-0 left-0 w-[3px] rounded-l-md" 
                    style={{ backgroundColor: teamState.color }}
                  />
                )}
                {colType === 'done' && (
                  <div 
                    className="absolute inset-y-0 left-0 w-[3px] rounded-l-md bg-emerald-500" 
                  />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 bg-[#09090C] p-6 flex flex-col gap-6 relative select-none h-full overflow-hidden">
      {/* Figma-Style floating collaborativecursors */}
      <div 
        className="fake-cursor absolute transition-all duration-1000 shadow-md flex items-center gap-1.5"
        style={{ left: `${cursor1.x}%`, top: `${cursor1.y}%` }}
      >
        <svg width="14" height="14" viewBox="0 0 18 18" fill="none" className="drop-shadow-sm filter">
          <path d="M5.33331 15.3333L4.33331 2.66666L14.3333 9.33333L9.33331 10.6667L5.33331 15.3333Z" fill="#EC4899" />
        </svg>
        <span className="bg-pink-500 text-white font-bold px-2 py-0.5 rounded-md text-[9px] shadow-sm tracking-wide font-display">
          홍길동
        </span>
      </div>

      <div 
        className="fake-cursor absolute transition-all duration-1000 shadow-md flex items-center gap-1.5"
        style={{ left: `${cursor2.x}%`, top: `${cursor2.y}%` }}
      >
        <svg width="14" height="14" viewBox="0 0 18 18" fill="none" className="drop-shadow-sm filter">
          <path d="M5.33331 15.3333L4.33331 2.66666L14.3333 9.33333L9.33331 10.6667L5.33331 15.3333Z" fill="#10B981" />
        </svg>
        <span className="bg-emerald-500 text-white font-bold px-2 py-0.5 rounded-md text-[9px] shadow-sm tracking-wide font-display">
          김민수
        </span>
      </div>

      {/* Header Info Banner */}
      <div className="flex items-center justify-between border-b border-[#1A1A22] pb-5 shrink-0">
        <div>
          <h2 className="text-xl font-display font-bold text-zinc-100 flex items-center gap-2">
            <span>{teamState.name || '캡스톤 디자인 A팀'}</span>
            <span className="text-xs font-normal text-zinc-500 bg-[#16161B] px-2.5 py-1 rounded-lg border border-[#23232C] font-mono">
              {teamState.assignmentDesc || '중간 장표 구성 및 와이어프레임 설계'}
            </span>
          </h2>
          <p className="text-xs text-zinc-500 font-mono mt-1">
            마감예정: <strong className="text-zinc-400 font-semibold">{teamState.deadline || '2026-06-15'}</strong>
          </p>
        </div>

        {/* Big Alert D-day badge */}
        <div className="flex items-center gap-3">
          <div className="bg-red-500/10 text-red-500 h-10 px-4.5 rounded-xl border border-red-500/20 font-black text-sm tracking-wider flex items-center justify-center shadow-sm">
            D - 3
          </div>
        </div>
      </div>

      {/* Kanban Layout Columns container */}
      <div className="flex-1 flex gap-5 overflow-x-auto overflow-y-hidden items-start pb-2">
        {renderColumn('todo', '할 일', '#71717A')}
        {renderColumn('progress', '진행 중', teamState.color)}
        {renderColumn('done', '완료됨', '#10B981')}
      </div>
    </div>
  );
}
