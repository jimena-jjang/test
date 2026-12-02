const sources = {
  danjeong: 'https://www.skyedaily.com/news/news_view.html?ID=255953',
  hospital: 'https://www.factlog.kr/전남대병원-서여름-작가-초대전-조각된-시간-그리/',
  museum: 'https://lkh-artmuseum.com/default/menu/menu1.php?com_board_basic=read_form&com_board_id=15&com_board_idx=34&com_board_page=5&com_board_search_code=&com_board_search_value1=&com_board_search_value2=',
  biennale: 'https://alleywaybiennale.kr/exhibition/?q=YToxOntzOjEyOiJrZXl3b3JkX3R5cGUiO3M6MzoiYWxsIjt9',
  arko: 'https://www.arko.or.kr/yearbook/?genre=시각예술&idx=902&subPage=210&table_n=편람&volume=2024',
  kwangju: 'https://kwangjuilbo.tistory.com/6028',
  overlap: 'https://overlab.creatorlink.net/EXHIBITIONS/view/6101378',
  shinsegae: 'https://hermes.shinsegae.com/culture/gallery/exhibition/view.do?glrySeq=500&storeCd=SC00006',
  northVillage: 'https://v.daum.net/v/20220405225602549',
};

const works = [
  {
    id: 'paradise-is-still-there', title: '낙원은 아직 그곳에 있다', english: 'Paradise Is Still There',
    year: '2026', medium: '카빙 페인팅', image: [640, 496], post: 'DfrSUrZTSUo',
    alt: '강렬한 노란 하늘 아래 산과 폭포 사이에 몸을 누인 표범',
    description: '노란 표범이 산과 폭포로 둘러싸인 자리에 몸을 누입니다. 선명한 색과 깎인 선 사이로, 표범이 잠시 머물 수 있는 장소가 펼쳐집니다.',
  },
  {
    id: 'landscape-of-us', title: '우리라는 풍경', english: 'A Landscape of Us',
    year: '2026', medium: '카빙 페인팅', image: [495, 640], post: 'DfrScnZTSkS',
    alt: '서여름의 카빙 페인팅 〈우리라는 풍경〉',
    description: '부엉이를 중심으로 색과 선의 층이 겹쳐지는 회화입니다. 작가는 이 장면에 ‘우리라는 풍경’이라는 제목을 붙였습니다.',
  },
  {
    id: 'alley-paradise', title: '골목길 파라다이스', year: '2023',
    medium: '카빙 페인팅', size: '127.5 × 91 cm', image: [550, 799], alt: '서여름의 카빙 페인팅 〈골목길 파라다이스〉',
    description: '구도심의 골목을 작업의 소재로 삼은 카빙 페인팅. 개발로 사라져가는 공간에 눈길을 돌리며, 한때 삶의 터전이었던 골목이 어떤 기억을 품고 있는지 생각하게 합니다.',
    exhibition: '《도시숲, 쓸쓸하거나 그럴듯한》 · 갤러리단정, 2024',
    source: 'danjeong', sourceText: '작품 이미지와 캡션이 실린 전시 기사',
  },
  {
    id: 'along-cloud-path', title: '구름 길을 따라', year: '2024',
    medium: '카빙 페인팅', size: '40 × 80 cm', image: [550, 275], alt: '산과 구름 사이를 걷는 노란 표범',
    description: '아무르표범이 구름을 밟고 어디론가 향합니다. 산 아래 인적 드문 오솔길과 표범의 여정이 나란히 놓이면서, 삶의 터전을 잃은 존재의 고독을 떠올리게 합니다.',
    exhibition: '《도시숲, 쓸쓸하거나 그럴듯한》 · 갤러리단정, 2024',
    source: 'danjeong', sourceText: '작품 이미지와 해설이 실린 전시 기사',
  },
  {
    id: 'owl-forest', title: '부엉이의 숲', year: '2024',
    medium: '카빙 페인팅', size: '91 × 65 cm', image: [550, 769], alt: '서여름의 카빙 페인팅 〈부엉이의 숲〉',
    description: '서여름의 작업에 반복해서 등장하는 부엉이를 제목에 담은 작품입니다. 작가의 전시에서 이 새는 지혜와 예지, 생명과 죽음을 함께 떠올리게 하는 소재로 소개됩니다.',
    exhibition: '《도시숲, 쓸쓸하거나 그럴듯한》 · 갤러리단정, 2024',
    source: 'danjeong', sourceText: '작품 이미지와 캡션이 실린 전시 기사',
  },
  {
    id: 'drifting-landscape', title: '표류하는 풍경',
    description: '전남대학교병원 초대전에서 대표작으로 소개된 작품입니다. 이 전시는 도시를 살아 있는 기록으로 바라보면서 현재의 풍경에 묻힌 과거의 시간과 기억에 주목했습니다.',
    exhibition: '《조각된 시간, 그리고 우리》 · 전남대학교병원 아트갤러리, 2026',
    source: 'hospital', sourceText: '작품 이미지가 실린 전시 보도자료',
  },
  {
    id: 'mudeung', title: '무등일월도', year: '2021',
    description: '이강하미술관의 무등산 기획전에 출품한 작품입니다. 전시는 무등산을 바라본 여러 세대의 작업을 모았고, 이 작품은 동시대 작가들이 산을 각자의 작업 언어로 해석하는 대목에서 소개됐습니다.',
    exhibition: '《새로운 시대 창작의 무등산》 · 이강하미술관, 2021',
    source: 'museum', sourceText: '이강하미술관 전시 페이지의 작품 소개',
  },
];

