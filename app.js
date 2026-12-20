// =============================================================================
// Theme toggle (Light / Dark)
// =============================================================================
function initTheme() {
  const saved = localStorage.getItem('alrs_theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('alrs_theme', theme);
  const label = document.getElementById('label-theme');
  const icon = document.getElementById('icon-theme');
  if (!label || !icon) return;
  if (theme === 'dark') {
    label.textContent = '라이트 모드';
    icon.innerHTML = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>';
  } else {
    label.textContent = '다크 모드';
    icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  }
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}

// =============================================================================
// 1. REAL PUBLIC KOREAN STATUTE DATA (LINE 1: 병영·복무 관리) + MOCK AIR FORCE LAYER
// =============================================================================
const BASE_DOCS = {
  'LAW-1': {
    id: 'LAW-1',
    layer: 1,
    layerLabel: '1계층 · 법률 (공개)',
    sourceType: 'public',
    title: '군인의 지위 및 복무에 관한 기본법',
    meta: '법률 제20539호 · 시행 2025.06.04.',
    owner: '국회 / 국방부 군인권총괄담당관',
    articles: [
      {
        no: '제18조(휴가)',
        text: '① 지휘관은 군인에게 대통령령으로 정하는 바에 따라 연가, 공가, 청원휴가, 특별휴가 및 정기휴가를 승인할 수 있다.'
      },
      {
        no: '제34조의2(전쟁법 등의 교육)',
        text: '① 국방부장관은 군인이 적법하게 직무를 수행할 수 있도록 전쟁법 및 국방 관계 법령에 관한 교육을 실시하여야 한다.'
      },
      {
        no: '제35조(군인 상호간의 관계)',
        text: '① 군인은 상관의 직무상 명령에 복종하며, 군인 상호 간에는 서로 존중하고 배려하여야 한다.'
      },
      {
        no: '제48조(초병의 무기사용 등)',
        text: '① 초병은 책임구역 방호 중 타인의 생명·신체 보호 또는 정당한 명령에 불응하는 침입자 제지 등 법률이 정하는 경우에 한정하여 필요한 최소한의 범위에서 무기를 사용할 수 있다.'
      }
    ]
  },
  'DEC-1': {
    id: 'DEC-1',
    layer: 2,
    layerLabel: '2계층 · 대통령령 (공개)',
    sourceType: 'public',
    title: '군인의 지위 및 복무에 관한 기본법 시행령',
    meta: '대통령령 제36910호 · 2026.12.08. 일부개정 (2026.12.10. 시행)',
    owner: '국방부 병영문화혁신담당관',
    articles: [
      {
        no: '제12조(청원휴가) ① 1호',
        text: '본인이 부상 또는 질병으로 요양이 필요할 때: 연간 30일 이내. 다만, 연간 30일을 초과하는 요양이 불가피한 경우에는 국방부장관이 정하는 바에 따라 그 요양에 필요한 기간으로 한다.'
      },
      {
        no: '제12조(청원휴가) ① 5호',
        text: '배우자가 출산하였을 때: 20일(한 번에 둘 이상의 자녀를 출산한 경우에는 25일).'
      },
      {
        no: '제12조(청원휴가) ⑭',
        text: '남성 군인은 배우자의 임신기간 중 검진에 동행하기 위해 10일의 범위에서 임신검진 동행휴가를 사용할 수 있다. <신설 2025. 7. 22.>'
      },
      {
        no: '제22조(전쟁법 교육)',
        text: '① 법 제34조의2제1항에 따른 전쟁법 및 국방 관계 법령(「국군조직법」, 「군사법원법」, 「군인사법」, 「군인의 지위 및 복무에 관한 기본법」, 「군형법」, 「계엄법」 포함)에 대한 교육을 실시하여야 한다. <개정 2026. 12. 8.>'
      }
    ]
  },
  'DIR-1': {
    id: 'DIR-1',
    layer: 3,
    layerLabel: '3계층 · 국방부 훈령 (공개)',
    sourceType: 'public',
    title: '부대관리훈령',
    meta: '국방부훈령 제3221호 · 시행 2026.10.21.',
    owner: '국방부 병영정책과',
    articles: [
      {
        no: '제57조(병의 외출·외박) ②',
        text: '외박은 48시간을 초과할 수 없다. 다만, 공휴일(토요일 포함)이 포함될 경우에는 72시간까지 허가할 수 있다. 신병 격려외박의 시간은 각 군 참모총장이 달리 정할 수 있다.'
      },
      {
        no: '제65조의2(휴가 중 휴가 연장절차)',
        text: '① 배우자 출산·유(사)산, 가족 사망·간호 등 부득이한 사유로 휴가 연장이 필요한 경우 통신수단으로 보고하여 허가를 받는다. ⑤ 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조제1항제1호의 본인 진료목적 청원휴가 연장은 「장병 진료목적의 청원휴가 등에 관한 훈령」에 따른다.'
      },
      {
        no: '제70조(교육내용) ②',
        text: '출타 장병 및 영내 장병에 대하여 복장·용모·언행 등 군인 기본자세 유지, 정치적 중립 준수, 군사비밀 누설 금지 및 평시 군법교육을 실시한다.'
      },
      {
        no: '제82조(영내위병근무자의 책무) ③ 마목',
        text: '초병의 정당한 명령에 응하지 않는 사람에 대해서는 포획하거나 「군인의 지위 및 복무에 관한 기본법」 제48조 제1항에 따른 경우에 한하여 무기를 사용할 수 있다.'
      }
    ]
  },
  'DIR-2': {
    id: 'DIR-2',
    layer: 3,
    layerLabel: '3계층 · 국방부 훈령 (공개)',
    sourceType: 'public',
    title: '장병 진료목적의 청원휴가 등에 관한 훈령',
    meta: '국방부훈령 제2597호 · 시행 2021.11.30.',
    owner: '국방부 보건정책과',
    articles: [
      {
        no: '제4조(진료 청원휴가 부여 및 연장)',
        text: '① 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조제1항제1호에 따라 본인 부상·질병 요양을 위한 청원휴가는 연간 30일 이내로 부여하며, 30일 초과가 불가피한 경우 군병원 의무조사 심의를 거쳐 연장한다.'
      }
    ]
  },
  'AF-1': {
    id: 'AF-1',
    layer: 4,
    layerLabel: '4계층 · 모의 공군규정 (시연용)',
    sourceType: 'mock',
    title: '[모의] 공군 복무 및 출타관리 규정',
    meta: '공군규정 제2-14호 (시연용 모의 데이터 · 미현행화 가정)',
    owner: '공군본부 인사참모부 병영정책과',
    articles: [
      {
        no: '제14조(청원휴가 일수 기준)',
        text: '① 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조에 따른 배우자 출산 청원휴가는 10일(다태아 출산 시 15일)을 부여한다. ② 배우자 임신검진 동행휴가는 10일 범위 내에서 승인할 수 있다.'
      },
      {
        no: '제28조(장병 준법교육 운영)',
        text: '① 각급 부대장은 반기 1회 이상 전 장병을 대상으로 군형법·군인복무기본법 등 기본 군법교육을 실시하고 결과를 기록·유지한다.'
      },
      {
        no: '제41조(기지 경계 초병 무기사용 기준)',
        text: '① 기지 외곽 및 위병소 초병은 「군인의 지위 및 복무에 관한 기본법」 제48조 제1항 및 「부대관리훈령」 제82조에 따라 최소한의 범위에서 무기를 사용한다.'
      }
    ]
  },
  'WING-1': {
    id: 'WING-1',
    layer: 4,
    layerLabel: '4계층 · 모의 비행단 예규 (시연용)',
    sourceType: 'mock',
    title: '[모의] 제○○전투비행단 병영·휴가 운영 예규',
    meta: '비행단 예규 제11호 (시연용 모의 데이터 · 순환보직 개정누락 사례)',
    owner: '제○○전투비행단 인사처 / 기지방호전대',
    articles: [
      {
        no: '제8조(출산·검진 휴가 세부절차)',
        text: '① 소속 간부 및 병이 배우자 출산으로 청원휴가를 신청하는 경우 출생증명서를 첨부하여 10일(쌍둥이 등 다태아 15일) 이내로 승인한다. ② 배우자 임신검진 동행휴가는 10일 이내로 분할 사용할 수 있다.'
      },
      {
        no: '제12조(진료 청원휴가 및 외박 운영)',
        text: '① 본인 질병·부상 요양 청원휴가는 연간 30일을 초과할 수 없으며 초과 시 항공우주의료원 소견서를 첨부한다. ② 병 외박은 기본 48시간(공휴일 포함 72시간)을 초과할 수 없다.'
      },
      {
        no: '제19조(분기별 병영 준법교육 편성)',
        text: '① 각 대대장은 분기별 정신전력 교육시간에 군기·사고예방 및 기본 군법교육을 편성한다.'
      },
      {
        no: '제21조(비행단 위병소 초병 근무수칙)',
        text: '① 위병소 초병은 미인가 차량·인원 침입 시 3회 구두 경고 후 정당한 명령 불응 시에만 관련 법령에 따라 제지·무기사용 절차를 적용한다.'
      }
    ]
  }
};

const GRAPH_NODES = [
  { id: 'LAW-1', x: 306, y: 46, w: 360, h: 52, shortTitle: '군인의 지위 및 복무에 관한 기본법', sub: '1계층 · 법률 (공개)' },
  { id: 'DEC-1', x: 306, y: 144, w: 360, h: 52, shortTitle: '군인의 지위 및 복무에 관한 기본법 시행령', sub: '2계층 · 대통령령 (2026.12.10.)' },
  { id: 'DIR-1', x: 156, y: 256, w: 274, h: 56, shortTitle: '부대관리훈령', sub: '3계층 · 국방부훈령' },
  { id: 'DIR-2', x: 456, y: 256, w: 274, h: 56, shortTitle: '장병 진료목적 청원휴가 훈령', sub: '3계층 · 국방부훈령' },
  { id: 'AF-1', x: 156, y: 378, w: 274, h: 58, shortTitle: '[모의] 공군 복무·출타관리 규정', sub: '4계층 · 공군본부 규정' },
  { id: 'WING-1', x: 456, y: 378, w: 274, h: 58, shortTitle: '[모의] 제○○전투비행단 예규', sub: '4계층 · 비행단 내규' }
];

const GRAPH_EDGES = [
  { from: 'LAW-1', to: 'DEC-1', type: 'explicit', label: '위임' },
  { from: 'DEC-1', to: 'DIR-1', type: 'explicit', label: '시행령 인용' },
  { from: 'DEC-1', to: 'DIR-2', type: 'explicit', label: '제12조①1호' },
  { from: 'LAW-1', to: 'DIR-1', type: 'explicit', label: '제35·48조' },
  { from: 'DIR-1', to: 'AF-1', type: 'explicit', label: '세부위임' },
  { from: 'DEC-1', to: 'AF-1', type: 'explicit', label: '직접인용' },
  { from: 'AF-1', to: 'WING-1', type: 'semantic', label: '의미 연관' },
  { from: 'DIR-1', to: 'WING-1', type: 'semantic', label: '숨은 참조' },
  { from: 'DIR-2', to: 'WING-1', type: 'semantic', label: '절차 연계' }
];

// =============================================================================
// 2. SCENARIOS (TIER 1, TIER 2, TIER 3, CUSTOM)
// =============================================================================
function createInitialScenarios() {
  return {
    s1: {
      id: 's1',
      shortTitle: '① 출산휴가 확대',
      badge: 'Tier 1 · 자동반영',
      badgeClass: 'badge-success',
      summary: '시행령 제12조 ① 5호 (10일 → 20일)',
      leadTimeLabel: '기존 120일 → 14일(유예 자동)',
      upstreamNodeId: 'DEC-1',
      upstreamArticleNo: '제12조(청원휴가) ① 5호',
      upstreamTitle: '「군인의 지위 및 복무에 관한 기본법 시행령」 제12조 ① 제5호 개정',
      upstreamMeta: '국가법령정보센터 공개 법령 개정 연동 · 감지 D+0 · 자동 파싱 완료',
      upstreamOld: '배우자가 출산하였을 때: 10일(한 번에 둘 이상의 자녀를 출산한 경우에는 15일)',
      upstreamNew: '배우자가 출산하였을 때: 20일(한 번에 둘 이상의 자녀를 출산한 경우에는 25일)',
      activeEdges: [['DEC-1', 'DIR-1'], ['DEC-1', 'AF-1'], ['AF-1', 'WING-1'], ['DIR-1', 'WING-1']],
      impacts: [
        {
          id: 's1-af1',
          nodeId: 'AF-1',
          articleNo: '제14조(청원휴가 일수 기준)',
          tier: 1,
          originalTier: 1,
          status: 'pending',
          detectionType: 'explicit',
          detectionLabel: '명시적 조문 인용 감지 (「시행령」 제12조)',
          confidence: 99,
          ownerBillet: '공군본부 인사참모부 병영정책담당 (대리: 인사운영과장)',
          tierReason: '상위 대통령령에 확정된 일수(10→20일, 15→25일)의 기계적 수치 연동으로 해석·재량 여지가 없음. 사전 위임 범위 내 Tier 1(14일 유예 자동 현행화) 분류.',
          crossConflict: { status: 'pass', message: '동급 공군 휴가·인사 지침 14종 교차 검사 완료 — 상충 조항 없음.' },
          rationale: '「군인의 지위 및 복무에 관한 기본법 시행령」 제12조제1항제5호 개정에 따라 공군 복무 및 출타관리 규정의 배우자 출산 청원휴가 일수를 상위 법령 기준(20일, 다태아 25일)과 일치시킴.',
          oldText: '① 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조에 따른 배우자 출산 청원휴가는 10일(다태아 출산 시 15일)을 부여한다. ② 배우자 임신검진 동행휴가는 10일 범위 내에서 승인할 수 있다.',
          newText: '① 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조에 따른 배우자 출산 청원휴가는 20일(다태아 출산 시 25일)을 부여한다. ② 배우자 임신검진 동행휴가는 10일 범위 내에서 승인할 수 있다.',
          diffHtmlOld: '① 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조에 따른 배우자 출산 청원휴가는 <span class="diff-del">10일</span>(다태아 출산 시 <span class="diff-del">15일</span>)을 부여한다.',
          diffHtmlNew: '① 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조에 따른 배우자 출산 청원휴가는 <span class="diff-ins">20일</span>(다태아 출산 시 <span class="diff-ins">25일</span>)을 부여한다.',
          graceDaysLeft: 14
        },
        {
          id: 's1-wing1',
          nodeId: 'WING-1',
          articleNo: '제8조(출산·검진 휴가 세부절차)',
          tier: 1,
          originalTier: 1,
          status: 'pending',
          detectionType: 'semantic',
          detectionLabel: '숨은 참조 포착 · AI 의미 매칭 96% (상위법 미인용 문서)',
          confidence: 96,
          ownerBillet: '제○○전투비행단 인사처 복무담당 (대리: 인사처장)',
          tierReason: '본문 내 상위 시행령 명칭이 전혀 기재되어 있지 않으나, AI 임베딩으로 "배우자 출산 청원휴가 10일 / 다태아 15일" 문맥을 포착함. 단순 수치 현행화이므로 Tier 1 분류.',
          crossConflict: { status: 'pass', message: '비행단 당직·휴가 승인 내규와 정합성 확인 완료.' },
          rationale: '상위 시행령 및 공군 규정 개정에 따라 비행단 예규 내 미인용 구(舊)기준("10일 / 다태아 15일")을 현행 기준("20일 / 다태아 25일")으로 자동 동기화하고 근거 조문을 병기함.',
          oldText: '① 소속 간부 및 병이 배우자 출산으로 청원휴가를 신청하는 경우 출생증명서를 첨부하여 10일(쌍둥이 등 다태아 15일) 이내로 승인한다. ② 배우자 임신검진 동행휴가는 10일 이내로 분할 사용할 수 있다.',
          newText: '① 소속 간부 및 병이 배우자 출산으로 청원휴가를 신청하는 경우 출생증명서를 첨부하여 20일(쌍둥이 등 다태아 25일) 이내로 승인한다. ② 배우자 임신검진 동행휴가는 10일 이내로 분할 사용할 수 있다.',
          diffHtmlOld: '① 소속 간부 및 병이 배우자 출산으로 청원휴가를 신청하는 경우 출생증명서를 첨부하여 <span class="diff-del">10일</span>(쌍둥이 등 다태아 <span class="diff-del">15일</span>) 이내로 승인한다.',
          diffHtmlNew: '① 소속 간부 및 병이 배우자 출산으로 청원휴가를 신청하는 경우 출생증명서를 첨부하여 <span class="diff-ins">20일</span>(쌍둥이 등 다태아 <span class="diff-ins">25일</span>) 이내로 승인한다.',
          graceDaysLeft: 14
        },
        {
          id: 's1-dir1',
          nodeId: 'DIR-1',
          articleNo: '제65조의2(휴가 중 휴가 연장절차)',
          tier: 1,
          originalTier: 1,
          status: 'synced',
          detectionType: 'explicit',
          detectionLabel: '명시적 연계 검증 완료 (개정 불필요 · 기준 자동 준용)',
          confidence: 98,
          ownerBillet: '국방부 병영정책과 (공개 훈령)',
          tierReason: '본 조항은 일수를 직접 하드코딩하지 않고 사유(배우자 출산 등)만 규정하므로 본문 수정 없이 상위 시행령과 정합함.',
          crossConflict: { status: 'pass', message: '상위 시행령 제12조와 충돌 없음 (자동 정합성 검증 통과).' },
          rationale: '일수 명시 없이 사유만 열거되어 있어 별도 개정 불요 판정 (자동 검증 완료).',
          oldText: '① 배우자 출산·유(사)산, 가족 사망·간호 등 부득이한 사유로 휴가 연장이 필요한 경우 통신수단으로 보고하여 허가를 받는다.',
          newText: '① 배우자 출산·유(사)산, 가족 사망·간호 등 부득이한 사유로 휴가 연장이 필요한 경우 통신수단으로 보고하여 허가를 받는다.',
          diffHtmlOld: '① 배우자 출산·유(사)산, 가족 사망·간호 등 부득이한 사유로 휴가 연장이 필요한 경우 통신수단으로 보고하여 허가를 받는다.',
          diffHtmlNew: '① 배우자 출산·유(사)산, 가족 사망·간호 등 부득이한 사유로 휴가 연장이 필요한 경우 통신수단으로 보고하여 허가를 받는다. <span class="diff-ins">[정합성 확인 완료]</span>',
          graceDaysLeft: 0
        }
      ]
    },

    s2: {
      id: 's2',
      shortTitle: '② 전쟁법·법규 교육 강화',
      badge: 'Tier 2 · 간이심의',
      badgeClass: 'badge-warning',
      summary: '시행령 제22조 (2026.12.8. 실제 개정)',
      leadTimeLabel: '기존 90일 → 3일(원클릭 간이심의)',
      upstreamNodeId: 'DEC-1',
      upstreamArticleNo: '제22조(전쟁법 교육)',
      upstreamTitle: '「군인의 지위 및 복무에 관한 기본법 시행령」 제22조 일부개정 (실제 2026.12.10. 시행)',
      upstreamMeta: '대통령령 제36910호 (2026.12.08. 공포) · 부대관리훈령(2026.10.21.)보다 최신 개정 감지',
      upstreamOld: '법 제34조의2에 따른 전쟁법 교육 실시 (세부 국방 관계 법령 목록 미명시)',
      upstreamNew: '전쟁법 및 국방 관계 법령(국군조직법·군사법원법·군인사법·군인복무기본법·군형법·계엄법 등) 교육 의무 명시 신설',
      activeEdges: [['DEC-1', 'DIR-1'], ['DIR-1', 'AF-1'], ['AF-1', 'WING-1'], ['DIR-1', 'WING-1']],
      impacts: [
        {
          id: 's2-dir1',
          nodeId: 'DIR-1',
          articleNo: '제70조(교육내용) ②',
          tier: 2,
          originalTier: 2,
          status: 'pending',
          detectionType: 'semantic',
          detectionLabel: '의미적 연관 탐지 (매칭 93% · "군법교육" ↔ 국방관계법령)',
          confidence: 93,
          ownerBillet: '국방부 병영정책과 / 법무관리관실 (공개 훈령)',
          tierReason: '시행령 개정(2026.12.10.)이 부대관리훈령(2026.10.21.) 이후 발령되어 교육 항목 보완이 필요함. 문구·범위 조정이 수반되므로 담당자 검토가 필수인 Tier 2(패스트트랙 간이 심의) 분류.',
          crossConflict: { status: 'pass', message: '제69조(교육시기·방법)와 충돌 없음. 교육과목 목록 보완만으로 정합.' },
          rationale: '2026.12.10. 시행된 「군인의 지위 및 복무에 관한 기본법 시행령」 제22조(대통령령 제36910호)에 신설된 전쟁법 및 국방 관계 법령(계엄법 등) 교육 의무를 부대관리훈령 교육내용에 즉시 반영함.',
          oldText: '출타 장병 및 영내 장병에 대하여 복장·용모·언행 등 군인 기본자세 유지, 정치적 중립 준수, 군사비밀 누설 금지 및 평시 군법교육을 실시한다.',
          newText: '출타 장병 및 영내 장병에 대하여 복장·용모·언행 등 군인 기본자세 유지, 정치적 중립 준수, 군사비밀 누설 금지 및 전쟁법·국방 관계 법령(「계엄법」 등 시행령 제22조 각 목 포함) 교육을 실시한다.',
          diffHtmlOld: '출타 장병 및 영내 장병에 대하여 복장·용모·언행 등 군인 기본자세 유지, 정치적 중립 준수, 군사비밀 누설 금지 및 <span class="diff-del">평시 군법교육</span>을 실시한다.',
          diffHtmlNew: '출타 장병 및 영내 장병에 대하여 복장·용모·언행 등 군인 기본자세 유지, 정치적 중립 준수, 군사비밀 누설 금지 및 <span class="diff-ins">전쟁법·국방 관계 법령(「계엄법」 등 시행령 제22조 각 목 포함) 교육</span>을 실시한다.',
          graceDaysLeft: null
        },
        {
          id: 's2-af1',
          nodeId: 'AF-1',
          articleNo: '제28조(장병 준법교육 운영)',
          tier: 2,
          originalTier: 2,
          status: 'pending',
          detectionType: 'explicit',
          detectionLabel: '명시적 상위법 연계 (군인복무기본법 교육 조항)',
          confidence: 95,
          ownerBillet: '공군본부 법무실 법제과 / 인사참모부',
          tierReason: '공군 준법교육 필수 과목 확대 및 기록 기준 문구 조정이 필요하여 AI가 신·구조문대비표 90% 기안 후 원클릭 간이 심의(Tier 2) 요청.',
          crossConflict: { status: 'pass', message: '공군 정신전력교육 지침 연간 교육시수 범위 내 수용 가능.' },
          rationale: '시행령 제22조 개정에 따라 공군 반기별 준법교육 대상 법령에 전쟁법 및 「국군조직법」·「계엄법」 등 국방 관계 법령을 명확히 포함함.',
          oldText: '① 각급 부대장은 반기 1회 이상 전 장병을 대상으로 군형법·군인복무기본법 등 기본 군법교육을 실시하고 결과를 기록·유지한다.',
          newText: '① 각급 부대장은 반기 1회 이상 전 장병을 대상으로 전쟁법 및 「군인의 지위 및 복무에 관한 기본법 시행령」 제22조에 따른 국방 관계 법령(「계엄법」·「국군조직법」 포함) 교육을 실시하고 결과를 기록·유지한다.',
          diffHtmlOld: '① 각급 부대장은 반기 1회 이상 전 장병을 대상으로 <span class="diff-del">군형법·군인복무기본법 등 기본 군법교육</span>을 실시하고 결과를 기록·유지한다.',
          diffHtmlNew: '① 각급 부대장은 반기 1회 이상 전 장병을 대상으로 <span class="diff-ins">전쟁법 및 「군인의 지위 및 복무에 관한 기본법 시행령」 제22조에 따른 국방 관계 법령(「계엄법」·「국군조직법」 포함) 교육</span>을 실시하고 결과를 기록·유지한다.',
          graceDaysLeft: null
        },
        {
          id: 's2-wing1',
          nodeId: 'WING-1',
          articleNo: '제19조(분기별 병영 준법교육 편성)',
          tier: 2,
          originalTier: 2,
          status: 'pending',
          detectionType: 'semantic',
          detectionLabel: '숨은 참조 포착 · AI 의미 매칭 91% (대대 정신전력 교육)',
          confidence: 91,
          ownerBillet: '제○○전투비행단 정훈실 / 법무실',
          tierReason: '비행단 예규가 공군 규정의 교육과목을 그대로 인용하지 않고 축약 표현("기본 군법교육")을 사용해 누락 위험이 높음. 간이 심의로 동시 현행화 권고.',
          crossConflict: { status: 'pass', message: '분기별 비행단 교육계획표와 충돌 없음.' },
          rationale: '상위 시행령 및 공군 규정 개정에 발맞춰 비행단 분기별 교육 편성표에 전쟁법·국방 관계 법령 교육 과목을 명시함.',
          oldText: '① 각 대대장은 분기별 정신전력 교육시간에 군기·사고예방 및 기본 군법교육을 편성한다.',
          newText: '① 각 대대장은 분기별 정신전력 교육시간에 군기·사고예방 및 전쟁법·국방 관계 법령(적법 직무수행 교육 포함)을 편성한다.',
          diffHtmlOld: '① 각 대대장은 분기별 정신전력 교육시간에 군기·사고예방 및 <span class="diff-del">기본 군법교육</span>을 편성한다.',
          diffHtmlNew: '① 각 대대장은 분기별 정신전력 교육시간에 군기·사고예방 및 <span class="diff-ins">전쟁법·국방 관계 법령(적법 직무수행 교육 포함)</span>을 편성한다.',
          graceDaysLeft: null
        }
      ]
    },

    s3: {
      id: 's3',
      shortTitle: '③ 초병 무기사용 기준',
      badge: 'Tier 3 · 자동차단',
      badgeClass: 'badge-error',
      summary: '기본법 제48조 (작전·안전 중대 변경)',
      leadTimeLabel: '정식 심의 필수 · 현장 경고 즉시(D+0)',
      upstreamNodeId: 'LAW-1',
      upstreamArticleNo: '제48조(초병의 무기사용 등)',
      upstreamTitle: '「군인의 지위 및 복무에 관한 기본법」 제48조(초병의 무기사용 등) 개정 시나리오',
      upstreamMeta: '작전·기지방호·생명안전 직결 조항 · AI 자동 반영 원천 차단(Tier 3) + D-30 에스컬레이션',
      upstreamOld: '초병의 정당한 명령에 불응하는 침입자 제지 등 법률이 정하는 경우에 한정하여 최소한의 범위에서 무기 사용',
      upstreamNew: '기존 요건에 더해 기지 방호구역 내 미인가 무인비행체(드론) 침입 시 대드론 무력화 장비 및 무기 사용·사전경고 예외 요건 신설',
      activeEdges: [['LAW-1', 'DIR-1'], ['DIR-1', 'AF-1'], ['AF-1', 'WING-1'], ['DIR-1', 'WING-1']],
      impacts: [
        {
          id: 's3-dir1',
          nodeId: 'DIR-1',
          articleNo: '제82조(영내위병근무자의 책무) ③ 마목',
          tier: 3,
          originalTier: 3,
          status: 'pending',
          detectionType: 'explicit',
          detectionLabel: '명시적 조문 인용 감지 (「기본법」 제48조 제1항)',
          confidence: 99,
          ownerBillet: '국방부 병영정책과 / 합참 작전본부 (법무심의 필수)',
          tierReason: '초병의 무기사용 및 기지방호 작전절차에 직결되는 고위험 조항입니다. AI 환각·오해석 위험을 원천 차단하기 위해 자동/간이 반영을 금지하고 정식 법무심의·지휘관 결재(Tier 3)로 고정합니다.',
          crossConflict: { status: 'warn', message: '⚠️ 교차 충돌 감지: 「비행단 기지방호작전 예규」 대드론 대응 교전수칙(ROE)과 용어·절차 동시 정합 필요.' },
          rationale: '「군인의 지위 및 복무에 관한 기본법」 제48조 개정에 따라 초병의 무인비행체(드론) 대응 및 무기사용 한계 조항을 정식 법무·작전 심의를 거쳐 정비할 필요가 있음 (AI 초안은 참고자료로만 제공).',
          oldText: '초병의 정당한 명령에 응하지 않는 사람에 대해서는 포획하거나 「군인의 지위 및 복무에 관한 기본법」 제48조 제1항에 따른 경우에 한하여 무기를 사용할 수 있다.',
          newText: '초병의 정당한 명령에 응하지 않는 사람 또는 기지 방호구역에 침입한 미인가 무인비행체 등에 대해서는 「군인의 지위 및 복무에 관한 기본법」 제48조 제1항에 따른 요건과 절차에 한하여 무력화 장비 또는 무기를 사용할 수 있다.',
          diffHtmlOld: '초병의 정당한 명령에 응하지 않는 사람에 대해서는 포획하거나 「군인의 지위 및 복무에 관한 기본법」 제48조 제1항에 따른 경우에 한하여 무기를 사용할 수 있다.',
          diffHtmlNew: '초병의 정당한 명령에 응하지 않는 사람 <span class="diff-ins">또는 기지 방호구역에 침입한 미인가 무인비행체 등</span>에 대해서는 「군인의 지위 및 복무에 관한 기본법」 제48조 제1항에 따른 <span class="diff-ins">요건과 절차</span>에 한하여 <span class="diff-ins">무력화 장비 또는</span> 무기를 사용할 수 있다.',
          graceDaysLeft: null
        },
        {
          id: 's3-af1',
          nodeId: 'AF-1',
          articleNo: '제41조(기지 경계 초병 무기사용 기준)',
          tier: 3,
          originalTier: 3,
          status: 'pending',
          detectionType: 'explicit',
          detectionLabel: '명시적 인용 (법 제48조① 및 부대관리훈령 제82조)',
          confidence: 98,
          ownerBillet: '공군본부 작전참모부 기지방호과 / 법무실',
          tierReason: '공군 항공작전기지 방호 및 활주로 안전과 직결된 고위험 규정. 시행일 D-30 내 미조치 시 참모부 차장 자동 에스컬레이션 대상.',
          crossConflict: { status: 'warn', message: '⚠️ 공군 대드론 체계 운용지침과의 중복·상충 여부 작전검토 필수.' },
          rationale: '상위 법률 개정에 따른 공군 기지 경계 초병의 대드론 대응 및 무기사용 세부 절차를 작전·법무 합동 심의로 반영.',
          oldText: '① 기지 외곽 및 위병소 초병은 「군인의 지위 및 복무에 관한 기본법」 제48조 제1항 및 「부대관리훈령」 제82조에 따라 최소한의 범위에서 무기를 사용한다.',
          newText: '① 기지 외곽 및 위병소 초병은 「군인의 지위 및 복무에 관한 기본법」 제48조 제1항 및 「부대관리훈령」 제82조에 따라 최소한의 범위에서 무기를 사용하며, 미인가 무인비행체 대응 시 기지 대드론 대응 절차를 우선 적용한다.',
          diffHtmlOld: '① 기지 외곽 및 위병소 초병은 「군인의 지위 및 복무에 관한 기본법」 제48조 제1항 및 「부대관리훈령」 제82조에 따라 최소한의 범위에서 무기를 사용한다.',
          diffHtmlNew: '① 기지 외곽 및 위병소 초병은 「군인의 지위 및 복무에 관한 기본법」 제48조 제1항 및 「부대관리훈령」 제82조에 따라 최소한의 범위에서 무기를 사용하며, <span class="diff-ins">미인가 무인비행체 대응 시 기지 대드론 대응 절차를 우선 적용한다.</span>',
          graceDaysLeft: null
        },
        {
          id: 's3-wing1',
          nodeId: 'WING-1',
          articleNo: '제21조(비행단 위병소 초병 근무수칙)',
          tier: 3,
          originalTier: 3,
          status: 'pending',
          detectionType: 'semantic',
          detectionLabel: '숨은 참조 포착 · AI 의미 매칭 95% ("관련 법령" 모호 인용)',
          confidence: 95,
          ownerBillet: '제○○전투비행단 기지방호전대 작전과 (지휘관 결재 필수)',
          tierReason: '비행단 위병소 근무수칙이 "3회 구두 경고 후"로 고정되어 있어, 고속 침입 무인비행체(드론) 대응 시 상위법 개정 취지와 현장 충돌 우려. 개정 완료 전까지 장병 뷰어에 긴급 경고 오버레이 유지.',
          crossConflict: { status: 'warn', message: '⚠️ 기존 "3회 구두 경고" 일괄 적용 문구가 신규 무인비행체 예외조항과 충돌 감지됨.' },
          rationale: '비행단 위병소 현장 초병의 혼선을 방지하기 위해 정식 지휘관 결재 전까지 라이브 경고 배너를 우선 표출하고, 정식 심의를 통해 근무수칙을 현행화함.',
          oldText: '① 위병소 초병은 미인가 차량·인원 침입 시 3회 구두 경고 후 정당한 명령 불응 시에만 관련 법령에 따라 제지·무기사용 절차를 적용한다.',
          newText: '① 위병소 초병은 미인가 차량·인원 침입 시 3회 구두 경고 후 정당한 명령 불응 시 관련 법령에 따라 제지·무기사용 절차를 적용하되, 미인가 무인비행체 침입 시에는 「군인의 지위 및 복무에 관한 기본법」 제48조의 예외 절차 및 기지 지휘통제실 지시에 따른다.',
          diffHtmlOld: '① 위병소 초병은 미인가 차량·인원 침입 시 3회 구두 경고 후 정당한 명령 불응 시에만 <span class="diff-del">관련 법령</span>에 따라 제지·무기사용 절차를 적용한다.',
          diffHtmlNew: '① 위병소 초병은 미인가 차량·인원 침입 시 3회 구두 경고 후 정당한 명령 불응 시 관련 법령에 따라 제지·무기사용 절차를 적용하되, <span class="diff-ins">미인가 무인비행체 침입 시에는 「군인의 지위 및 복무에 관한 기본법」 제48조의 예외 절차 및 기지 지휘통제실 지시에 따른다.</span>',
          graceDaysLeft: null
        }
      ]
    },

    custom: null
  };
}

function initCustomScenario(preset = 'prenatal', newValue = 15) {
  if (preset === 'prenatal') {
    return {
      id: 'custom',
      shortTitle: '④ 직접 개정 시뮬레이션',
      badge: 'Custom · 실시간',
      badgeClass: 'badge-primary',
      summary: `임신검진 동행휴가 10일 → ${newValue}일`,
      leadTimeLabel: '실시간 감지 → 14일 유예 자동반영',
      upstreamNodeId: 'DEC-1',
      upstreamArticleNo: '제12조(청원휴가) ⑭',
      upstreamTitle: '[시뮬레이션] 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조 ⑭ 개정',
      upstreamMeta: `발표 현장 즉석 시뮬레이션 · 임신검진 동행휴가 10일 → ${newValue}일 확대`,
      upstreamOld: '남성 군인은 배우자의 임신기간 중 검진에 동행하기 위해 10일의 범위에서 임신검진 동행휴가를 사용할 수 있다.',
      upstreamNew: `남성 군인은 배우자의 임신기간 중 검진에 동행하기 위해 ${newValue}일의 범위에서 임신검진 동행휴가를 사용할 수 있다.`,
      activeEdges: [['DEC-1', 'AF-1'], ['AF-1', 'WING-1']],
      impacts: [
        {
          id: 'c-af1',
          nodeId: 'AF-1',
          articleNo: '제14조(청원휴가 일수 기준)',
          tier: 1,
          originalTier: 1,
          status: 'pending',
          detectionType: 'explicit',
          detectionLabel: '명시적 인용 감지 (「시행령」 제12조 ⑭)',
          confidence: 99,
          ownerBillet: '공군본부 인사참모부 병영정책담당',
          tierReason: `확정 수치(10일 → ${newValue}일)의 단순 상위법 연동으로 Tier 1(유예 자동 현행화) 판정.`,
          crossConflict: { status: 'pass', message: '타 규정 충돌 없음.' },
          rationale: `시행령 제12조 제14항 개정에 따라 임신검진 동행휴가 한도를 ${newValue}일로 즉시 현행화.`,
          oldText: '① 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조에 따른 배우자 출산 청원휴가는 10일(다태아 출산 시 15일)을 부여한다. ② 배우자 임신검진 동행휴가는 10일 범위 내에서 승인할 수 있다.',
          newText: `① 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조에 따른 배우자 출산 청원휴가는 10일(다태아 출산 시 15일)을 부여한다. ② 배우자 임신검진 동행휴가는 ${newValue}일 범위 내에서 승인할 수 있다.`,
          diffHtmlOld: '② 배우자 임신검진 동행휴가는 <span class="diff-del">10일</span> 범위 내에서 승인할 수 있다.',
          diffHtmlNew: `② 배우자 임신검진 동행휴가는 <span class="diff-ins">${newValue}일</span> 범위 내에서 승인할 수 있다.`,
          graceDaysLeft: 14
        },
        {
          id: 'c-wing1',
          nodeId: 'WING-1',
          articleNo: '제8조(출산·검진 휴가 세부절차)',
          tier: 1,
          originalTier: 1,
          status: 'pending',
          detectionType: 'semantic',
          detectionLabel: '숨은 참조 포착 · AI 의미 매칭 97%',
          confidence: 97,
          ownerBillet: '제○○전투비행단 인사처 복무담당',
          tierReason: '상위법 명칭이 생략된 비행단 예규 내 "임신검진 동행휴가 10일" 문구를 의미 매칭으로 포착. Tier 1 자동 현행화 분류.',
          crossConflict: { status: 'pass', message: '비행단 휴가운영 내규와 충돌 없음.' },
          rationale: `상위 시행령 및 공군 규정 변경(${newValue}일)에 맞춰 비행단 예규 수치 자동 동기화.`,
          oldText: '① 소속 간부 및 병이 배우자 출산으로 청원휴가를 신청하는 경우 출생증명서를 첨부하여 10일(쌍둥이 등 다태아 15일) 이내로 승인한다. ② 배우자 임신검진 동행휴가는 10일 이내로 분할 사용할 수 있다.',
          newText: `① 소속 간부 및 병이 배우자 출산으로 청원휴가를 신청하는 경우 출생증명서를 첨부하여 10일(쌍둥이 등 다태아 15일) 이내로 승인한다. ② 배우자 임신검진 동행휴가는 ${newValue}일 이내로 분할 사용할 수 있다.`,
          diffHtmlOld: '② 배우자 임신검진 동행휴가는 <span class="diff-del">10일</span> 이내로 분할 사용할 수 있다.',
          diffHtmlNew: `② 배우자 임신검진 동행휴가는 <span class="diff-ins">${newValue}일</span> 이내로 분할 사용할 수 있다.`,
          graceDaysLeft: 14
        }
      ]
    };
  }

  if (preset === 'medical') {
    return {
      id: 'custom',
      shortTitle: '④ 직접 개정 시뮬레이션',
      badge: 'Custom · 실시간',
      badgeClass: 'badge-primary',
      summary: `진료 청원휴가 연간 30일 → ${newValue}일`,
      leadTimeLabel: '공개 훈령 2종 + 비행단 예규 동시 추적',
      upstreamNodeId: 'DEC-1',
      upstreamArticleNo: '제12조(청원휴가) ① 1호',
      upstreamTitle: '[시뮬레이션] 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조 ① 1호 개정',
      upstreamMeta: `발표 현장 즉석 시뮬레이션 · 본인 진료 청원휴가 연간 30일 → ${newValue}일 확대`,
      upstreamOld: '본인이 부상 또는 질병으로 요양이 필요할 때: 연간 30일 이내 (초과 시 국방부장관이 정하는 바)',
      upstreamNew: `본인이 부상 또는 질병으로 요양이 필요할 때: 연간 ${newValue}일 이내 (초과 시 국방부장관이 정하는 바)`,
      activeEdges: [['DEC-1', 'DIR-2'], ['DEC-1', 'DIR-1'], ['DIR-2', 'WING-1']],
      impacts: [
        {
          id: 'c-dir2',
          nodeId: 'DIR-2',
          articleNo: '제4조(진료 청원휴가 부여 및 연장)',
          tier: 2,
          originalTier: 2,
          status: 'pending',
          detectionType: 'explicit',
          detectionLabel: '명시적 인용 감지 (「시행령」 제12조①1호 · 2021년 훈령)',
          confidence: 99,
          ownerBillet: '국방부 보건정책과 (공개 훈령)',
          tierReason: '2021년 이후 미개정 상태인 공개 훈령의 의무조사 심의 개시 기준(30일 초과)이 연동 변경되므로 간이 심의(Tier 2) 분류.',
          crossConflict: { status: 'pass', message: '부대관리훈령 제65조의2 제5항과 자동 정합 확인.' },
          rationale: `시행령 제12조제1항제1호의 요양 청원휴가 상한(${newValue}일) 개정에 따라 의무조사 심의 기준일수를 일괄 조정함.`,
          oldText: '① 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조제1항제1호에 따라 본인 부상·질병 요양을 위한 청원휴가는 연간 30일 이내로 부여하며, 30일 초과가 불가피한 경우 군병원 의무조사 심의를 거쳐 연장한다.',
          newText: `① 「군인의 지위 및 복무에 관한 기본법 시행령」 제12조제1항제1호에 따라 본인 부상·질병 요양을 위한 청원휴가는 연간 ${newValue}일 이내로 부여하며, ${newValue}일 초과가 불가피한 경우 군병원 의무조사 심의를 거쳐 연장한다.`,
          diffHtmlOld: '① …청원휴가는 연간 <span class="diff-del">30일</span> 이내로 부여하며, <span class="diff-del">30일</span> 초과가 불가피한 경우 군병원 의무조사 심의를 거쳐 연장한다.',
          diffHtmlNew: `① …청원휴가는 연간 <span class="diff-ins">${newValue}일</span> 이내로 부여하며, <span class="diff-ins">${newValue}일</span> 초과가 불가피한 경우 군병원 의무조사 심의를 거쳐 연장한다.`,
          graceDaysLeft: null
        },
        {
          id: 'c-wing1-med',
          nodeId: 'WING-1',
          articleNo: '제12조(진료 청원휴가 및 외박 운영)',
          tier: 1,
          originalTier: 1,
          status: 'pending',
          detectionType: 'semantic',
          detectionLabel: '숨은 참조 포착 · AI 의미 매칭 95%',
          confidence: 95,
          ownerBillet: '제○○전투비행단 인사처 / 항공의무대대',
          tierReason: '상위 시행령 및 보건훈령 기준과 동일한 수치(연간 30일)의 단순 연동으로 Tier 1 분류.',
          crossConflict: { status: 'pass', message: '항공우주의료원 소견서 첨부 절차와 충돌 없음.' },
          rationale: `상위법 요양 청원휴가 기준(${newValue}일)에 맞춰 비행단 예규 내 연간 한도를 현행화.`,
          oldText: '① 본인 질병·부상 요양 청원휴가는 연간 30일을 초과할 수 없으며 초과 시 항공우주의료원 소견서를 첨부한다. ② 병 외박은 기본 48시간(공휴일 포함 72시간)을 초과할 수 없다.',
          newText: `① 본인 질병·부상 요양 청원휴가는 연간 ${newValue}일을 초과할 수 없으며 초과 시 항공우주의료원 소견서를 첨부한다. ② 병 외박은 기본 48시간(공휴일 포함 72시간)을 초과할 수 없다.`,
          diffHtmlOld: '① 본인 질병·부상 요양 청원휴가는 연간 <span class="diff-del">30일</span>을 초과할 수 없으며 초과 시 항공우주의료원 소견서를 첨부한다.',
          diffHtmlNew: `① 본인 질병·부상 요양 청원휴가는 연간 <span class="diff-ins">${newValue}일</span>을 초과할 수 없으며 초과 시 항공우주의료원 소견서를 첨부한다.`,
          graceDaysLeft: 14
        }
      ]
    };
  }

  const holidayHrs = Number(newValue) + 24;
  return {
    id: 'custom',
    shortTitle: '④ 직접 개정 시뮬레이션',
    badge: 'Custom · 실시간',
    badgeClass: 'badge-primary',
    summary: `병 외박 허용시간 48h → ${newValue}h`,
    leadTimeLabel: '훈령 변경 → 비행단 예규 즉시 연동',
    upstreamNodeId: 'DIR-1',
    upstreamArticleNo: '제57조(병의 외출·외박) ②',
    upstreamTitle: '[시뮬레이션] 「부대관리훈령」 제57조(병의 외출·외박) ② 일부개정',
    upstreamMeta: `발표 현장 즉석 시뮬레이션 · 병 외박 허용시간 48시간 → ${newValue}시간(공휴일 포함 ${holidayHrs}시간)`,
    upstreamOld: '외박은 48시간을 초과할 수 없다. 다만, 공휴일(토요일 포함)이 포함될 경우에는 72시간까지 허가할 수 있다.',
    upstreamNew: `외박은 ${newValue}시간을 초과할 수 없다. 다만, 공휴일(토요일 포함)이 포함될 경우에는 ${holidayHrs}시간까지 허가할 수 있다.`,
    activeEdges: [['DIR-1', 'AF-1'], ['DIR-1', 'WING-1'], ['AF-1', 'WING-1']],
    impacts: [
      {
        id: 'c-wing1-ov',
        nodeId: 'WING-1',
        articleNo: '제12조(진료 청원휴가 및 외박 운영)',
        tier: 2,
        originalTier: 2,
        status: 'pending',
        detectionType: 'semantic',
        detectionLabel: '의미적 연관 탐지 (매칭 96% · 외박 허용시간)',
        confidence: 96,
        ownerBillet: '제○○전투비행단 인사처 병영생활담당',
        tierReason: '병 외박 시간 확대는 부대 당직·비상대기 인력 운용과 연관되므로 지휘·인사 검토가 필요한 Tier 2 간이 심의로 분류.',
        crossConflict: { status: 'warn', message: '⚠️ 비행단 비상소집 응소율(영내 잔류인원 비율) 내규 동시 점검 권고.' },
        rationale: `부대관리훈령 제57조 개정에 따라 비행단 병 외박 허용시간 기준을 ${newValue}시간(공휴일 포함 ${holidayHrs}시간)으로 현행화.`,
        oldText: '① 본인 질병·부상 요양 청원휴가는 연간 30일을 초과할 수 없으며 초과 시 항공우주의료원 소견서를 첨부한다. ② 병 외박은 기본 48시간(공휴일 포함 72시간)을 초과할 수 없다.',
        newText: `① 본인 질병·부상 요양 청원휴가는 연간 30일을 초과할 수 없으며 초과 시 항공우주의료원 소견서를 첨부한다. ② 병 외박은 기본 ${newValue}시간(공휴일 포함 ${holidayHrs}시간)을 초과할 수 없다.`,
        diffHtmlOld: '② 병 외박은 기본 <span class="diff-del">48시간</span>(공휴일 포함 <span class="diff-del">72시간</span>)을 초과할 수 없다.',
        diffHtmlNew: `② 병 외박은 기본 <span class="diff-ins">${newValue}시간</span>(공휴일 포함 <span class="diff-ins">${holidayHrs}시간</span>)을 초과할 수 없다.`,
        graceDaysLeft: null
      }
    ]
  };
}

// =============================================================================
// 3. STATE & HELPERS
// =============================================================================
let scenarios = createInitialScenarios();
scenarios.custom = initCustomScenario('prenatal', 15);
let activeScenarioId = 's1';
let selectedNodeId = 'AF-1';
let activeTab = 'workbench';
let viewerDocId = 'WING-1';
let viewerCompareOpen = {};
let editingImpactId = null;
let auditLogs = [];

function nowStamp() {
  return new Date().toTimeString().slice(0, 8);
}

function pushLog(entry) {
  auditLogs.unshift({
    id: 'log-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    time: nowStamp(),
    ...entry
  });
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

function getActiveScenario() {
  return scenarios[activeScenarioId];
}

function getImpactByNode(nodeId) {
  return getActiveScenario().impacts.find(i => i.nodeId === nodeId) || null;
}

function isSyncedStatus(st) {
  return st === 'synced' || st === 'auto_applied' || st === 'approved';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// =============================================================================
// 4. INTERACTIVE ACTIONS
// =============================================================================
function selectScenario(sid) {
  activeScenarioId = sid;
  editingImpactId = null;
  const sc = getActiveScenario();
  const firstPending = sc.impacts.find(i => !isSyncedStatus(i.status)) || sc.impacts[0];
  selectedNodeId = firstPending ? firstPending.nodeId : sc.upstreamNodeId;
  viewerDocId = firstPending ? firstPending.nodeId : 'WING-1';

  const customPanel = document.getElementById('custom-panel');
  customPanel.classList.toggle('hidden', sid !== 'custom');

  pushLog({
    type: 'detect',
    scenarioId: sid,
    nodeId: sc.upstreamNodeId,
    title: `상위 법령 변경 감지 · ${sc.shortTitle}`,
    detail: `${sc.upstreamTitle} → 영향 하위 조문 ${sc.impacts.length}건 자동 식별`,
    actor: 'AI 감지 엔진 (OPEN LAW MCP)',
    rollbackImpactId: null
  });
  renderAll();
}

function selectGraphNode(nodeId) {
  selectedNodeId = nodeId;
  editingImpactId = null;
  renderGraph();
  renderWorkbenchDetail();
}

function switchTab(tab) {
  activeTab = tab;
  ['workbench', 'viewer', 'audit'].forEach(t => {
    document.getElementById('tab-' + t).dataset.active = String(t === tab);
    document.getElementById('view-' + t).classList.toggle('hidden', t !== tab);
  });
  if (tab === 'viewer') renderViewer();
  if (tab === 'audit') renderAudit();
}

function approveImpact(impactId, mode) {
  const sc = getActiveScenario();
  const imp = sc.impacts.find(i => i.id === impactId);
  if (!imp) return;

  if (mode === 'auto') {
    let day = imp.graceDaysLeft || 14;
    const btn = document.getElementById('btn-auto-sim');
    if (btn) btn.disabled = true;
    const timer = setInterval(() => {
      day -= 2;
      if (day <= 0) {
        clearInterval(timer);
        imp.graceDaysLeft = 0;
        imp.status = 'auto_applied';
        imp.appliedAt = nowStamp();
        imp.appliedBy = 'Tier 1 14일 유예 경과 (사전 위임 자동 현행화)';
        pushLog({
          type: 'auto',
          scenarioId: sc.id,
          nodeId: imp.nodeId,
          title: `[Tier 1 자동 현행화] ${BASE_DOCS[imp.nodeId].title} ${imp.articleNo}`,
          detail: '14일 이의제기 유예기간 만료 → 사전 위임 범위 내 자동 발령 및 라이브 규정 반영 완료',
          actor: 'A-LRS 자동발령 엔진',
          rollbackImpactId: imp.id
        });
        showToast(`Tier 1 자동 현행화 완료: ${BASE_DOCS[imp.nodeId].title}`);
        renderAll();
      } else {
        imp.graceDaysLeft = day;
        const bar = document.getElementById('grace-progress-bar');
        const lbl = document.getElementById('grace-day-label');
        if (bar) bar.style.width = `${Math.round(((14 - day) / 14) * 100)}%`;
        if (lbl) lbl.textContent = `유예기간 D-${day} (이의 없음)…`;
      }
    }, 120);
    return;
  }

  if (mode === 'instant_t1') {
    imp.graceDaysLeft = 0;
    imp.status = 'approved';
    imp.appliedAt = nowStamp();
    imp.appliedBy = '소관 담당자 즉시 승인';
    pushLog({
      type: 'approve',
      scenarioId: sc.id,
      nodeId: imp.nodeId,
      title: `[Tier 1 즉시 승인] ${BASE_DOCS[imp.nodeId].title} ${imp.articleNo}`,
      detail: '유예기간 만료 전 담당자 확인·즉시 승인 완료',
      actor: imp.ownerBillet,
      rollbackImpactId: imp.id
    });
    showToast(`즉시 현행화 완료: ${BASE_DOCS[imp.nodeId].title}`);
    renderAll();
    return;
  }

  if (mode === 'fast_t2') {
    imp.status = 'approved';
    imp.appliedAt = nowStamp();
    imp.appliedBy = '담당자·법무검토관 원클릭 간이 심의 완료';
    pushLog({
      type: 'approve',
      scenarioId: sc.id,
      nodeId: imp.nodeId,
      title: `[Tier 2 간이 심의 승인] ${BASE_DOCS[imp.nodeId].title} ${imp.articleNo}`,
      detail: 'AI 신·구조문대비표 검토 및 법무검토관 패스트트랙 승인 → 라이브 규정 반영',
      actor: imp.ownerBillet,
      rollbackImpactId: imp.id
    });
    showToast(`간이 심의 승인 완료: ${BASE_DOCS[imp.nodeId].title}`);
    renderAll();
    return;
  }

  if (mode === 'formal_queue') {
    imp.status = 'formal_review';
    pushLog({
      type: 'formal',
      scenarioId: sc.id,
      nodeId: imp.nodeId,
      title: `[Tier 3 정식 심의 회부] ${BASE_DOCS[imp.nodeId].title} ${imp.articleNo}`,
      detail: '법무심의위원회 정식 안건 상정(D-30 추적) · 완료 전까지 현장 뷰어 긴급 경고 배너 유지',
      actor: imp.ownerBillet,
      rollbackImpactId: null
    });
    showToast('정식 법무심의 회부 완료 (현장 경고 오버레이 유지 중)');
    renderAll();
    return;
  }

  if (mode === 'formal_approve') {
    imp.status = 'approved';
    imp.appliedAt = nowStamp();
    imp.appliedBy = '정식 법무심의 및 지휘관 최종 결재 완료';
    pushLog({
      type: 'approve',
      scenarioId: sc.id,
      nodeId: imp.nodeId,
      title: `[Tier 3 최종 결재 완료] ${BASE_DOCS[imp.nodeId].title} ${imp.articleNo}`,
      detail: '법무·작전 정식 심의 및 지휘관 최종 결재로 현행화 완료 (현장 경고 배너 자동 해제)',
      actor: '지휘관 / 법무심의위원회',
      rollbackImpactId: imp.id
    });
    showToast(`정식 결재 및 현행화 완료: ${BASE_DOCS[imp.nodeId].title}`);
    renderAll();
  }
}

function escalateTier(impactId, targetTier) {
  const sc = getActiveScenario();
  const imp = sc.impacts.find(i => i.id === impactId);
  if (!imp) return;
  const prev = imp.tier;
  imp.tier = targetTier;
  imp.status = 'pending';
  imp.graceDaysLeft = null;
  pushLog({
    type: 'escalate',
    scenarioId: sc.id,
    nodeId: imp.nodeId,
    title: `[위험도 상향] Tier ${prev} → Tier ${targetTier} (${BASE_DOCS[imp.nodeId].title})`,
    detail: targetTier === 2
      ? '담당자 이의제기로 자동 반영 중지 → 간이 심의 트랙으로 전환'
      : '법무·지휘 판단 필요로 정식 심의 트랙(Tier 3) 상향 · 자동 반영 차단',
    actor: imp.ownerBillet,
    rollbackImpactId: null
  });
  showToast(`Tier ${targetTier}로 상향되었습니다 (자동 반영 중지).`);
  renderAll();
}

function toggleEditDraft(impactId) {
  editingImpactId = editingImpactId === impactId ? null : impactId;
  renderWorkbenchDetail();
}

function saveEditedDraft(impactId) {
  const sc = getActiveScenario();
  const imp = sc.impacts.find(i => i.id === impactId);
  const ta = document.getElementById('draft-editor-ta');
  if (!imp || !ta) return;
  const edited = ta.value.trim();
  if (!edited) return;
  imp.newText = edited;
  imp.diffHtmlNew = `<span class="diff-ins">${escapeHtml(edited)}</span> <span class="muted-note">(담당자 수정 반영)</span>`;
  editingImpactId = null;
  pushLog({
    type: 'edit',
    scenarioId: sc.id,
    nodeId: imp.nodeId,
    title: `[개정안 문구 수정] ${BASE_DOCS[imp.nodeId].title} ${imp.articleNo}`,
    detail: '담당자가 AI 생성 개정안 초안을 직접 보완함',
    actor: imp.ownerBillet,
    rollbackImpactId: null
  });
  showToast('개정안 문구가 수정되었습니다.');
  renderWorkbenchDetail();
}

function rollbackImpact(scenarioId, impactId) {
  const sc = scenarios[scenarioId];
  if (!sc) return;
  const imp = sc.impacts.find(i => i.id === impactId);
  if (!imp) return;
  imp.status = 'pending';
  imp.tier = imp.originalTier;
  imp.graceDaysLeft = imp.tier === 1 ? 14 : null;
  imp.appliedAt = null;
  pushLog({
    type: 'rollback',
    scenarioId,
    nodeId: imp.nodeId,
    title: `[1-Click 롤백 완료] ${BASE_DOCS[imp.nodeId].title} ${imp.articleNo}`,
    detail: '개정 이전 원문으로 즉시 복원되었으며, 현장 뷰어 경고 배너가 다시 활성화됨',
    actor: '규정관리관 (Audit Rollback)',
    rollbackImpactId: null
  });
  showToast('이전 버전으로 즉시 복원(롤백)되었습니다.');
  renderAll();
}

function onCustomPresetChange() {
  const preset = document.getElementById('custom-preset').value;
  const slider = document.getElementById('custom-slider');
  if (preset === 'prenatal') {
    slider.min = 11; slider.max = 25; slider.value = 15;
  } else if (preset === 'medical') {
    slider.min = 35; slider.max = 60; slider.value = 45;
  } else {
    slider.min = 54; slider.max = 72; slider.value = 60;
  }
  onCustomSliderInput();
}

function onCustomSliderInput() {
  const preset = document.getElementById('custom-preset').value;
  const val = document.getElementById('custom-slider').value;
  document.getElementById('custom-val-label').textContent = val + (preset === 'overnight' ? '시간' : '일');
}

function applyCustomSimulation() {
  const preset = document.getElementById('custom-preset').value;
  const val = document.getElementById('custom-slider').value;
  scenarios.custom = initCustomScenario(preset, val);
  activeScenarioId = 'custom';
  const sc = scenarios.custom;
  selectedNodeId = sc.impacts[0].nodeId;
  viewerDocId = sc.impacts[0].nodeId;
  pushLog({
    type: 'detect',
    scenarioId: 'custom',
    nodeId: sc.upstreamNodeId,
    title: `[즉석 시뮬레이션 발령] ${sc.summary}`,
    detail: `${sc.upstreamTitle} → 하위 규정 ${sc.impacts.length}건 실시간 영향 분석 완료`,
    actor: '시연자 (Custom Trigger)',
    rollbackImpactId: null
  });
  showToast(`실시간 개정 발령 완료: ${sc.summary}`);
  renderAll();
}

function resetAllScenarios() {
  scenarios = createInitialScenarios();
  scenarios.custom = initCustomScenario('prenatal', 15);
  activeScenarioId = 's1';
  selectedNodeId = 'AF-1';
  viewerDocId = 'WING-1';
  editingImpactId = null;
  auditLogs = [];
  pushLog({
    type: 'detect',
    scenarioId: 's1',
    nodeId: 'DEC-1',
    title: '시스템 초기화 · 상위 법령 변경 감지 대기',
    detail: '국가법령정보센터(공개 법령) 1번 라인(병영·복무) 4계층 의존성 그래프 로드 완료',
    actor: 'A-LRS 시스템',
    rollbackImpactId: null
  });
  document.getElementById('custom-panel').classList.add('hidden');
  switchTab('workbench');
  renderAll();
  showToast('모든 시연 시나리오가 초기 상태로 복원되었습니다.');
}

function jumpToViewer(nodeId) {
  viewerDocId = nodeId;
  switchTab('viewer');
}

// =============================================================================
// 5. RENDERERS
// =============================================================================
function renderAll() {
  renderScenarios();
  renderKPIs();
  renderUpstreamBanner();
  renderGraph();
  renderWorkbenchDetail();
  if (activeTab === 'viewer') renderViewer();
  if (activeTab === 'audit') renderAudit();
}

function renderScenarios() {
  const container = document.getElementById('scenario-list');
  const order = ['s1', 's2', 's3', 'custom'];
  container.innerHTML = order.map(id => {
    const sc = scenarios[id];
    const active = id === activeScenarioId;
    const doneCount = sc.impacts.filter(i => isSyncedStatus(i.status)).length;
    const total = sc.impacts.length;
    return `
      <button type="button" data-active="${active}" class="scenario-btn" onclick="selectScenario('${id}')">
        <div class="scenario-top">
          <span class="scenario-title">${sc.shortTitle}</span>
          <span class="badge ${sc.badgeClass}">${sc.badge}</span>
        </div>
        <div class="scenario-summary">${sc.summary}</div>
        <div class="scenario-foot">
          <span>영향 조문 ${total}건</span>
          <strong class="tabular ${doneCount === total ? 'text-success' : ''}">${doneCount}/${total} 현행화</strong>
        </div>
      </button>
    `;
  }).join('');
}

function renderKPIs() {
  const sc = getActiveScenario();
  const total = sc.impacts.length;
  const done = sc.impacts.filter(i => isSyncedStatus(i.status)).length;
  const pending = total - done;
  const semanticCount = sc.impacts.filter(i => i.detectionType === 'semantic').length;

  document.getElementById('kpi-upstream').textContent = sc.summary;
  document.getElementById('kpi-progress').textContent = `${done} / ${total} 완료`;
  const pb = document.getElementById('kpi-pending-badge');
  if (pending === 0) {
    pb.textContent = '전량 현행화';
    pb.className = 'badge badge-success';
  } else {
    pb.textContent = `미현행화 ${pending}`;
    pb.className = 'badge badge-warning';
  }

  document.getElementById('kpi-semantic').textContent = `${semanticCount}건 (미인용 예규 포착)`;
  document.getElementById('kpi-leadtime').textContent = sc.leadTimeLabel;

  document.getElementById('tab-badge-pending').textContent = pending;
  document.getElementById('tab-badge-logs').textContent = auditLogs.length;

  const overlayBadge = document.getElementById('tab-badge-overlay');
  if (pending > 0) {
    overlayBadge.textContent = `경고 ${pending}건 활성`;
    overlayBadge.className = 'badge badge-warning';
  } else {
    overlayBadge.textContent = '전량 최신';
    overlayBadge.className = 'badge badge-success';
  }
}

function renderUpstreamBanner() {
  const sc = getActiveScenario();
  document.getElementById('upstream-banner').innerHTML = `
    <div class="upstream-top">
      <div>
        <div class="badge-row">
          <span class="badge badge-primary">상위 법령 변경 감지됨</span>
          <span class="muted-note">${sc.upstreamMeta}</span>
        </div>
        <div class="upstream-title">${sc.upstreamTitle}</div>
      </div>
      <button type="button" class="btn btn-secondary shrink-0" onclick="jumpToViewer('${sc.impacts[0].nodeId}')">
        현장 장병 뷰어 경고 배너 보기 →
      </button>
    </div>
    <div class="two-col">
      <div class="sub-box">
        <div class="sub-box-title">개정 전 상위 기준</div>
        <div>${sc.upstreamOld}</div>
      </div>
      <div class="sub-box">
        <div class="sub-box-title primary">개정 후 상위 기준 (현행 발령)</div>
        <div><strong>${sc.upstreamNew}</strong></div>
      </div>
    </div>
  `;
}

function getNodeVisualState(nodeId) {
  const sc = getActiveScenario();
  if (nodeId === sc.upstreamNodeId) {
    return { kind: 'upstream', stroke: 'var(--primary)', pillText: '개정 발령', pillClass: 'badge-primary' };
  }
  const imp = getImpactByNode(nodeId);
  if (!imp) {
    return { kind: 'idle', stroke: 'var(--border)', pillText: '정상', pillClass: 'badge-neutral' };
  }
  if (isSyncedStatus(imp.status)) {
    return { kind: 'synced', stroke: 'var(--success)', pillText: '현행화 완료', pillClass: 'badge-success' };
  }
  if (imp.tier === 3) {
    return { kind: 'tier3', stroke: 'var(--error)', pillText: imp.status === 'formal_review' ? '정식심의 중' : 'Tier 3 차단', pillClass: 'badge-error' };
  }
  if (imp.tier === 2) {
    return { kind: 'tier2', stroke: 'var(--warning)', pillText: 'Tier 2 심의', pillClass: 'badge-warning' };
  }
  return { kind: 'tier1', stroke: 'var(--warning)', pillText: `Tier 1 (D-${imp.graceDaysLeft})`, pillClass: 'badge-warning' };
}

function renderGraph() {
  const sc = getActiveScenario();
  const activeEdgeSet = new Set(sc.activeEdges.map(([a, b]) => `${a}->${b}`));
  const nodeMap = Object.fromEntries(GRAPH_NODES.map(n => [n.id, n]));

  const edgesSvg = GRAPH_EDGES.map(edge => {
    const a = nodeMap[edge.from];
    const b = nodeMap[edge.to];
    const key = `${edge.from}->${edge.to}`;
    const isActive = activeEdgeSet.has(key);

    let x1 = a.x, y1 = a.y + a.h / 2;
    let x2 = b.x, y2 = b.y - b.h / 2;
    if (edge.from === 'AF-1' && edge.to === 'WING-1') {
      x1 = a.x + a.w / 2; y1 = a.y;
      x2 = b.x - b.w / 2; y2 = b.y;
    }
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    const pathD = (edge.from === 'AF-1' && edge.to === 'WING-1')
      ? `M ${x1} ${y1} L ${x2} ${y2}`
      : `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;

    let stroke = 'var(--border)';
    if (isActive) {
      const targetState = getNodeVisualState(edge.to);
      stroke = targetState.kind === 'synced' ? 'var(--success)'
        : targetState.kind === 'tier3' ? 'var(--error)'
        : 'var(--warning)';
    }

    const dash = edge.type === 'semantic' ? 'stroke-dasharray="5 4"' : '';
    const animClass = (isActive && getNodeVisualState(edge.to).kind !== 'synced') ? 'edge-flow' : '';

    return `
      <g>
        <path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="${isActive ? 2.5 : 1.5}" ${dash} class="${animClass}" opacity="${isActive ? 1 : 0.55}" />
        ${isActive ? `
          <rect x="${midX - 35}" y="${midY - 10}" width="70" height="20" rx="5" fill="var(--card)" stroke="${stroke}" stroke-width="1" />
          <text x="${midX}" y="${midY + 4}" text-anchor="middle" font-size="12" fill="var(--text)">${edge.type === 'semantic' ? '의미 탐지' : edge.label}</text>
        ` : ''}
      </g>
    `;
  }).join('');

  const nodesSvg = GRAPH_NODES.map(n => {
    const st = getNodeVisualState(n.id);
    const isSel = selectedNodeId === n.id;
    const x = n.x - n.w / 2;
    const y = n.y - n.h / 2;
    const strokeWidth = isSel ? 2.6 : (st.kind === 'idle' ? 1.2 : 2);
    const fill = isSel
      ? 'color-mix(in srgb, var(--primary) 10%, var(--card))'
      : 'var(--card)';

    const badgeColor = st.kind === 'upstream' ? 'var(--primary)'
      : st.kind === 'synced' ? 'var(--success)'
      : st.kind === 'tier3' ? 'var(--error)'
      : st.kind === 'idle' ? 'var(--muted)'
      : 'var(--warning)';

    return `
      <g onclick="selectGraphNode('${n.id}')" style="cursor:pointer;">
        <rect x="${x}" y="${y}" width="${n.w}" height="${n.h}" rx="10"
          fill="${fill}" stroke="${isSel ? 'var(--primary)' : st.stroke}" stroke-width="${strokeWidth}" />
        <circle cx="${x + 16}" cy="${y + 20}" r="5" fill="${badgeColor}" />
        <text x="${x + 28}" y="${y + 24}" font-size="12.5" font-weight="700" fill="var(--text)">${n.shortTitle}</text>
        <text x="${x + 28}" y="${y + 42}" font-size="12" fill="var(--muted)">${n.sub}</text>
        <text x="${x + n.w - 10}" y="${y + 42}" text-anchor="end" font-size="12" font-weight="700" fill="${badgeColor}">${st.pillText}</text>
      </g>
    `;
  }).join('');

  const quickList = sc.impacts.map(imp => {
    const doc = BASE_DOCS[imp.nodeId];
    const st = getNodeVisualState(imp.nodeId);
    const isSel = selectedNodeId === imp.nodeId;
    return `
      <button type="button" class="quick-node-btn ${isSel ? 'selected' : ''}" onclick="selectGraphNode('${imp.nodeId}')">
        <span class="truncate">${doc.title} · ${imp.articleNo}</span>
        <span class="badge ${st.pillClass} shrink-0">${st.pillText}</span>
      </button>
    `;
  }).join('');

  document.getElementById('graph-container').innerHTML = `
    <svg viewBox="0 0 612 430" class="graph-svg" role="img" aria-label="4계층 규정 의존성 지식그래프">
      ${edgesSvg}
      ${nodesSvg}
    </svg>
    <div class="quick-list-wrap">
      <div class="section-eyebrow">영향 하위 규정 빠른 선택 (${sc.impacts.length}건)</div>
      ${quickList}
    </div>
  `;
}

function renderWorkbenchDetail() {
  const container = document.getElementById('workbench-detail');
  const sc = getActiveScenario();
  const doc = BASE_DOCS[selectedNodeId];
  const imp = getImpactByNode(selectedNodeId);

  if (!imp) {
    const isUpstream = selectedNodeId === sc.upstreamNodeId;
    container.innerHTML = `
      <div class="view-stack animate-in">
        <div class="detail-head">
          <div class="detail-head-row">
            <div>
              <div class="muted-note">${doc.layerLabel} · ${doc.meta}</div>
              <h3 class="detail-title">${doc.title}</h3>
            </div>
            <span class="badge ${isUpstream ? 'badge-primary' : 'badge-neutral'}">
              ${isUpstream ? '상위 법령 변경 원천 노드' : '이번 개정 영향 없음'}
            </span>
          </div>
        </div>

        <div class="view-stack">
          ${doc.articles.map(a => `
            <div class="sub-box">
              <div class="sub-box-title">${a.no}</div>
              <div>${a.text}</div>
            </div>
          `).join('')}
        </div>

        <div class="sub-box detail-head-row">
          <span class="muted-note">영향받은 하위 규정의 AI 개정안을 검토하려면 경보 노드를 선택하세요.</span>
          <button type="button" class="btn btn-primary btn-sm" onclick="selectGraphNode('${sc.impacts[0].nodeId}')">
            첫 번째 영향 조문 검토 →
          </button>
        </div>
      </div>
    `;
    return;
  }

  const synced = isSyncedStatus(imp.status);
  const tierBadge = imp.tier === 1
    ? { label: 'Tier 1 · 단순·기계적 연동 (14일 유예 자동반영)', cls: 'badge-success' }
    : imp.tier === 2
    ? { label: 'Tier 2 · 절차·문구 보완 (패스트트랙 간이 심의)', cls: 'badge-warning' }
    : { label: 'Tier 3 · 중대 작전·안전·권리 (정식 심의 필수 · 자동반영 차단)', cls: 'badge-error' };

  const conflictBox = imp.crossConflict.status === 'pass'
    ? `<div class="alert-box badge-success">✓ 교차 충돌 검사 통과: ${imp.crossConflict.message}</div>`
    : `<div class="alert-box badge-warning">${imp.crossConflict.message}</div>`;

  let actionHtml = '';
  if (synced) {
    actionHtml = `
      <div class="action-box box-success">
        <div class="detail-head-row">
          <strong class="text-success">✓ 현행화 완료 (${imp.appliedBy || '정합성 검증 완료'})</strong>
          <div class="action-buttons">
            <button type="button" class="btn btn-card btn-sm" onclick="jumpToViewer('${imp.nodeId}')">라이브 뷰어에서 확인</button>
            ${imp.appliedAt ? `<button type="button" class="btn btn-err-text btn-sm" onclick="rollbackImpact('${sc.id}', '${imp.id}')">이전 버전 복원(롤백)</button>` : ''}
          </div>
        </div>
        <p class="muted-note">현장 장병용 라이브 규정 뷰어의 경고 오버레이가 해제되고 신규 조문이 즉시 반영되었습니다.</p>
      </div>
    `;
  } else if (imp.tier === 1) {
    const pct = Math.round(((14 - (imp.graceDaysLeft || 14)) / 14) * 100);
    actionHtml = `
      <div class="action-box">
        <div class="detail-head-row">
          <strong id="grace-day-label">사전 위임 자동반영 유예기간: D-${imp.graceDaysLeft} (이의 없을 시 자동 발령)</strong>
          <span class="muted-note">보직·부서장 이중 알림 발송됨</span>
        </div>
        <div class="progress-track">
          <div id="grace-progress-bar" class="progress-fill" style="width:${Math.max(8, pct)}%"></div>
        </div>
        <div class="action-buttons">
          <button id="btn-auto-sim" type="button" class="btn btn-primary" onclick="approveImpact('${imp.id}', 'auto')">14일 경과 시뮬레이션 (자동 현행화)</button>
          <button type="button" class="btn btn-card" onclick="approveImpact('${imp.id}', 'instant_t1')">담당자 즉시 승인</button>
          <button type="button" class="btn btn-warn-text" onclick="escalateTier('${imp.id}', 2)">이의제기 (Tier 2로 승격)</button>
        </div>
      </div>
    `;
  } else if (imp.tier === 2) {
    actionHtml = `
      <div class="action-box">
        <div class="detail-head-row">
          <strong>패스트트랙 간이 심의 (Human-in-the-Loop 필수)</strong>
          <span class="muted-note">AI 기안 90% 완료 · 검토 후 원클릭 발령</span>
        </div>
        <div class="action-buttons">
          <button type="button" class="btn btn-primary" onclick="approveImpact('${imp.id}', 'fast_t2')">담당자·법무검토관 원클릭 승인</button>
          <button type="button" class="btn btn-card" onclick="toggleEditDraft('${imp.id}')">${editingImpactId === imp.id ? '수정 닫기' : '개정안 문구 직접 수정'}</button>
          <button type="button" class="btn btn-err-text" onclick="escalateTier('${imp.id}', 3)">정식 심의(Tier 3) 상향</button>
        </div>
      </div>
    `;
  } else {
    actionHtml = `
      <div class="action-box box-error">
        <strong class="text-error">🔒 AI 자동 반영 원천 차단 — 정식 법무심의 및 지휘관 결재 필수</strong>
        <p class="muted-note">
          ${imp.status === 'formal_review'
            ? '정식 법무심의위원회에 상정되었습니다(시행일 D-30 추적 중). 결재 완료 전까지 현장 장병 뷰어에 긴급 경고 오버레이가 유지됩니다.'
            : '작전·무기사용·중대 권리의무 조항은 AI가 자동 개정할 수 없습니다. 대신 현장 착오를 막기 위해 장병 뷰어에 즉시 경고 배너를 표출합니다.'}
        </p>
        <div class="action-buttons">
          ${imp.status !== 'formal_review' ? `<button type="button" class="btn btn-err-text" onclick="approveImpact('${imp.id}', 'formal_queue')">정식 법무심의 회부 (D-30 에스컬레이션)</button>` : ''}
          <button type="button" class="btn btn-card" onclick="jumpToViewer('${imp.nodeId}')">현장 경고 오버레이 미리보기</button>
          <button type="button" class="btn btn-primary" onclick="approveImpact('${imp.id}', 'formal_approve')">지휘관 최종 결재 완료 (시연)</button>
        </div>
      </div>
    `;
  }

  const editorHtml = editingImpactId === imp.id ? `
    <div class="editor-box animate-in">
      <div class="field-label text-primary">AI 개정안 초안 직접 보완</div>
      <textarea id="draft-editor-ta" rows="3" class="editor-textarea">${escapeHtml(imp.newText)}</textarea>
      <div class="action-buttons" style="justify-content:flex-end;">
        <button type="button" class="btn btn-card btn-sm" onclick="toggleEditDraft('${imp.id}')">취소</button>
        <button type="button" class="btn btn-primary btn-sm" onclick="saveEditedDraft('${imp.id}')">수정안 저장</button>
      </div>
    </div>
  ` : '';

  container.innerHTML = `
    <div class="view-stack animate-in">
      <div class="detail-head">
        <div class="detail-head-row">
          <span class="badge ${tierBadge.cls}">${tierBadge.label}</span>
          <span class="muted-note">AI 신뢰도 <strong class="tabular">${imp.confidence}%</strong></span>
        </div>
        <div>
          <div class="muted-note">${doc.layerLabel} · 소관: ${imp.ownerBillet}</div>
          <h3 class="detail-title">${doc.title} — ${imp.articleNo}</h3>
        </div>
        <div>
          <span class="badge ${imp.detectionType === 'semantic' ? 'badge-primary' : 'badge-neutral'}">
            ${imp.detectionType === 'semantic' ? '★ ' : ''}${imp.detectionLabel}
          </span>
        </div>
      </div>

      <div class="view-stack" style="gap:8px;">
        <div class="detail-head-row">
          <strong>AI 자동 생성 신·구조문대비표</strong>
          <span class="muted-note">출처: 상위 법령 원문 기반 (환각 검증 완료)</span>
        </div>
        <div class="two-col">
          <div class="sub-box">
            <div class="sub-box-title sub-box-divider">현행 (개정 전)</div>
            <div>${imp.diffHtmlOld}</div>
          </div>
          <div class="sub-box">
            <div class="sub-box-title primary sub-box-divider">개정안 (AI 제안)</div>
            <div>${imp.diffHtmlNew}</div>
          </div>
        </div>
      </div>

      ${editorHtml}

      <div class="two-col">
        <div class="sub-box">
          <div class="sub-box-title">AI 자동 기안 개정이유서</div>
          <div class="muted-note" style="line-height:1.6;">${imp.rationale}</div>
        </div>
        <div class="sub-box">
          <div class="sub-box-title">위험도 등급 판정 근거</div>
          <div class="muted-note" style="line-height:1.6;">${imp.tierReason}</div>
        </div>
      </div>

      ${conflictBox}
      ${actionHtml}
    </div>
  `;
}

function renderViewer() {
  const sc = getActiveScenario();
  const docIds = ['LAW-1', 'DEC-1', 'DIR-1', 'DIR-2', 'AF-1', 'WING-1'];

  document.getElementById('viewer-doc-list').innerHTML = docIds.map(id => {
    const d = BASE_DOCS[id];
    const imp = getImpactByNode(id);
    const active = viewerDocId === id;
    let statusTag = '';
    if (id === sc.upstreamNodeId) {
      statusTag = '<span class="badge badge-primary shrink-0">상위개정</span>';
    } else if (imp) {
      statusTag = isSyncedStatus(imp.status)
        ? '<span class="badge badge-success shrink-0">최신화</span>'
        : '<span class="badge badge-warning shrink-0">경고배너</span>';
    }
    return `
      <button type="button" class="doc-item-btn ${active ? 'active' : ''}" onclick="viewerDocId='${id}'; renderViewer();">
        <div style="min-width:0;">
          <div class="muted-note" style="font-size:11.5px;">${d.layerLabel}</div>
          <div class="truncate" style="font-weight:700; font-size:12.5px; margin-top:2px;">${d.title}</div>
        </div>
        ${statusTag}
      </button>
    `;
  }).join('');

  const doc = BASE_DOCS[viewerDocId];
  const imp = getImpactByNode(viewerDocId);
  const isAffectedAndPending = imp && !isSyncedStatus(imp.status);
  const isAffectedAndSynced = imp && isSyncedStatus(imp.status) && imp.appliedAt;

  const articlesHtml = doc.articles.map(art => {
    const isTargetArticle = imp && art.no === imp.articleNo;
    let displayText = art.text;
    let bannerHtml = '';

    if (isTargetArticle && isAffectedAndPending) {
      const isOpen = !!viewerCompareOpen[imp.id];
      const isTier3 = imp.tier === 3;
      bannerHtml = `
        <div class="live-overlay ${isTier3 ? 'danger' : 'warn'}">
          <div class="detail-head-row">
            <strong>⚠️ [LIVE 경고 오버레이] 상위 법령 개정으로 본 조항은 현재 ${imp.tier === 3 ? '정식 심의' : '개정'} 진행 중입니다.</strong>
            <button type="button" class="btn btn-card btn-sm" onclick="viewerCompareOpen['${imp.id}']=!viewerCompareOpen['${imp.id}']; renderViewer();">
              ${isOpen ? '비교 접기' : '변경된 상위 기준 보기'}
            </button>
          </div>
          <div style="font-size:12.5px;">
            근거: <strong>${sc.upstreamTitle}</strong> — 정식 개정 발령 전이라도 현 시점에서는 변경된 상위 법령 기준이 우선 적용됩니다.
          </div>
          ${isOpen ? `
            <div class="overlay-preview">
              <strong class="text-primary">적용 예정 현행화 기준 (AI 연동 프리뷰)</strong>
              <div>${imp.diffHtmlNew}</div>
              <button type="button" class="link-btn" onclick="selectedNodeId='${imp.nodeId}'; switchTab('workbench');">
                심의 워크벤치에서 지금 승인/현행화 처리하기 →
              </button>
            </div>
          ` : ''}
        </div>
      `;
    } else if (isTargetArticle && isAffectedAndSynced) {
      displayText = imp.newText;
      bannerHtml = `
        <div class="live-overlay synced">
          <strong>✓ LIVE 현행화 완료 (${imp.appliedAt} · ${imp.appliedBy})</strong>
          <span>상위 법령과 100% 동기화됨</span>
        </div>
      `;
    } else if (viewerDocId === sc.upstreamNodeId && sc.upstreamArticleNo && art.no === sc.upstreamArticleNo) {
      bannerHtml = `
        <div class="live-overlay upstream">
          <strong>● 최근 개정 발령된 상위 기준 조문 (${sc.summary})</strong>
        </div>
      `;
      displayText = sc.upstreamNew;
    }

    return `
      <div class="article-card">
        ${bannerHtml}
        <div class="article-no">${art.no}</div>
        <p class="article-text">${displayText}</p>
      </div>
    `;
  }).join('');

  document.getElementById('viewer-doc-content').innerHTML = `
    <div class="detail-head">
      <div class="detail-head-row">
        <div>
          <div class="muted-note">${doc.layerLabel} · ${doc.meta}</div>
          <h3 class="detail-title">${doc.title}</h3>
          <div class="muted-note" style="margin-top:2px;">소관: ${doc.owner}</div>
        </div>
        ${doc.sourceType === 'public'
          ? '<span class="badge badge-neutral">국가법령정보센터 공개 원문</span>'
          : '<span class="badge badge-primary">해커톤 시연용 모의 하위 예규</span>'}
      </div>
    </div>
    <div class="view-stack">${articlesHtml}</div>
  `;
}

function renderAudit() {
  document.getElementById('audit-count-label').textContent = `총 ${auditLogs.length}건 기록됨`;
  document.getElementById('audit-log-list').innerHTML = auditLogs.map(log => {
    const badge = log.type === 'auto' || log.type === 'approve' ? { txt: '현행화 반영', cls: 'badge-success' }
      : log.type === 'rollback' ? { txt: '롤백 복원', cls: 'badge-error' }
      : log.type === 'escalate' || log.type === 'formal' ? { txt: '심의·상향', cls: 'badge-warning' }
      : { txt: '감지·기록', cls: 'badge-primary' };

    const canRollback = log.rollbackImpactId
      && scenarios[log.scenarioId]
      && isSyncedStatus((scenarios[log.scenarioId].impacts.find(i => i.id === log.rollbackImpactId) || {}).status);

    return `
      <div class="audit-row">
        <div style="display:flex; flex-direction:column; gap:4px; min-width:0;">
          <div class="audit-meta">
            <span class="mono-time tabular">${log.time}</span>
            <span class="badge ${badge.cls}">${badge.txt}</span>
            <strong>${log.title}</strong>
          </div>
          <div class="muted-note">${log.detail} · 처리 주체: ${log.actor}</div>
        </div>
        ${canRollback ? `<button type="button" class="btn btn-err-text btn-sm shrink-0" onclick="rollbackImpact('${log.scenarioId}', '${log.rollbackImpactId}')">1-Click 롤백</button>` : ''}
      </div>
    `;
  }).join('');
}

// Boot
initTheme();
pushLog({
  type: 'detect',
  scenarioId: 's1',
  nodeId: 'DEC-1',
  title: '상위 법령 변경 감지 · ① 출산휴가 확대',
  detail: '「군인의 지위 및 복무에 관한 기본법 시행령」 제12조 ① 5호 (10일 → 20일) 감지 · 하위 조문 3건 분석 완료',
  actor: 'AI 감지 엔진 (OPEN LAW MCP)',
  rollbackImpactId: null
});
renderAll();
