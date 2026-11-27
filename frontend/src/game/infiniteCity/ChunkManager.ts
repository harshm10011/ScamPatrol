import {
  MapChunk,
  TileType,
  BuildingSpec,
  ChunkCoordinate,
  Camera,
  ThreatLevel,
  MissionType,
} from './types';

export const CHUNK_SIZE = 16;
export const TILE_W = 64;
export const TILE_H = 32;

// Pseudo-random deterministic hash based on chunk coordinates
const pseudoRandom = (cx: number, cy: number, seed: number): number => {
  const x = Math.sin(cx * 12.9898 + cy * 78.233 + seed * 43758.5453) * 43758.5453;
  return x - Math.floor(x);
};

export class ChunkManager {
  private chunks = new Map<string, MapChunk>();
  private discoveredBuildingIds = new Set<string>();
  private completedMissionIds = new Set<string>();

  constructor() {
    this.loadPersistence();
  }

  private getChunkKey(cx: number, cy: number): string {
    return `${cx},${cy}`;
  }

  // Load user progress from localStorage
  private loadPersistence() {
    try {
      const saved = localStorage.getItem('csc_infinite_progress');
      if (saved) {
        const data = JSON.parse(saved);
        this.discoveredBuildingIds = new Set(data.discovered || []);
        this.completedMissionIds = new Set(data.completed || []);
      }
    } catch {
      // Ignore fallback
    }
  }

  public savePersistence() {
    try {
      const data = {
        discovered: Array.from(this.discoveredBuildingIds),
        completed: Array.from(this.completedMissionIds),
      };
      localStorage.setItem('csc_infinite_progress', JSON.stringify(data));
    } catch {
      // Ignore fallback
    }
  }

  public markBuildingDiscovered(id: string) {
    this.discoveredBuildingIds.add(id);
    this.savePersistence();
  }

  public markMissionCompleted(id: string) {
    this.completedMissionIds.add(id);
    this.savePersistence();
  }

  // Convert chunk coord to world tile origin
  public static chunkToTileOrigin(cx: number, cy: number) {
    return {
      gx: cx * CHUNK_SIZE,
      gy: cy * CHUNK_SIZE,
    };
  }

  // Convert world tile coord to chunk coord
  public static tileToChunk(gx: number, gy: number): ChunkCoordinate {
    return {
      cx: Math.floor(gx / CHUNK_SIZE),
      cy: Math.floor(gy / CHUNK_SIZE),
    };
  }

  // Isometric conversion helpers
  public static toIso(gx: number, gy: number) {
    return {
      x: (gx - gy) * (TILE_W / 2),
      y: (gx + gy) * (TILE_H / 2),
    };
  }

  public static fromIso(x: number, y: number) {
    const gx = (y / (TILE_H / 2) + x / (TILE_W / 2)) / 2;
    const gy = (y / (TILE_H / 2) - x / (TILE_W / 2)) / 2;
    return { gx, gy };
  }

  // Generate or retrieve a chunk
  public getChunk(cx: number, cy: number): MapChunk {
    const key = this.getChunkKey(cx, cy);
    if (this.chunks.has(key)) {
      return this.chunks.get(key)!;
    }

    const chunk = this.generateChunk(cx, cy);
    this.chunks.set(key, chunk);
    return chunk;
  }

