'use client';

import Link from 'next/link';
import { PageHeader } from '@/components/layout/PageHeader';
import { BookOpen, Trophy, ArrowRight, Flag, Zap, Clock } from 'lucide-react';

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
    color: '#D96B00',
    summary:
      'The rear-engine revolution transformed F1 when Cooper shocked the establishment. Jim Clark and Lotus pushed innovation with monocoque chassis and ground-effect aerodynamics. The 1970s saw the rise of sponsorship liveries, the turbulent genius of teams like Tyrrell and Brabham, and legendary rivalries including Niki Lauda vs. James Hunt in 1976.',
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
    color: '#B58500',
    summary:
      'Renault introduced turbocharging to F1 in 1977, and by mid-decade 1.5-litre turbocharged engines produced over 1,000 bhp in qualifying trim. Carbon fibre monocoques, active suspension, and the explosive Prost vs. Senna rivalry at McLaren defined the era.',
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
    color: '#374151',
    summary:
      'This period saw the greatest technological leap in F1 history. Electronic driver aids transformed the cars before sweeping 1994 safety reforms. Michael Schumacher won five consecutive Ferrari titles (2000-2004), V10 engines screamed to 20,000 RPM, and Fernando Alonso and Lewis Hamilton ushered in a new generation.',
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
    color: '#008B8B',
    summary:
      'KERS in 2009 gave way to 1.6-litre V6 turbo-hybrid power units in 2014 — achieving over 50% thermal efficiency. Mercedes claimed eight consecutive Constructors\' titles, Hamilton reached seven titles, Verstappen dominated 2021-2024, and Lando Norris delivered McLaren the 2025 Drivers\' crown.',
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
      'The 2026 regulations represent the most ambitious technical overhaul in F1 history: a 50/50 ICE and electrical power split with 350 kW MGU-K output, active aerodynamics replacing DRS, lighter chassis, and mandatory 100% sustainable fuel.',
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
  { id: 'juan-manuel-fangio', name: 'Juan Manuel Fangio', titles: 5, years: '1951-1957', nationality: 'Argentine', color: '#2563EB', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Fangio_1952.jpg/220px-Fangio_1952.jpg', teams: 'Alfa Romeo, Maserati, Mercedes, Ferrari' },
  { id: 'michael-schumacher', name: 'Michael Schumacher', titles: 7, years: '1994-2004', nationality: 'German', color: '#E10600', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Michael_Schumacher-I%27m_the_man_%28cropped%29.jpg/220px-Michael_Schumacher-I%27m_the_man_%28cropped%29.jpg', teams: 'Jordan, Benetton, Ferrari, Mercedes' },
  { id: 'lewis-hamilton', name: 'Lewis Hamilton', titles: 7, years: '2008-2020', nationality: 'British', color: '#008B8B', imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/L/LEWHAM01_Lewis_Hamilton/lewham01.png', teams: 'McLaren, Mercedes, Ferrari' },
  { id: 'max-verstappen', name: 'Max Verstappen', titles: 4, years: '2021-2024', nationality: 'Dutch', color: '#1D4ED8', imageUrl: 'https://media.formula1.com/d_driver_fallback_image.png/content/dam/fom-website/drivers/M/MAXVER01_Max_Verstappen/maxver01.png', teams: 'Toro Rosso, Red Bull' },
  { id: 'alain-prost', name: 'Alain Prost', titles: 4, years: '1985-1993', nationality: 'French', color: '#D96B00', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Alain_Prost_2009_China.jpg/220px-Alain_Prost_2009_China.jpg', teams: 'McLaren, Ferrari, Williams, Renault' },
  { id: 'sebastian-vettel', name: 'Sebastian Vettel', titles: 4, years: '2010-2013', nationality: 'German', color: '#1E41FF', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Sebastian_Vettel_2022.jpg/220px-Sebastian_Vettel_2022.jpg', teams: 'BMW Sauber, Toro Rosso, Red Bull, Ferrari, Aston Martin' },
  { id: 'ayrton-senna', name: 'Ayrton Senna', titles: 3, years: '1988-1991', nationality: 'Brazilian', color: '#B58500', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Ayrton_Senna_8_%28cropped%29.jpg/220px-Ayrton_Senna_8_%28cropped%29.jpg', teams: 'Toleman, Lotus, McLaren, Williams' },
  { id: 'jackie-stewart', name: 'Jackie Stewart', titles: 3, years: '1969-1973', nationality: 'British', color: '#005AFF', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Jackie_Stewart_2007.jpg/220px-Jackie_Stewart_2007.jpg', teams: 'BRM, Matra, Tyrrell' },
  { id: 'niki-lauda', name: 'Niki Lauda', titles: 3, years: '1975-1984', nationality: 'Austrian', color: '#E10600', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Lauda_at_1982_Dutch_Grand_Prix_%28cropped%29.jpg/220px-Lauda_at_1982_Dutch_Grand_Prix_%28cropped%29.jpg', teams: 'March, BRM, Ferrari, Brabham, McLaren' },
  { id: 'nelson-piquet', name: 'Nelson Piquet', titles: 3, years: '1981-1987', nationality: 'Brazilian', color: '#15803D', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Nelson_Piquet_Junior_2008.jpg/220px-Nelson_Piquet_Junior_2008.jpg', teams: 'Ensign, Brabham, Williams, Lotus, Benetton' },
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

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-[var(--w-bg)] text-[var(--w-text)] pb-24">
      <PageHeader
        label="Heritage & Archive"
        title="History of Formula 1"
        description="From the first race at Silverstone in 1950 to the revolutionary 2026 era — over seven decades of speed, engineering, rivalry, and glory."
        icon={BookOpen}
      />

      {/* Era timeline */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-14">
        <div className="section-header">Chronicle</div>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--w-text)] mb-10">
          The Eras of Formula 1
        </h2>

        <div className="relative">
          <div className="absolute left-5 md:left-8 top-0 bottom-0 w-[2px] bg-[var(--w-border)]" />

          <div className="flex flex-col gap-7">
            {F1_ERAS.map((era, eraIdx) => (
              <div
                key={era.id}
                className="relative pl-14 md:pl-20 group opacity-0 animate-[slideInLeft_0.6s_ease-out_forwards]"
                style={{ animationDelay: `${eraIdx * 100}ms` }}
              >
                <div
                  className="absolute left-[12px] md:left-[24px] top-6 w-[18px] h-[18px] rounded-full border-[3px] bg-white z-10"
                  style={{ borderColor: era.color }}
                >
                  <div
                    className="absolute inset-[3px] rounded-full"
                    style={{ backgroundColor: era.color }}
                  />
                </div>

                <div className="bg-white border border-[var(--w-border)] rounded-2xl p-6 md:p-8 shadow-sm hover:border-[var(--w-border-strong)] transition-colors">
                  <div className="flex flex-wrap items-baseline gap-3 mb-3">
                    <span
                      className="font-mono text-xs font-bold px-2.5 py-1 rounded border"
                      style={{
                        color: era.color,
                        backgroundColor: `${era.color}12`,
                        borderColor: `${era.color}30`,
                      }}
                    >
                      {era.years}
                    </span>
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[var(--w-text)]">
                      {era.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[var(--w-text-secondary)] leading-relaxed mb-5">{era.summary}</p>

                  <div className="mb-4">
                    <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[var(--w-text-muted)] mb-2">
                      Key milestones
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                      {era.keyFacts.map((fact, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[var(--w-text-secondary)]">
                          <Zap size={11} className="mt-0.5 shrink-0 text-[var(--w-red)]" />
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[var(--w-text-muted)] mb-2">
                      World champions
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {era.champions.map((name) => (
                        <span
                          key={name}
                          className="px-2.5 py-0.5 text-[11px] font-medium rounded-md bg-[var(--w-bg)] text-[var(--w-text)] border border-[var(--w-border)]"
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
        <div className="section-header">Hall of Champions</div>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--w-text)] mb-8">
          Notable World Champions
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {NOTABLE_CHAMPIONS.map((champ) => (
            <Link
              key={champ.id}
              href={`/history/${champ.id}`}
              className="relative bg-white border border-[var(--w-border)] rounded-xl overflow-hidden shadow-sm hover:border-[var(--w-border-strong)] hover:shadow-md transition-all group"
            >
              <div className="h-[3px] w-full" style={{ backgroundColor: champ.color }} />
              <div className="p-5 flex gap-4">
                <div
                  className="shrink-0 w-16 h-16 rounded-full overflow-hidden border-2 bg-[var(--w-raised)]"
                  style={{ borderColor: `${champ.color}65` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={champ.imageUrl}
                    alt={champ.name}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-[var(--w-text)] group-hover:text-[var(--w-red)] transition-colors truncate">
                      {champ.name}
                    </h3>
                    <div className="flex items-center gap-1 shrink-0">
                      <Trophy size={12} className="text-amber-500" />
                      <span className="font-mono text-sm font-bold" style={{ color: champ.color }}>
                        {champ.titles}x
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--w-text-muted)]">
                    <span>{champ.nationality}</span>
                    <span>&middot;</span>
                    <span>{champ.years}</span>
                  </div>
                  <div className="mt-1 text-[11px] text-[var(--w-text-secondary)] truncate">{champ.teams}</div>

                  <div className="mt-2.5 h-1.5 w-full bg-[var(--w-raised)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${(champ.titles / 7) * 100}%`,
                        backgroundColor: champ.color,
                      }}
                    />
                  </div>

                  <div className="mt-2 flex items-center gap-1 text-[11px] font-mono font-semibold text-[var(--w-red)]">
                    <span>Read dossier</span>
                    <ArrowRight size={11} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Regulation milestones */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-14 border-t border-[var(--w-border)]">
        <div className="section-header">Technical Evolution</div>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--w-text)] mb-8">
          Regulation Milestones
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {REGULATION_MILESTONES.map((milestone) => (
            <div
              key={milestone.year}
              className="flex gap-4 p-4 bg-white border border-[var(--w-border)] rounded-xl"
            >
              <div className="shrink-0">
                <span className="font-mono text-xs font-bold text-[var(--w-text)] bg-[var(--w-bg)] px-2.5 py-1 rounded border border-[var(--w-border)] inline-block">
                  {milestone.year}
                </span>
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[var(--w-text)] mb-1">{milestone.title}</h4>
                <p className="text-xs text-[var(--w-text-secondary)] leading-relaxed">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The 2026 new era */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 py-12 border-t border-[var(--w-border)]">
        <div className="rounded-2xl border border-[var(--w-border)] bg-white shadow-sm p-8 md:p-12">
          <div className="section-header">Current Season</div>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-[var(--w-text)] mb-4">
            2026: <span className="text-[var(--w-red)]">The New Era</span>
          </h2>
          <p className="text-sm text-[var(--w-text-secondary)] leading-relaxed max-w-3xl mb-8">
            The 2026 regulations represent the most ambitious overhaul in Formula 1 history — rethinking both power unit architecture and active aerodynamic philosophy for closer racing and sustainable performance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {[
              {
                icon: Zap,
                title: 'Power Unit',
                desc: '50/50 split between ICE and electric. MGU-K tripled to 350 kW. MGU-H eliminated.',
              },
              {
                icon: Flag,
                title: 'Active Aero',
                desc: 'Driver-adjustable aerodynamic surfaces replace DRS for strategic overtaking.',
              },
              {
                icon: Clock,
                title: 'Sustainability',
                desc: '100% sustainable fuel mandated as Formula 1 advances toward net-zero carbon by 2030.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-[var(--w-bg)] rounded-xl p-5 border border-[var(--w-border)]">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3 bg-white border border-[var(--w-border)]">
                  <Icon size={17} className="text-[var(--w-red)]" />
                </div>
                <h4 className="font-semibold text-sm text-[var(--w-text)] mb-1">{title}</h4>
                <p className="text-xs text-[var(--w-text-secondary)] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/standings"
              className="inline-flex items-center gap-2 bg-[var(--w-red)] text-white px-5 py-2.5 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider hover:bg-[var(--w-red-hover)] transition-colors"
            >
              <Trophy size={13} />
              <span>2026 standings</span>
            </Link>
            <Link
              href="/calendar"
              className="inline-flex items-center gap-2 bg-[var(--w-bg)] text-[var(--w-text)] border border-[var(--w-border-strong)] px-5 py-2.5 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider hover:bg-[var(--w-raised)] transition-colors"
            >
              <span>2026 calendar</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