const events = [
  ['2026', '조각된 시간, 그리고 우리', '전남대학교병원 아트갤러리 · 초대전', 'hospital'],
  ['2026', '골목, 시간의 층위', '양림골목비엔날레 · 주제전', 'biennale'],
  ['2024', '도시숲, 쓸쓸하거나 그럴듯한', '갤러리단정 · 초대전', 'danjeong'],
  ['2023–24', '서영실 작가와 함께하는 골목길 파라다이스', '해동문화예술촌 · 전시', 'arko'],
  ['2022', '그리운 시간과 애틋하게', '갤러리단정 · 개인전', 'northVillage'],
  ['2021', '새로운 시대 창작의 무등산', '이강하미술관 · 기획전', 'museum'],
  ['2021', 'Time on the road', '호랑가시나무 아트폴리곤 · 개인전', 'kwangju'],
  ['2019', 'Fly Piggy, Fly! 꿈꾸는 돼지', '광주신세계갤러리 · 단체전', 'shinsegae'],
  ['2017', 'CYCLE 002', '오버랩 · 광주-필리핀 공동창작 레지던시', 'overlap'],
];

const detailUrl = (work) => `work.html?work=${work.id}`;
const instagramPost = (work) => `https://www.instagram.com/p/${work.post}/`;
const picture = (work, loading) => {
  const [width, height] = work.image;
  return `<img src="images/${work.id}.jpg" alt="${work.alt}" width="${width}" height="${height}" loading="${loading}" decoding="async">`;
};

const grid = document.querySelector('#work-grid');
if (grid) {
  grid.innerHTML = works.filter((work) => work.image).map((work) => `
    <article class="work-card">
      <a href="${detailUrl(work)}">
        <div class="thumb">${picture(work, 'lazy')}</div>
        <div class="work-caption">
          <div><h3>${work.title}</h3><p>${work.medium || '회화'}</p></div>
          ${work.year ? `<span>${work.year}</span>` : ''}
        </div>
      </a>
    </article>`).join('');

  document.querySelector('#additional-works').innerHTML = `
    <h3>전시 자료 속 작품</h3>
    ${works.filter((work) => !work.image).map((work) => `<a href="${detailUrl(work)}">${work.title}</a>`).join('')}`;

  document.querySelector('#instagram-posts').innerHTML = works.filter((work) => work.post).map((work) => `
    <article class="instagram-card">
      <iframe title="인스타그램 · ${work.title}" src="${instagramPost(work)}embed/captioned/" loading="lazy"></iframe>
      <a class="source" href="${instagramPost(work)}">${work.title} · 원본 게시물</a>
    </article>`).join('');

  document.querySelector('#timeline').innerHTML = events.map(([year, title, venue, source]) => `
    <article class="event"><span class="year">${year}</span>
      <div><h3>${title}</h3><p>${venue}</p></div>
      <a class="source" href="${sources[source]}" aria-label="${title} 출처">출처</a>
    </article>`).join('');
  document.querySelector('[data-hospital]').href = sources.hospital;
}

const detail = document.querySelector('.detail');
if (detail) {
  const id = new URLSearchParams(location.search).get('work');
  const index = works.findIndex((work) => work.id === id);
  const work = works[index];
  if (!work) {
    detail.innerHTML = '<a class="text-link" href="index.html#works">작품 목록</a><h1>작품을 찾을 수 없습니다.</h1>';
  } else {
    document.title = `${work.title} · 서여름`;
    const facts = [['제작연도', work.year], ['기법', work.medium], ['크기', work.size], ['전시 기록', work.exhibition]];
    if (!work.year) facts[0][1] = '공개 자료에서 확인되지 않음';
    const credit = work.post ? '작가 인스타그램' : '갤러리단정 전시 보도';
    const sourceUrl = work.post ? instagramPost(work) : sources[work.source];
    const sourceText = work.post ? '인스타그램에서 원본 게시물 보기' : work.sourceText;
    detail.innerHTML = `
      <a class="text-link" href="index.html#works">작품 목록</a>
      <article class="detail-grid${work.image ? '' : ' text-only'}">
        ${work.image ? `<figure>${picture(work, 'eager')}<figcaption>이미지 · ${credit}</figcaption></figure>` : ''}
        <div class="detail-copy">
          <p class="eyebrow">SELECTED WORK</p>
          <h1>${work.title}</h1>
          ${work.english ? `<p class="english-title" lang="en">${work.english}</p>` : ''}
          <p class="detail-description">${work.description}</p>
          <dl>${facts.filter(([, value]) => value).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
          <a class="source" href="${sourceUrl}">${sourceText}</a>
        </div>
      </article>
      <nav class="work-nav" aria-label="다른 작품">
        ${works[index - 1] ? `<a href="${detailUrl(works[index - 1])}"><small>이전 작품</small>${works[index - 1].title}</a>` : '<span></span>'}
        ${works[index + 1] ? `<a href="${detailUrl(works[index + 1])}"><small>다음 작품</small>${works[index + 1].title}</a>` : ''}
      </nav>`;
  }
}
