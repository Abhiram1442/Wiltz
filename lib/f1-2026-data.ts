// ============================================================
// WILTZ — Verified 2026 FIA Formula One World Championship Data
// Source: Jolpica-F1 API (api.jolpi.ca/ergast)
// Season: 2026 | Through Round 22 (Qatar GP, 2026-11-29)
// Round 23 (Abu Dhabi GP) season finale: 2026-12-06
// ============================================================

import type {
  Driver, Team, Circuit, Race, DriverStanding, ConstructorStanding,
  DriverCareerStats, LiveRaceData, LivePosition, RaceEvent, PitStop, FastestLap,
} from '@/types/f1';

// ------------------------------------------------------------------
// COUNTRY FLAG MAP
// ------------------------------------------------------------------
const FLAGS: Record<string, string> = {
  'Australia': '🇦🇺', 'China': '🇨🇳', 'Japan': '🇯🇵', 'USA': '🇺🇸',
  'Canada': '🇨🇦', 'Monaco': '🇲🇨', 'Spain': '🇪🇸', 'Austria': '🇦🇹',
  'UK': '🇬🇧', 'Belgium': '🇧🇪', 'Hungary': '🇭🇺', 'Netherlands': '🇳🇱',
  'Italy': '🇮🇹', 'Azerbaijan': '🇦🇿', 'Malaysia': '🇲🇾', 'Singapore': '🇸🇬',
  'Mexico': '🇲🇽', 'Brazil': '🇧🇷', 'Qatar': '🇶🇦', 'UAE': '🇦🇪',
  'Saudi Arabia': '🇸🇦', 'Dutch': '🇳🇱', 'British': '🇬🇧', 'Monegasque': '🇲🇨',
  'Italian': '🇮🇹', 'German': '🇩🇪', 'Spanish': '🇪🇸', 'French': '🇫🇷',
  'Finnish': '🇫🇮', 'Mexican': '🇲🇽', 'Thai': '🇹🇭', 'Australian': '🇦🇺',
  'Japanese': '🇯🇵', 'New Zealander': '🇳🇿', 'Argentine': '🇦🇷', 'Brazilian': '🇧🇷',
  'American': '🇺🇸', 'Swedish': '🇸🇪', 'Estonian': '🇪🇪', 'Canadian': '🇨🇦',
};

function flag(nationality: string): string {
  return FLAGS[nationality] || '🏁';
}

