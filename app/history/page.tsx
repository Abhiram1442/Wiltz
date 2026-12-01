'use client';

import Link from 'next/link';
import { PageHeader } from '@/components/layout/PageHeader';
import { BookOpen, Trophy, ArrowRight, Flag, Zap, Clock } from 'lucide-react';

// ---------------------------------------------------------------------------
// Static data for the history page
// ---------------------------------------------------------------------------

interface Era {
  id: string;
  years: string;
  title: string;
  color: string;
  summary: string;
  keyFacts: string[];
  champions: string[];
}

const F1_ERAS: Era[] = [
  {
    id: 'origins',
    years: '1950 -- 1959',
    title: 'The Beginning',
    color: '#E10600',
    summary:
      'The FIA Formula One World Championship was born on 13 May 1950 at Silverstone, England. Giuseppe Farina won the inaugural championship driving for Alfa Romeo. The early years were defined by front-engined cars, minimal safety measures, and a romanticism that set the tone for decades to come. Juan Manuel Fangio dominated the decade, winning five titles across four different teams -- a feat of adaptability that remains unmatched.',
    keyFacts: [
      'First race: 1950 British Grand Prix at Silverstone',
      'Juan Manuel Fangio won 5 titles (1951, 1954-1957)',
      'Manufacturers: Alfa Romeo, Ferrari, Maserati, Mercedes-Benz',
      'Front-engined cars with narrow tyres and open cockpits',
    ],
    champions: ['Giuseppe Farina', 'Juan Manuel Fangio (x5)', 'Alberto Ascari (x2)', 'Mike Hawthorn'],
  },
  {
    id: 'golden-age',
    years: '1960 -- 1979',
    title: 'The Golden Age',
    color: '#FF8000',
    summary:
      'The rear-engine revolution transformed F1 when Cooper shocked the establishment. Jim Clark and Lotus pushed innovation with monocoque chassis and ground-effect aerodynamics. The 1970s saw the rise of sponsorship liveries (the John Player Special Lotus), the turbulent genius of teams like Tyrrell and Brabham, and legendary rivalries. Niki Lauda\'s miraculous comeback after his fiery Nurburgring crash in 1976 remains one of sport\'s greatest stories.',
    keyFacts: [
      'Rear-engine revolution by Cooper (1959-1960)',
      'Jim Clark won 25 of his 72 starts -- a staggering win rate',
      'Ground-effect aerodynamics pioneered by Lotus 79 (1978)',
      'Commercial transformation under Bernie Ecclestone from mid-1970s',
      'Iconic rivalries: Clark vs Hill, Lauda vs Hunt',
    ],
    champions: [
      'Jack Brabham (x2)', 'Phil Hill', 'Graham Hill (x2)', 'Jim Clark (x2)',
      'John Surtees', 'Denis Hulme', 'Jackie Stewart (x3)', 'Jochen Rindt',
      'Emerson Fittipaldi (x2)', 'Niki Lauda (x2)', 'James Hunt',
      'Mario Andretti', 'Jody Scheckter',
    ],
  },
  {
    id: 'turbo',
    years: '1980 -- 1989',
    title: 'The Turbo Era',
    color: '#ffd700',
    summary:
      'Renault introduced turbocharging to F1 in 1977, but the 1980s became the turbo era proper. By the mid-decade, 1.5-litre turbocharged engines produced over 1,000 bhp in qualifying trim. The technical arms race was fierce: Williams, McLaren, and Lotus battled with active suspension, ground effects, and carbon fibre monocoques. The era produced some of the sport\'s most iconic moments: Prost and Senna\'s explosive rivalry at McLaren, and Ayrton Senna\'s mesmerising wet-weather drives.',
    keyFacts: [
      'Turbocharged engines produced 1,000+ bhp in qualifying',
      'Carbon fibre monocoque introduced by McLaren (1981)',
      'Active suspension developed by Lotus and Williams',
      'Turbo engines banned at end of 1988; return to 3.5L naturally aspirated',
      'McLaren-Honda won 15 of 16 races in 1988',
    ],
    champions: [
      'Alan Jones', 'Nelson Piquet (x3)', 'Keke Rosberg', 'Alain Prost (x2)',
      'Niki Lauda', 'Ayrton Senna',
    ],
  },
  {
    id: 'tech-revolution',
    years: '1990 -- 2008',
    title: 'The Tech Revolution',
    color: '#eef0f5',
    summary:
      'This period saw the greatest technological leap in F1 history. Electronic driver aids -- traction control, active suspension, ABS, and semi-automatic gearboxes -- transformed the cars until many were banned for 1994. Michael Schumacher rewrote every record book with Ferrari, winning five consecutive titles (2000-2004). The 2000s brought V10 engines screaming to 20,000 RPM, aerodynamic refinement to an art form, and Fernando Alonso ending Ferrari\'s dominance before Lewis Hamilton burst onto the scene.',
    keyFacts: [
      'Ayrton Senna\'s tragic death at Imola (1994) transformed safety standards',
      'Michael Schumacher: 7 titles, 91 wins (records at the time)',
      'V10 era produced some of the most visceral sounds in motorsport',
      'Renault\'s back-to-back titles with Alonso (2005-2006)',
      'Lewis Hamilton won his first title in dramatic fashion (2008)',
    ],
    champions: [
      'Ayrton Senna (x2)', 'Nigel Mansell', 'Alain Prost',
      'Michael Schumacher (x7)', 'Mika Hakkinen (x2)', 'Damon Hill',
      'Jacques Villeneuve', 'Fernando Alonso (x2)', 'Kimi Raikkonen',
      'Lewis Hamilton',
    ],
  },
  {
    id: 'hybrid',
    years: '2009 -- 2025',
    title: 'The Hybrid Era',
    color: '#27F4D2',
    summary:
      'The introduction of KERS in 2009 signalled a shift toward hybrid power. The seismic change came in 2014 with the 1.6-litre V6 turbo-hybrid power units -- the most thermally efficient engines ever built, exceeding 50% thermal efficiency. Mercedes dominated with an unprecedented eight consecutive Constructors\' Championships (2014-2021). Lewis Hamilton equalled and surpassed Schumacher\'s records. The ground-effect regulations of 2022 brought closer racing, and Max Verstappen established a new era of Red Bull dominance before McLaren\'s resurgence.',
    keyFacts: [
      'V6 turbo-hybrids introduced in 2014 -- over 1,000 bhp with 50%+ thermal efficiency',
      'Mercedes won 8 consecutive Constructors\' titles (2014-2021)',
      'Lewis Hamilton: joint-record 7 World Championships, record 104 wins',
      'Ground-effect regulations returned in 2022 for closer racing',
      'Max Verstappen: dominant 2023 season with 19 wins from 22 races',
      'Lando Norris won the 2025 World Drivers\' Championship with McLaren',
    ],
    champions: [
      'Jenson Button', 'Sebastian Vettel (x4)', 'Lewis Hamilton (x7)',
      'Nico Rosberg', 'Max Verstappen (x4)', 'Lando Norris',
    ],
  },
  {
    id: 'new-era',
    years: '2026 --',
    title: 'The New Era',
    color: '#E10600',
    summary:
      'The 2026 regulations represent the most significant technical overhaul in F1 history. New power units feature a simplified 1.6L V6 turbo with dramatically increased electrical power -- the MGU-K now produces 350 kW, triple the previous output. Active aerodynamics return with driver-adjustable bodywork replacing DRS. Smaller, lighter cars with simplified mechanical components aim to create closer, more competitive racing. Sustainable fuels become mandatory as F1 targets net-zero carbon by 2030.',
    keyFacts: [
      'New power units: 50/50 split between ICE and electrical power',
      'MGU-K output tripled to 350 kW; MGU-H eliminated',
      'Active aerodynamics replace DRS for overtaking',
      'Fully sustainable fuel mandated',
      'Smaller, lighter cars for improved racing',
      'New manufacturers: Ford (with Red Bull), Audi enter as constructors',
    ],
    champions: ['Season in progress -- Andrea Kimi Antonelli leads the championship'],
  },
];

