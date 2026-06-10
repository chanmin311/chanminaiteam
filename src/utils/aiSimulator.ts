/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TeamState, UserProfile } from '../types';

export function getSimulatedResponse(
  userInput: string,
  teamState: TeamState,
  userProfile: UserProfile
): string {
  const input = userInput.toLowerCase();

  if (input.includes('안녕') || input.includes('하이') || input.includes('hello')) {
    return `반갑습니다, ${userProfile.name || '팀원'}님! ${teamState.name || '캡스톤'} 전임 AI 에이전트입니다. 마감까지 남은 일정을 지키고 에셋을 만들 수 있도록 밀착 서포트해드릴게요. 작업 목록 중 어떤 것부터 조율해볼까요?`;
  }

  if (input.includes('디자인') || input.includes('피그마') || input.includes('시안') || input.includes('figma')) {
    return `${userProfile.name || '팀원'}님이 담당하신 디자인 파트는 현재 전체 흐름도 세그먼트를 기준으로 하고 있습니다. '초안 생성' 버튼을 눌러보시면 제가 기존 전공 선배들의 우수 캡스톤 디자인 데이터를 모 학습하여 설계한 와이어프레임 컴포넌트 프리셋을 사이드바 파일목록으로 즉시 딜리버리해 드릴 수 있어요.`;
  }

  if (input.includes('마감') || input.includes('시간') || input.includes('일정') || input.includes('날짜') || input.includes('일지')) {
    return `마감 예정일인 ${teamState.deadline || '6월 15일'}까지 딱 3선 주차가 남았습니다! 현재 기획서 초안은 완성되었으니, 더 이상의 기획 변경을 최소화하고 화면설계와 발표 대본 작성을 동시 병행하도록 일정을 분배했습니다. 완료된 자료는 사이드바에 즉각 드래그 업로드해주시면 제가 실시간 보완 분석을 제공합니다.`;
  }

  if (input.includes('기획') || input.includes('조사') || input.includes('자료')) {
    return `길동님이 기획 파트에서 대학생 설문 분석을 85% 가량 세분화해두었습니다. 혹시 교내외 타겟 확장을 위한 심화 데이터나 문체 보정이 필요하시면 '기획안 초안에 학술지 논문 레퍼런스 주석 달아줘'라고 요청 주시면 즉각 주석 요약본을 도출해드릴게요.`;
  }

  if (input.includes('역할') || input.includes('업무') || input.includes('배분') || input.includes('기여')) {
    return `현재 ${userProfile.name || '팀원'}님의 자신있는 분야인 [${userProfile.skills.join(', ') || '디자인/기획'}] 그리고 스트레스 지수(${userProfile.stressText})를 산출해 최적의 비중(약 42%)으로 태스크를 조율했습니다. 작업량을 가감하고 싶으시면 칸반 카드 담당 멤버나 단계를 조율해보세요!`;
  }

  if (input.includes('초안') || input.includes('버튼') || input.includes('생성')) {
    return `예제 시나리오를 가동하시려면 AI 공지 창의 '초안 즉시 생성 요청' 보라색 버튼을 누르시면 됩니다! 실시간 피그마 디자인 에셋(.figma)이 왼쪽 사이드바 파일창에 저장되고, 디자인 진행상황이 역동적으로 반영됩니다.`;
  }

  // Catch-all response
  return `"${userInput}" 건 확인했습니다! 현재 ${teamState.name || '우리 팀'}의 성공적인 발표를 위해 피그마 시뮬레이터 및 자료조사 파이프라인을 점검하고 있습니다. ${userProfile.name || '팀원'}님의 전공 스킬셋인 [${userProfile.skills.join(', ') || '인식 분야'}] 기반 시나리오 대응 장표 작성을 어시스트해드릴 수도 있습니다. 추가 지시를 주시면 즉시 이행하겠습니다.`;
}