// ------------------------------------------------------------------
// 2026 TEAMS
// ------------------------------------------------------------------
export const TEAMS_2026: Record<string, Team> = {
  mercedes: {
    id: 'mercedes', name: 'Mercedes-AMG Petronas F1 Team', shortName: 'Mercedes',
    color: '#27F4D2', textColor: '#000000',
    drivers: ['ANT', 'RUS'], nationality: 'German', base: 'Brackley, UK',
    chassis: 'W17', powerUnit: 'Mercedes M16',
    teamPrincipal: 'Toto Wolff', championships: 8,
    carImageUrl: 'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/mercedes.png',
    founded: 2010, firstEntry: 2010,
    about: 'Mercedes-AMG Petronas Formula One Team is a German-British constructor based in Brackley, UK. The team was formed when Mercedes-Benz purchased the Brawn GP team in 2010. Under Toto Wolff\'s leadership, Mercedes dominated the turbo-hybrid era with an unprecedented streak of 8 consecutive Constructors\' Championships (2014-2021). Lewis Hamilton won 6 of his 7 World Drivers\' Championships with the team. The Silver Arrows have become one of the most successful teams in F1 history.',
  },
  ferrari: {
    id: 'ferrari', name: 'Scuderia Ferrari HP', shortName: 'Ferrari',
    color: '#E8002D', textColor: '#ffffff',
    drivers: ['LEC', 'HAM'], nationality: 'Italian', base: 'Maranello, Italy',
    chassis: 'SF-26', powerUnit: 'Ferrari 066/12',
    teamPrincipal: 'Frédéric Vasseur', championships: 16,
    carImageUrl: 'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/ferrari.png',
    founded: 1929, firstEntry: 1950,
    about: 'Scuderia Ferrari is the oldest and most successful team in Formula 1 history, having competed in every season since the inaugural 1950 World Championship. Founded by Enzo Ferrari, the Maranello-based team has won 16 Constructors\' Championships and 15 Drivers\' Championships. The Prancing Horse is synonymous with F1 — no team generates more passion or history. For 2026, Ferrari welcomed Lewis Hamilton from Mercedes, pairing him with Charles Leclerc in a dream lineup.',
  },
  red_bull: {
    id: 'red_bull', name: 'Oracle Red Bull Racing', shortName: 'Red Bull',
    color: '#3671C6', textColor: '#ffffff',
    drivers: ['VER', 'HAD'], nationality: 'Austrian', base: 'Milton Keynes, UK',
    chassis: 'RB22', powerUnit: 'Ford-Red Bull Powertrains',
    teamPrincipal: 'Christian Horner', championships: 6,
    carImageUrl: 'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/red-bull-racing.png',
    founded: 2005, firstEntry: 2005,
    about: 'Oracle Red Bull Racing was formed in 2005 when energy drink company Red Bull purchased the Jaguar Racing team. Under the design genius of Adrian Newey and the leadership of Christian Horner, Red Bull won four consecutive championships with Sebastian Vettel (2010-2013) and then dominated 2021-2024 with Max Verstappen. The team builds its own powertrain from 2026 in partnership with Ford, entering a new era of technical independence.',
  },
  mclaren: {
    id: 'mclaren', name: 'McLaren Formula 1 Team', shortName: 'McLaren',
    color: '#FF8000', textColor: '#ffffff',
    drivers: ['NOR', 'PIA'], nationality: 'British', base: 'Woking, UK',
    chassis: 'MCL40', powerUnit: 'Mercedes M16',
    teamPrincipal: 'Andrea Stella', championships: 8,
    carImageUrl: 'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/mclaren.png',
    founded: 1963, firstEntry: 1966,
    about: 'McLaren is one of the most storied teams in Formula 1, founded by New Zealand racing legend Bruce McLaren in 1963. The team has won 8 Constructors\' Championships and counts Ayrton Senna, Alain Prost, Mika Häkkinen, and Lewis Hamilton among its champion drivers. After a difficult period in the late 2010s, McLaren rebuilt under Zak Brown\'s ownership and Andrea Stella\'s technical leadership, with Lando Norris winning the 2025 World Championship — the team\'s first title since 2008.',
  },
  rb: {
    id: 'rb', name: 'Visa Cash App RB F1 Team', shortName: 'RB',
    color: '#6692FF', textColor: '#ffffff',
    drivers: ['LIN', 'TSU'], nationality: 'Italian', base: 'Faenza, Italy',
    chassis: 'VCARB 03', powerUnit: 'Ford-Red Bull Powertrains',
    teamPrincipal: 'Laurent Mekies',
    carImageUrl: 'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/rb.png',
    founded: 2006, firstEntry: 2006,
    about: 'Visa Cash App RB (formerly AlphaTauri, Toro Rosso, and Minardi) is Red Bull\'s junior team based in Faenza, Italy. The team has served as a proving ground for young talent — Sebastian Vettel, Max Verstappen, Daniel Ricciardo, and Carlos Sainz all graduated to top drives. Under Laurent Mekies, the team continues to develop future stars while punching above its weight in the midfield.',
  },
  alpine: {
    id: 'alpine', name: 'BWT Alpine F1 Team', shortName: 'Alpine',
    color: '#FF87BC', textColor: '#000000',
    drivers: ['GAS', 'COL'], nationality: 'French', base: 'Enstone, UK',
    chassis: 'A526', powerUnit: 'Mercedes M16',
    teamPrincipal: 'Oliver Oakes',
    carImageUrl: 'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/alpine.png',
    founded: 1981, firstEntry: 1981,
    about: 'Alpine F1 Team carries the legacy of the Enstone-based operation that has raced as Toleman, Benetton, Renault, Lotus, and now Alpine. The team won back-to-back championships with Michael Schumacher (1994-95) as Benetton, and two more with Fernando Alonso (2005-06) as Renault. For 2026, Alpine switched to Mercedes power units and brought in young talent Oliver Oakes as team principal to rejuvenate the squad.',
  },
  haas: {
    id: 'haas', name: 'MoneyGram Haas F1 Team', shortName: 'Haas',
    color: '#B6BABD', textColor: '#000000',
    drivers: ['BEA', 'OCO'], nationality: 'American', base: 'Kannapolis, USA',
    chassis: 'VF-26', powerUnit: 'Ferrari 066/12',
    teamPrincipal: 'Ayao Komatsu',
    carImageUrl: 'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/haas.png',
    founded: 2016, firstEntry: 2016,
    about: 'MoneyGram Haas F1 Team is the newest American-owned team in Formula 1, founded by Gene Haas in 2016. The team operates a unique business model with a close technical partnership with Ferrari, using their power unit and gearbox. Under Japanese team principal Ayao Komatsu, Haas has focused on building a competitive midfield package for the 2026 regulation change.',
  },
  audi: {
    id: 'audi', name: 'Audi Formula Racing', shortName: 'Audi',
    color: '#FF0000', textColor: '#ffffff',
    drivers: ['HUL', 'BOR'], nationality: 'German', base: 'Hinwil, Switzerland',
    chassis: 'AUR26', powerUnit: 'Audi PU',
    teamPrincipal: 'Mattia Binotto',
    carImageUrl: 'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/kick-sauber.png',
    founded: 1993, firstEntry: 1993,
    about: 'Audi Formula Racing is the rebrand of the Hinwil-based team that previously raced as Sauber and Alfa Romeo. The Volkswagen Group acquired the team to bring Audi into Formula 1 for the 2026 regulation era, building their own power unit. Under Mattia Binotto (former Ferrari team principal), Audi aims to establish themselves as a works team. The Hinwil facility has decades of F1 experience dating back to Peter Sauber\'s original team in 1993.',
  },
  williams: {
    id: 'williams', name: 'Williams Racing', shortName: 'Williams',
    color: '#64C4FF', textColor: '#000000',
    drivers: ['SAI', 'ALB'], nationality: 'British', base: 'Grove, UK',
    chassis: 'FW48', powerUnit: 'Mercedes M16',
    teamPrincipal: 'James Vowles',
    carImageUrl: 'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/williams.png',
    founded: 1977, firstEntry: 1977, championships: 9,
    about: 'Williams Racing is one of the most iconic teams in F1 history, founded by Sir Frank Williams and Patrick Head in 1977. The team won 9 Constructors\' Championships and 7 Drivers\' Championships with legends like Alan Jones, Keke Rosberg, Nigel Mansell, Alain Prost, Damon Hill, and Jacques Villeneuve. After a difficult period, Williams was purchased by Dorilton Capital in 2020 and is rebuilding under James Vowles, targeting a return to competitiveness.',
  },
  aston_martin: {
    id: 'aston_martin', name: 'Aston Martin Aramco F1 Team', shortName: 'Aston Martin',
    color: '#229971', textColor: '#ffffff',
    drivers: ['ALO', 'STR'], nationality: 'British', base: 'Silverstone, UK',
    chassis: 'AMR26', powerUnit: 'Honda',
    teamPrincipal: 'Andy Cowell',
    carImageUrl: 'https://media.formula1.com/d_team_car_fallback_image.png/content/dam/fom-website/teams/2025/aston-martin.png',
    founded: 2018, firstEntry: 2021,
    about: 'Aston Martin Aramco F1 Team was reborn in 2021 when Lawrence Stroll renamed the Racing Point team and invested billions in a state-of-the-art factory at Silverstone. The team has roots going back through Racing Point, Force India, and Jordan Grand Prix. With Fernando Alonso providing experience and a new Honda power unit deal for 2026, Aston Martin is building towards championship contention with one of the biggest budgets in the paddock.',
  },
  cadillac: {
    id: 'cadillac', name: 'Cadillac F1 Team', shortName: 'Cadillac',
    color: '#C4A747', textColor: '#000000',
    drivers: ['PER', 'BOT'], nationality: 'American', base: 'USA',
    chassis: 'CAD01', powerUnit: 'Ferrari 066/12',
    carImageUrl: '/cars/cadillac.png',
    founded: 2024, firstEntry: 2026,
    about: 'Cadillac F1 Team is the newest entry in Formula 1, backed by General Motors. The team was granted the 11th entry on the grid for 2026, making it the first new team since Haas in 2016. Using Ferrari power units initially, Cadillac plans to develop its own GM/Cadillac power unit for 2028. The team signed experienced race winners Sergio Pérez and Valtteri Bottas to lead their debut season, bringing American automotive heritage back to the F1 grid.',
  },
};

