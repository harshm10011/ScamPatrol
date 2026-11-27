export type TileType =
  | 'ROAD'
  | 'CANAL'
  | 'PAVEMENT'
  | 'PARK_GRASS'
  | 'CHERRY_GARDEN'
  | 'WATER_FOUNTAIN'
  | 'MARBLE_PLAZA'
  | 'DIRT';

export type BuildingCategory =
  | 'BANKING'
  | 'SHOPPING'
  | 'EMPLOYMENT'
  | 'RESIDENTIAL'
  | 'CIVIC_CYBER'
  | 'HERITAGE';

export type ThreatLevel = 'ROOKIE' | 'INTERMEDIATE' | 'ADVANCED' | 'BOSS';

export type MissionType =
  | 'SMS'
  | 'PHONE_CALL'
  | 'QR_CODE'
  | 'JOB_ESCROW'
  | 'LOTTERY_HOAX'
  | 'DIGITAL_ARREST';

export interface TileCoordinate {
  gx: number;
  gy: number;
}

export interface ChunkCoordinate {
  cx: number;
  cy: number;
}

export interface BuildingSpec {
  id: string;
  name: string;
  districtId: string;
  category: BuildingCategory;
  gridPos: TileCoordinate; // Position in world tiles
  size: { w: number; h: number }; // Footprint in tiles
  height: number; // 3D visual height
  role: string;
  threatLevel: ThreatLevel;
  hasMission: boolean;
  missionId?: string;
  missionTitle?: string;
  missionType?: MissionType;
  isDiscovered: boolean;
  isCompleted: boolean;
}

export interface MapChunk {
  cx: number;
  cy: number;
  tiles: TileType[][]; // 16x16
  buildings: BuildingSpec[];
  trees: Array<{ gx: number; gy: number; isBlossom: boolean }>;
  fountains: Array<{ gx: number; gy: number }>;
  statues: Array<{ gx: number; gy: number }>;
  streetLights: Array<{ gx: number; gy: number }>;
}

export interface Pedestrian {
  id: string;
  gx: number;
  gy: number;
  color: string;
  speed: number;
  dir: number; // 0=North, 1=East, 2=South, 3=West
  isPlayer?: boolean;
}

export interface TrafficVehicle {
  id: string;
  gx: number;
  gy: number;
  color: string;
  speed: number;
  axis: 'x' | 'y';
  dir: 1 | -1;
}

export interface Camera {
  x: number;
  y: number;
  zoom: number;
  vx?: number;
  vy?: number;
}
