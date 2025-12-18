import { Mission } from './types';

export const missionsData: Mission[] = [
  {
    id: 1,
    roomName: '탄생의 방',
    location: '남선교회',
    verse: '오늘 다윗의 동네에 너희를 위하여 구주가 나셨으니 곧 그리스도 주시니라',
    verseReference: '누가복음 2:11',
    missions: [
      {
        id: 1,
        description: '영상 암호 찾기',
        type: 'password',
        completed: false,
        data: { answer: '1604' },
      },
      {
        id: 2,
        description: '진짜 예물 찾기',
        type: 'game',
        completed: false,
        subMissions: [
          {
            id: 1,
            description: '진짜 황금을 찾아라',
            type: 'game',
            completed: false,
            data: { giftType: 'gold', answer: 56 },
          },
          {
            id: 2,
            description: '진짜 몰약을 찾아라',
            type: 'game',
            completed: false,
            data: { giftType: 'myrrh', answer: 35 },
          },
          {
            id: 3,
            description: '진짜 유향을 찾아라',
            type: 'game',
            completed: false,
            data: { giftType: 'frankincense', answer: 41 },
          },
        ],
      },
      {
        id: 3,
        description: '미지의 암호 풀기',
        type: 'password',
        completed: false,
        data: { answer: '1939' },
      },
    ],
  },
  {
    id: 2,
    roomName: '기적의 방',
    location: '선교센터',
    verse: '사람으로는 할 수 없으나 하나님으로서는 다 하실 수 있느니라',
    verseReference: '마태복음 19:26',
    missions: [
      {
        id: 1,
        description: '오병이어 도시락 만들기 (요한복음 6장 9-13절 참고)',
        type: 'upload',
        completed: false,
      },
      {
        id: 2,
        description: '성경 십자말 풀이',
        type: 'password',
        completed: false,
        data: { answer: '10424' },
      },
      {
        id: 3,
        description: '물 위를 걸으신 예수님 따라가기 (QR코드 촬영)',
        type: 'qr',
        completed: false,
      },
    ],
  },
  {
    id: 3,
    roomName: '기록의 방',
    location: '',
    verse: '또 그리스도의 이름으로 회개와 죄 사함을 받게 하는 것이 예루살렘으로부터 시작하여 모든 족속에게 전파될 것이 기록되었으니 너희는 이 모든 일의 증인이라',
    verseReference: '누가복음 24:47-48',
    missions: [
      {
        id: 1,
        description: '최후의 만찬 자리 찾기 (자물쇠와 정답이 같습니다)',
        type: 'password',
        completed: false,
        data: { answer: '146' },
      },
      {
        id: 2,
        description: '예수님 생일 축하 장식 만들기',
        type: 'qr',
        completed: false,
      },
    ],
  },
  {
    id: 4,
    roomName: '교훈의 방',
    location: '기도실',
    verse: '내 안에 거하라 나도 너희 안에 거하리라 가지가 포도나무에 붙어 있지 아니하면 스스로 열매를 맺을 수 없음 같이 너희도 내 안에 있지 아니하면 그러하리라',
    verseReference: '요한복음 15:4',
    missions: [
      {
        id: 1,
        description: '포도나무의 가지가 되어 포도나무에 꼭 붙어있기',
        type: 'qr',
        completed: false,
      },
      {
        id: 2,
        description: '성령의 열매 찾기',
        type: 'qr',
        completed: false,
      },
      {
        id: 3,
        description: '겨자씨 믿음 모으기',
        type: 'qr',
        completed: false,
      },
    ],
  },
  {
    id: 5,
    roomName: '부활의 방',
    location: '교육관',
    verse: '그가 여기 계시지 않고 살아나셨느니라',
    verseReference: '마태복음 28:6',
    missions: [
      {
        id: 1,
        description: '십자가 죄사하셨네',
        type: 'qr',
        completed: false,
      },
      {
        id: 2,
        description: '십자가 퍼즐 맞추기',
        type: 'password',
        completed: false,
        data: { answer: '12391' },
      },
      {
        id: 3,
        description: '천국은 마치 밭에 숨겨진 보화',
        type: 'password',
        completed: false,
        data: { answer: '9101' },
      },
    ],
  },
];

export const TOTAL_STARS = 12; // 총 미션 개수

