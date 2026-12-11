/* 모든 호(리포트)의 목록 — 홈과 모든 리포트 페이지가 이 파일 하나를 공유한다.
   /디자인트렌드 비서가 새 리포트를 만들 때 아래 ISSUES_START~END 사이에 항목을 추가한다. */
/* ISSUES_START */
window.ISSUES = [
  { date: "2026-12-11", title: "완벽보다 사람의 손맛, 아쿠아 스플래시의 해", cover: "https://kittlb-26937.roald-dfw.servebolt.cloud/wp-content/uploads/2026/11/DesignTrends2027-blog-2.webp", summary: "2027 예측 특집: 사람이 만든 타입·Söhne, 휴먼 크래프트·콜라주, 접근성 우선·조용한 웹, 팬톤 2027 아쿠아 스플래시." },
  { date: "2026-09-23", title: "데이터가 주인공, 초콜릿 브라운의 계절", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/373e5a240332059.693c023565455.jpg", summary: "슬랩·리버스 콘트라스트 세리프, 데이터 시각화·인포그래픽 미학, 스크롤 데이터 스토리텔링, 에스프레소·초콜릿 브라운(새 뉴트럴)." },
  { date: "2026-09-15", title: "주인공이 된 이탤릭, 딥 틸의 가을", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a309c7240332059.693c02356a66b.jpg", summary: "주인공이 된 이탤릭·아웃라인 타이포, 표현적 일러스트·아이콘(코퍼레이트 멤피스 종말), 커서 반응 3D·마스코트, 딥 틸·무디 오텀 컬러." },
  { date: "2026-09-07", title: "다크 아카데미아, 무디한 가을의 미학", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/050082240332059.693c023569b3f7.jpg", summary: "클래식 리터러리 세리프, 다크 아카데미아·코티지코어 그래픽, 무디한 다크 모드·에디토리얼 웹, 포레스트그린·버건디·골드 팔레트." },
  { date: "2026-07-28", title: "손으로 만든 질감, 촉각의 귀환", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0746a7240332059.693c02356cd9d.jpg", summary: "이클렉틱 타입 믹싱·맥시멀 세리프, 손으로 만든 촉각 질감(자수·클레이), 스큐어모피즘 2.0·클레이모피즘, 애프리콧·앰버 웜글로우." },
  { date: "2026-07-21", title: "블랙레터의 귀환, 몽환적 소프트 글로우", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a309c7240332059.693c02356a66b.jpg", summary: "블랙레터·고딕·여린 손글씨, 그레이니 블러·소프트 글로우(몽환), UX 라이팅·적응형 개인화, 파우더 블루·차분한 파스텔." },
  { date: "2026-07-13", title: "픽셀 노스탤지어, 버건디의 시대", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/64bd3c240332059.693c02356a1db.jpg", summary: "픽셀·비트맵·와이드 타이포, 보태니컬·아이소메트릭 3D, AI 챗 우선(대화형) 인터페이스, 버건디·토마토 레드 컬러." },
  { date: "2026-07-06", title: "빽빽한 콘덴스드 고딕, 멤피스의 귀환", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/035c2b240332059.693c02356ae50.jpg", summary: "콘덴스드 고딕(좁고 길쭉한 대문자), 멤피스·볼드 지오메트릭, 접근성·지속가능 웹, 말차 그린·일렉트릭 라임 컬러." },
  { date: "2026-07-03", title: "그루비 레트로, 어긋난 그리드의 매력", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/efbb9b240332059.693c02356804b.jpg", summary: "70년대 그루비·버블 레터, 손그림·두들 일러스트, 깨진 그리드·커스텀 커서, 버터옐로·코발트·에그플랜트 컬러." },
  { date: "2026-07-01", title: "일그러진 글자, 콜라주 맥시멀리즘", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/14dde3240332059.693c02356d906.jpg", summary: "글리치·왜곡 타이포, 콜라주·컷아웃 맥시멀리즘·듀오톤, 과장된 위계·탐험형 내비, 디지털 라벤더·세이지·선셋 컬러." },
  { date: "2026-06-29", title: "흐르는 크롬, 도파민 컬러의 시대", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a309c7240332059.693c02356a66b.jpg", summary: "표현적 디스플레이·크롬 타이포, 리퀴드 메탈·Y3K, WebGL 3D·게이미피케이션, 도파민 컬러의 의외의 조합." },
  { date: "2026-06-25", title: "거친 매력의 부상, 모노스페이스 × 네오브루탈리즘", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/0746a7240332059.693c02356cd9d.jpg", summary: "모노스페이스·초대형 타이포, 리소그래프 질감, 네오브루탈리즘·스크롤 애니메이션, 팬톤 2026 올해의 색 클라우드 댄서." },
  { date: "2026-06-24", title: "움직이는 타이포, 3D 초현실의 부상", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a309c7240332059.693c02356a66b.jpg", summary: "키네틱 타이포·가변폰트(실시간 굵기 데모), 3D 초현실+AI 이미지, 에이전트형 UI·다크모드, 스모키 주얼톤·오라 그라데이션." },
  { date: "2026-06-23", title: "세리프의 귀환, 벤토 그리드의 시대", cover: "https://cdn.prod.website-files.com/674703d2af36853f65da67e0/696dfb49d5208be9947cc7bf_Expressive%20Serif%20fonts.avif", summary: "에디토리얼 세리프 부활(Fraunces·Instrument Serif), 안티 디자인·손그림, 벤토 그리드·글래스모피즘 2.0, 모카+디지털 라임 컬러." },
  { date: "2026-06-22", title: "정제됨을 거부하는 손맛과 개성의 디자인", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/373e5a240332059.693c023565455.jpg", summary: "네이브·펑크 그런지 등 인간적 그래픽, Helvetica·Poppins 등 개성형 폰트, 비즈니스 목표형 UX, 어스톤+홀로그래픽 컬러." },
  { date: "2026-06-19", title: "맥시멀 타이포와 인간적인 그래픽으로의 전환", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/035c2b240332059.693c02356ae50.jpg", summary: "표현적 타이포와 촉각적 그래픽으로의 전환, Inter·Pretendard 실사용 폰트, calm UI, 어스톤+애시드 포인트." },
];
/* ISSUES_END */