interface Champion {
  id: string;
  name: string;
  titles: number;
  years: string;
  nationality: string;
  color: string;
  imageUrl: string;
  teams: string;
}

const NOTABLE_CHAMPIONS: Champion[] = [
  { id: 'juan-manuel-fangio', name: 'Juan Manuel Fangio', titles: 5, years: '1951-1957', nationality: 'Argentine', color: '#6692FF', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Fangio_1952.jpg/220px-Fangio_1952.jpg', teams: 'Alfa Romeo, Maserati, Mercedes, Ferrari' },
  { id: 'michael-schumacher', name: 'Michael Schumacher', titles: 7, years: '1994-2004', nationality: 'German', color: '#E8002D', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Michael_Schumacher-I%27m_the_man_%28cropped%29.jpg/220px-Michael_Schumacher-I%27m_the_man_%28cropped%29.jpg', teams: 'Jordan, Benetton, Ferrari, Mercedes' },
  { id: 'lewis-hamilton', name: 'Lewis Hamilton', titles: 7, years: '2008-2020', nationality: 'British', color: '#27F4D2', imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png', teams: 'McLaren, Mercedes, Ferrari' },
  { id: 'max-verstappen', name: 'Max Verstappen', titles: 4, years: '2021-2024', nationality: 'Dutch', color: '#3671C6', imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/M/MAXVER01_Max_Verstappen/maxver01.png', teams: 'Toro Rosso, Red Bull' },
  { id: 'alain-prost', name: 'Alain Prost', titles: 4, years: '1985-1993', nationality: 'French', color: '#FF8000', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Alain_Prost_2009_China.jpg/220px-Alain_Prost_2009_China.jpg', teams: 'McLaren, Ferrari, Williams, Renault' },
  { id: 'sebastian-vettel', name: 'Sebastian Vettel', titles: 4, years: '2010-2013', nationality: 'German', color: '#1E41FF', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Sebastian_Vettel_2022.jpg/220px-Sebastian_Vettel_2022.jpg', teams: 'BMW Sauber, Toro Rosso, Red Bull, Ferrari, Aston Martin' },
  { id: 'ayrton-senna', name: 'Ayrton Senna', titles: 3, years: '1988-1991', nationality: 'Brazilian', color: '#ffd700', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Ayrton_Senna_8_%28cropped%29.jpg/220px-Ayrton_Senna_8_%28cropped%29.jpg', teams: 'Toleman, Lotus, McLaren, Williams' },
  { id: 'jackie-stewart', name: 'Jackie Stewart', titles: 3, years: '1969-1973', nationality: 'British', color: '#005AFF', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Jackie_Stewart_2007.jpg/220px-Jackie_Stewart_2007.jpg', teams: 'BRM, Matra, Tyrrell' },
  { id: 'niki-lauda', name: 'Niki Lauda', titles: 3, years: '1975-1984', nationality: 'Austrian', color: '#E10600', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Lauda_at_1982_Dutch_Grand_Prix_%28cropped%29.jpg/220px-Lauda_at_1982_Dutch_Grand_Prix_%28cropped%29.jpg', teams: 'March, BRM, Ferrari, Brabham, McLaren' },
  { id: 'nelson-piquet', name: 'Nelson Piquet', titles: 3, years: '1981-1987', nationality: 'Brazilian', color: '#eef0f5', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Nelson_Piquet_Junior_2008.jpg/220px-Nelson_Piquet_Junior_2008.jpg', teams: 'Ensign, Brabham, Williams, Lotus, Benetton' },
];

interface RegulationMilestone {
  year: string;
  title: string;
  description: string;
}

const REGULATION_MILESTONES: RegulationMilestone[] = [
  { year: '1950', title: 'World Championship Created', description: 'The FIA officially establishes the Formula One World Championship with a points system for drivers.' },
  { year: '1958', title: 'Constructors\' Championship', description: 'A separate championship for manufacturers is introduced alongside the existing Drivers\' title.' },
  { year: '1968', title: 'Commercial Sponsorship', description: 'Lotus introduces the first fully sponsored livery, transforming F1 from a gentleman\'s sport into a commercial enterprise.' },
  { year: '1977', title: 'Ground Effect Aerodynamics', description: 'Lotus 78/79 introduce ground-effect tunnels, creating massive downforce and revolutionising car design.' },
  { year: '1983', title: 'Flat-Bottom Regulations', description: 'Ground-effect underbody tunnels are banned; flat-bottom rules introduced for safety.' },
  { year: '1989', title: 'Naturally Aspirated Only', description: 'Turbo engines banned; F1 moves to 3.5L naturally aspirated engines, reducing power but improving safety.' },
  { year: '1994', title: 'Safety Revolution', description: 'After the deaths of Senna and Ratzenberger, sweeping safety changes: higher cockpit sides, crash testing, circuit redesigns.' },
  { year: '2006', title: 'V8 Era', description: '2.4L V8 engines replace V10s, with rev limits introduced. Cost-cutting measures begin.' },
  { year: '2009', title: 'KERS & Aero Reset', description: 'Kinetic energy recovery introduced; simplified front wings and slick tyres return after 11 years.' },
  { year: '2014', title: 'V6 Turbo-Hybrid', description: 'The most efficient racing engines ever built: 1.6L V6 turbo with ERS, achieving over 50% thermal efficiency.' },
  { year: '2018', title: 'Halo Protection', description: 'The cockpit protection device becomes mandatory, proven life-saving in multiple incidents.' },
  { year: '2022', title: 'Ground Effect Returns', description: 'New regulations bring back ground-effect floors with simplified upper body aero for closer racing.' },
  { year: '2026', title: 'Active Aero & New PU', description: 'Revolutionary new regulations: active aerodynamics, 50/50 ICE-electric power split, sustainable fuels, smaller cars.' },
];

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default function HistoryPage() {
  return (
    <div className="min-h-screen theme-red text-[var(--w-text)] bg-[var(--w-bg)] pb-24 selection:bg-[var(--w-red)] selection:text-white">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #262B38 1px, transparent 1px), linear-gradient(to bottom, #262B38 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <PageHeader
          label="Heritage"
          title="History of Formula 1"
          description="From the first race at Silverstone in 1950 to the revolutionary 2026 era -- over seven decades of speed, innovation, drama, and glory."
          icon={BookOpen}
          accentColor="#E10600"
        />
      </div>

      {/* Era timeline */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-16">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-4 w-[3px] rounded-full bg-[var(--w-red)]" />
          <span className="font-mono text-[12px] text-[var(--w-text-secondary)]">
            Timeline
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--w-text)] mb-10">
          The Eras of Formula 1
        </h2>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-5 md:left-8 top-0 bottom-0 w-[2px] bg-[var(--w-border)]" />

          <div className="flex flex-col gap-8">
            {F1_ERAS.map((era, eraIdx) => (
              <div
                key={era.id}
                className="relative pl-14 md:pl-20 group opacity-0 animate-[slideInLeft_0.6s_ease-out_forwards]"
                style={{ animationDelay: `${eraIdx * 150}ms` }}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-[12px] md:left-[24px] top-6 w-[18px] h-[18px] rounded-full border-[3px] z-10"
                  style={{
                    borderColor: era.color,
                    backgroundColor: `${era.color}20`,
                  }}
                >
                  <div
                    className="absolute inset-[3px] rounded-full"
                    style={{ backgroundColor: era.color }}
                  />
                </div>

                <div className="bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl p-6 md:p-8 hover:border-[rgba(238,240,245,0.12)] transition-colors">
                  <div className="flex flex-wrap items-baseline gap-3 mb-3">
                    <span
                      className="font-mono text-xs font-medium px-2.5 py-1 rounded-lg border"
                      style={{
                        color: era.color,
                        backgroundColor: `${era.color}10`,
                        borderColor: `${era.color}30`,
                      }}
                    >
                      {era.years}
                    </span>
                    <h3 className="text-xl font-medium text-[var(--w-text)]">{era.title}</h3>
                  </div>

                  <p className="text-sm text-[var(--w-text-secondary)] leading-relaxed mb-5">{era.summary}</p>

                  {/* Key Facts */}
                  <div className="mb-4">
                    <div className="font-mono text-[12px] text-[var(--w-text-secondary)] mb-2">
                      Key facts
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                      {era.keyFacts.map((fact, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[var(--w-text-secondary)]">
                          <Zap size={10} className="mt-1 shrink-0 text-[var(--w-text-muted)]" />
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Champions */}
                  <div>
                    <div className="font-mono text-[12px] text-[var(--w-text-secondary)] mb-2">
                      World champions
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {era.champions.map((name) => (
                        <span
                          key={name}
                          className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-white/[0.04] text-[var(--w-text-secondary)] border border-[var(--w-border)]"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notable champions */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-14 border-t border-[var(--w-border)]">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-4 w-[3px] rounded-full bg-[var(--w-red)]" />
          <span className="font-mono text-[12px] text-[var(--w-text-secondary)]">
            Legends
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--w-text)] mb-8">
          Notable World Champions
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {NOTABLE_CHAMPIONS.map((champ) => (
            <Link
              key={champ.id}
              href={`/history/${champ.id}`}
              className="relative bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl overflow-hidden hover:border-[rgba(238,240,245,0.12)] transition-colors group"
            >
              <div className="h-[2px] w-full" style={{ backgroundColor: champ.color }} />
              <div className="p-5 flex gap-4">
                <div className="shrink-0 w-16 h-16 rounded-full overflow-hidden border-2" style={{ borderColor: `${champ.color}60` }}>
                  <img
                    src={champ.imageUrl}
                    alt={champ.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-[var(--w-text)] group-hover:text-[var(--w-red)] transition-colors truncate">
                      {champ.name}
                    </h3>
                    <div className="flex items-center gap-1 shrink-0">
                      <Trophy size={12} className="text-[var(--w-text-muted)]" />
                      <span className="font-mono text-sm font-medium" style={{ color: champ.color }}>
                        {champ.titles}x
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-mono text-[var(--w-text-muted)]">
                    <span>{champ.nationality}</span>
                    <span>&middot;</span>
                    <span>{champ.years}</span>
                  </div>
                  <div className="mt-1 text-[10px] text-[var(--w-text-muted)] truncate">{champ.teams}</div>

                  <div className="mt-2 h-1.5 w-full bg-white/[0.04] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${(champ.titles / 7) * 100}%`,
                        backgroundColor: champ.color,
                      }}
                    />
                  </div>

                  <div className="mt-2 flex items-center gap-1 text-[10px] font-mono font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: champ.color }}>
                    <span>View profile</span>
                    <ArrowRight size={10} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Regulation milestones */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-14 border-t border-[var(--w-border)]">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-4 w-[3px] rounded-full bg-[var(--w-red)]" />
          <span className="font-mono text-[12px] text-[var(--w-text-secondary)]">
            Evolution
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--w-text)] mb-8">
          Regulation Milestones
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {REGULATION_MILESTONES.map((milestone) => (
            <div
              key={milestone.year}
              className="flex gap-4 p-4 bg-[var(--w-surface)] border border-[var(--w-border)] rounded-xl hover:border-[rgba(238,240,245,0.12)] transition-colors"
            >
              <div className="shrink-0">
                <span className="font-mono text-xs font-medium text-[var(--w-text-secondary)] bg-[var(--w-raised)] px-2.5 py-1 rounded-lg border border-[var(--w-border)]">
                  {milestone.year}
                </span>
              </div>
              <div>
                <h4 className="font-medium text-sm text-[var(--w-text)] mb-1">{milestone.title}</h4>
                <p className="text-xs text-[var(--w-text-secondary)] leading-relaxed">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The 2026 new era */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-14 border-t border-[var(--w-border)]">
        <div className="relative rounded-xl overflow-hidden border border-[var(--w-border)] bg-[var(--w-surface)]">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--w-red)]/[0.04] via-transparent to-transparent pointer-events-none" />

          <div className="relative p-8 md:p-12">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-4 w-[3px] rounded-full bg-[var(--w-red)]" />
              <span className="font-mono text-[12px] text-[var(--w-text-secondary)]">
                Current season
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--w-text)] mb-4">
              2026: <span className="text-[var(--w-red)]">The New Era</span>
            </h2>
            <p className="text-sm text-[var(--w-text-secondary)] leading-relaxed max-w-3xl mb-8">
              The 2026 regulations represent the most ambitious overhaul in Formula 1 history. Every aspect of the car has been rethought: from the power unit architecture to the aerodynamic philosophy. The goal is simple -- closer racing, sustainable technology, and the most spectacular cars ever to grace a Grand Prix circuit.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {[
                {
                  icon: Zap,
                  title: 'Power Unit',
                  desc: '50/50 split between ICE and electric. MGU-K tripled to 350 kW. MGU-H eliminated for cost reduction.',
                },
                {
                  icon: Flag,
                  title: 'Active Aero',
                  desc: 'Driver-adjustable aerodynamic surfaces replace DRS. Low-drag and high-downforce modes for strategic racing.',
                },
                {
                  icon: Clock,
                  title: 'Sustainability',
                  desc: '100% sustainable fuel mandated. F1 on track for net-zero carbon by 2030. New manufacturer entries encouraged.',
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-[var(--w-raised)] rounded-xl p-5 border border-[var(--w-border)]">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3 bg-white/[0.04]">
                    <Icon size={18} className="text-[var(--w-text-secondary)]" />
                  </div>
                  <h4 className="font-medium text-sm text-[var(--w-text)] mb-1">{title}</h4>
                  <p className="text-xs text-[var(--w-text-secondary)] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/standings"
                className="inline-flex items-center gap-2 bg-[var(--w-red)] text-white px-5 py-2.5 rounded-xl text-[12px] font-medium hover:brightness-110 transition-colors"
              >
                <Trophy size={13} />
                <span>2026 standings</span>
              </Link>
              <Link
                href="/calendar"
                className="inline-flex items-center gap-2 bg-white/[0.06] text-[var(--w-text)] border border-[var(--w-border)] px-5 py-2.5 rounded-xl text-[12px] font-medium hover:bg-white/[0.1] transition-colors"
              >
                <span>2026 calendar</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="text-center py-6 border-t border-[var(--w-border)]">
          <p className="text-[10px] text-[var(--w-text-muted)] font-mono">
            Historical data compiled from FIA records and official Formula 1 archives. WILTZ is an independent fan project.
          </p>
        </div>
      </div>
    </div>
  );
}
