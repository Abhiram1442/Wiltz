// ============================================================
// WILTZ — Notable F1 World Champions: Detailed Legend Profiles
// ============================================================

export interface LegendProfile {
  id: string;
  name: string;
  titles: number;
  titleYears: string[];
  nationality: string;
  flagEmoji: string;
  dateOfBirth: string;
  dateOfDeath?: string;
  birthplace: string;
  color: string;

  stats: {
    raceStarts: number;
    wins: number;
    podiums: number;
    poles: number;
    fastestLaps: number;
    championships: number;
  };

  teams: string[];
  bio: string;
  careerHighlight: string;
  racingStyle: string;
  legacy: string;
  records: string[];
  family?: { details: string };
  imageUrl: string;
}

export const LEGENDS: LegendProfile[] = [
  // ── 1. Juan Manuel Fangio ──────────────────────────────────
  {
    id: 'juan-manuel-fangio',
    name: 'Juan Manuel Fangio',
    titles: 5,
    titleYears: ['1951', '1954', '1955', '1956', '1957'],
    nationality: 'Argentine',
    flagEmoji: '\u{1F1E6}\u{1F1F7}',
    dateOfBirth: '1911-06-24',
    dateOfDeath: '1995-07-17',
    birthplace: 'Balcarce, Argentina',
    color: '#6692FF',

    stats: {
      raceStarts: 51,
      wins: 24,
      podiums: 35,
      poles: 29,
      fastestLaps: 23,
      championships: 5,
    },

    teams: ['Alfa Romeo', 'Maserati', 'Mercedes-Benz', 'Ferrari'],

    bio: 'Juan Manuel Fangio is widely regarded as the greatest racing driver of the early Formula One era. Born in the small town of Balcarce in the Buenos Aires province of Argentina, he grew up working in his father\'s potato fields and as a mechanic in a local garage. His racing career began in the gruelling long-distance road races across South America during the 1930s and 1940s, where he honed an extraordinary feel for machinery and an unshakeable nerve. When the FIA Formula One World Championship was inaugurated in 1950, Fangio was already 38 years old, yet he went on to dominate the sport for most of the decade. He won five World Championships between 1951 and 1957 -- a record that stood for 46 years until Michael Schumacher surpassed it in 2003. What made his achievement even more remarkable was the variety of teams with which he won: Alfa Romeo, Mercedes-Benz, Ferrari, and Maserati. His ability to extract the maximum from any car he drove, combined with a tactical brilliance and serene composure under pressure, set him apart from every contemporary. Fangio retired in 1958, having competed in just 51 championship Grands Prix, yet winning an astonishing 24 of them -- a win rate of 47% that remains the highest in F1 history. He passed away in Buenos Aires in 1995 at the age of 84, universally revered as "El Maestro."',

    careerHighlight: 'The 1957 German Grand Prix at the Nurburgring Nordschleife, where Fangio overcame a 48-second deficit after a slow pit stop to hunt down and pass the Ferraris of Mike Hawthorn and Peter Collins on the final lap, breaking the lap record nine times in the process. He later called it the greatest race of his life.',

    racingStyle: 'Fangio was the epitome of smooth, efficient precision. He drove with an economy of movement that conserved his machinery while still extracting devastating pace. Rather than wrestling a car through corners, he guided it with a delicate touch on the steering and an intuitive sense of the mechanical limits. He was a master of race management -- sitting behind rivals to conserve tyres and engine before striking with clinical efficiency at the decisive moment.',

    legacy: 'Fangio established the very concept of greatness in Formula One. His five World Championships set the benchmark that defined the sport for half a century. He proved that intelligence and adaptability could triumph over raw aggression, and his ability to win with four different constructors remains a feat no other champion has matched. The Juan Manuel Fangio Museum in Balcarce preserves his legacy, and his name is invoked whenever the debate over the greatest F1 driver of all time is raised.',

    records: [
      'Five World Championships -- a record that stood from 1957 to 2003',
      'Won titles with four different constructors (Alfa Romeo, Mercedes-Benz, Ferrari, Maserati)',
      'Highest career win percentage in F1 history (47.06%)',
      'Oldest World Champion at 46 years and 41 days (1957)',
      '24 wins from just 51 championship starts',
      '29 pole positions from 51 entries',
    ],

    family: {
      details: 'Fangio never married but had a son, Oscar Espinosa, whom he acknowledged late in life. He maintained close ties with his hometown of Balcarce throughout his career and retirement.',
    },

    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_600/fom-website/manual/Hall_of_Fame/Drivers2024/Fangio',
  },

  // ── 2. Michael Schumacher ──────────────────────────────────
  {
    id: 'michael-schumacher',
    name: 'Michael Schumacher',
    titles: 7,
    titleYears: ['1994', '1995', '2000', '2001', '2002', '2003', '2004'],
    nationality: 'German',
    flagEmoji: '\u{1F1E9}\u{1F1EA}',
    dateOfBirth: '1969-01-03',
    birthplace: 'Hurth, Germany',
    color: '#E8002D',

    stats: {
      raceStarts: 306,
      wins: 91,
      podiums: 155,
      poles: 68,
      fastestLaps: 77,
      championships: 7,
    },

    teams: ['Jordan', 'Benetton', 'Ferrari', 'Mercedes'],

    bio: 'Michael Schumacher is the driver who redefined what was possible in Formula One. Born in Hurth near Cologne, he began karting at the age of four on a kart his father built from an old lawnmower engine. Rising through the junior formulae, he made a sensational F1 debut with Jordan at the 1991 Belgian Grand Prix, qualifying seventh on a track he had never seen before. Signed immediately by Benetton, he won his first race at Spa the following year and claimed back-to-back World Championships in 1994 and 1995. His move to Ferrari in 1996 began a monumental rebuilding project: he transformed the Scuderia from a struggling giant into the most dominant force the sport had ever seen. From 2000 to 2004, Schumacher and Ferrari won five consecutive Drivers\' and Constructors\' Championships, rewriting virtually every record in the book. His 91 race victories stood as the benchmark for 15 years, and his relentless work ethic, physical fitness regime, and technical feedback revolutionised how teams approached driver performance. After a first retirement in 2006, he returned with Mercedes from 2010 to 2012, helping lay the groundwork for their later dominance. Following a skiing accident in December 2013, Schumacher\'s health condition has been kept private by his family. His legacy as the driver who modernised Formula One remains undiminished.',

    careerHighlight: 'The 2000 Italian Grand Prix at Monza, where Schumacher won to equal Ayrton Senna\'s tally of 41 victories. During the post-race press conference he broke down in tears, overwhelmed by the emotion of matching his hero\'s record while delivering Ferrari their first Drivers\' Championship in 21 years. It was the moment that defined the Schumacher-Ferrari dynasty.',

    racingStyle: 'Schumacher was defined by relentless intensity and an extraordinary ability to push a car to its absolute limit lap after lap. He was a pioneer of physical fitness in F1, capable of maintaining peak concentration over race distances in a way that wore down his rivals. His driving was characterised by late braking, aggressive defensive positioning, and the ability to deliver qualifying-pace laps on demand during stints. He was also a supreme rain driver, as demonstrated by his legendary 1996 Spanish Grand Prix victory.',

    legacy: 'Schumacher transformed Formula One from a gentleman\'s sport with professional elements into a fully professional athletic discipline. His approach to fitness, simulator work, and team-building became the template every subsequent champion followed. He rebuilt Ferrari into the most successful team in F1 history during his tenure and held virtually every statistical record when he retired. His seven World Championships set a standard of sustained excellence that only Lewis Hamilton has since matched.',

    records: [
      'Seven World Championships (joint-record with Lewis Hamilton)',
      '91 race victories (record until surpassed by Hamilton in 2020)',
      'Five consecutive World Championships with Ferrari (2000-2004)',
      '77 fastest laps -- an all-time record',
      '68 pole positions at time of final retirement',
      'Most wins in a season at the time: 13 in 2004',
      '155 career podium finishes',
    ],

    family: {
      details: 'Married to Corinna Betsch since 1995. Father of Gina-Maria and Mick Schumacher, with Mick racing in F1 for Haas in 2021-2022. His brother Ralf also raced in Formula One.',
    },

    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_600/fom-website/manual/Hall_of_Fame/Drivers2024/Schumacher',
  },

  // ── 3. Lewis Hamilton ──────────────────────────────────────
  {
    id: 'lewis-hamilton',
    name: 'Lewis Hamilton',
    titles: 7,
    titleYears: ['2008', '2014', '2015', '2017', '2018', '2019', '2020'],
    nationality: 'British',
    flagEmoji: '\u{1F1EC}\u{1F1E7}',
    dateOfBirth: '1985-01-07',
    birthplace: 'Stevenage, England',
    color: '#27F4D2',

    stats: {
      raceStarts: 353,
      wins: 104,
      podiums: 201,
      poles: 104,
      fastestLaps: 67,
      championships: 7,
    },

    teams: ['McLaren', 'Mercedes', 'Ferrari'],

    bio: 'Sir Lewis Hamilton is the most statistically successful driver in Formula One history and one of the most influential sporting figures of his generation. Growing up on a council estate in Stevenage, he was spotted by McLaren team principal Ron Dennis at the age of ten and famously told him, "I want to race your cars one day." Dennis signed him to the McLaren young driver programme, and Hamilton fulfilled that promise spectacularly. He made his F1 debut in 2007 and nearly won the championship as a rookie, losing out to Kimi Raikkonen by a single point in the final race. He made amends in 2008, clinching his first title on the last corner of the last lap in Brazil. In 2013, he made the bold decision to leave McLaren for Mercedes, a move widely questioned at the time but which proved transformational. When the turbo-hybrid regulations arrived in 2014, Hamilton and Mercedes began a period of dominance unprecedented in the sport. He won six titles in seven years from 2014 to 2020, surpassing Schumacher\'s victory record and equalling his seven championships. Beyond the cockpit, Hamilton has been a powerful advocate for diversity and inclusion in motorsport, environmental causes, and social justice. His move to Ferrari for 2026 opened a new chapter, bringing his star power to the most storied team in the sport.',

    careerHighlight: 'The 2008 Brazilian Grand Prix, where Hamilton overtook Timo Glock on the final corner of the final lap of the final race to snatch the World Championship from Felipe Massa by a single point. It was the most dramatic title decider in F1 history and announced Hamilton as a champion for the ages.',

    racingStyle: 'Hamilton combines breathtaking natural speed with remarkable racecraft developed over nearly two decades at the top level. He is considered one of the greatest wet-weather drivers ever, able to find grip where others cannot. His qualifying speed is unmatched -- 104 pole positions attest to his ability to extract every millisecond from a single lap. In races, he excels at tyre management, often extending stints beyond what seems possible, and his wheel-to-wheel racing is aggressive but fair.',

    legacy: 'Hamilton shattered barriers as the first Black driver to race in and win the Formula One World Championship. His influence extends far beyond statistics: he has used his platform to push for greater diversity in motorsport through the Hamilton Commission and Mission 44 foundation. On track, he holds the records for most wins, most pole positions, and most podium finishes in F1 history. His partnership with Mercedes produced the most dominant team-driver combination the sport has ever seen.',

    records: [
      'Most race victories in F1 history: 104',
      'Most pole positions in F1 history: 104',
      'Most podium finishes in F1 history: 201',
      'Joint-record seven World Championships',
      'Most wins at a single Grand Prix venue: 8 at the Hungarian GP',
      'First Black driver to race and win in Formula One',
      'Longest span between first and most recent championship (2008-2020: 12 years)',
    ],

    family: {
      details: 'Son of Anthony Hamilton, who worked multiple jobs to fund his early karting career, and Carmen Larbalestier. Has a half-brother, Nicolas, who has cerebral palsy and has competed in the British Touring Car Championship. Knighted in the 2021 New Year Honours.',
    },

    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png',
  },

  // ── 4. Max Verstappen ──────────────────────────────────────
  {
    id: 'max-verstappen',
    name: 'Max Verstappen',
    titles: 4,
    titleYears: ['2021', '2022', '2023', '2024'],
    nationality: 'Dutch',
    flagEmoji: '\u{1F1F3}\u{1F1F1}',
    dateOfBirth: '1997-09-30',
    birthplace: 'Hasselt, Belgium',
    color: '#3671C6',

    stats: {
      raceStarts: 209,
      wins: 63,
      podiums: 112,
      poles: 40,
      fastestLaps: 33,
      championships: 4,
    },

    teams: ['Toro Rosso', 'Red Bull Racing'],

    bio: 'Max Emilian Verstappen burst onto the Formula One scene as the youngest-ever driver to start a Grand Prix, aged just 17 years and 166 days at the 2015 Australian Grand Prix with Toro Rosso. The son of former F1 driver Jos Verstappen and karting champion Sophie Kumpen, racing was in his blood. Promoted to Red Bull Racing mid-season in 2016, he won on his very first race for the senior team at the Spanish Grand Prix -- becoming the youngest race winner in F1 history at 18. The early years at Red Bull saw flashes of brilliance interspersed with youthful aggression, but as the team built an increasingly competitive car, Verstappen matured into one of the most complete drivers the sport has seen. The 2021 season produced one of the greatest championship battles in history as Verstappen went wheel-to-wheel with Lewis Hamilton across 22 races, clinching the title on the controversial last lap of the Abu Dhabi Grand Prix. With Red Bull\'s dominance in the ground-effect era, he followed up with three more consecutive championships. The 2023 season was the most dominant in F1 history: Verstappen won 19 of 22 races, a record that may never be broken. His combination of raw speed, racecraft, and an almost supernatural ability to manage races from the front has established him as one of the all-time greats while still in his twenties.',

    careerHighlight: 'The 2023 season, in which Verstappen won 19 of 22 races -- the most dominant single campaign in Formula One history. He clinched the championship with six races remaining and broke the record for most wins in a season that he himself had set the previous year.',

    racingStyle: 'Verstappen is defined by extraordinary car control and an aggressive, uncompromising approach to racing. He possesses an almost instinctive ability to place the car exactly where it needs to be, lap after lap, with minimal wasted movement. His late braking is among the most committed on the grid, and his ability to defend position while maintaining pace is unmatched among his contemporaries. He is also an exceptional rain driver, as demonstrated at the 2016 Brazilian Grand Prix. In recent years, he has added masterful tyre management and race control to his repertoire.',

    legacy: 'Verstappen reignited Dutch passion for Formula One, transforming Zandvoort into one of the sport\'s most electric venues. His four consecutive championships from 2021 to 2024 established a new era of Red Bull dominance, and his 2023 season set a standard of statistical perfection that redefined what dominance looks like in the sport. As the youngest four-time champion in history, his career trajectory suggests the record books may need rewriting for years to come.',

    records: [
      'Most wins in a single season: 19 in 2023',
      'Youngest F1 race winner: 18 years, 228 days (2016 Spanish GP)',
      'Youngest F1 driver to start a race: 17 years, 166 days (2015)',
      'Four consecutive World Championships (2021-2024)',
      'Most consecutive race wins from a season start: 10 (2023)',
      'Youngest four-time World Champion in F1 history',
    ],

    family: {
      details: 'Son of former F1 driver Jos Verstappen and champion karter Sophie Kumpen. His aunt is married to former F1 driver Thierry Boutsen. Grew up in Belgium and holds both Dutch and Belgian nationality but races under the Dutch flag.',
    },

    imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/M/MAXVER01_Max_Verstappen/maxver01.png',
  },

  // ── 5. Alain Prost ─────────────────────────────────────────
  {
    id: 'alain-prost',
    name: 'Alain Prost',
    titles: 4,
    titleYears: ['1985', '1986', '1989', '1993'],
    nationality: 'French',
    flagEmoji: '\u{1F1EB}\u{1F1F7}',
    dateOfBirth: '1955-02-24',
    birthplace: 'Lorette, France',
    color: '#FF8000',

    stats: {
      raceStarts: 199,
      wins: 51,
      podiums: 106,
      poles: 33,
      fastestLaps: 41,
      championships: 4,
    },

    teams: ['McLaren', 'Renault', 'Ferrari', 'Williams'],

    bio: 'Alain Marie Pascal Prost, known universally as "The Professor," is one of the most intelligent and calculating drivers to have graced Formula One. Born in Lorette, a small commune near Saint-Etienne in central France, he discovered karting at the age of fourteen during a family holiday and immediately knew he had found his calling. Rising through the French junior formulae, he entered F1 with McLaren in 1980 before moving to Renault, where he won his first Grands Prix. His return to McLaren in 1984 began one of the most storied partnerships in the sport. Alongside Niki Lauda and later Ayrton Senna, Prost contested some of the most dramatic seasons in F1 history. His four World Championships came across three different teams -- McLaren in 1985, 1986, and 1989, and Williams in 1993 -- demonstrating remarkable adaptability. The Prost-Senna rivalry at McLaren in 1988-1989 and their continued battle through the early 1990s is widely considered the greatest rivalry in motorsport history, defined by contrasting styles: Senna\'s raw passion and aggression against Prost\'s clinical efficiency and political acumen. At the time of his retirement in 1993, Prost held the record for most Grand Prix victories with 51, a tally that reflected a career built on consistency and machine sympathy rather than dramatic heroics.',

    careerHighlight: 'The 1986 Australian Grand Prix in Adelaide, where Prost won the World Championship after leader Nigel Mansell suffered a dramatic tyre failure while leading with 19 laps to go, and Nelson Piquet pitted in sympathy. Prost, who had been running third, inherited the lead and the championship in one of the most thrilling finales in F1 history.',

    racingStyle: 'Prost earned the nickname "The Professor" for his cerebral, analytical approach to racing. He believed in winning at the slowest possible speed -- conserving his car, managing tyres, and using the minimum effort needed to secure maximum points. He rarely dominated from the front but was devastating in his consistency, often finishing races with his machinery in better condition than his rivals. His smooth inputs and mechanical sympathy meant he was particularly effective over the full race distance, frequently making fewer mistakes when others crumbled.',

    legacy: 'Prost demonstrated that intelligence and consistency could be as effective as raw speed in Formula One. His rivalry with Senna defined a generation and elevated both drivers into sporting immortality. He held the all-time wins record when he retired and proved that adaptability -- winning with Renault, McLaren, Ferrari, and Williams -- was the mark of a truly complete champion. As a team owner in the late 1990s, he continued to contribute to the sport, and his analytical style influenced a generation of drivers who followed.',

    records: [
      'Four World Championships across three different constructors',
      '51 race victories -- a record when he retired in 1993',
      '106 podium finishes from 199 race starts',
      '41 fastest laps -- reflecting remarkable race pace',
      'Won the title in his final season (1993) with Williams',
      'Part of the most iconic rivalry in F1 history with Ayrton Senna',
    ],

    family: {
      details: 'Married to Anne-Marie, with sons Nicolas and Sacha. Nicolas briefly competed in single-seater racing. Prost holds a degree in electrical engineering and later owned the Prost Grand Prix team (1997-2001).',
    },

    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_600/fom-website/manual/Hall_of_Fame/Drivers2024/Prost',
  },

  // ── 6. Sebastian Vettel ────────────────────────────────────
  {
    id: 'sebastian-vettel',
    name: 'Sebastian Vettel',
    titles: 4,
    titleYears: ['2010', '2011', '2012', '2013'],
    nationality: 'German',
    flagEmoji: '\u{1F1E9}\u{1F1EA}',
    dateOfBirth: '1987-07-03',
    birthplace: 'Heppenheim, Germany',
    color: '#1E41FF',

    stats: {
      raceStarts: 299,
      wins: 53,
      podiums: 122,
      poles: 57,
      fastestLaps: 38,
      championships: 4,
    },

    teams: ['BMW Sauber', 'Toro Rosso', 'Red Bull Racing', 'Ferrari', 'Aston Martin'],

    bio: 'Sebastian Vettel was the golden boy of Formula One in the early 2010s, a prodigiously talented German driver who rewrote the record books before his thirtieth birthday. Born in Heppenheim in Hesse, he was supported by the Red Bull junior programme from his teenage years and made his stunning F1 debut as a stand-in for BMW Sauber at the 2007 United States Grand Prix, scoring a point on his very first outing. After a brief spell at Toro Rosso -- where he became the youngest race winner in F1 history at the 2008 Italian Grand Prix in a dramatic wet race at Monza -- he was promoted to Red Bull Racing for 2009. What followed was a period of extraordinary dominance. Partnered with the aerodynamic genius of Adrian Newey, Vettel won four consecutive World Championships from 2010 to 2013, with the 2010 and 2012 titles decided in the season finales. The 2013 campaign was his masterpiece: he won nine consecutive races to close the season, a streak of dominance that remains one of the most impressive in F1 history. His move to Ferrari in 2015 brought race wins and genuine title challenges in 2017 and 2018, though the championship ultimately eluded him. His final seasons at Aston Martin saw him become an increasingly vocal advocate for environmental and social causes, earning widespread respect beyond the paddock. He retired from F1 at the end of 2022 as one of the sport\'s most beloved figures.',

    careerHighlight: 'The 2012 Brazilian Grand Prix, where Vettel arrived needing to finish fourth or better to claim the championship from Fernando Alonso. After being hit on the opening lap and dropping to last place with damage, he carved through the field in the rain to finish sixth -- enough to clinch his third consecutive title by just three points, in one of the most dramatic season finales ever witnessed.',

    racingStyle: 'Vettel thrived in cars with strong front-end grip and aerodynamic downforce, allowing him to carry enormous speed through high-speed corners. His qualifying ability was exceptional -- 57 pole positions speak to his single-lap mastery. He was at his best when leading from the front, building gaps with metronomic consistency. His driving was characterised by precise, clean lines, an intuitive understanding of aerodynamic balance, and the ability to extract performance from his car\'s specific strengths rather than fighting its weaknesses.',

    legacy: 'Vettel proved that the partnership between a great driver and a great designer -- in his case Adrian Newey -- could produce sustained dominance. His four titles made him, at the time, only the third driver in history to achieve that feat. Beyond his on-track achievements, Vettel is remembered for his wit, warmth, and his evolution from a cheeky young champion into a thoughtful advocate for the environment and human rights, earning a standing ovation from the entire paddock at his final race.',

    records: [
      'Youngest World Champion: 23 years, 134 days (2010) -- record until Verstappen',
      'Four consecutive World Championships (2010-2013)',
      'Nine consecutive race victories in 2013',
      '57 pole positions',
      '53 race victories',
      'Youngest race winner at time of achievement (2008 Italian GP, aged 21)',
      '122 career podium finishes',
    ],

    family: {
      details: 'Married to Hanna Prater, his childhood sweetheart. Father of three children. Known for his privacy and keeping his family life out of the public eye. Lives on a farm in Switzerland.',
    },

    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_600/fom-website/manual/Hall_of_Fame/Drivers2024/Vettel',
  },

  // ── 7. Ayrton Senna ───────────────────────────────────────
  {
    id: 'ayrton-senna',
    name: 'Ayrton Senna',
    titles: 3,
    titleYears: ['1988', '1990', '1991'],
    nationality: 'Brazilian',
    flagEmoji: '\u{1F1E7}\u{1F1F7}',
    dateOfBirth: '1960-03-21',
    dateOfDeath: '1994-05-01',
    birthplace: 'Sao Paulo, Brazil',
    color: '#ffd700',

    stats: {
      raceStarts: 161,
      wins: 41,
      podiums: 80,
      poles: 65,
      fastestLaps: 19,
      championships: 3,
    },

    teams: ['Toleman', 'Lotus', 'McLaren', 'Williams'],

    bio: 'Ayrton Senna da Silva is, for many, the greatest racing driver who ever lived. Born into a wealthy family in Sao Paulo, Brazil, he was drawn to speed from infancy and was racing karts by the age of four. After dominating the British Formula Three championship in 1983, he entered Formula One with Toleman in 1984, announcing his arrival with a sensational drive to second place in a rain-soaked Monaco Grand Prix -- a race that would have been his first victory had it not been controversially red-flagged. At Lotus, he won his first races and developed the qualifying sorcery that would become his trademark: 65 pole positions, a record that stood for over a decade. His move to McLaren in 1988 began the defining chapter of his career and the most famous rivalry in motorsport history with teammate Alain Prost. The two drivers pushed each other to extraordinary heights, and their collisions at Suzuka in 1989 and 1990 remain among the most debated moments in sporting history. Senna won three World Championships in 1988, 1990, and 1991, each one demonstrating his transcendent ability in the wet, his qualifying genius, and an intensity that bordered on the spiritual. He spoke openly about feeling the presence of God while driving at the limit. His tragic death at the 1994 San Marino Grand Prix at Imola, during only his third race for Williams, sent shockwaves through the sporting world and triggered a fundamental transformation in F1 safety standards that has saved countless lives since.',

    careerHighlight: 'The 1991 Brazilian Grand Prix at Interlagos, where Senna won his home race for the first time. Driving through excruciating pain after his gearbox failed and stuck in sixth gear for the final laps, he muscled the car across the line and was so physically spent that he had to be lifted from the cockpit. His tear-streaked face on the podium remains the most iconic image in Formula One history.',

    racingStyle: 'Senna drove with an almost mystical intensity that set him apart from every other driver. His qualifying speed was otherworldly -- he held the pole position record for over 15 years and regularly out-qualified his teammates by margins that seemed impossible. In the rain, he was untouchable, able to find grip and visibility where others saw only danger. His driving was characterised by commitment: he braked later, turned in harder, and carried more speed than anyone believed possible. It was this willingness to explore the absolute edge of human and mechanical limits that made him both transcendent and, ultimately, tragically vulnerable.',

    legacy: 'Senna\'s death at Imola in 1994 was a watershed moment in Formula One history. The safety reforms that followed -- including the redesign of circuits, improved barriers, the HANS device, and eventually the halo -- can be traced directly to that weekend. Beyond safety, Senna\'s legacy is emotional and spiritual: he represented the idea that racing could be an art form, that a driver could elevate a car beyond its capabilities through sheer will. In Brazil, he is a national hero whose charitable work through the Instituto Ayrton Senna continues to educate millions of children. He remains the standard against which all great drivers are measured.',

    records: [
      '65 pole positions -- a record that stood from 1994 to 2006',
      'Six victories at the Monaco Grand Prix -- a record until surpassed by Schumacher',
      '41 wins from 161 starts',
      'Three World Championships in four years (1988, 1990, 1991)',
      'Widely regarded as the greatest wet-weather driver in F1 history',
      'His death at Imola led to the most significant safety reforms in F1 history',
    ],

    family: {
      details: 'Son of Milton da Silva and Neide Senna da Silva. Had two siblings, Viviane and Leonardo. His nephew Bruno Senna also raced in Formula One. The Instituto Ayrton Senna, founded in his memory, has provided education to over 30 million young Brazilians.',
    },

    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_600/fom-website/manual/Hall_of_Fame/Drivers2024/Senna',
  },

  // ── 8. Jackie Stewart ──────────────────────────────────────
  {
    id: 'jackie-stewart',
    name: 'Jackie Stewart',
    titles: 3,
    titleYears: ['1969', '1971', '1973'],
    nationality: 'British',
    flagEmoji: '\u{1F1EC}\u{1F1E7}',
    dateOfBirth: '1939-06-11',
    birthplace: 'Milton, Dunbartonshire, Scotland',
    color: '#005AFF',

    stats: {
      raceStarts: 99,
      wins: 27,
      podiums: 43,
      poles: 17,
      fastestLaps: 15,
      championships: 3,
    },

    teams: ['BRM', 'Matra', 'Tyrrell'],

    bio: 'Sir John Young "Jackie" Stewart, known as "The Flying Scot," is one of the most important figures in Formula One history -- not only for his three World Championships but for his tireless campaign to improve safety in the sport. Born in Dumbarton, Scotland, he overcame undiagnosed dyslexia that made his school years miserable and found his calling in clay pigeon shooting, becoming one of the top marksmen in Britain before turning to motor racing. His F1 career with BRM began in 1965, and by 1969 he had won his first World Championship with Matra, dominating the season. He won two more titles with Tyrrell in 1971 and 1973, retiring at the end of that season with what was then a record 27 Grand Prix victories. But Stewart\'s most profound contribution to Formula One was his relentless advocacy for driver safety. Having witnessed the deaths of too many friends and colleagues -- including his BRM teammate and close friend Jim Clark -- he campaigned for guardrails, proper medical facilities at circuits, fire-resistant clothing, and circuit redesigns at a time when safety improvements were seen as cowardly. He was ridiculed and opposed by organisers and fellow drivers alike, but his persistence saved countless lives and fundamentally changed the culture of motorsport. Stewart was knighted in 2001 and later ran his own F1 team, Stewart Grand Prix, which was eventually sold to Ford and became Jaguar Racing.',

    careerHighlight: 'The 1968 German Grand Prix at the Nurburgring Nordschleife, where Stewart won by over four minutes in torrential rain and thick fog, driving with a broken wrist in a cast, navigating the 14-mile circuit largely from memory. It was one of the greatest displays of skill and courage in motorsport history -- and paradoxically reinforced his determination to make the sport safer.',

    racingStyle: 'Stewart was the first truly "modern" racing driver: smooth, calculated, and focused on driving at nine-tenths rather than constantly on the ragged edge. He believed that the best driver was the one who could win while doing the least damage to his car and himself. His shooting background gave him exceptional hand-eye coordination and a methodical approach to precision. He was immaculate through corners, carried speed with a silky smoothness, and raced with an intelligence that made his victories look effortless.',

    legacy: 'Jackie Stewart is rightly called the father of Formula One safety. Without his persistent, often unpopular campaigning, the death toll in motor racing would have been far higher. His 27 victories stood as the British record for over three decades until surpassed by Nigel Mansell, and his three championships cemented his place among the all-time greats. Beyond racing, he has been a successful businessman, broadcaster, and a prominent advocate for dyslexia awareness.',

    records: [
      'Three World Championships (1969, 1971, 1973)',
      '27 race victories -- a record that stood for 14 years',
      '43 podium finishes from 99 starts',
      'Won the 1968 German GP at the Nurburgring by over 4 minutes in the rain',
      'Pioneer of safety reform in Formula One',
      'Retired while holding the record for most GP victories',
    ],

    family: {
      details: 'Married to Lady Helen Stewart since 1962. Father of two sons, Paul and Mark, both of whom were involved in motorsport. Paul Stewart co-founded Stewart Grand Prix with his father. Helen was diagnosed with frontotemporal dementia, and Jackie has become an advocate for dementia research.',
    },

    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_600/fom-website/manual/Hall_of_Fame/Drivers2024/Stewart',
  },

  // ── 9. Niki Lauda ──────────────────────────────────────────
  {
    id: 'niki-lauda',
    name: 'Niki Lauda',
    titles: 3,
    titleYears: ['1975', '1977', '1984'],
    nationality: 'Austrian',
    flagEmoji: '\u{1F1E6}\u{1F1F9}',
    dateOfBirth: '1949-02-22',
    dateOfDeath: '2019-05-20',
    birthplace: 'Vienna, Austria',
    color: '#E10600',

    stats: {
      raceStarts: 171,
      wins: 25,
      podiums: 54,
      poles: 24,
      fastestLaps: 24,
      championships: 3,
    },

    teams: ['March', 'BRM', 'Ferrari', 'Brabham', 'McLaren'],

    bio: 'Andreas Nikolaus "Niki" Lauda is one of the most remarkable figures in the history of Formula One -- a man whose courage, determination, and analytical brilliance transcended the sport itself. Born into a wealthy Viennese family that disapproved of his racing ambitions, he took out bank loans to buy his way into F1 with March and BRM before his talent earned him a seat at Ferrari in 1974. He won his first World Championship in 1975 with a meticulous, engineering-led approach that redefined how drivers worked with their teams. Then came the defining moment of his life: the 1976 German Grand Prix at the Nurburgring, where his Ferrari burst into flames after crashing, leaving him trapped in the inferno. He suffered horrific burns to his head and face, and his lungs were so badly damaged by inhaling toxic fumes that he was given the last rites in hospital. Incredibly, he returned to racing just 42 days later, his head still wrapped in blood-soaked bandages, and finished fourth at the Italian Grand Prix at Monza. He narrowly lost the 1976 title to James Hunt after courageously withdrawing from the rain-lashed Japanese finale at Fuji, judging conditions too dangerous -- a decision that defined his philosophy of calculated risk. He won a second championship with Ferrari in 1977, retired from racing in 1979, founded Lauda Air airline, and then made a remarkable return to F1 with McLaren in 1982, winning his third title in 1984 by just half a point from Alain Prost. After his second retirement, he became a successful airline entrepreneur, television commentator, and later served as non-executive chairman of Mercedes, playing a crucial role in recruiting Lewis Hamilton.',

    careerHighlight: 'His return to racing at the 1976 Italian Grand Prix at Monza, just 42 days after his near-fatal crash at the Nurburgring. With his face still bearing open wounds and his vision impaired, Lauda qualified and finished fourth in front of the Tifosi. It remains the most courageous comeback in the history of sport.',

    racingStyle: 'Lauda was the original analytical racer. He approached driving as an engineering problem to be solved, working tirelessly with his engineers to optimise every aspect of the car\'s setup. He was not the most naturally gifted or the fastest over a single lap, but he was supremely consistent, rarely made mistakes, and had a computer-like ability to assess risk versus reward. His driving was smooth, precise, and efficient -- never flashy, always effective. He famously described a racing car as "a machine, not a romantic thing," and his pragmatism extended to knowing when not to race, as demonstrated at Fuji in 1976.',

    legacy: 'Lauda\'s story is the ultimate tale of resilience in sport. His comeback from the Nurburgring crash inspired millions and demonstrated that the human spirit can overcome even the most devastating physical trauma. Beyond his driving career, he was instrumental in the commercial development of Formula One as a media figure, and his role in building the Mercedes dynasty of the 2010s -- particularly in persuading Hamilton to join -- shaped the modern landscape of the sport. He passed away in May 2019 and was mourned by the entire F1 community.',

    records: [
      'Three World Championships spanning nine years (1975, 1977, 1984)',
      'Won the 1984 championship by the smallest margin in history: 0.5 points',
      'Returned to racing 42 days after near-fatal crash at the Nurburgring',
      '25 race victories and 24 pole positions',
      'Won championships with two different constructors (Ferrari, McLaren)',
      'Instrumental in building the Mercedes-Hamilton partnership as team chairman',
    ],

    family: {
      details: 'Married twice. His second wife, Birgit Wetzinger, donated a kidney to him in 2005. Father of five children: Lukas and Mathias from his first marriage, and Max, Mia, and a twin who did not survive, from his second. Mathias Lauda also raced professionally.',
    },

    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_600/fom-website/manual/Hall_of_Fame/Drivers2024/Lauda',
  },

  // ── 10. Nelson Piquet ──────────────────────────────────────
  {
    id: 'nelson-piquet',
    name: 'Nelson Piquet',
    titles: 3,
    titleYears: ['1981', '1983', '1987'],
    nationality: 'Brazilian',
    flagEmoji: '\u{1F1E7}\u{1F1F7}',
    dateOfBirth: '1952-08-17',
    birthplace: 'Rio de Janeiro, Brazil',
    color: '#00d2be',

    stats: {
      raceStarts: 204,
      wins: 23,
      podiums: 60,
      poles: 24,
      fastestLaps: 23,
      championships: 3,
    },

    teams: ['Ensign', 'McLaren', 'Brabham', 'Williams', 'Lotus', 'Benetton'],

    bio: 'Nelson Piquet Souto Maior, racing as Nelson Piquet, was one of the most naturally gifted and tactically astute drivers of the turbo era in Formula One. Born in Rio de Janeiro as the son of a Brazilian government minister, he initially hid his racing activities from his family by adopting his mother\'s maiden name, Piquet. After excelling in Brazilian karting and Formula Three, he arrived in F1 in 1978 and quickly established himself at Brabham under the leadership of the legendary Bernie Ecclestone. Working alongside designer Gordon Murray, Piquet became a key part of one of the most innovative teams of the era. He won his first World Championship in 1981 by a single point from Carlos Reutemann in a tense season finale at Las Vegas, and added a second title in 1983, making Brabham the last team other than the established giants to win the championship. His move to Williams in 1986 brought a third title in 1987, though his relationship with teammate Nigel Mansell was notoriously fractious. Piquet was known for his sharp wit, cutting humour, and psychological gamesmanship as much as his driving talent. He was an outstanding qualifier and a calculating racer who excelled at managing races strategically rather than through brute force. His 23 victories came across a career that spanned from 1978 to 1991, encompassing one of the most competitive and technologically dramatic periods in F1 history.',

    careerHighlight: 'The 1981 World Championship decider at the Caesars Palace Grand Prix in Las Vegas, where Piquet clinched his first title despite being physically exhausted from the desert heat. He finished fifth in the race while rival Carlos Reutemann could only manage eighth, giving Piquet the championship by a single point. He was so dehydrated he could barely stand on the podium.',

    racingStyle: 'Piquet was a supremely intelligent racer who combined natural speed with a calculating, almost scientific approach to race management. He excelled at conserving his car in the early stages of a race before striking in the closing laps when his rivals\' machinery or concentration had faded. He was an outstanding qualifier, capable of extracting blistering single-lap performances, and his ability to work with engineers on car development -- particularly on the innovative Brabham BT52 -- was highly valued. Off track, he was a master of psychological warfare, using his acerbic tongue to unsettle rivals.',

    legacy: 'Piquet was the last champion to win the title with a small, independent constructor (Brabham, 1983), marking the end of an era in which privateer teams could genuinely compete at the top of Formula One. His three championships across two teams demonstrated consistent excellence throughout the turbocharged era, one of the most competitive periods in the sport\'s history. His son, Nelson Piquet Jr., also raced in Formula One, and his daughter Kelly Piquet is the partner of Max Verstappen, connecting the Piquet legacy to the modern era of the sport.',

    records: [
      'Three World Championships with two different constructors (Brabham, Williams)',
      'Last champion to win the title with a fully independent constructor (Brabham, 1983)',
      '23 race victories across a 14-year career',
      '24 pole positions',
      '60 podium finishes from 204 starts',
      'Won championships in both naturally aspirated (1981) and turbocharged (1983, 1987) eras',
    ],

    family: {
      details: 'Father of seven children including Nelson Piquet Jr., who raced in Formula One for Renault in 2008-2009, and Kelly Piquet, partner of Max Verstappen. Born Nelson Piquet Souto Maior, he adopted his mother\'s maiden name to conceal his racing from his politician father.',
    },

    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_600/fom-website/manual/Hall_of_Fame/Drivers2024/Piquet',
  },
];

// ── Helpers ──────────────────────────────────────────────────

export function getLegend(id: string): LegendProfile | undefined {
  return LEGENDS.find(l => l.id === id);
}
