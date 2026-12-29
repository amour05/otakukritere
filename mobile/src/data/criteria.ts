import { Criteria } from '../types/game';
import { CHARACTERS } from './characters';

export const CRITERIA_LIST: Criteria[] = [
  {
    id: 'univ-naruto',
    label: 'Vient de Naruto',
    category: 'universe',
    difficulty: 1,
    emoji: '🍥',
    validator: char => char.anime === 'Naruto',
    explanation: 'Le personnage doit appartenir à l\'univers de Naruto.'
  },
  {
    id: 'univ-one-piece',
    label: 'Vient de One Piece',
    category: 'universe',
    difficulty: 1,
    emoji: '🏴‍☠️',
    validator: char => char.anime === 'One Piece',
    explanation: 'Le personnage doit appartenir à One Piece.'
  },
  {
    id: 'univ-jjk',
    label: 'Vient de Jujutsu Kaisen',
    category: 'universe',
    difficulty: 2,
    emoji: '🌀',
    validator: char => char.anime === 'Jujutsu Kaisen',
    explanation: 'Le personnage doit appartenir à Jujutsu Kaisen.'
  },
  {
    id: 'univ-aot',
    label: 'Vient de L\'Attaque des Titans',
    category: 'universe',
    difficulty: 2,
    emoji: '🛡️',
    validator: char => char.anime === 'L\'Attaque des Titans',
    explanation: 'Le personnage doit vivre dans Shingeki no Kyojin.'
  },
  {
    id: 'univ-demon-slayer',
    label: 'Vient de Demon Slayer',
    category: 'universe',
    difficulty: 2,
    emoji: '🔥',
    validator: char => char.anime === 'Demon Slayer',
    explanation: 'Le personnage doit appartenir à Kimetsu no Yaiba.'
  },
  {
    id: 'univ-dragon-ball',
    label: 'Vient de Dragon Ball',
    category: 'universe',
    difficulty: 1,
    emoji: '🐉',
    validator: char => char.anime.includes('Dragon Ball'),
    explanation: 'Le personnage doit appartenir à Dragon Ball.'
  },
  {
    id: 'univ-hxh',
    label: 'Vient de Hunter x Hunter',
    category: 'universe',
    difficulty: 2,
    emoji: '⚡',
    validator: char => char.anime === 'Hunter x Hunter',
    explanation: 'Le personnage doit appartenir à Hunter x Hunter.'
  },
  {
    id: 'univ-mappa',
    label: 'Produit par le studio MAPPA',
    category: 'universe',
    difficulty: 3,
    emoji: '🎬',
    validator: char => char.studio === 'MAPPA',
    explanation: 'L\'anime du personnage doit avoir été animé par MAPPA.'
  },
  {
    id: 'univ-after-2018',
    label: 'Anime diffusé après 2018',
    category: 'universe',
    difficulty: 3,
    emoji: '📅',
    validator: char => (char.releaseYear || 2000) >= 2019,
    explanation: 'La première diffusion date de 2019 ou après.'
  },
  {
    id: 'phys-white-hair',
    label: 'A des cheveux blancs ou argentés',
    category: 'physical',
    difficulty: 2,
    emoji: '❄️',
    validator: char => char.hairColor.toLowerCase().includes('blanc') || char.hairColor.toLowerCase().includes('gris'),
    explanation: 'Chevelure blanche ou gris argentée.'
  },
  {
    id: 'phys-black-hair',
    label: 'A des cheveux noirs',
    category: 'physical',
    difficulty: 1,
    emoji: '🖤',
    validator: char => char.hairColor.toLowerCase().includes('noir'),
    explanation: 'Cheveux noirs.'
  },
  {
    id: 'phys-blond-hair',
    label: 'A des cheveux blonds ou jaunes',
    category: 'physical',
    difficulty: 1,
    emoji: '✨',
    validator: char => char.hairColor.toLowerCase().includes('blond') || char.hairColor.toLowerCase().includes('jaune'),
    explanation: 'Cheveux blonds ou dorés.'
  },
  {
    id: 'phys-female',
    label: 'Est un personnage féminin',
    category: 'physical',
    difficulty: 2,
    emoji: '👩',
    validator: char => char.gender === 'female',
    explanation: 'Le personnage est une femme.'
  },
  {
    id: 'phys-wears-sword',
    label: 'Porte ou manie une épée / un sabre',
    category: 'physical',
    difficulty: 2,
    emoji: '⚔️',
    validator: char => char.usesSword === true,
    explanation: 'Le personnage combat avec une arme blanche.'
  },
  {
    id: 'pow-fire',
    label: 'Maîtrise le feu ou les flammes',
    category: 'power',
    difficulty: 2,
    emoji: '🔥',
    validator: char => char.usesFire === true,
    explanation: 'Attaques basées sur le feu.'
  },
  {
    id: 'pow-electricity',
    label: 'Maîtrise l\'électricité ou la foudre',
    category: 'power',
    difficulty: 2,
    emoji: '⚡',
    validator: char => char.usesElectricity === true,
    explanation: 'Attaques électriques ou de foudre.'
  },
  {
    id: 'pow-fly',
    label: 'Peut voler ou léviter librement',
    category: 'power',
    difficulty: 3,
    emoji: '🕊️',
    validator: char => char.canFly === true,
    explanation: 'Peut se déplacer dans les airs.'
  },
  {
    id: 'pow-not-sword',
    label: 'Ne manie AUCUNE épée ni sabre',
    category: 'power',
    difficulty: 2,
    emoji: '🚫',
    validator: char => char.usesSword === false,
    explanation: 'Combat sans sabre ni épée.'
  },
  {
    id: 'role-protagonist',
    label: 'Est le protagoniste principal',
    category: 'role',
    difficulty: 1,
    emoji: '⭐',
    validator: char => char.role === 'protagonist',
    explanation: 'Héros principal de l\'œuvre.'
  },
  {
    id: 'role-rival-antagonist',
    label: 'Est un rival ou un antagoniste',
    category: 'role',
    difficulty: 2,
    emoji: '😈',
    validator: char => char.role === 'antagonist' || char.role === 'rival',
    explanation: 'Rival ou antagoniste.'
  },
  {
    id: 'role-mentor',
    label: 'Est un maître, professeur ou mentor',
    category: 'role',
    difficulty: 2,
    emoji: '🎓',
    validator: char => char.role === 'mentor',
    explanation: 'Guide et enseigne aux plus jeunes.'
  },
  {
    id: 'role-is-dead',
    label: 'Est mort dans l\'histoire canon',
    category: 'role',
    difficulty: 3,
    emoji: '💀',
    validator: char => char.isAlive === false,
    explanation: 'Périt au cours de l\'histoire.'
  },
  {
    id: 'role-not-akatsuki',
    label: 'N\'est PAS membre de l\'Akatsuki',
    category: 'role',
    difficulty: 2,
    emoji: '☁️',
    validator: char => !char.tags.includes('akatsuki'),
    explanation: 'Ne fait pas partie de l\'Akatsuki.'
  },
  {
    id: 'chaos-huge-eater',
    label: 'Mange d\'immenses quantités de nourriture',
    category: 'chaos',
    difficulty: 3,
    emoji: '🍜',
    validator: char => char.eatsHugeAmount === true,
    explanation: 'Appétit légendaire.'
  },
  {
    id: 'chaos-alive-and-kicking',
    label: 'Est toujours vivant dans son univers',
    category: 'chaos',
    difficulty: 1,
    emoji: '❤️',
    validator: char => char.isAlive === true,
    explanation: 'Toujours vivant.'
  }
];

export function pickRandomTriad(_difficulty: string): Criteria[] {
  let attempts = 0;
  while (attempts < 60) {
    attempts++;
    const shuffled = [...CRITERIA_LIST].sort(() => 0.5 - Math.random());
    const picked: Criteria[] = [];
    const usedCategories = new Set<string>();

    for (const c of shuffled) {
      if (!usedCategories.has(c.category)) {
        picked.push(c);
        usedCategories.add(c.category);
        if (picked.length === 3) break;
      }
    }

    if (picked.length === 3) {
      const validChars = CHARACTERS.filter(char => picked.every(crit => crit.validator(char)));
      if (validChars.length >= 1) {
        return picked;
      }
    }
  }

  return [
    CRITERIA_LIST.find(c => c.id === 'univ-naruto')!,
    CRITERIA_LIST.find(c => c.id === 'phys-wears-sword')!,
    CRITERIA_LIST.find(c => c.id === 'pow-electricity')!
  ];
}