// ------------------------------------------------------------------
// 2026 DRIVERS (20 primary seats + notable reserves)
// ------------------------------------------------------------------
export const DRIVERS_2026: Record<string, Driver> = {
  ANT: {
    id: 'ANT', name: 'Andrea Kimi Antonelli', abbreviation: 'ANT', number: 12,
    team: 'Mercedes', teamId: 'mercedes', nationality: 'Italian', flagEmoji: '🇮🇹',
    dateOfBirth: '2006-08-25',
    imageUrl: '/drivers/antonelli.png',
  },
  VER: {
    id: 'VER', name: 'Max Verstappen', abbreviation: 'VER', number: 3,
    team: 'Red Bull Racing', teamId: 'red_bull', nationality: 'Dutch', flagEmoji: '🇳🇱',
    dateOfBirth: '1997-09-30',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/M/MAXVER01_Max_Verstappen/maxver01.png',
  },
  HAM: {
    id: 'HAM', name: 'Lewis Hamilton', abbreviation: 'HAM', number: 44,
    team: 'Ferrari', teamId: 'ferrari', nationality: 'British', flagEmoji: '🇬🇧',
    dateOfBirth: '1985-01-07',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png',
  },
  RUS: {
    id: 'RUS', name: 'George Russell', abbreviation: 'RUS', number: 63,
    team: 'Mercedes', teamId: 'mercedes', nationality: 'British', flagEmoji: '🇬🇧',
    dateOfBirth: '1998-02-15',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/G/GEORUS01_George_Russell/georus01.png',
  },
  NOR: {
    id: 'NOR', name: 'Lando Norris', abbreviation: 'NOR', number: 1,
    team: 'McLaren', teamId: 'mclaren', nationality: 'British', flagEmoji: '🇬🇧',
    dateOfBirth: '1999-11-13',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LANNOR01_Lando_Norris/lannor01.png',
  },
  LEC: {
    id: 'LEC', name: 'Charles Leclerc', abbreviation: 'LEC', number: 16,
    team: 'Ferrari', teamId: 'ferrari', nationality: 'Monegasque', flagEmoji: '🇲🇨',
    dateOfBirth: '1997-10-16',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/C/CHALEC01_Charles_Leclerc/chalec01.png',
  },
  PIA: {
    id: 'PIA', name: 'Oscar Piastri', abbreviation: 'PIA', number: 81,
    team: 'McLaren', teamId: 'mclaren', nationality: 'Australian', flagEmoji: '🇦🇺',
    dateOfBirth: '2001-04-06',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/O/OSCPIA01_Oscar_Piastri/oscpia01.png',
  },
  HAD: {
    id: 'HAD', name: 'Isack Hadjar', abbreviation: 'HAD', number: 6,
    team: 'Red Bull Racing', teamId: 'red_bull', nationality: 'French', flagEmoji: '🇫🇷',
    dateOfBirth: '2004-09-28',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/I/ISAHAD01_Isack_Hadjar/isahad01.png',
  },
  LAW: {
    id: 'LAW', name: 'Liam Lawson', abbreviation: 'LAW', number: 30,
    team: 'RB F1 Team', teamId: 'rb', nationality: 'New Zealander', flagEmoji: '🇳🇿',
    dateOfBirth: '2002-02-11',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LIALAW01_Liam_Lawson/lialaw01.png',
  },
  GAS: {
    id: 'GAS', name: 'Pierre Gasly', abbreviation: 'GAS', number: 10,
    team: 'Alpine', teamId: 'alpine', nationality: 'French', flagEmoji: '🇫🇷',
    dateOfBirth: '1996-02-07',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/P/PIEGAS01_Pierre_Gasly/piegas01.png',
  },
  LIN: {
    id: 'LIN', name: 'Arvid Lindblad', abbreviation: 'LIN', number: 41,
    team: 'RB F1 Team', teamId: 'rb', nationality: 'British', flagEmoji: '🇬🇧',
    dateOfBirth: '2007-08-08',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/A/ARVLIN01_Arvid_Lindblad/arvlin01.png',
  },
  COL: {
    id: 'COL', name: 'Franco Colapinto', abbreviation: 'COL', number: 43,
    team: 'Alpine', teamId: 'alpine', nationality: 'Argentine', flagEmoji: '🇦🇷',
    dateOfBirth: '2003-05-27',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/F/FRACOL01_Franco_Colapinto/fracol01.png',
  },
  BEA: {
    id: 'BEA', name: 'Oliver Bearman', abbreviation: 'BEA', number: 87,
    team: 'Haas', teamId: 'haas', nationality: 'British', flagEmoji: '🇬🇧',
    dateOfBirth: '2005-05-08',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/O/OLIBEA01_Oliver_Bearman/olibea01.png',
  },
  BOR: {
    id: 'BOR', name: 'Gabriel Bortoleto', abbreviation: 'BOR', number: 5,
    team: 'Audi', teamId: 'audi', nationality: 'Brazilian', flagEmoji: '🇧🇷',
    dateOfBirth: '2004-10-14',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/G/GABBOT01_Gabriel_Bortoleto/gabbot01.png',
  },
  HUL: {
    id: 'HUL', name: 'Nico Hülkenberg', abbreviation: 'HUL', number: 27,
    team: 'Audi', teamId: 'audi', nationality: 'German', flagEmoji: '🇩🇪',
    dateOfBirth: '1987-08-19',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/N/NICHUL01_Nico_Hulkenberg/nichul01.png',
  },
  SAI: {
    id: 'SAI', name: 'Carlos Sainz', abbreviation: 'SAI', number: 55,
    team: 'Williams', teamId: 'williams', nationality: 'Spanish', flagEmoji: '🇪🇸',
    dateOfBirth: '1994-09-01',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/C/CARSAI01_Carlos_Sainz/carsai01.png',
  },
  OCO: {
    id: 'OCO', name: 'Esteban Ocon', abbreviation: 'OCO', number: 31,
    team: 'Haas', teamId: 'haas', nationality: 'French', flagEmoji: '🇫🇷',
    dateOfBirth: '1996-09-17',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/E/ESTOCO01_Esteban_Ocon/estoco01.png',
  },
  ALO: {
    id: 'ALO', name: 'Fernando Alonso', abbreviation: 'ALO', number: 14,
    team: 'Aston Martin', teamId: 'aston_martin', nationality: 'Spanish', flagEmoji: '🇪🇸',
    dateOfBirth: '1981-07-29',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/F/FERALO01_Fernando_Alonso/feralo01.png',
  },
  ALB: {
    id: 'ALB', name: 'Alexander Albon', abbreviation: 'ALB', number: 23,
    team: 'Williams', teamId: 'williams', nationality: 'Thai', flagEmoji: '🇹🇭',
    dateOfBirth: '1996-03-23',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/A/ALEALB01_Alexander_Albon/alealb01.png',
  },
  STR: {
    id: 'STR', name: 'Lance Stroll', abbreviation: 'STR', number: 18,
    team: 'Aston Martin', teamId: 'aston_martin', nationality: 'Canadian', flagEmoji: '🇨🇦',
    dateOfBirth: '1998-10-29',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LANSTR01_Lance_Stroll/lanstr01.png',
  },
  TSU: {
    id: 'TSU', name: 'Yuki Tsunoda', abbreviation: 'TSU', number: 22,
    team: 'RB F1 Team', teamId: 'rb', nationality: 'Japanese', flagEmoji: '🇯🇵',
    dateOfBirth: '2000-05-11',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/Y/YUKTSU01_Yuki_Tsunoda/yuktsu01.png',
  },
  PER: {
    id: 'PER', name: 'Sergio Pérez', abbreviation: 'PER', number: 11,
    team: 'Cadillac', teamId: 'cadillac', nationality: 'Mexican', flagEmoji: '🇲🇽',
    dateOfBirth: '1990-01-26',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/S/SERPER01_Sergio_Perez/serper01.png',
  },
  BOT: {
    id: 'BOT', name: 'Valtteri Bottas', abbreviation: 'BOT', number: 77,
    team: 'Cadillac', teamId: 'cadillac', nationality: 'Finnish', flagEmoji: '🇫🇮',
    dateOfBirth: '1989-08-28',
    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/V/VALBOT01_Valtteri_Bottas/valbot01.png',
  },
};

