export interface Mission {
  id: number;
  roomName: string;
  location: string;
  verse: string;
  verseReference: string;
  missions: MissionTask[];
}

export interface SubMission {
  id: number;
  description: string;
  type: 'input' | 'upload' | 'qr' | 'puzzle' | 'password' | 'game';
  completed: boolean;
  data?: any;
}

export interface MissionTask {
  id: number;
  description: string;
  type: 'input' | 'upload' | 'qr' | 'puzzle' | 'password' | 'game' | 'button';
  completed: boolean;
  data?: any;
  subMissions?: SubMission[];
}

export interface GameState {
  startTime: number | null;
  endTime: number | null;
  stars: number;
  missions: Mission[];
  startMissionOpened: boolean;
  startMissionCompleted: boolean;
  allMissionsCompleted: boolean;
  teamName: string;
  teamImage: string | null;
}