  // Deterministically generate a chunk
  private generateChunk(cx: number, cy: number): MapChunk {
    const origin = ChunkManager.chunkToTileOrigin(cx, cy);
    const tiles: TileType[][] = [];

    // Initialize tile grid
    for (let lx = 0; lx < CHUNK_SIZE; lx++) {
      tiles[lx] = [];
      for (let ly = 0; ly < CHUNK_SIZE; ly++) {
        // Standardized perimeter roads at tiles 7 & 8 for continuous road grid
        const isRoad = lx === 7 || lx === 8 || ly === 7 || ly === 8;
        if (isRoad) {
          tiles[lx][ly] = 'ROAD';
        } else {
          tiles[lx][ly] = 'PAVEMENT';
        }
      }
    }

    const buildings: BuildingSpec[] = [];
    const trees: Array<{ gx: number; gy: number; isBlossom: boolean }> = [];
    const fountains: Array<{ gx: number; gy: number }> = [];
    const statues: Array<{ gx: number; gy: number }> = [];
    const streetLights: Array<{ gx: number; gy: number }> = [];

    // Add standard streetlights along avenue corners
    streetLights.push({ gx: origin.gx + 6, gy: origin.gy + 6 });
    streetLights.push({ gx: origin.gx + 9, gy: origin.gy + 6 });
    streetLights.push({ gx: origin.gx + 6, gy: origin.gy + 9 });
    streetLights.push({ gx: origin.gx + 9, gy: origin.gy + 9 });

    // === DISTRICT 1: (0, 0) CIVIC & CYBER DEFENSE BUREAU ===
    if (cx === 0 && cy === 0) {
      // Grand Canal crossing chunk (tiles 13 & 14)
      for (let lx = 0; lx < CHUNK_SIZE; lx++) {
        tiles[lx][13] = 'CANAL';
        tiles[lx][14] = 'CANAL';
      }
      // Water bridge at road intersection (7 & 8)
      tiles[7][13] = 'ROAD';
      tiles[7][14] = 'ROAD';
      tiles[8][13] = 'ROAD';
      tiles[8][14] = 'ROAD';

      fountains.push({ gx: origin.gx + 4, gy: origin.gy + 13.5 });
      fountains.push({ gx: origin.gx + 12, gy: origin.gy + 13.5 });
      statues.push({ gx: origin.gx + 6, gy: origin.gy + 12.5 });
      statues.push({ gx: origin.gx + 9, gy: origin.gy + 12.5 });

      buildings.push({
        id: 'BLD_CIVIC_SPARK',
        name: 'National Cyber Defense Bureau (1930)',
        districtId: 'DIST_PUBLIC_INFO',
        category: 'CIVIC_CYBER',
        gridPos: { gx: origin.gx + 3, gy: origin.gy + 3 },
        size: { w: 3, h: 3 },
        height: 70,
        role: 'Central Emergency Scam Response Bureau & Toll-free 1930',
        threatLevel: 'BOSS',
        hasMission: true,
        missionId: 'SCEN_BOSS_DIGITAL_ARREST',
        missionTitle: 'Fake CBI Digital Arrest Threat',
        missionType: 'DIGITAL_ARREST',
        isDiscovered: true,
        isCompleted: this.completedMissionIds.has('SCEN_BOSS_DIGITAL_ARREST'),
      });
    }
    // === DISTRICT 2: (-1, -1) BANKING & FINANCIAL DISTRICT ===
    else if (cx === -1 && cy === -1) {
      // Marble plaza tiles
      for (let lx = 2; lx <= 6; lx++) {
        for (let ly = 2; ly <= 6; ly++) {
          tiles[lx][ly] = 'MARBLE_PLAZA';
        }
      }

      buildings.push({
        id: 'BLD_APEX_BANK',
        name: 'Apex National Bank HQ',
        districtId: 'DIST_BANKING',
        category: 'BANKING',
        gridPos: { gx: origin.gx + 3, gy: origin.gy + 3 },
        size: { w: 3, h: 3 },
        height: 48,
        role: 'Central Reserve Bank & Financial Server Node',
        threatLevel: 'ROOKIE',
        hasMission: true,
        missionId: 'SCEN_BANK_KYC',
        missionTitle: 'Urgent Bank Account Deactivation Threat',
        missionType: 'PHONE_CALL',
        isDiscovered: true,
        isCompleted: this.completedMissionIds.has('SCEN_BANK_KYC'),
      });

      buildings.push({
        id: 'BLD_ATM_HUB',
        name: 'Cyber Plaza ATM 24/7',
        districtId: 'DIST_BANKING',
        category: 'BANKING',
        gridPos: { gx: origin.gx + 11, gy: origin.gy + 3 },
        size: { w: 2, h: 2 },
        height: 28,
        role: 'High-Volume Cash Dispenser & OTP Verification Kiosk',
        threatLevel: 'INTERMEDIATE',
        hasMission: true,
        missionId: 'SCEN_ATM_SKIM',
        missionTitle: 'Suspicious ATM Skimmer & SMS Alert',
        missionType: 'SMS',
        isDiscovered: true,
        isCompleted: this.completedMissionIds.has('SCEN_ATM_SKIM'),
      });

      trees.push({ gx: origin.gx + 2, gy: origin.gy + 2, isBlossom: false });
      trees.push({ gx: origin.gx + 6, gy: origin.gy + 2, isBlossom: false });
    }
    // === DISTRICT 3: (1, -1) FAIRYTALE CASTLE & HERITAGE PAGODA ===
    else if (cx === 1 && cy === -1) {
      // Cherry Blossom Garden
      for (let lx = 10; lx <= 14; lx++) {
        for (let ly = 2; ly <= 6; ly++) {
          tiles[lx][ly] = 'CHERRY_GARDEN';
        }
      }

      buildings.push({
        id: 'BLD_HERITAGE_CASTLE',
        name: 'Grand Cyber Citadel Castle',
        districtId: 'DIST_PUBLIC_INFO',
        category: 'HERITAGE',
        gridPos: { gx: origin.gx + 3, gy: origin.gy + 3 },
        size: { w: 4, h: 4 },
        height: 75,
        role: 'Historic Civic Citadel & Scam Slayer Guild Hall',
        threatLevel: 'ADVANCED',
        hasMission: true,
        missionId: 'SCEN_GUILD_TRIALS',
        missionTitle: 'Grand Scam Slayer Guild Trial',
        missionType: 'PHONE_CALL',
        isDiscovered: true,
        isCompleted: this.completedMissionIds.has('SCEN_GUILD_TRIALS'),
      });

      buildings.push({
        id: 'BLD_PAGODA_TEMPLE',
        name: 'Pagoda Cyber Archive',
        districtId: 'DIST_PUBLIC_INFO',
        category: 'HERITAGE',
        gridPos: { gx: origin.gx + 11, gy: origin.gy + 3 },
        size: { w: 3, h: 3 },
        height: 52,
        role: 'Ancient Heritage Wisdom & Defense Case Studies',
        threatLevel: 'INTERMEDIATE',
        hasMission: false,
        isDiscovered: true,
        isCompleted: false,
      });

      trees.push({ gx: origin.gx + 10, gy: origin.gy + 2, isBlossom: true });
      trees.push({ gx: origin.gx + 14, gy: origin.gy + 2, isBlossom: true });
      trees.push({ gx: origin.gx + 12, gy: origin.gy + 6, isBlossom: true });
    }
    // === DISTRICT 4: (-1, 1) CORPORATE CAREER & TECH HUB ===
    else if (cx === -1 && cy === 1) {
      buildings.push({
        id: 'BLD_HORIZON_TOWER',
        name: 'Horizon Recruitment Tower',
        districtId: 'DIST_EMPLOYMENT',
        category: 'EMPLOYMENT',
        gridPos: { gx: origin.gx + 3, gy: origin.gy + 3 },
        size: { w: 3, h: 3 },
        height: 60,
        role: 'Tech Recruitment Agency & Remote Work Placement',
        threatLevel: 'INTERMEDIATE',
        hasMission: true,
        missionId: 'SCEN_JOB_OFFER',
        missionTitle: 'Fake Telegram Job & Review Task Scam',
        missionType: 'JOB_ESCROW',
        isDiscovered: true,
        isCompleted: this.completedMissionIds.has('SCEN_JOB_OFFER'),
      });

      buildings.push({
        id: 'BLD_SILICON_HIVE',
        name: 'Silicon Hive Tech Offices',
        districtId: 'DIST_EMPLOYMENT',
        category: 'EMPLOYMENT',
        gridPos: { gx: origin.gx + 11, gy: origin.gy + 3 },
        size: { w: 3, h: 3 },
        height: 42,
        role: 'Startup Incubator & Cloud Infrastructure Hub',
        threatLevel: 'ROOKIE',
        hasMission: false,
        isDiscovered: true,
        isCompleted: false,
      });
    }
    // === DISTRICT 5: (1, 1) SHOPPING MARKETPLACE & COMMERCE STRIP ===
    else if (cx === 1 && cy === 1) {
      buildings.push({
        id: 'BLD_BAZAAR_MART',
        name: 'Bazaar Fresh Mart & Payment Counters',
        districtId: 'DIST_SHOPPING',
        category: 'SHOPPING',
        gridPos: { gx: origin.gx + 3, gy: origin.gy + 3 },
        size: { w: 3, h: 3 },
        height: 32,
        role: 'Busy Retail Bazaar & Dynamic UPI QR Counter',
        threatLevel: 'INTERMEDIATE',
        hasMission: true,
        missionId: 'SCEN_QR_PAYMENT',
        missionTitle: 'Reverse QR Code Receive Money Scam',
        missionType: 'QR_CODE',
        isDiscovered: true,
        isCompleted: this.completedMissionIds.has('SCEN_QR_PAYMENT'),
      });

      buildings.push({
        id: 'BLD_RESIDENTIAL_ROW',
        name: 'Lotus Palms Residential Cottages',
        districtId: 'DIST_RESIDENTIAL',
        category: 'RESIDENTIAL',
        gridPos: { gx: origin.gx + 11, gy: origin.gy + 10 },
        size: { w: 3, h: 3 },
        height: 24,
        role: 'Neighborhood Community & High Mobile User Zone',
        threatLevel: 'ADVANCED',
        hasMission: true,
        missionId: 'SCEN_LOTTERY_PRIZE',
        missionTitle: 'KBC Lottery Winner WhatsApp Fraud',
        missionType: 'LOTTERY_HOAX',
        isDiscovered: true,
        isCompleted: this.completedMissionIds.has('SCEN_LOTTERY_PRIZE'),
      });

      trees.push({ gx: origin.gx + 10, gy: origin.gy + 10, isBlossom: false });
      trees.push({ gx: origin.gx + 14, gy: origin.gy + 10, isBlossom: false });
    }
    // === PROCEDURAL SURROUNDING CHUNKS (INFINITE EXPANSION) ===
    else {
      // Deterministic layout selection based on chunk coordinates
      const randType = pseudoRandom(cx, cy, 1);
      const randPark = pseudoRandom(cx, cy, 2);

      if (randPark > 0.6) {
        // Park / Botanical green chunk
        for (let lx = 1; lx <= 6; lx++) {
          for (let ly = 1; ly <= 6; ly++) {
            tiles[lx][ly] = 'PARK_GRASS';
          }
        }
        trees.push({ gx: origin.gx + 2, gy: origin.gy + 2, isBlossom: randType > 0.5 });
        trees.push({ gx: origin.gx + 5, gy: origin.gy + 3, isBlossom: randType > 0.5 });
        trees.push({ gx: origin.gx + 3, gy: origin.gy + 5, isBlossom: randType > 0.5 });
        fountains.push({ gx: origin.gx + 4, gy: origin.gy + 4 });
      } else {
        // Residential suburban brownstones
        buildings.push({
          id: `BLD_RES_${cx}_${cy}_1`,
          name: `Cyber Haven Townhomes Block ${Math.abs(cx * 10 + cy)}`,
          districtId: 'DIST_RESIDENTIAL',
          category: 'RESIDENTIAL',
          gridPos: { gx: origin.gx + 3, gy: origin.gy + 3 },
          size: { w: 3, h: 3 },
          height: 26,
          role: 'Suburban Residential Community with Active Mobile Subscriptions',
          threatLevel: (['ROOKIE', 'INTERMEDIATE', 'ADVANCED'] as ThreatLevel[])[
            Math.floor(randType * 3)
          ],
          hasMission: randType > 0.7,
          missionId: randType > 0.7 ? `SCEN_GEN_${cx}_${cy}` : undefined,
          missionTitle: 'Suspicious Telemarketing & Spoofed Caller ID',
          missionType: 'PHONE_CALL',
          isDiscovered: this.discoveredBuildingIds.has(`BLD_RES_${cx}_${cy}_1`),
          isCompleted: this.completedMissionIds.has(`SCEN_GEN_${cx}_${cy}`),
        });
      }

      // Quadrant 2 Building (North-East of chunk)
      if (randType > 0.3) {
        buildings.push({
          id: `BLD_COMM_${cx}_${cy}_2`,
          name: `Commerce Pavilion Corner ${Math.abs(cx * 7 + cy)}`,
          districtId: 'DIST_SHOPPING',
          category: 'SHOPPING',
          gridPos: { gx: origin.gx + 11, gy: origin.gy + 3 },
          size: { w: 3, h: 3 },
          height: 32,
          role: 'Local Convenience Outlet & UPI QR Terminal',
          threatLevel: 'ROOKIE',
          hasMission: false,
          isDiscovered: this.discoveredBuildingIds.has(`BLD_COMM_${cx}_${cy}_2`),
          isCompleted: false,
        });
      }

      // Quadrant 3 Building (South-West of chunk)
      buildings.push({
        id: `BLD_OFFICE_${cx}_${cy}_3`,
        name: `Tech Venture Center ${Math.abs(cx * 5 - cy)}`,
        districtId: 'DIST_EMPLOYMENT',
        category: 'EMPLOYMENT',
        gridPos: { gx: origin.gx + 3, gy: origin.gy + 10 },
        size: { w: 3, h: 3 },
        height: 38,
        role: 'Data Verification & Enterprise Firewall Node',
        threatLevel: 'INTERMEDIATE',
        hasMission: false,
        isDiscovered: this.discoveredBuildingIds.has(`BLD_OFFICE_${cx}_${cy}_3`),
        isCompleted: false,
      });

      trees.push({ gx: origin.gx + 10, gy: origin.gy + 10, isBlossom: false });
      trees.push({ gx: origin.gx + 14, gy: origin.gy + 14, isBlossom: false });
    }

    return {
      cx,
      cy,
      tiles,
      buildings,
      trees,
      fountains,
      statues,
      streetLights,
    };
  }