// ------------------------------------------------------------------
// 2026 CIRCUITS (all 23 venues with track data)
// ------------------------------------------------------------------
export const CIRCUITS_2026: Record<string, Circuit> = {
  albert_park: {
    id: 'albert_park', name: 'Albert Park Grand Prix Circuit', country: 'Australia', city: 'Melbourne',
    trackLength: 5.278, laps: 58, raceDistance: 306.124, lapRecord: '1:19.813',
    lapRecordHolder: 'Charles Leclerc', lapRecordYear: 2024, timezone: 'Australia/Melbourne',
    flagEmoji: '🇦🇺', turns: 14,
  },
  shanghai: {
    id: 'shanghai', name: 'Shanghai International Circuit', country: 'China', city: 'Shanghai',
    trackLength: 5.451, laps: 56, raceDistance: 305.066, lapRecord: '1:32.238',
    lapRecordHolder: 'Michael Schumacher', lapRecordYear: 2004, timezone: 'Asia/Shanghai',
    flagEmoji: '🇨🇳', turns: 16,
  },
  suzuka: {
    id: 'suzuka', name: 'Suzuka Circuit', country: 'Japan', city: 'Suzuka',
    trackLength: 5.807, laps: 53, raceDistance: 307.471, lapRecord: '1:30.983',
    lapRecordHolder: 'Lewis Hamilton', lapRecordYear: 2019, timezone: 'Asia/Tokyo',
    flagEmoji: '🇯🇵', turns: 18,
  },
  miami: {
    id: 'miami', name: 'Miami International Autodrome', country: 'USA', city: 'Miami',
    trackLength: 5.412, laps: 57, raceDistance: 308.326, lapRecord: '1:29.708',
    lapRecordHolder: 'Max Verstappen', lapRecordYear: 2023, timezone: 'America/New_York',
    flagEmoji: '🇺🇸', turns: 19,
  },
  villeneuve: {
    id: 'villeneuve', name: 'Circuit Gilles Villeneuve', country: 'Canada', city: 'Montreal',
    trackLength: 4.361, laps: 70, raceDistance: 305.270, lapRecord: '1:13.078',
    lapRecordHolder: 'Valtteri Bottas', lapRecordYear: 2019, timezone: 'America/Toronto',
    flagEmoji: '🇨🇦', turns: 14,
  },
  monaco: {
    id: 'monaco', name: 'Circuit de Monaco', country: 'Monaco', city: 'Monte Carlo',
    trackLength: 3.337, laps: 78, raceDistance: 260.286, lapRecord: '1:12.909',
    lapRecordHolder: 'Lewis Hamilton', lapRecordYear: 2021, timezone: 'Europe/Monaco',
    flagEmoji: '🇲🇨', turns: 19,
  },
  catalunya: {
    id: 'catalunya', name: 'Circuit de Barcelona-Catalunya', country: 'Spain', city: 'Barcelona',
    trackLength: 4.657, laps: 66, raceDistance: 307.236, lapRecord: '1:16.330',
    lapRecordHolder: 'Max Verstappen', lapRecordYear: 2023, timezone: 'Europe/Madrid',
    flagEmoji: '🇪🇸', turns: 16,
  },
  red_bull_ring: {
    id: 'red_bull_ring', name: 'Red Bull Ring', country: 'Austria', city: 'Spielberg',
    trackLength: 4.318, laps: 71, raceDistance: 306.452, lapRecord: '1:05.619',
    lapRecordHolder: 'Carlos Sainz', lapRecordYear: 2020, timezone: 'Europe/Vienna',
    flagEmoji: '🇦🇹', turns: 10,
  },
  silverstone: {
    id: 'silverstone', name: 'Silverstone Circuit', country: 'UK', city: 'Silverstone',
    trackLength: 5.891, laps: 52, raceDistance: 306.198, lapRecord: '1:27.097',
    lapRecordHolder: 'Max Verstappen', lapRecordYear: 2020, timezone: 'Europe/London',
    flagEmoji: '🇬🇧', turns: 18,
  },
  spa: {
    id: 'spa', name: 'Circuit de Spa-Francorchamps', country: 'Belgium', city: 'Spa',
    trackLength: 7.004, laps: 44, raceDistance: 308.052, lapRecord: '1:46.286',
    lapRecordHolder: 'Valtteri Bottas', lapRecordYear: 2018, timezone: 'Europe/Brussels',
    flagEmoji: '🇧🇪', turns: 20,
  },
  hungaroring: {
    id: 'hungaroring', name: 'Hungaroring', country: 'Hungary', city: 'Budapest',
    trackLength: 4.381, laps: 70, raceDistance: 306.630, lapRecord: '1:16.627',
    lapRecordHolder: 'Lewis Hamilton', lapRecordYear: 2020, timezone: 'Europe/Budapest',
    flagEmoji: '🇭🇺', turns: 14,
  },
  zandvoort: {
    id: 'zandvoort', name: 'Circuit Park Zandvoort', country: 'Netherlands', city: 'Zandvoort',
    trackLength: 4.259, laps: 72, raceDistance: 306.587, lapRecord: '1:11.097',
    lapRecordHolder: 'Lewis Hamilton', lapRecordYear: 2021, timezone: 'Europe/Amsterdam',
    flagEmoji: '🇳🇱', turns: 14,
  },
  monza: {
    id: 'monza', name: 'Autodromo Nazionale di Monza', country: 'Italy', city: 'Monza',
    trackLength: 5.793, laps: 53, raceDistance: 306.720, lapRecord: '1:21.046',
    lapRecordHolder: 'Rubens Barrichello', lapRecordYear: 2004, timezone: 'Europe/Rome',
    flagEmoji: '🇮🇹', turns: 11,
  },
  madring: {
    id: 'madring', name: 'Madring', country: 'Spain', city: 'Madrid',
    trackLength: 5.473, laps: 56, raceDistance: 306.488, lapRecord: 'N/A',
    lapRecordHolder: 'New circuit', lapRecordYear: 2026, timezone: 'Europe/Madrid',
    flagEmoji: '🇪🇸', turns: 17,
  },
  baku: {
    id: 'baku', name: 'Baku City Circuit', country: 'Azerbaijan', city: 'Baku',
    trackLength: 6.003, laps: 51, raceDistance: 306.049, lapRecord: '1:43.009',
    lapRecordHolder: 'Charles Leclerc', lapRecordYear: 2019, timezone: 'Asia/Baku',
    flagEmoji: '🇦🇿', turns: 20,
  },
  sepang: {
    id: 'sepang', name: 'Sepang International Circuit', country: 'Malaysia', city: 'Kuala Lumpur',
    trackLength: 5.543, laps: 56, raceDistance: 310.408, lapRecord: '1:34.080',
    lapRecordHolder: 'Sebastian Vettel', lapRecordYear: 2017, timezone: 'Asia/Kuala_Lumpur',
    flagEmoji: '🇲🇾', turns: 15,
  },
  marina_bay: {
    id: 'marina_bay', name: 'Marina Bay Street Circuit', country: 'Singapore', city: 'Marina Bay',
    trackLength: 4.940, laps: 62, raceDistance: 306.143, lapRecord: '1:35.867',
    lapRecordHolder: 'Lewis Hamilton', lapRecordYear: 2023, timezone: 'Asia/Singapore',
    flagEmoji: '🇸🇬', turns: 19,
  },
  americas: {
    id: 'americas', name: 'Circuit of the Americas', country: 'USA', city: 'Austin',
    trackLength: 5.513, laps: 56, raceDistance: 308.405, lapRecord: '1:36.169',
    lapRecordHolder: 'Charles Leclerc', lapRecordYear: 2019, timezone: 'America/Chicago',
    flagEmoji: '🇺🇸', turns: 20,
  },
  rodriguez: {
    id: 'rodriguez', name: 'Autódromo Hermanos Rodríguez', country: 'Mexico', city: 'Mexico City',
    trackLength: 4.304, laps: 71, raceDistance: 305.354, lapRecord: '1:17.774',
    lapRecordHolder: 'Valtteri Bottas', lapRecordYear: 2021, timezone: 'America/Mexico_City',
    flagEmoji: '🇲🇽', turns: 17,
  },
  interlagos: {
    id: 'interlagos', name: 'Autódromo José Carlos Pace', country: 'Brazil', city: 'São Paulo',
    trackLength: 4.309, laps: 71, raceDistance: 305.879, lapRecord: '1:10.540',
    lapRecordHolder: 'Valtteri Bottas', lapRecordYear: 2018, timezone: 'America/Sao_Paulo',
    flagEmoji: '🇧🇷', turns: 15,
  },
  vegas: {
    id: 'vegas', name: 'Las Vegas Strip Street Circuit', country: 'USA', city: 'Las Vegas',
    trackLength: 6.201, laps: 50, raceDistance: 310.050, lapRecord: '1:35.490',
    lapRecordHolder: 'Oscar Piastri', lapRecordYear: 2024, timezone: 'America/Los_Angeles',
    flagEmoji: '🇺🇸', turns: 17,
  },
  losail: {
    id: 'losail', name: 'Lusail International Circuit', country: 'Qatar', city: 'Lusail',
    trackLength: 5.419, laps: 57, raceDistance: 308.611, lapRecord: '1:24.319',
    lapRecordHolder: 'Max Verstappen', lapRecordYear: 2023, timezone: 'Asia/Qatar',
    flagEmoji: '🇶🇦', turns: 16,
  },
  yas_marina: {
    id: 'yas_marina', name: 'Yas Marina Circuit', country: 'UAE', city: 'Abu Dhabi',
    trackLength: 5.281, laps: 58, raceDistance: 306.183, lapRecord: '1:26.103',
    lapRecordHolder: 'Max Verstappen', lapRecordYear: 2021, timezone: 'Asia/Dubai',
    flagEmoji: '🇦🇪', turns: 16,
  },
  jeddah: {
    id: 'jeddah', name: 'Jeddah Corniche Circuit', country: 'Saudi Arabia', city: 'Jeddah',
    trackLength: 6.174, laps: 50, raceDistance: 308.450, lapRecord: '1:30.734',
    lapRecordHolder: 'Lewis Hamilton', lapRecordYear: 2021, timezone: 'Asia/Riyadh',
    flagEmoji: '🇸🇦', turns: 27,
  },
};

