/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TeamState {
  name: string;
  color: string;
  colorName: string;
  deadline: string;
  assignmentDesc: string;
  inviteCode: string;
}

export interface UserProfile {
  name: string;
  skills: string[];
  stressLevel: number;
  stressText: string;
}

export interface Task {
  id: string;
  title: string;
  category: string;
  assignee: string;
  deadline: string;
  progress: number;
  priority: 'high' | 'medium' | 'low';
  column: 'todo' | 'progress' | 'done';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  contribution: number;
  isOnline: boolean;
  workloadText: string;
  avatarColor: string;
  avatarInitials: string;
}

export interface Message {
  id: string;
  sender: 'ai' | 'user' | 'system';
  text: string;
  timestamp: string;
  isProactiveProposal?: boolean;
  proposalId?: string;
  badge?: string;
}

export interface SharedFile {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'figma' | 'image';
  date: string;
  size: string;
}
