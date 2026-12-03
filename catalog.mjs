const groups = {
  age: ['6~9세','10~12세','13~15세','16~18세','19~24세','25~29세','30~34세','35~39세','40~44세','45~49세','50~54세','55~64세'],
  job: ['경영기획','인사','재무·회계','총무','구매·조달','국내영업','해외영업','고객상담','마케팅','홍보·PR','상품기획·MD','프로젝트 관리','소프트웨어 개발','데이터 분석','UX·UI 디자인','영상 제작·편집','연구개발','생산·제조','품질관리','물류·유통','교육·강의','보건·의료','매장 운영','학생'],
  attitude: ['시간 절약','사용 편의','가격 민감','품질 중시','정보 비교','후기 중시','브랜드 신뢰','디자인 중시','안전성 중시','지속가능성 중시','새로움 선호','익숙한 방식 선호'],
  context: ['출퇴근 중','등하교 중','점심시간','업무 중 짧은 휴식','퇴근 후','주말 여가','잠들기 전','외출 준비 중','집안일을 하는 중','이동 중 대기','일정이 몰린 시기','새 제품이 필요한 시점'],
  habit: ['첫 화면만 확인','짧은 영상 선호','자막 위주 시청','나중에 보려고 저장','친구에게 공유','댓글 확인','검색으로 추가 확인','여러 브랜드 비교','체험판 먼저 사용','할인 시점 기다림','장바구니에 담아둠','기존 제품 계속 사용'],
  content: ['첫 화면에서 주제가 불명확함','내 상황과 관련이 적음','정보가 한꺼번에 많음','영상이 길게 느껴짐','자막을 읽기 어려움','광고처럼 느껴짐','근거를 찾기 어려움','다른 게시물과 차이가 적음','예시가 추상적임','전문용어가 많음','설명 순서가 헷갈림','다음 행동이 불분명함'],
  product: ['가격 대비 가치 불확실','추가 비용 불명확','품질에 대한 불안','사용법이 어려워 보임','내 환경과 맞는지 불확실','기존 제품과 차이 불명확','실제 후기가 부족함','배송 일정 불확실','교환·반품 조건 불명확','사후 지원에 대한 불안','개인정보 제공 부담','당장 필요성이 낮음'],
  evidence: ['핵심 요약','실제 사용 영상','유사한 상황의 활용 사례','단계별 사용법','총비용 안내','옵션 비교표','장단점 정리','실제 구매자 후기','체험 기회','배송 일정 안내','교환·반품 안내','개인정보 처리 안내'],
  action: ['끝까지 보기','게시물 저장','지인에게 공유','댓글로 질문','계정 팔로우','다른 게시물 보기','상세 페이지 확인','제품 비교','DM으로 문의','체험 신청','장바구니 담기','구매 검토'],
};

export const labels = {
  age: '연령대', job: '직무·역할', attitude: '성향', context: '이용 상황', habit: '소비 행동',
  content: '콘텐츠 반론', product: '제품 반론', evidence: '확인할 근거', action: '다음 행동',
};