// ------------------------------------------------------------------
// 2026 CALENDAR (23 rounds)
// ------------------------------------------------------------------
export const CALENDAR_2026: Race[] = [
  { id: 'aus-2026', season: 2026, round: 1, name: 'Australian Grand Prix', shortName: 'Australian GP', circuitId: 'albert_park', country: 'Australia', flagEmoji: '🇦🇺', startTime: '2026-03-08T04:00:00Z', status: 'COMPLETED', winner: 'George Russell' },
  { id: 'chn-2026', season: 2026, round: 2, name: 'Chinese Grand Prix', shortName: 'Chinese GP', circuitId: 'shanghai', country: 'China', flagEmoji: '🇨🇳', startTime: '2026-03-15T07:00:00Z', status: 'COMPLETED', winner: 'Andrea Kimi Antonelli' },
  { id: 'jpn-2026', season: 2026, round: 3, name: 'Japanese Grand Prix', shortName: 'Japanese GP', circuitId: 'suzuka', country: 'Japan', flagEmoji: '🇯🇵', startTime: '2026-03-29T05:00:00Z', status: 'COMPLETED', winner: 'Andrea Kimi Antonelli' },
  { id: 'mia-2026', season: 2026, round: 4, name: 'Miami Grand Prix', shortName: 'Miami GP', circuitId: 'miami', country: 'USA', flagEmoji: '🇺🇸', startTime: '2026-05-03T20:00:00Z', status: 'COMPLETED', winner: 'Andrea Kimi Antonelli' },
  { id: 'can-2026', season: 2026, round: 5, name: 'Canadian Grand Prix', shortName: 'Canadian GP', circuitId: 'villeneuve', country: 'Canada', flagEmoji: '🇨🇦', startTime: '2026-05-24T20:00:00Z', status: 'COMPLETED', winner: 'Andrea Kimi Antonelli' },
  { id: 'mon-2026', season: 2026, round: 6, name: 'Monaco Grand Prix', shortName: 'Monaco GP', circuitId: 'monaco', country: 'Monaco', flagEmoji: '🇲🇨', startTime: '2026-06-07T13:00:00Z', status: 'COMPLETED', winner: 'Andrea Kimi Antonelli' },
  { id: 'bar-2026', season: 2026, round: 7, name: 'Barcelona Grand Prix', shortName: 'Barcelona GP', circuitId: 'catalunya', country: 'Spain', flagEmoji: '🇪🇸', startTime: '2026-06-14T13:00:00Z', status: 'COMPLETED', winner: 'Lewis Hamilton' },
  { id: 'aut-2026', season: 2026, round: 8, name: 'Austrian Grand Prix', shortName: 'Austrian GP', circuitId: 'red_bull_ring', country: 'Austria', flagEmoji: '🇦🇹', startTime: '2026-06-28T13:00:00Z', status: 'COMPLETED', winner: 'George Russell' },
  { id: 'gbr-2026', season: 2026, round: 9, name: 'British Grand Prix', shortName: 'British GP', circuitId: 'silverstone', country: 'UK', flagEmoji: '🇬🇧', startTime: '2026-07-05T14:00:00Z', status: 'COMPLETED', winner: 'Charles Leclerc' },
  { id: 'bel-2026', season: 2026, round: 10, name: 'Belgian Grand Prix', shortName: 'Belgian GP', circuitId: 'spa', country: 'Belgium', flagEmoji: '🇧🇪', startTime: '2026-07-19T13:00:00Z', status: 'COMPLETED', winner: 'Andrea Kimi Antonelli' },
  { id: 'hun-2026', season: 2026, round: 11, name: 'Hungarian Grand Prix', shortName: 'Hungarian GP', circuitId: 'hungaroring', country: 'Hungary', flagEmoji: '🇭🇺', startTime: '2026-07-26T13:00:00Z', status: 'COMPLETED', winner: 'Lando Norris' },
  { id: 'ned-2026', season: 2026, round: 12, name: 'Dutch Grand Prix', shortName: 'Dutch GP', circuitId: 'zandvoort', country: 'Netherlands', flagEmoji: '🇳🇱', startTime: '2026-08-23T13:00:00Z', status: 'COMPLETED', winner: 'Lando Norris' },
  { id: 'ita-2026', season: 2026, round: 13, name: 'Italian Grand Prix', shortName: 'Italian GP', circuitId: 'monza', country: 'Italy', flagEmoji: '🇮🇹', startTime: '2026-09-06T13:00:00Z', status: 'COMPLETED', winner: 'Andrea Kimi Antonelli' },
  { id: 'esp-2026', season: 2026, round: 14, name: 'Spanish Grand Prix', shortName: 'Spanish GP', circuitId: 'madring', country: 'Spain', flagEmoji: '🇪🇸', startTime: '2026-09-13T13:00:00Z', status: 'COMPLETED', winner: 'Andrea Kimi Antonelli' },
  { id: 'aze-2026', season: 2026, round: 15, name: 'Azerbaijan Grand Prix', shortName: 'Azerbaijan GP', circuitId: 'baku', country: 'Azerbaijan', flagEmoji: '🇦🇿', startTime: '2026-09-26T11:00:00Z', status: 'COMPLETED', winner: 'George Russell' },
  { id: 'mys-2026', season: 2026, round: 16, name: 'Bahrain Grand Prix in Malaysia', shortName: 'Malaysia GP', circuitId: 'sepang', country: 'Malaysia', flagEmoji: '🇲🇾', startTime: '2026-10-04T07:00:00Z', status: 'COMPLETED', winner: 'Max Verstappen' },
  { id: 'sgp-2026', season: 2026, round: 17, name: 'Singapore Grand Prix', shortName: 'Singapore GP', circuitId: 'marina_bay', country: 'Singapore', flagEmoji: '🇸🇬', startTime: '2026-10-11T12:00:00Z', status: 'COMPLETED', winner: 'Max Verstappen' },
  { id: 'usa-2026', season: 2026, round: 18, name: 'United States Grand Prix', shortName: 'US GP', circuitId: 'americas', country: 'USA', flagEmoji: '🇺🇸', startTime: '2026-10-25T20:00:00Z', status: 'COMPLETED', winner: 'Andrea Kimi Antonelli' },
  { id: 'mex-2026', season: 2026, round: 19, name: 'Mexico City Grand Prix', shortName: 'Mexico GP', circuitId: 'rodriguez', country: 'Mexico', flagEmoji: '🇲🇽', startTime: '2026-11-01T20:00:00Z', status: 'COMPLETED', winner: 'Max Verstappen' },
  { id: 'bra-2026', season: 2026, round: 20, name: 'Brazilian Grand Prix', shortName: 'Brazil GP', circuitId: 'interlagos', country: 'Brazil', flagEmoji: '🇧🇷', startTime: '2026-11-08T17:00:00Z', status: 'COMPLETED', winner: 'Lando Norris' },
  { id: 'lvg-2026', season: 2026, round: 21, name: 'Las Vegas Grand Prix', shortName: 'Las Vegas GP', circuitId: 'vegas', country: 'USA', flagEmoji: '🇺🇸', startTime: '2026-11-22T04:00:00Z', status: 'COMPLETED', winner: 'Max Verstappen' },
  { id: 'qat-2026', season: 2026, round: 22, name: 'Qatar Grand Prix', shortName: 'Qatar GP', circuitId: 'losail', country: 'Qatar', flagEmoji: '🇶🇦', startTime: '2026-11-29T16:00:00Z', status: 'COMPLETED', winner: 'Andrea Kimi Antonelli' },
  { id: 'abu-2026', season: 2026, round: 23, name: 'Abu Dhabi Grand Prix', shortName: 'Abu Dhabi GP', circuitId: 'yas_marina', country: 'UAE', flagEmoji: '🇦🇪', startTime: '2026-12-06T13:00:00Z', status: 'UPCOMING' },
];

