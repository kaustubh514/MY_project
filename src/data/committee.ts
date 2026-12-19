export interface CommitteeMember {
  id: string;
  position: string;
  team: string;
  designation: string;
  image: string;
  imageAlt: string;
  description: string;
  imageFit: 'cover' | 'contain';
  objectPosition: string;
  officeHours: string;
  approvalRate: string;
  delayExcuse: string;
  extension: string;
  desk: string;
  character: string;
}

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: 'tech',
    position: '01/07',
    team: 'Tech',
    designation: 'Team Lead',
    image: '/assets/aistudio/chatur_60d86406.jpg',
    imageAlt: 'Tech Team Lead portrait holding a pink eraser and phone',
    description: 'Currently debugging the registration process.',
    imageFit: 'cover',
    objectPosition: '50% 66%',
    officeHours: 'Only during scheduled maintenance windows',
    approvalRate: '99.9% theoretical uptime',
    delayExcuse: '“I memorized every line of the documentation. The bug refuses to cooperate.”',
    extension: 'ext. 404',
    desk: 'Basement Server Closet B',
    character: 'Chatur (3 Idiots)',
  },
  {
    id: 'management',
    position: '02/07',
    team: 'Management',
    designation: 'Team Lead',
    image: '/assets/aistudio/bhide_031aaf50.jpg',
    imageAlt: 'Management Team Lead portrait in glasses addressing residents',
    description: 'Overseeing the paperwork for the paperwork.',
    imageFit: 'cover',
    objectPosition: '50% 15%',
    officeHours: 'Strictly 09:00:00 sharp (do not arrive at 09:00:04)',
    approvalRate: 'Depends on your disciplinary record',
    delayExcuse: '“As the sole secretary of this form, I must first convene an emergency meeting about your font.”',
    extension: 'ext. 001',
    desk: 'Committee Noticeboard',
    character: 'Bhide (TMKOC)',
  },
  {
    id: 'design',
    position: '03/07',
    team: 'Design',
    designation: 'Team Lead',
    image: '/assets/aistudio/majnu_bhai_14d68b9e.jpg',
    imageAlt: 'Design Team Lead portrait wearing sunglasses alongside an expressive horse and donkey painting',
    description: 'Responsible for making bureaucracy look beautiful.',
    imageFit: 'contain',
    objectPosition: '50% 50%',
    officeHours: 'Whenever artistic inspiration clears customs',
    approvalRate: '100% masterpiece compliance',
    delayExcuse: '“Your alias lacks a certain equestrian energy. We are keeping the borders crisp anyway.”',
    extension: 'ext. 777',
    desk: 'Atelier of Official Seals',
    character: 'Majnu Bhai (Welcome)',
  },
  {
    id: 'social',
    position: '04/07',
    team: 'Social',
    designation: 'Team Lead',
    image: '/assets/aistudio/i_show_speed_00a4e7e3.jpg',
    imageAlt: 'Social Team Lead portrait grinning enthusiastically in a dark suit',
    description: 'Keeping the club in the spotlight.',
    imageFit: 'cover',
    objectPosition: '50% 18%',
    officeHours: 'Live on campus quad whenever a camera turns on',
    approvalRate: 'Loud and unpredictable',
    delayExcuse: '“WAIT—you actually read the rules?! No way bro, press Submit before I backflip.”',
    extension: 'ext. 007',
    desk: 'Press Wall Corner',
    character: 'IShowSpeed',
  },
  {
    id: 'pr',
    position: '05/07',
    team: 'PR',
    designation: 'Team Lead',
    image: '/assets/aistudio/munna_bahi_78485629.webp',
    imageAlt: 'PR Team Lead portrait in an orange shirt addressing a lecture hall',
    description: 'Handling all official club announcements.',
    imageFit: 'cover',
    objectPosition: '36% 18%',
    officeHours: 'Between lectures and motivational pep talks',
    approvalRate: 'Approved with one mandatory hug',
    delayExcuse: '“Relax, tension mat lo. The stamp is coming—just fill the form properly first.”',
    extension: 'ext. 108',
    desk: 'Main Lecture Hall Podium',
    character: 'Munna Bhai (MBBS)',
  },
  {
    id: 'sports',
    position: '06/07',
    team: 'Sports',
    designation: 'Team Lead',
    image: '/assets/aistudio/jack_c693640f.jpg',
    imageAlt: 'Sports Team Lead portrait flexing muscular cartoon cat arms',
    description: 'In charge of competitive button chasing.',
    imageFit: 'cover',
    objectPosition: '50% 35%',
    officeHours: 'Daily cardio: sprinting after the Submit button',
    approvalRate: '5 dodges minimum for conditioning',
    delayExcuse: '“If you cannot catch a moving button, how will you catch the club budget?”',
    extension: 'ext. 555',
    desk: 'Fieldhouse Track Lane 3',
    character: 'Jack (Oggy & Cockroaches)',
  },
  {
    id: 'marketing',
    position: '07/07',
    team: 'Marketing',
    designation: 'Team Lead',
    image: '/assets/aistudio/kachara_seth_2fc8eedb.jpg',
    imageAlt: 'Marketing Team Lead portrait peering intently over thick eyeglasses',
    description: 'Promoting the club to absolutely everyone.',
    imageFit: 'cover',
    objectPosition: '50% 47%',
    officeHours: '150 rupees per laminated brochure consultation',
    approvalRate: 'Negotiable under mysterious terms',
    delayExcuse: '“Registration is free, yes, but emotional wear and tear will cost extra paperwork.”',
    extension: 'ext. 150',
    desk: 'Quad Flyer Stand',
    character: 'Kachra Seth (Hera Pheri)',
  },
];
