// ============================================================
//  청첩장 내용은 이 파일만 고치면 됩니다.
// ============================================================
window.WEDDING = {
  groom: { name: "이승윤", father: "이상호", mother: "현순희", order: "아들" },
  bride: { name: "김민주", father: "김준호", mother: "심재인", order: "딸" },

  // 커버 영문 제목
  coverTitle: "Seungyun & Minju",

  // 예식 일시 (24시간제, 한국 시간)
  date: "2027-04-17T15:30:00+09:00",

  venue: {
    name: "더채플앳논현",
    hall: "라메르홀",
    address: "서울특별시 강남구 논현로 549",
    tel: "02-562-1121",
    naverMap: "https://map.naver.com/p/entry/place/1106412731",
    kakaoMap: "https://kko.to/5BPLhk0PFo",
    tmap: "",
    // 약도 지도 중심 좌표 (OpenStreetMap 기준)
    lat: 37.5051235,
    lng: 127.0344262,
    // 카카오맵 '지도 퍼가기' 코드의 timestamp와 key (비워 두면 기본 지도가 나옵니다)
    kakaoRoughmap: { timestamp: "1796018164409", key: "5vy3d7xwusn" },
  },

  greeting: `함께 맞는 아홉 번째 봄,
저희 두 사람이 부부가 됩니다.
지나온 계절만큼 서로를 아끼며 살겠습니다.

오랜 시간 지켜봐 주신 분들을 모시고
그 시작을 함께하고 싶습니다.`,

  // **굵게** 표시한 부분은 검은색 굵은 글씨로 나옵니다
  transport: [
    { title: "지하철", body: "9호선 **언주역 7번 출구**에서 도보 약 3분\n2호선 **역삼역 6번 출구**에서 도보 약 7분" },
    { title: "버스", body: "간선 147·463번, 지선 4211번, 광역 3600·9600번\n**‘차병원(역삼방면)’** 정류장 하차 후 도보 약 1분" },
    { title: "주차", body: "예식장 도착 후 주차 안내 직원에게 차량을 맡겨 주세요. 직원이 대신 건물 내 또는 외부 주차장에 주차해 드립니다.\n외부 주차장 이용 시 예식장 앞 셔틀을 이용하실 수 있습니다.\n주차장이 혼잡할 수 있으니 가급적 대중교통 이용을 부탁드립니다." },
  ],

  // 갤러리: images/gallery/ 사진 (썸네일은 images/gallery/thumb/ 에 같은 이름)
  gallery: [
    "images/gallery/01.jpg?v=20261208",
    "images/gallery/02.jpg?v=20261208",
    "images/gallery/03.jpg?v=20261208",
    "images/gallery/04.jpg?v=20261208",
    "images/gallery/05.jpg?v=20261208",
    "images/gallery/06.jpg?v=20261208",
    "images/gallery/07.jpg?v=20261208",
    "images/gallery/08.jpg?v=20261208",
    "images/gallery/09.jpg?v=20261208",
    "images/gallery/10.jpg?v=20261208",
    "images/gallery/11.jpg?v=20261208",
    "images/gallery/12.jpg?v=20261208",
    "images/gallery/13.jpg?v=20261208",
    "images/gallery/14.jpg?v=20261208",
    "images/gallery/15.jpg?v=20261208",
    "images/gallery/16.jpg?v=20261208",
    "images/gallery/17.jpg?v=20261208",
    "images/gallery/18.jpg?v=20261208",
    "images/gallery/19.jpg?v=20261208",
    "images/gallery/20.jpg?v=20261208",
    "images/gallery/21.jpg?v=20261208",
    "images/gallery/22.jpg?v=20261208",
    "images/gallery/23.jpg?v=20261208",
    "images/gallery/24.jpg?v=20261208",
    "images/gallery/25.jpg?v=20261208",
    "images/gallery/26.jpg?v=20261208",
    "images/gallery/27.jpg?v=20261208",
    "images/gallery/28.jpg?v=20261208",
    "images/gallery/29.jpg?v=20261208",
    "images/gallery/30.jpg?v=20261208",
    "images/gallery/31.jpg?v=20261208",
    "images/gallery/32.jpg?v=20261208",
    "images/gallery/33.jpg?v=20261208",
    "images/gallery/34.jpg?v=20261208",
    "images/gallery/35.jpg?v=20261208",
    "images/gallery/36.jpg?v=20261208",
    "images/gallery/37.jpg?v=20261208",
    "images/gallery/38.jpg?v=20261208",
    "images/gallery/39.jpg?v=20261208",
    "images/gallery/40.jpg?v=20261208",
    "images/gallery/41.jpg?v=20261208",
    "images/gallery/42.jpg?v=20261208",
    "images/gallery/43.jpg?v=20261208",
    "images/gallery/44.jpg?v=20261208",
    "images/gallery/45.jpg?v=20261208",
    "images/gallery/46.jpg?v=20261208",
    "images/gallery/47.jpg?v=20261208",
    "images/gallery/48.jpg?v=20261208",
    "images/gallery/49.jpg?v=20261208",
    "images/gallery/50.jpg?v=20261208",
    "images/gallery/51.jpg?v=20261208",
    "images/gallery/52.jpg?v=20261208",
    "images/gallery/53.jpg?v=20261208",
    "images/gallery/54.jpg?v=20261208",
    "images/gallery/55.jpg?v=20261208",
    "images/gallery/56.jpg?v=20261208",
    "images/gallery/57.jpg?v=20261208",
  ],
  coverImage: "images/cover.jpg?v=20261208",
  // 첫 화면 슬라이드 사진 (순서대로, 좌우 버튼·스와이프로 넘김)
  // 여러 장 넣으면 좌우로 넘기는 슬라이드가 됩니다 (예: "images/cover2.jpg", "images/cover3.jpg")
  // 사진을 바꾸면 ?v= 뒤 숫자도 바꿔야 휴대폰에 옛 사진이 남지 않습니다
  coverImages: [
    "images/cover.jpg?v=20261208",
  ],

  accounts: {
    groom: [
      { who: "신랑", bank: "OO은행", number: "000-0000-0000", holder: "이승윤" },
      { who: "신랑 아버지", bank: "OO은행", number: "000-0000-0000", holder: "이상호" },
    ],
    bride: [
      { who: "신부", bank: "OO은행", number: "000-0000-0000", holder: "김민주" },
      { who: "신부 어머니", bank: "OO은행", number: "000-0000-0000", holder: "심재인" },
    ],
  },

  // 참석 여부 응답 링크 (구글 폼 등). 없으면 "" 로 두면 섹션이 숨겨집니다.
  rsvpUrl: "",

  // 카카오톡 공유 버튼: https://developers.kakao.com 에서 앱을 만들고 JavaScript 키를 넣으세요.
  // 비워 두면 카카오 버튼은 숨겨지고 '링크 복사'만 보입니다.
  kakaoJsKey: "",
};