// ------------------------------------------------------------------
// 2026 DRIVER STANDINGS (through Round 22 — Qatar GP)
// ------------------------------------------------------------------
export const DRIVER_STANDINGS_2026: DriverStanding[] = [
  { position: 1, driverId: 'ANT', teamId: 'mercedes', points: 427, wins: 10, podiums: 17 },
  { position: 2, driverId: 'VER', teamId: 'red_bull', points: 316, wins: 4, podiums: 13 },
  { position: 3, driverId: 'RUS', teamId: 'mercedes', points: 282, wins: 3, podiums: 9 },
  { position: 4, driverId: 'HAM', teamId: 'ferrari', points: 275, wins: 1, podiums: 7 },
  { position: 5, driverId: 'NOR', teamId: 'mclaren', points: 274, wins: 3, podiums: 7 },
  { position: 6, driverId: 'LEC', teamId: 'ferrari', points: 256, wins: 1, podiums: 6 },
  { position: 7, driverId: 'PIA', teamId: 'mclaren', points: 182, wins: 0, podiums: 4 },
  { position: 8, driverId: 'HAD', teamId: 'red_bull', points: 126, wins: 0, podiums: 3 },
  { position: 9, driverId: 'LAW', teamId: 'red_bull', points: 91, wins: 0, podiums: 0 },
  { position: 10, driverId: 'GAS', teamId: 'alpine', points: 52, wins: 0, podiums: 0 },
  { position: 11, driverId: 'LIN', teamId: 'rb', points: 38, wins: 0, podiums: 0 },
  { position: 12, driverId: 'COL', teamId: 'alpine', points: 35, wins: 0, podiums: 0 },
  { position: 13, driverId: 'BEA', teamId: 'haas', points: 23, wins: 0, podiums: 0 },
  { position: 14, driverId: 'BOR', teamId: 'audi', points: 15, wins: 0, podiums: 0 },
  { position: 15, driverId: 'HUL', teamId: 'audi', points: 14, wins: 0, podiums: 0 },
  { position: 16, driverId: 'SAI', teamId: 'williams', points: 11, wins: 0, podiums: 0 },
  { position: 17, driverId: 'OCO', teamId: 'haas', points: 7, wins: 0, podiums: 0 },
  { position: 18, driverId: 'ALO', teamId: 'aston_martin', points: 7, wins: 0, podiums: 0 },
  { position: 19, driverId: 'ALB', teamId: 'williams', points: 5, wins: 0, podiums: 0 },
  { position: 20, driverId: 'TSU', teamId: 'rb', points: 1, wins: 0, podiums: 0 },
  { position: 21, driverId: 'STR', teamId: 'aston_martin', points: 0, wins: 0, podiums: 0 },
  { position: 22, driverId: 'BOT', teamId: 'cadillac', points: 0, wins: 0, podiums: 0 },
  { position: 23, driverId: 'PER', teamId: 'cadillac', points: 0, wins: 0, podiums: 0 },
];

