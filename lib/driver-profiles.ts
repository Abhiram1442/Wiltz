// ============================================================
// F1 WILTZ — Driver Profile Data
// Detailed biographical and career data for all 22 drivers
// ============================================================

import type { DriverProfile } from '@/types/f1';

export const DRIVER_PROFILES: Record<string, DriverProfile> = {
  ANT: {
    driverId: 'ANT',
    fullName: 'Andrea Kimi Antonelli',
    hometown: 'Bologna, Italy',
    height: '1.75m',
    weight: '65kg',
    family: {
      father: 'Marco Antonelli',
      familyBackground: 'Father Marco supported his karting career from a young age, relocating to follow the European karting circuits',
    },
    careerHistory: {
      juniorFormulae: [
        '2022 Italian F4 Champion',
        '2022 ADAC F4 Champion',
        '2023 Formula Regional European Champion',
        '2024 F2 Runner-Up',
      ],
      f1Debut: '2025 Australian Grand Prix',
      previousTeams: [],
      careerHighlight: 'Became the youngest World Championship leader in F1 history during his debut 2026 season with Mercedes',
      racingStyle: 'Electrifying one-lap pace with mature racecraft beyond his years, combining aggressive overtaking with intelligent tyre management',
    },
    personalDetails: {
      hobbies: ['Sim racing', 'Karting', 'Gaming'],
      languages: ['Italian', 'English'],
      nickname: 'Kimi',
      helmet: 'Matte silver base with Mercedes teal accents and Italian tricolore stripe',
    },
  },

  VER: {
    driverId: 'VER',
    fullName: 'Max Emilian Verstappen',
    hometown: 'Hasselt, Belgium',
    height: '1.81m',
    weight: '72kg',
    family: {
      father: 'Jos Verstappen (former F1 driver)',
      mother: 'Sophie Kumpen (former karting champion)',
      siblings: 'Half-sister Victoria Verstappen',
      partner: 'Kelly Piquet',
      children: 'Daughter Luka',
      familyBackground: 'Racing dynasty — father Jos raced in F1 from 1994 to 2003 and mother Sophie was a champion kart racer',
    },
    careerHistory: {
      juniorFormulae: [
        '2013 World KF Karting Runner-Up',
        '2014 FIA European F3 Championship (3rd)',
      ],
      f1Debut: '2015 Australian Grand Prix',
      previousTeams: [
        'Toro Rosso (2015-2016)',
        'Red Bull Racing (2016-2025)',
      ],
      careerHighlight: 'Four consecutive World Championships (2021-2024), including a record-breaking 19-win season in 2023',
      racingStyle: 'Aggressive late braker with exceptional car control in all conditions, devastating in wheel-to-wheel combat and unmatched in wet weather',
    },
    personalDetails: {
      hobbies: ['Sim racing', 'Football', 'Karting', 'Padel tennis'],
      languages: ['Dutch', 'English', 'French', 'Spanish'],
      nickname: 'Mad Max',
      helmet: 'Blue and orange lion design paying tribute to the Netherlands',
    },
  },

  HAM: {
    driverId: 'HAM',
    fullName: 'Sir Lewis Carl Davidson Hamilton',
    hometown: 'Stevenage, Hertfordshire, England',
    height: '1.74m',
    weight: '73kg',
    family: {
      father: 'Anthony Hamilton',
      mother: 'Carmen Larbalestier',
      siblings: 'Half-brother Nicolas Hamilton (racing driver)',
      familyBackground: 'Father Anthony worked multiple jobs to fund Lewis\'s karting career, managing him through the junior categories to F1',
    },
    careerHistory: {
      juniorFormulae: [
        '2000 British Karting Champion',
        '2003 Formula Renault UK Champion',
        '2005 Formula 3 Euro Series Champion',
        '2006 GP2 Champion',
      ],
      f1Debut: '2007 Australian Grand Prix',
      previousTeams: [
        'McLaren (2007-2012)',
        'Mercedes (2013-2025)',
      ],
      careerHighlight: 'Seven World Championships tying Michael Schumacher\'s all-time record, with 103+ race wins and 104+ pole positions — the most in F1 history',
      racingStyle: 'Exceptional tyre management and wet-weather mastery combined with calculated, clinical overtaking and unrivalled consistency over race distances',
    },
    personalDetails: {
      hobbies: ['Music production', 'Fashion', 'Activism', 'Veganism', 'Snowboarding'],
      languages: ['English'],
      nickname: 'The Hammer',
      helmet: 'Yellow base inspired by his hero Ayrton Senna, adapted with purple and black elements at Ferrari',
    },
  },

  RUS: {
    driverId: 'RUS',
    fullName: 'George William Russell',
    hometown: 'King\'s Lynn, Norfolk, England',
    height: '1.85m',
    weight: '70kg',
    family: {
      father: 'Steve Russell',
      mother: 'Alison Russell',
      siblings: 'Brother Benjy Russell, sister Cara Russell',
      partner: 'Carmen Montero Mundt',
      familyBackground: 'Grew up in a close-knit family in Norfolk, began karting at age seven at a local track',
    },
    careerHistory: {
      juniorFormulae: [
        '2014 BRDC F4 Champion',
        '2017 GP3 Champion',
        '2018 F2 Champion',
      ],
      f1Debut: '2019 Australian Grand Prix',
      previousTeams: [
        'Williams (2019-2021)',
      ],
      careerHighlight: 'Nearly won the 2020 Sakhir Grand Prix as a one-off substitute for Hamilton at Mercedes, proving his elite pace against the entire field',
      racingStyle: 'Strong qualifier with analytical, precise driving style and excellent tyre management, consistently extracting the maximum from the car',
    },
    personalDetails: {
      hobbies: ['Golf', 'Padel tennis', 'Gaming', 'Fitness'],
      languages: ['English'],
      nickname: 'Mr. Saturday',
      helmet: 'Blue and white design with Union Jack elements',
    },
  },

  NOR: {
    driverId: 'NOR',
    fullName: 'Lando Oscar Norris',
    hometown: 'Glastonbury, Somerset, England',
    height: '1.70m',
    weight: '69kg',
    family: {
      father: 'Adam Norris (businessman)',
      mother: 'Cisca Norris',
      siblings: 'Sisters Flo and Cisca, brother Oliver',
      familyBackground: 'Father Adam is a retired pensions manager and one of the wealthiest individuals in Bristol, supporting Lando\'s racing from karting onward',
    },
    careerHistory: {
      juniorFormulae: [
        '2015 MSA Formula Champion',
        '2017 Formula 3 Euro Series Runner-Up',
        '2018 F2 Runner-Up',
      ],
      f1Debut: '2019 Australian Grand Prix',
      previousTeams: [],
      careerHighlight: 'Won the 2025 World Championship with McLaren, the team\'s first drivers\' title since 2008, cementing his status as the sport\'s brightest star',
      racingStyle: 'Smooth and consistent with strong racecraft, excellent in wheel-to-wheel battles and known for his ability to manage races from the front',
    },
    personalDetails: {
      hobbies: ['Sim racing', 'Streaming (Twitch)', 'Golf', 'Gaming'],
      languages: ['English'],
      nickname: 'Last Lap Lando',
      helmet: 'Papaya and blue McLaren-themed design with personal branding',
    },
  },

  LEC: {
    driverId: 'LEC',
    fullName: 'Charles Marc Herve Perceval Leclerc',
    hometown: 'Monte Carlo, Monaco',
    height: '1.80m',
    weight: '70kg',
    family: {
      father: 'Herve Leclerc (passed away 2017)',
      mother: 'Pascale Leclerc',
      siblings: 'Brothers Arthur Leclerc (racing driver) and Lorenzo Leclerc',
      familyBackground: 'Father Herve was a racing driver in Formula 3 and was instrumental in Charles\'s early career before his passing in 2017, just days before Charles\'s F2 feature race win in Baku',
    },
    careerHistory: {
      juniorFormulae: [
        '2016 GP3 Champion',
        '2017 F2 Champion',
      ],
      f1Debut: '2018 Australian Grand Prix',
      previousTeams: [
        'Sauber (2018)',
      ],
      careerHighlight: 'Winning his home Monaco Grand Prix in 2024, an emotional victory years in the making after multiple heartbreaking near-misses on his home streets',
      racingStyle: 'Fearless qualifier with lightning-fast one-lap pace, aggressive on opening laps and capable of extraordinary car control at the limit',
    },
    personalDetails: {
      hobbies: ['Music (piano)', 'Sim racing', 'Streaming', 'Photography'],
      languages: ['French', 'Italian', 'English', 'Monegasque'],
      nickname: 'Il Predestinato',
      helmet: 'Red base with white and green Monegasque elements',
    },
  },

  PIA: {
    driverId: 'PIA',
    fullName: 'Oscar Jack Piastri',
    hometown: 'Melbourne, Victoria, Australia',
    height: '1.78m',
    weight: '70kg',
    family: {
      father: 'Chris Piastri',
      mother: 'Nicole Piastri',
      familyBackground: 'Parents Chris and Nicole relocated to Europe to support Oscar\'s racing career; mother Nicole became a social media sensation for her deadpan reactions to his championship wins',
    },
    careerHistory: {
      juniorFormulae: [
        '2020 Formula Renault Eurocup Champion',
        '2021 F3 Champion',
        '2022 F2 Champion',
      ],
      f1Debut: '2023 Bahrain Grand Prix',
      previousTeams: [],
      careerHighlight: 'Winning three consecutive junior championships (Formula Renault, F3, F2) back-to-back-to-back, a feat unmatched in modern motorsport',
      racingStyle: 'Calm under pressure with precise and calculated driving, known for strong first-lap craft and an ability to overtake cleanly at high speed',
    },
    personalDetails: {
      hobbies: ['Golf', 'Gaming', 'Cricket'],
      languages: ['English'],
      helmet: 'Pale blue and white design with Australian flag motifs',
    },
  },

  HAD: {
    driverId: 'HAD',
    fullName: 'Isack Hadjar',
    hometown: 'Paris, France',
    height: '1.76m',
    weight: '68kg',
    family: {
      familyBackground: 'French-Algerian heritage, raised in Paris and developed through the Red Bull junior programme from his teenage years',
    },
    careerHistory: {
      juniorFormulae: [
        '2022 Formula 3 Podium Finisher',
        '2023 F2 Race Winner',
        '2024 F2 Runner-Up',
      ],
      f1Debut: '2025 Australian Grand Prix',
      previousTeams: [
        'RB (2025)',
      ],
      careerHighlight: 'Earning promotion from RB to the senior Red Bull Racing team for 2026 after a strong rookie campaign, following the path of Verstappen',
      racingStyle: 'Aggressive and bold overtaker with strong racecraft, particularly adept at late-braking moves and tyre management in longer stints',
    },
    personalDetails: {
      hobbies: ['Gaming', 'Football', 'Fitness'],
      languages: ['French', 'English', 'Arabic'],
      helmet: 'Dark blue base with red and gold accents reflecting his dual French-Algerian heritage',
    },
  },

  LAW: {
    driverId: 'LAW',
    fullName: 'Liam Lawson',
    hometown: 'Hastings, New Zealand',
    height: '1.76m',
    weight: '69kg',
    family: {
      familyBackground: 'Grew up in Hastings on New Zealand\'s North Island, developed through the local Toyota Racing Series before moving to Europe as a teenager',
    },
    careerHistory: {
      juniorFormulae: [
        '2019 Toyota Racing Series Champion',
        '2020 Euroformula Open Runner-Up',
        '2022 DTM Race Winner',
      ],
      f1Debut: '2023 Dutch Grand Prix (substitute)',
      previousTeams: [
        'AlphaTauri (2023, substitute)',
        'RB (2024-2025)',
      ],
      careerHighlight: 'Scoring points on his F1 debut as a last-minute substitute at the 2023 Dutch Grand Prix, impressing the paddock with composure beyond his experience',
      racingStyle: 'Composed and intelligent racer with strong wheel-to-wheel ability, known for his adaptability and calm demeanour under pressure',
    },
    personalDetails: {
      hobbies: ['Golf', 'Gaming', 'Fishing', 'Mountain biking'],
      languages: ['English'],
      helmet: 'Black and silver design with New Zealand silver fern motif',
    },
  },

  GAS: {
    driverId: 'GAS',
    fullName: 'Pierre Henri Jean Gasly',
    hometown: 'Rouen, Normandy, France',
    height: '1.77m',
    weight: '70kg',
    family: {
      partner: 'Francisca Gomes',
      familyBackground: 'Grew up in Rouen and was childhood friends with fellow F1 driver Charles Leclerc, racing together in karting from a young age',
    },
    careerHistory: {
      juniorFormulae: [
        '2014 Formula Renault 2.0 Alps Champion',
        '2016 GP2 Champion',
      ],
      f1Debut: '2017 Malaysian Grand Prix',
      previousTeams: [
        'Toro Rosso (2017-2019)',
        'Red Bull Racing (2019)',
        'AlphaTauri (2020-2022)',
      ],
      careerHighlight: 'Sensational victory at the 2020 Italian Grand Prix for AlphaTauri, winning from the front in a dramatic race at Monza',
      racingStyle: 'Strong qualifying pace with particular expertise on street circuits, a resilient competitor who rebuilt his career after his Red Bull demotion',
    },
    personalDetails: {
      hobbies: ['Fashion', 'Padel tennis', 'Travel', 'Cooking'],
      languages: ['French', 'English', 'Italian'],
      helmet: 'Blue, white and red tricolore design honouring France',
    },
  },

  LIN: {
    driverId: 'LIN',
    fullName: 'Arvid Lindblad',
    hometown: 'London, England',
    height: '1.76m',
    weight: '66kg',
    family: {
      familyBackground: 'British-Swedish heritage, raised in London and identified early as a prodigious karting talent by the Red Bull junior programme',
    },
    careerHistory: {
      juniorFormulae: [
        '2023 FIA F3 Race Winner',
        '2024 FIA F3 Championship Contender',
        '2025 F2 Frontrunner',
      ],
      f1Debut: '2026 Australian Grand Prix',
      previousTeams: [],
      careerHighlight: 'Earning an F1 seat at age 18 as one of the youngest drivers in the sport\'s history, backed by his dominant karting pedigree',
      racingStyle: 'Fearless and fast with an aggressive overtaking style, reminiscent of a young Verstappen in his willingness to commit to bold moves',
    },
    personalDetails: {
      hobbies: ['Gaming', 'Sim racing', 'Music'],
      languages: ['English', 'Swedish'],
      helmet: 'Yellow and blue design referencing his Swedish heritage alongside British elements',
    },
  },

  COL: {
    driverId: 'COL',
    fullName: 'Franco Colapinto',
    hometown: 'Buenos Aires, Argentina',
    height: '1.76m',
    weight: '69kg',
    family: {
      familyBackground: 'From Buenos Aires, became a national sensation in Argentina when he made his surprise F1 debut in 2024, reigniting the country\'s passion for Formula 1',
    },
    careerHistory: {
      juniorFormulae: [
        '2023 F2 Race Winner',
        '2024 F2 Competitor',
      ],
      f1Debut: '2024 Italian Grand Prix',
      previousTeams: [
        'Williams (2024)',
      ],
      careerHighlight: 'Scoring points on only his second F1 start at the 2024 Azerbaijan Grand Prix for Williams, electrifying Argentine motorsport fans worldwide',
      racingStyle: 'Naturally quick with an aggressive, committed driving style, bringing South American flair and fearless attacking instincts to the grid',
    },
    personalDetails: {
      hobbies: ['Football', 'Mate culture', 'Karting'],
      languages: ['Spanish', 'English', 'Italian'],
      helmet: 'Sky blue and white design inspired by the Argentine flag',
    },
  },

  BEA: {
    driverId: 'BEA',
    fullName: 'Oliver James Bearman',
    hometown: 'Chelmsford, Essex, England',
    height: '1.80m',
    weight: '70kg',
    family: {
      father: 'David Bearman',
      familyBackground: 'Father David supported Oliver\'s progression through karting and the Ferrari Driver Academy, relocating to Italy during his junior career',
    },
    careerHistory: {
      juniorFormulae: [
        '2021 Italian F4 Champion',
        '2021 ADAC F4 Champion',
        '2023 F2 Race Winner',
      ],
      f1Debut: '2024 Saudi Arabian Grand Prix (substitute for Ferrari)',
      previousTeams: [],
      careerHighlight: 'Scoring points on his F1 debut as an emergency substitute for Carlos Sainz at Ferrari during the 2024 Saudi Arabian Grand Prix, finishing 7th',
      racingStyle: 'Mature and intelligent beyond his years with clean, precise racecraft and an ability to perform under extreme pressure',
    },
    personalDetails: {
      hobbies: ['Sim racing', 'Football', 'Gaming'],
      languages: ['English', 'Italian'],
      helmet: 'White base with red and blue accents, Ferrari Academy colours carried forward',
    },
  },

  BOR: {
    driverId: 'BOR',
    fullName: 'Gabriel Bortoleto',
    hometown: 'Sao Paulo, Brazil',
    height: '1.73m',
    weight: '66kg',
    family: {
      familyBackground: 'From Sao Paulo, following in the tradition of great Brazilian racing drivers; developed through karting in Brazil before moving to Europe',
    },
    careerHistory: {
      juniorFormulae: [
        '2023 F3 Champion',
        '2024 F2 Champion',
      ],
      f1Debut: '2025 Australian Grand Prix',
      previousTeams: [],
      careerHighlight: 'Winning the F3 and F2 championships in consecutive years (2023-2024), mirroring Oscar Piastri\'s back-to-back feat and securing his F1 seat',
      racingStyle: 'Smooth and fast with excellent tyre management, combining Brazilian flair with a methodical, data-driven approach to race weekends',
    },
    personalDetails: {
      hobbies: ['Sim racing', 'Gaming', 'Surfing', 'Music'],
      languages: ['Portuguese', 'English', 'Italian'],
      helmet: 'Green and yellow Brazilian colours with modern geometric patterns',
    },
  },

  HUL: {
    driverId: 'HUL',
    fullName: 'Nico Erik Hulkenberg',
    hometown: 'Emmerich am Rhein, Germany',
    height: '1.84m',
    weight: '74kg',
    family: {
      partner: 'Egle Ruskyte',
      children: 'Daughter Noemi Sky',
      familyBackground: 'From the small German town of Emmerich near the Dutch border, began karting at age ten and was identified as one of the top talents in German motorsport',
    },
    careerHistory: {
      juniorFormulae: [
        '2007 A1GP Champion (Team Germany)',
        '2008 Formula 3 Euro Series Champion',
        '2009 GP2 Champion',
      ],
      f1Debut: '2010 Bahrain Grand Prix',
      previousTeams: [
        'Williams (2010)',
        'Force India (2012-2014)',
        'Sauber (2013)',
        'Force India (2015-2016)',
        'Renault (2017-2019)',
        'Haas (2023-2024)',
      ],
      careerHighlight: 'Sensational pole position on his debut race weekend in the wet at the 2010 Brazilian Grand Prix for Williams, showcasing his raw qualifying talent',
      racingStyle: 'Qualifying specialist with remarkable consistency across multiple teams, an experienced campaigner who brings development expertise and steady points',
    },
    personalDetails: {
      hobbies: ['Fitness', 'Cycling', 'Travel', 'Golf'],
      languages: ['German', 'English', 'Dutch'],
      nickname: 'The Hulk',
      helmet: 'Bright green and black design matching his trademark Hulk persona',
    },
  },

  SAI: {
    driverId: 'SAI',
    fullName: 'Carlos Sainz Vazquez de Castro',
    hometown: 'Madrid, Spain',
    height: '1.78m',
    weight: '66kg',
    family: {
      father: 'Carlos Sainz Sr. (rally legend)',
      mother: 'Reyes Vazquez de Castro',
      familyBackground: 'Son of Carlos Sainz Sr., two-time WRC Champion and multiple Dakar Rally winner — one of the greatest rally drivers in history',
    },
    careerHistory: {
      juniorFormulae: [
        '2010 Monaco Kart Cup Winner',
        '2014 Formula Renault 3.5 Champion',
      ],
      f1Debut: '2015 Australian Grand Prix',
      previousTeams: [
        'Toro Rosso (2015-2017)',
        'Renault (2018-2020)',
        'McLaren (2019-2020)',
        'Ferrari (2021-2024)',
      ],
      careerHighlight: 'First F1 victory at the 2022 British Grand Prix for Ferrari, becoming a Grand Prix winner like he always dreamed alongside his father\'s rally titles',
      racingStyle: 'Strategic and intelligent racer with strong race pace, an excellent overtaker who excels at tyre management and adapting strategies mid-race',
    },
    personalDetails: {
      hobbies: ['Golf', 'Padel tennis', 'Football', 'Fitness'],
      languages: ['Spanish', 'English', 'Italian'],
      nickname: 'Smooth Operator',
      helmet: 'Red and blue design with chilli pepper motif honouring his "Chili" nickname',
    },
  },

  OCO: {
    driverId: 'OCO',
    fullName: 'Esteban Jose Jean-Pierre Ocon',
    hometown: 'Evreux, Normandy, France',
    height: '1.86m',
    weight: '66kg',
    family: {
      familyBackground: 'Humble origins — father Laurent was a mechanic who invested everything into Esteban\'s racing career; the family lived in a caravan for years while following the European karting circuit',
    },
    careerHistory: {
      juniorFormulae: [
        '2014 F3 Euro Series Champion',
        '2015 GP3 Champion',
      ],
      f1Debut: '2016 Belgian Grand Prix',
      previousTeams: [
        'Manor (2016)',
        'Force India (2017-2018)',
        'Racing Point (2020)',
        'Alpine (2021-2024)',
      ],
      careerHighlight: 'Winning the 2021 Hungarian Grand Prix for Alpine, his maiden and long-deserved victory after years of fighting through the midfield',
      racingStyle: 'Determined and gritty competitor who never yields a position easily, known for robust defensive driving and extracting results from midfield machinery',
    },
    personalDetails: {
      hobbies: ['Golf', 'Karting', 'Gaming', 'Travel'],
      languages: ['French', 'English', 'Spanish'],
      helmet: 'French blue with white and red accents in tricolore arrangement',
    },
  },

  ALO: {
    driverId: 'ALO',
    fullName: 'Fernando Alonso Diaz',
    hometown: 'Oviedo, Asturias, Spain',
    height: '1.71m',
    weight: '68kg',
    family: {
      father: 'Jose Luis Alonso (amateur kart racer)',
      mother: 'Ana Maria Diaz',
      siblings: 'Sister Lorena Alonso',
      familyBackground: 'Father Jose Luis was a keen amateur kart racer and mechanic who built Fernando\'s first kart, sparking a career that would span over two decades in F1',
    },
    careerHistory: {
      juniorFormulae: [
        '1996 Spanish Karting Champion (age 15)',
        '1999 Euro Open by Nissan Champion',
        '2000 Formula 3000 Rookie',
      ],
      f1Debut: '2001 Australian Grand Prix',
      previousTeams: [
        'Minardi (2001)',
        'Renault (2003-2006)',
        'McLaren (2007)',
        'Renault (2008-2009)',
        'Ferrari (2010-2014)',
        'McLaren (2015-2018)',
        'Alpine (2021-2022)',
      ],
      careerHighlight: 'Two consecutive World Championships (2005-2006) with Renault, becoming the youngest double champion at the time and ending Michael Schumacher\'s era of dominance',
      racingStyle: 'Tactical genius with incredible race awareness and legendary tyre management, still ferociously competitive in his 40s with an unmatched ability to extract every tenth',
    },
    personalDetails: {
      hobbies: ['Cycling', 'Karting', 'Football', 'Music', 'Sim racing'],
      languages: ['Spanish', 'English', 'Italian'],
      nickname: 'El Nano',
      helmet: 'Blue and yellow design that has become iconic throughout his two-decade career',
    },
  },

  ALB: {
    driverId: 'ALB',
    fullName: 'Alexander Albon Ansusinha',
    hometown: 'London, England',
    height: '1.86m',
    weight: '74kg',
    family: {
      father: 'Nigel Albon',
      mother: 'Kankamol Albon',
      partner: 'Lily Muni He (professional golfer)',
      familyBackground: 'Born in London to a British father and Thai mother, holds dual Thai-British nationality and races under the Thai flag',
    },
    careerHistory: {
      juniorFormulae: [
        '2016 GP3 Runner-Up',
        '2017-2018 F2 Competitor',
      ],
      f1Debut: '2019 Australian Grand Prix',
      previousTeams: [
        'Toro Rosso (2019)',
        'Red Bull Racing (2019-2020)',
      ],
      careerHighlight: 'Rebuilding his F1 career at Williams after losing his Red Bull seat, consistently extracting podium-worthy performances from midfield machinery and earning widespread respect',
      racingStyle: 'Smooth and fluid driving style with strong overtaking ability, renowned for extracting maximum performance from difficult and uncompetitive cars',
    },
    personalDetails: {
      hobbies: ['Golf', 'Gaming', 'Streaming', 'Cooking', 'Cats'],
      languages: ['English', 'Thai'],
      nickname: 'Albono',
      helmet: 'Red, white and blue Thai-inspired design with personal branding',
    },
  },

  STR: {
    driverId: 'STR',
    fullName: 'Lance Strulovitch Stroll',
    hometown: 'Montreal, Quebec, Canada',
    height: '1.82m',
    weight: '70kg',
    family: {
      father: 'Lawrence Stroll (billionaire, Aston Martin F1 owner)',
      mother: 'Claire-Anne Stroll',
      familyBackground: 'Father Lawrence is a billionaire fashion and luxury brand mogul who purchased the Aston Martin F1 team (formerly Racing Point/Force India)',
    },
    careerHistory: {
      juniorFormulae: [
        '2016 F3 European Champion',
      ],
      f1Debut: '2017 Australian Grand Prix',
      previousTeams: [
        'Williams (2017-2018)',
        'Racing Point (2019-2020)',
      ],
      careerHighlight: 'Sensational podium finish at the 2020 Turkish Grand Prix and pole position at the same event, showcasing his exceptional wet-weather ability',
      racingStyle: 'Strong in wet conditions with good first-lap racecraft, capable of outstanding individual performances and effective at bringing home solid results',
    },
    personalDetails: {
      hobbies: ['Fashion', 'Travelling', 'Football', 'Cooking'],
      languages: ['English', 'French'],
      helmet: 'Dark green Aston Martin design with Canadian maple leaf elements',
    },
  },

  TSU: {
    driverId: 'TSU',
    fullName: 'Yuki Tsunoda',
    hometown: 'Sagamihara, Kanagawa, Japan',
    height: '1.59m',
    weight: '54kg',
    family: {
      father: 'Hidetoshi Tsunoda',
      familyBackground: 'Father Hidetoshi introduced Yuki to motorsport; from Sagamihara in the Kanagawa prefecture near Tokyo, developed through Honda\'s junior programme',
    },
    careerHistory: {
      juniorFormulae: [
        '2018 Japanese F4 Champion',
        '2019 FIA F3 Competitor',
        '2020 F2 Third Place',
      ],
      f1Debut: '2021 Bahrain Grand Prix',
      previousTeams: [
        'AlphaTauri (2021-2023)',
      ],
      careerHighlight: 'Scoring points on his F1 debut at the 2021 Bahrain Grand Prix, the first Honda-backed Japanese driver to do so and a source of immense national pride',
      racingStyle: 'Fiery and aggressive with quick one-lap pace, known for his animated radio messages and an improving racecraft that has matured with experience',
    },
    personalDetails: {
      hobbies: ['Gaming', 'Anime', 'Golf'],
      languages: ['Japanese', 'English'],
      nickname: 'Yuki',
      helmet: 'White and red design paying tribute to the Japanese flag with dynamic blue accents',
    },
  },

  PER: {
    driverId: 'PER',
    fullName: 'Sergio Michel Perez Mendoza',
    hometown: 'Guadalajara, Jalisco, Mexico',
    height: '1.73m',
    weight: '63kg',
    family: {
      father: 'Antonio Perez Garibay (businessman)',
      mother: 'Marilu Perez',
      partner: 'Carola Martinez (wife)',
      children: 'Sergio Jr., Carlota, Emilio',
      familyBackground: 'Father Antonio is a prominent businessman and politician in Guadalajara who funded Sergio\'s early career and remains a vocal supporter in the paddock',
    },
    careerHistory: {
      juniorFormulae: [
        '2007 British Formula 3 Runner-Up',
        '2009 GP2 Competitor',
        '2010 GP2 Runner-Up',
      ],
      f1Debut: '2011 Australian Grand Prix',
      previousTeams: [
        'Sauber (2011-2012)',
        'McLaren (2013)',
        'Force India (2014-2018)',
        'Racing Point (2019-2020)',
        'Red Bull Racing (2021-2025)',
      ],
      careerHighlight: 'Emotional maiden victory at the 2020 Sakhir Grand Prix for Racing Point after recovering from last place, followed by crucial wins alongside Verstappen at Red Bull',
      racingStyle: 'The "Tyre Whisperer" with legendary tyre management, strong race pace over long stints and excellent defensive driving ability',
    },
    personalDetails: {
      hobbies: ['Padel tennis', 'Football', 'Spending time with family'],
      languages: ['Spanish', 'English'],
      nickname: 'Checo',
      helmet: 'Mexican flag green, white and red design with personal branding',
    },
  },
};