  // Calculate visible chunk coordinates with a 1-chunk boundary buffer
  public getVisibleChunks(camera: Camera, viewportW: number, viewportH: number): MapChunk[] {
    const margin = 120;
    const corners = [
      { x: -viewportW / 2 - camera.x - margin, y: -viewportH * 0.4 - camera.y - margin },
      { x: viewportW / 2 - camera.x + margin, y: -viewportH * 0.4 - camera.y - margin },
      { x: -viewportW / 2 - camera.x - margin, y: viewportH * 0.8 - camera.y + margin },
      { x: viewportW / 2 - camera.x + margin, y: viewportH * 0.8 - camera.y + margin },
    ];

    let minGx = Infinity;
    let maxGx = -Infinity;
    let minGy = Infinity;
    let maxGy = -Infinity;

    corners.forEach((c) => {
      const tile = ChunkManager.fromIso(c.x / camera.zoom, c.y / camera.zoom);
      minGx = Math.min(minGx, tile.gx);
      maxGx = Math.max(maxGx, tile.gx);
      minGy = Math.min(minGy, tile.gy);
      maxGy = Math.max(maxGy, tile.gy);
    });

    const minCx = Math.floor(minGx / CHUNK_SIZE) - 1;
    const maxCx = Math.floor(maxGx / CHUNK_SIZE) + 1;
    const minCy = Math.floor(minGy / CHUNK_SIZE) - 1;
    const maxCy = Math.floor(maxGy / CHUNK_SIZE) + 1;

    const visible: MapChunk[] = [];
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cy = minCy; cy <= maxCy; cy++) {
        visible.push(this.getChunk(cx, cy));
      }
    }

    // Prune distant chunks if memory grows above 100 chunks
    if (this.chunks.size > 100) {
      const activeKeys = new Set(visible.map((c) => this.getChunkKey(c.cx, c.cy)));
      for (const [key] of this.chunks.entries()) {
        if (!activeKeys.has(key)) {
          this.chunks.delete(key);
        }
      }
    }

    return visible;
  }
}