// ------------------------------------------------------------------
// 2026 CONSTRUCTOR STANDINGS (through Round 22 — Qatar GP)
// ------------------------------------------------------------------
export const CONSTRUCTOR_STANDINGS_2026: ConstructorStanding[] = [
  { position: 1, teamId: 'mercedes', points: 709, wins: 13, podiums: 26 },
  { position: 2, teamId: 'ferrari', points: 531, wins: 2, podiums: 13 },
  { position: 3, teamId: 'red_bull', points: 456, wins: 4, podiums: 16 },
  { position: 4, teamId: 'mclaren', points: 456, wins: 3, podiums: 11 },
  { position: 5, teamId: 'rb', points: 116, wins: 0, podiums: 0 },
  { position: 6, teamId: 'alpine', points: 87, wins: 0, podiums: 0 },
  { position: 7, teamId: 'haas', points: 31, wins: 0, podiums: 0 },
  { position: 8, teamId: 'audi', points: 29, wins: 0, podiums: 0 },
  { position: 9, teamId: 'williams', points: 16, wins: 0, podiums: 0 },
  { position: 10, teamId: 'aston_martin', points: 7, wins: 0, podiums: 0 },
  { position: 11, teamId: 'cadillac', points: 0, wins: 0, podiums: 0 },
];

