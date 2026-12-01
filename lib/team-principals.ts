// ============================================================
// WILTZ — 2026 F1 Team Principal Data
// ============================================================

export interface TeamPrincipalInfo {
  teamId: string;
  name: string;
  fullTitle: string;
  nationality: string;
  dateOfBirth: string;
  imageUrl: string;
  bio: string;
  previousRoles: string[];
  yearsAsTP: string;
}

export const TEAM_PRINCIPALS: TeamPrincipalInfo[] = [
  {
    teamId: 'mercedes',
    name: 'Toto Wolff',
    fullTitle: 'Team Principal & CEO',
    nationality: 'Austrian',
    dateOfBirth: '1972-01-12',
    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/fom-website/2024/Mercedes/Toto',
    bio: 'One of the most successful team principals in Formula 1 history, Toto Wolff has led Mercedes to eight consecutive Constructors\' Championships (2014--2021) and overseen seven Drivers\' titles during his tenure. A former racing driver and investment manager, Wolff acquired a stake in Williams before joining Mercedes in 2013. His leadership style combines sharp commercial acumen with a relentless pursuit of engineering excellence.',
    previousRoles: ['Williams F1 (Shareholder & Executive Director)', 'Investment Management'],
    yearsAsTP: '2013-present',
  },
  {
    teamId: 'ferrari',
    name: 'Frédéric Vasseur',
    fullTitle: 'Team Principal & General Manager',
    nationality: 'French',
    dateOfBirth: '1968-05-28',
    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/fom-website/2024/Ferrari/Vasseur',
    bio: 'A highly respected figure in motorsport management, Frédéric Vasseur co-founded the dominant ART Grand Prix junior team before moving into Formula 1. He served as Team Principal at Renault Sport Racing and then Alfa Romeo Racing (Sauber) before being appointed to lead Scuderia Ferrari in 2023. Known for his calm, methodical approach, Vasseur has focused on restoring Ferrari\'s competitive edge and nurturing a winning culture at Maranello.',
    previousRoles: ['ART Grand Prix (Co-founder & Team Principal)', 'Renault Sport Racing (Team Principal)', 'Alfa Romeo Racing (Team Principal)'],
    yearsAsTP: '2023-present',
  },
  {
    teamId: 'red_bull',
    name: 'Christian Horner',
    fullTitle: 'Team Principal & CEO',
    nationality: 'British',
    dateOfBirth: '1973-11-16',
    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/fom-website/2024/Red%20Bull%20Racing/Horner',
    bio: 'Christian Horner became the youngest team principal to win a Formula 1 World Championship when Red Bull Racing claimed the title in 2010. A former junior single-seater racer, he founded the Arden International GP2 team before being hand-picked by Dietrich Mateschitz to lead the Red Bull F1 project in 2005. Under his stewardship, Red Bull has won seven Constructors\' Championships and guided Sebastian Vettel and Max Verstappen to a combined eight Drivers\' titles.',
    previousRoles: ['Arden International (Founder & Team Principal)'],
    yearsAsTP: '2005-present',
  },
  {
    teamId: 'mclaren',
    name: 'Andrea Stella',
    fullTitle: 'Team Principal',
    nationality: 'Italian',
    dateOfBirth: '1971-06-02',
    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/fom-website/2024/McLaren/Stella',
    bio: 'Andrea Stella is a highly regarded engineer who spent over fifteen years at Ferrari, where he served as Michael Schumacher\'s and Kimi Räikkönen\'s race engineer. He joined McLaren in 2015 and steadily rose through the ranks as Performance Director and Racing Director before being appointed Team Principal in 2023. His deep technical expertise and measured leadership have been credited with McLaren\'s return to the front of the grid.',
    previousRoles: ['Ferrari (Race Engineer)', 'McLaren (Performance Director)', 'McLaren (Racing Director)'],
    yearsAsTP: '2023-present',
  },
  {
    teamId: 'rb',
    name: 'Laurent Mekies',
    fullTitle: 'Team Principal',
    nationality: 'French',
    dateOfBirth: '1977-01-15',
    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/fom-website/2024/RB/Mekies',
    bio: 'Laurent Mekies brings a unique blend of regulatory and competitive experience to the RB team principal role. He previously worked at the FIA as Safety Director, playing a key role in developing modern F1 safety standards, before joining Ferrari as Sporting Director. Appointed RB Team Principal in 2024, he has brought structure and strategic clarity to Red Bull\'s sister outfit.',
    previousRoles: ['FIA (Safety Director)', 'Ferrari (Sporting Director & Racing Director)'],
    yearsAsTP: '2024-present',
  },
  {
    teamId: 'alpine',
    name: 'Oliver Oakes',
    fullTitle: 'Team Principal',
    nationality: 'British',
    dateOfBirth: '1996-09-28',
    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/fom-website/2024/Alpine/Oakes',
    bio: 'Oliver Oakes became the youngest team principal in Formula 1 history when he was appointed to lead Alpine in 2024 at the age of 27. A former karting champion and junior single-seater racer, he founded and ran Hitech GP, guiding the team to multiple championship victories across Formula 2, Formula 3, and other junior categories. His appointment signals a generational shift in F1 team leadership.',
    previousRoles: ['Hitech GP (Founder & Team Principal)'],
    yearsAsTP: '2024-present',
  },
  {
    teamId: 'haas',
    name: 'Ayao Komatsu',
    fullTitle: 'Team Principal',
    nationality: 'Japanese',
    dateOfBirth: '1976-03-10',
    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/fom-website/2024/Haas/Komatsu',
    bio: 'Ayao Komatsu is a seasoned F1 engineer who worked his way up through the technical ranks over two decades. He began his F1 career at Lotus (Enstone) as a race engineer before joining Haas at their inception in 2016, eventually becoming Chief Race Engineer and Director of Engineering. Promoted to Team Principal in 2024, Komatsu is the first Japanese team principal in modern Formula 1 history.',
    previousRoles: ['Lotus F1 Team (Senior Race Engineer)', 'Haas F1 (Chief Race Engineer)', 'Haas F1 (Director of Engineering)'],
    yearsAsTP: '2024-present',
  },
  {
    teamId: 'audi',
    name: 'Mattia Binotto',
    fullTitle: 'Chief Operating & Chief Technical Officer',
    nationality: 'Italian',
    dateOfBirth: '1969-11-03',
    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/fom-website/2024/Kick%20Sauber/Binotto',
    bio: 'Mattia Binotto spent over 25 years at Ferrari, rising from engine department engineer to Head of the Power Unit division and eventually Team Principal from 2019 to 2022. A Swiss-born Italian, his deep technical knowledge of hybrid power units made him the ideal candidate to lead Audi\'s ambitious entry into Formula 1. He was appointed to head the Audi F1 project in 2024, overseeing the transformation of Sauber Motorsport into a full factory Audi operation.',
    previousRoles: ['Ferrari (Team Principal)', 'Ferrari (Chief Technical Officer)', 'Ferrari (Head of Engine & Power Unit)'],
    yearsAsTP: '2024-present',
  },
  {
    teamId: 'williams',
    name: 'James Vowles',
    fullTitle: 'Team Principal',
    nationality: 'British',
    dateOfBirth: '1979-04-18',
    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/fom-website/2024/Williams/Vowles',
    bio: 'James Vowles was the chief architect of Mercedes\' race strategy during their dominant hybrid era, serving as Chief Strategist and later Motorsport Strategy Director from 2010 to 2023. His strategic calls helped secure multiple World Championships for Lewis Hamilton and Nico Rosberg. Appointed Williams Team Principal in 2023, Vowles has embarked on an ambitious restructuring programme to return the historic Grove-based team to competitiveness.',
    previousRoles: ['Mercedes AMG F1 (Chief Strategist)', 'Mercedes AMG F1 (Motorsport Strategy Director)'],
    yearsAsTP: '2023-present',
  },
  {
    teamId: 'aston_martin',
    name: 'Andy Cowell',
    fullTitle: 'Team Principal & Group CEO',
    nationality: 'British',
    dateOfBirth: '1969-10-17',
    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/fom-website/2024/Aston%20Martin/Cowell',
    bio: 'Andy Cowell is widely regarded as one of the finest power unit engineers in Formula 1 history. As Managing Director of Mercedes High Performance Powertrains (HPP), he oversaw the development of the dominant V6 turbo-hybrid engines that powered Mercedes to eight consecutive Constructors\' Championships. He joined Aston Martin in 2024 as Group CEO and assumed the Team Principal role in 2025, tasked with elevating the Silverstone team into championship contention.',
    previousRoles: ['Mercedes HPP (Managing Director)', 'Mercedes AMG F1 (Engine Division Chief)'],
    yearsAsTP: '2025-present',
  },
  {
    teamId: 'cadillac',
    name: 'Graeme Lowdon',
    fullTitle: 'Team Principal & Chief Executive Officer',
    nationality: 'British',
    dateOfBirth: '1964-03-02',
    imageUrl: 'https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/fom-website/2024/Cadillac/Lowdon',
    bio: 'Graeme Lowdon is an experienced motorsport executive who previously served as President and Sporting Director of the Manor (formerly Marussia) F1 team, steering it through financial turmoil and back onto the grid. His expertise in building F1 operations from the ground up made him the natural choice to lead General Motors\' return to Formula 1 through the Cadillac brand. Appointed in 2025, he is building F1\'s newest team from scratch ahead of their debut as the eleventh constructor.',
    previousRoles: ['Manor Marussia F1 (Team Principal & President)', 'Motorsport management consultancy'],
    yearsAsTP: '2025-present',
  },
];

export function getTeamPrincipal(teamId: string): TeamPrincipalInfo | undefined {
  return TEAM_PRINCIPALS.find(tp => tp.teamId === teamId);
}
