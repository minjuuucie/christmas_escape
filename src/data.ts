import { Mission } from './types';

export const missionsData: Mission[] = [
  {
    id: 1,
    roomName: '탄생의 방',
    location: '남선교회',
    verse: '집에 들어가 아기와 그의 어머니 마리아가 함께 있는 것을 보고 엎드려 아기께 경배하고, 보배합을 열어 황금과 유향과 몰약을 예물로 드리니라',
    verseReference: '마태복음 2:11',
    missions: [
      {
        id: 1,
        description: '팀명 입력받기, 팀 그림 업로드 받기',
        type: 'input',
        completed: false,
        subMissions: [
          {
            id: 1,
            description: '팀명 입력받기',
            type: 'input',
            completed: false,
          },
          {
            id: 2,
            description: '팀 그림 업로드 받기',
            type: 'upload',
            completed: false,
          },
        ],
      },
      {
        id: 2,
        description: '진짜 예물 찾기 게임(6*10) - 황금, 유향, 몰약 찾기',
        type: 'game',
        completed: false,
        subMissions: [
          {
            id: 1,
            description: '황금 찾기 게임 (6*10)',
            type: 'game',
            completed: false,
            data: { giftType: 'gold' },
          },
          {
            id: 2,
            description: '유향 찾기 게임 (6*10)',
            type: 'game',
            completed: false,
            data: { giftType: 'frankincense' },
          },
          {
            id: 3,
            description: '몰약 찾기 게임 (6*10)',
            type: 'game',
            completed: false,
            data: { giftType: 'myrrh' },
          },
        ],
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
        description: '오병이어 도시락 만들기 (물고기 2마리, 빵 5개 찾기)',
        type: 'upload',
        completed: false,
      },
      {
        id: 2,
        description: '예수님 영상 퀴즈 (QR코드 촬영)',
        type: 'qr',
        completed: false,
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
    roomName: '교훈의 방',
    location: '기도실',
    verse: '너희는 먼저 그의 나라와 그의 의를 구하라 그리하면 이 모든 것을 너희에게 더하시리라',
    verseReference: '마태복음 6:33',
    missions: [
      {
        id: 1,
        description: '포도나무 가지가 되어 나무에 잘 붙어 있기 (QR코드 촬영)',
        type: 'qr',
        completed: false,
      },
      {
        id: 2,
        description: '겨자씨 믿음 (QR코드 촬영)',
        type: 'qr',
        completed: false,
      },
      {
        id: 3,
        description: '성령의 열매 퍼즐 (3*3 타일, 6자리 숫자 입력)',
        type: 'puzzle',
        completed: false,
      },
    ],
  },
  {
    id: 4,
    roomName: '부활의 방',
    location: '교육관',
    verse: '그가 여기 계시지 않고 살아나셨느니라',
    verseReference: '마태복음 28:6',
    missions: [
      {
        id: 1,
        description: '예수님의 돌무덤을 열어라 (4자리 암호 입력)',
        type: 'password',
        completed: false,
      },
      {
        id: 2,
        description: '부활의 증거 찾기 (4자리 암호 입력)',
        type: 'password',
        completed: false,
      },
      {
        id: 3,
        description: '감추인 보화 (4자리 암호 입력)',
        type: 'password',
        completed: false,
      },
    ],
  },
];

export const TOTAL_STARS = 12; // 총 미션 개수