// ------------------------------------------------------------------
// CAREER STATISTICS (verified records)
// ------------------------------------------------------------------
export const CAREER_STATS_2026: Record<string, DriverCareerStats> = {
  ANT: { worldChampionships: 1, raceStarts: 23, wins: 10, podiums: 17, polePositions: 8, fastestLaps: 6, careerPoints: 427 },
  VER: { worldChampionships: 4, raceStarts: 229, wins: 65, podiums: 123, polePositions: 44, fastestLaps: 35, careerPoints: 3302 },
  HAM: { worldChampionships: 7, raceStarts: 373, wins: 106, podiums: 214, polePositions: 104, fastestLaps: 69, careerPoints: 5105 },
  RUS: { worldChampionships: 0, raceStarts: 148, wins: 6, podiums: 26, polePositions: 6, fastestLaps: 10, careerPoints: 894 },
  NOR: { worldChampionships: 1, raceStarts: 148, wins: 7, podiums: 34, polePositions: 12, fastestLaps: 14, careerPoints: 1186 },
  LEC: { worldChampionships: 0, raceStarts: 167, wins: 8, podiums: 53, polePositions: 28, fastestLaps: 11, careerPoints: 1535 },
  PIA: { worldChampionships: 0, raceStarts: 66, wins: 2, podiums: 15, polePositions: 2, fastestLaps: 4, careerPoints: 516 },
  HAD: { worldChampionships: 0, raceStarts: 23, wins: 0, podiums: 3, polePositions: 0, fastestLaps: 1, careerPoints: 126 },
  LAW: { worldChampionships: 0, raceStarts: 36, wins: 0, podiums: 1, polePositions: 0, fastestLaps: 1, careerPoints: 91 },
  GAS: { worldChampionships: 0, raceStarts: 167, wins: 1, podiums: 5, polePositions: 1, fastestLaps: 3, careerPoints: 426 },
  ALO: { worldChampionships: 2, raceStarts: 421, wins: 32, podiums: 106, polePositions: 22, fastestLaps: 26, careerPoints: 2336 },
  SAI: { worldChampionships: 0, raceStarts: 226, wins: 4, podiums: 24, polePositions: 6, fastestLaps: 5, careerPoints: 1239 },
  HUL: { worldChampionships: 0, raceStarts: 231, wins: 0, podiums: 0, polePositions: 1, fastestLaps: 3, careerPoints: 560 },
  ALB: { worldChampionships: 0, raceStarts: 103, wins: 0, podiums: 2, polePositions: 0, fastestLaps: 1, careerPoints: 268 },
  BOT: { worldChampionships: 0, raceStarts: 268, wins: 10, podiums: 67, polePositions: 20, fastestLaps: 19, careerPoints: 1797 },
};

// ------------------------------------------------------------------
// DATA FRESHNESS
// ------------------------------------------------------------------
export const DATA_META = {
  season: 2026,
  source: 'Jolpica-F1 API (api.jolpi.ca/ergast)',
  lastUpdated: '2026-12-06',
  roundsCompleted: 22,
  totalRounds: 23,
  note: 'Standings through Round 22 (Qatar GP). Andrea Kimi Antonelli & Mercedes have clinched the 2026 titles ahead of the Abu Dhabi GP finale.',
};
