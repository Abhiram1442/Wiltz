// ============================================================
// F1 LIVE — Core Type Definitions
// Phase 1: UI Prototype (Mock Data)
// ============================================================

export type TyreCompound = 'SOFT' | 'MEDIUM' | 'HARD' | 'INTERMEDIATE' | 'WET';

export type RaceStatus =
  | 'NOT_STARTED'
  | 'FORMATION_LAP'
  | 'GREEN_FLAG'
  | 'SAFETY_CAR'
  | 'VIRTUAL_SAFETY_CAR'
  | 'RED_FLAG'
  | 'FINISHED'
  | 'CANCELLED';

export type RaceEventType =
  | 'OVERTAKE'
  | 'PIT_STOP'
  | 'FASTEST_LAP'
  | 'YELLOW_FLAG'
  | 'SAFETY_CAR'
  | 'VIRTUAL_SAFETY_CAR'
  | 'RED_FLAG'
  | 'PENALTY'
  | 'POSITION_CHANGE'
  | 'RACE_START'
  | 'RACE_FINISH'
  | 'GREEN_FLAG'
  | 'LAP';

export type DriverStatus = 'RUNNING' | 'PIT' | 'OUT' | 'DNF' | 'DSQ' | 'DNS';

export type RaceCalendarStatus = 'COMPLETED' | 'LIVE' | 'UPCOMING';

export interface Driver {
  id: string;
  name: string;
  abbreviation: string;
  number: number;
  team: string;
  teamId: string;
  nationality: string;
  dateOfBirth?: string;
  flagEmoji: string;
  imageUrl?: string;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  color: string;        // Hex team color
  textColor: string;    // Contrast text color
  drivers: string[];    // Driver IDs
  nationality: string;
  base: string;
  chassis: string;
  powerUnit: string;
  logoUrl?: string;
  carImageUrl?: string;
  teamPrincipal?: string;
  championships?: number;
  founded?: number;
  firstEntry?: number;
  about?: string;
}

export interface Circuit {
  id: string;
  name: string;
  country: string;
  city: string;
  trackLength: number;   // km
  laps: number;
  raceDistance: number;  // km
  lapRecord: string;     // e.g. "1:21.046"
  lapRecordHolder: string;
  lapRecordYear: number;
  timezone: string;
  flagEmoji: string;
  imageUrl?: string;
  turns?: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content?: string;
  category: 'RACE REPORT' | 'TECHNICAL' | 'INTERVIEW' | 'BREAKING' | 'FEATURE';
  publishedAt: string;
  readTime: string;
  imageUrl: string;
  featured?: boolean;
}

export interface VideoClip {
  id: string;
  title: string;
  duration: string;
  thumbnailUrl: string;
  category: string;
}

export interface LivePosition {
  driverId: string;
  position: number;
  previousPosition: number;
  lap: number;
  gapToLeader: string;   // e.g. "+2.431" or "LEADER" or "+1 LAP"
  gapToCarAhead: string; // e.g. "+0.342"
  tyre: TyreCompound;
  tyreAge: number;       // laps on current tyre
  pitStops: number;
  status: DriverStatus;
  fastestLap: boolean;
  currentLapTime?: string;
  bestLapTime?: string;
  sector1?: string;
  sector2?: string;
  sector3?: string;
  speed?: number;        // km/h
}

export interface PitStop {
  id: string;
  driverId: string;
  lap: number;
  stopNumber: number;
  oldTyre: TyreCompound;
  newTyre: TyreCompound;
  pitLaneTime: string;   // e.g. "22.4s"
  timestamp?: string;
}

export interface FastestLap {
  driverId: string;
  time: string;          // e.g. "1:21.442"
  lap: number;
  speed?: number;        // km/h
}

export interface RaceEvent {
  id: string;
  timestamp: string;     // Race time e.g. "42:15"
  lap: number;
  type: RaceEventType;
  description: string;
  driverId?: string;
  secondaryDriverId?: string;
}

export interface Race {
  id: string;
  season: number;
  round: number;
  name: string;          // e.g. "Italian Grand Prix"
  shortName: string;     // e.g. "Italian GP"
  circuitId: string;
  country: string;
  flagEmoji: string;
  startTime: string;     // ISO datetime
  status: RaceCalendarStatus;
  currentLap?: number;
  totalLaps?: number;
  raceStatus?: RaceStatus;
  winner?: string;       // driverId
}

export interface LiveRaceData {
  sessionId?: string;
  race: Race;
  circuit: Circuit;
  positions: LivePosition[];
  pitStops: PitStop[];
  fastestLap: FastestLap | null;
  events: RaceEvent[];
  weather?: WeatherData;
  lastUpdated: string;
  dataSource: 'LIVE' | 'MOCK' | 'CACHED';
}

export interface WeatherData {
  airTemp: number;       // °C
  trackTemp: number;     // °C
  humidity: number;      // %
  windSpeed: number;     // km/h
  windDirection?: string; // e.g. "NW"
  rainfall: boolean;
  rainProbability?: number; // %
  condition?: string;     // e.g. "Partly Cloudy"
  available?: boolean;
}

export interface QualifyingResult {
  driverId: string;
  position: number;
  q1?: string;
  q2?: string;
  q3?: string;
  q1Time?: string;
  q2Time?: string;
  q3Time?: string;
  bestTime?: string;
  gap?: string;
  laps?: number;
}

export interface RaceResult {
  driverId: string;
  position: number | null;
  laps: number;
  time: string;          // gap or total time
  points: number;
  fastestLap: boolean;
  status: DriverStatus;
  startingPosition: number;
}

export interface DriverStanding {
  position: number;
  driverId: string;
  teamId: string;
  points: number;
  wins: number;
  podiums: number;
  poles?: number;
  fastestLaps?: number;
  change?: number;
}

export interface ConstructorStanding {
  position: number;
  teamId: string;
  points: number;
  wins: number;
  podiums: number;
  poles?: number;
  change?: number;
}

export interface DriverSeasonStats {
  driverId?: string;
  season: number;
  races?: number;
  wins: number;
  podiums: number;
  poles?: number;
  polePositions?: number;
  fastestLaps: number;
  points: number;
  dnfs: number;
  highestFinish?: number;
  position?: number;
}

export interface DriverCareerStats {
  driverId?: string;
  starts?: number;
  raceEntries?: number;
  raceStarts?: number;
  wins: number;
  podiums: number;
  poles?: number;
  polePositions?: number;
  fastestLaps: number;
  championships?: number;
  worldChampionships?: number;
  careerPoints?: number;
  debutYear?: number;
}

// ============================================================
// Driver Profile — Extended biographical & career data
// ============================================================

export interface DriverProfileFamily {
  father?: string;
  mother?: string;
  siblings?: string;
  partner?: string;
  children?: string;
  familyBackground?: string;
}

export interface DriverProfileCareerHistory {
  juniorFormulae: string[];
  f1Debut: string;
  previousTeams: string[];
  careerHighlight: string;
  racingStyle: string;
}

export interface DriverProfilePersonalDetails {
  hobbies: string[];
  education?: string;
  languages: string[];
  nickname?: string;
  helmet?: string;
}

export interface DriverProfile {
  driverId: string;
  fullName: string;
  hometown: string;
  height: string;
  weight: string;
  family: DriverProfileFamily;
  careerHistory: DriverProfileCareerHistory;
  personalDetails: DriverProfilePersonalDetails;
}