const phrases = {
  content: ['첫 화면에서 무슨 이야기인지 바로 알기 어려워요','제 상황과 어떤 관련이 있는지 잘 모르겠어요','정보가 한꺼번에 많이 나오면 어디부터 봐야 할지 모르겠어요','영상이 길게 느껴져서 중간에 넘기게 돼요','자막을 읽기 어려워 내용을 놓쳐요','광고처럼 느껴지면 자연스럽게 넘기게 돼요','설명을 뒷받침하는 근거가 잘 보이지 않아요','다른 게시물에서 본 이야기와 어떤 차이가 있는지 모르겠어요','예시가 추상적이라 어떻게 활용할지 떠오르지 않아요','전문용어가 많으면 내용을 따라가기 어려워요','설명 순서가 헷갈려서 흐름을 놓쳐요','이 글을 본 다음에 무엇을 하면 되는지 모르겠어요'],
  product: ['가격만큼의 가치가 있을지 판단하기 어려워요','구매 후에 비용이 더 드는지 알기 어려워요','받아 보기 전에는 품질을 판단하기 어려워요','처음 사용할 때 방법을 익히기 어려울 것 같아요','제가 사용하는 환경에도 맞을지 궁금해요','지금 쓰는 것과 어떤 차이가 있는지 모르겠어요','실제 구매자가 어떻게 사용했는지 확인하기 어려워요','필요한 날짜까지 받을 수 있을지 모르겠어요','맞지 않을 때 교환하거나 반품할 수 있는지 궁금해요','문제가 생겼을 때 어떤 지원을 받을 수 있는지 모르겠어요','구매 과정에서 어떤 개인정보가 필요한지 신경 쓰여요','지금 바로 구매해야 할 이유가 떠오르지 않아요'],
  action: ['끝까지 볼 것 같아요','게시물을 저장해 둘 것 같아요','지인에게 공유할 것 같아요','댓글로 질문해 볼 것 같아요','계정을 팔로우할 것 같아요','다른 게시물도 볼 것 같아요','상세 페이지를 확인해 볼게요','다른 제품과 비교해 볼게요','DM으로 문의해 볼게요','체험을 신청해 볼게요','장바구니에 담아 둘 것 같아요','구매를 검토해 볼게요'],
  context: ['출퇴근 중에','등하교 중에','점심시간에','업무 중 잠깐 쉴 때','퇴근하고 나서','주말에 시간이 날 때','잠들기 전에','외출을 준비할 때','집안일을 하는 중에','이동 중에 기다릴 때','일정이 몰렸을 때','새 제품이 필요할 때'],
};

export const catalog = Object.entries(groups).flatMap(([group, names]) =>
  names.map((name, index) => ({
    id: `${group}-${index}`, group, name, phrase: phrases[group]?.[index] ?? name,
    reading: group === 'job' ? ({9:'홍보 피알',10:'상품기획 엠디',14:'유엑스 유아이 디자인'}[index] ?? '') : '',
    active: true,
  })));

const question = '우리 콘텐츠를 소비하거나 우리 제품에 대해 어떤 점이 가장 망설여지나요?';
export const prompts = {
  both: question, content: '이 콘텐츠를 넘기게 되는 이유는 무엇인가요?',
  product: '제품 구매를 미루게 되는 이유는 무엇인가요?',
  evidence: '어떤 정보가 있으면 판단하기 쉬울까요?', action: '어떤 조건에서 다음 행동을 할까요?',
};

export function questionType(text) {
  if (text === question) return 'both';
  if (/다음 행동|행동할|어떤 조건/.test(text)) return 'action';
  if (/후기|근거|확인|정보|비교표/.test(text)) return 'evidence';
  const content = /콘텐츠|게시물|영상|넘기|스크롤|저장/.test(text);
  const product = /제품|구매|가격|배송|반품|결제/.test(text);
  return content && product ? 'both' : content ? 'content' : product ? 'product' : '';
}

export function particle(word, pair, reading = '') {
  const last = (reading || word).normalize('NFC').match(/[가-힣A-Za-z0-9](?!.*[가-힣A-Za-z0-9])/u)?.[0];
  const pronunciation = {'0':'영','1':'일','2':'이','3':'삼','4':'사','5':'오','6':'육','7':'칠','8':'팔','9':'구', L:'엘', M:'엠', N:'엔', R:'알'};
  const letter = pronunciation[last?.toUpperCase()] ?? last ?? '';
  const code = letter.charCodeAt(0) - 0xac00;
  const ending = code >= 0 && code < 11172 ? code % 28 : 0;
  return word + pair.split('/')[ending && !(pair === '으로/로' && ending === 8) ? 0 : 1];
}

const attitudeContent = [2,9,5,6,6,6,5,4,6,6,7,8];
const attitudeProduct = [3,3,0,2,5,6,9,4,2,5,5,11];
const habitContent = [0,3,4,2,8,6,6,7,8,5,11,7];
const habitProduct = [4,3,3,11,4,6,6,5,4,0,1,5];
const contentEvidence = [0,2,0,0,0,7,7,6,2,3,3,0];
const productEvidence = [4,4,1,3,2,5,7,9,10,6,11,8];
const attitudeEvidence = [0,3,4,1,5,7,7,1,3,6,8,2];
const contextContent = { 'context-0': 0, 'context-1': 0, 'context-3': 2, 'context-9': 3, 'context-10': 2 };
const sentence = text => /[.!?]$/u.test(text) ? text : text + '.';

export function buildReply({ items, profile, type, target = '', alternative = false }) {
  const available = items.filter(item => item.active);
  const find = id => available.find(item => item.id === id);
  const choose = (group, index) => find(`${group}-${index}`) ?? available.find(item => item.group === group);
  const attitudes = (profile.attitude ?? []).map(find).filter(item => item?.group === 'attitude');
  const attitudeIndex = attitudes[0]?.id.split('-')[1];
  const evidencePreference = attitudes[1]?.id.split('-')[1];
  const habitIndex = find(profile.habit)?.id.split('-')[1];
  const contentIndex = habitContent[habitIndex] ?? attitudeContent[attitudeIndex] ?? contextContent[profile.context] ?? 0;
  const productIndex = habitProduct[habitIndex] ?? attitudeProduct[attitudeIndex] ?? 0;
  const context = find(profile.context);
  const tone = target.trim().replace(/[.!?]+$/u, '');
  const subject = tone ? `「${tone}」 관련 ` : '';
  const scopes = type === 'content' || type === 'product' ? [type] : ['content', 'product'];
  return scopes.map(scope => {
    const isContent = scope === 'content';
    const objection = find(profile[scope]) ?? choose(scope, isContent ? contentIndex : productIndex);
    const evidenceIndex = (isContent ? contentEvidence : productEvidence)[objection?.id.split('-')[1]] ?? 0;
    const preferenceIndex = attitudeEvidence[evidencePreference];
    const evidence = find(profile.evidence) ?? choose('evidence', objection?.id === profile[scope] ? evidenceIndex : preferenceIndex ?? evidenceIndex);
    const action = find(profile.action) ?? choose('action', isContent ? 1 : 6);
    const evidenceSubject = evidence && particle(evidence.phrase, '이/가', evidence.reading);
    const evidenceObject = evidence && particle(evidence.phrase, '을/를', evidence.reading);
    const actionText = sentence(action?.phrase || '다음 단계로 넘어갈 수 있을 것 같아요');
    const condition = evidence ? `${evidenceSubject} 있으면 ${actionText}` : '';
    const topic = isContent ? '콘텐츠는' : '제품은';
    let text;
    if (type === 'evidence' && evidence) {
      text = alternative ? `${subject}${topic} ${condition} 그래서 ${evidenceObject} 먼저 보고 싶어요.`
        : `${subject}${topic} ${evidenceObject} 먼저 보고 싶어요. ${condition}`;
    } else if (type === 'action' && evidence) {
      text = alternative ? `${subject}${topic} ${condition}` : `${subject}${topic} ${evidenceObject} 확인할 수 있을 때 ${actionText}`;
    } else {
      const lead = context && isContent ? `${context.phrase} 보는 ${subject}${topic}` : `${subject}${topic}`;
      const reason = sentence(objection?.phrase ?? '검토할 정보가 더 필요해요');
      text = alternative && condition ? `${lead} ${condition} 지금은 ${reason}` : `${lead} ${reason} ${condition}`;
    }
    return {
      scope, text: sentence(text.trim()),
      terms: [context && isContent && type !== 'action' && type !== 'evidence' ? context : null, objection, evidence, action].filter(Boolean).map(item => item.name),
      objection: objection?.name ?? '', evidence: evidence?.name ?? '', action: action?.name ?? '',
    };
  });
}
