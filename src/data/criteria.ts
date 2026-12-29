import { Criteria } from '../types/game';

export const CRITERIA_LIST: Criteria[] = [
  // --- UNIVERSE / ŒUVRE ---
  {
    id: 'univ-naruto',
    label: 'Vient de Naruto',
    category: 'universe',
    difficulty: 1,
    icon: 'auto_stories',
    validator: char => char.anime === 'Naruto',
    explanation: 'Le personnage doit appartenir à l\'univers de Masashi Kishimoto (Naruto / Shippuden).'
  },
  {
    id: 'univ-one-piece',
    label: 'Vient de One Piece',
    category: 'universe',
    difficulty: 1,
    icon: 'sailing',
    validator: char => char.anime === 'One Piece',
    explanation: 'Le personnage doit appartenir à l\'univers de Eiichiro Oda (One Piece).'
  },
  {
    id: 'univ-jjk',
    label: 'Vient de Jujutsu Kaisen',
    category: 'universe',
    difficulty: 2,
    icon: 'cyclone',
    validator: char => char.anime === 'Jujutsu Kaisen',
    explanation: 'Le personnage doit combattre les fléaux dans Jujutsu Kaisen.'
  },
  {
    id: 'univ-aot',
    label: 'Vient de L\'Attaque des Titans',
    category: 'universe',
    difficulty: 2,
    icon: 'shield',
    validator: char => char.anime === 'L\'Attaque des Titans',
    explanation: 'Le personnage doit vivre dans l\'univers de Shingeki no Kyojin.'
  },
  {
    id: 'univ-demon-slayer',
    label: 'Vient de Demon Slayer',
    category: 'universe',
    difficulty: 2,
    icon: 'local_fire_department',
    validator: char => char.anime === 'Demon Slayer',
    explanation: 'Le personnage doit appartenir à Kimetsu no Yaiba.'
  },
  {
    id: 'univ-dragon-ball',
    label: 'Vient de Dragon Ball',
    category: 'universe',
    difficulty: 1,
    icon: 'stars',
    validator: char => char.anime.includes('Dragon Ball'),
    explanation: 'Le personnage doit appartenir à l\'œuvre légendaire d\'Akira Toriyama.'
  },
  {
    id: 'univ-hxh',
    label: 'Vient de Hunter x Hunter',
    category: 'universe',
    difficulty: 2,
    icon: 'bolt',
    validator: char => char.anime === 'Hunter x Hunter',
    explanation: 'Le personnage doit être un Hunter ou utilisateur de Nen.'
  },
  {
    id: 'univ-death-note',
    label: 'Vient de Death Note',
    category: 'universe',
    difficulty: 2,
    icon: 'menu_book',
    validator: char => char.anime === 'Death Note',
    explanation: 'Le personnage doit appartenir au duel psychologique Death Note.'
  },
  {
    id: 'univ-mha',
    label: 'Vient de My Hero Academia',
    category: 'universe',
    difficulty: 2,
    icon: 'military_tech',
    validator: char => char.anime === 'My Hero Academia',
    explanation: 'Le personnage doit appartenir à l\'académie des super-héros.'
  },
  {
    id: 'univ-mappa',
    label: 'Produit par le studio MAPPA',
    category: 'universe',
    difficulty: 3,
    icon: 'movie',
    validator: char => char.studio === 'MAPPA',
    explanation: 'L\'anime du personnage doit avoir été animé par le studio MAPPA.'
  },
  {
    id: 'univ-after-2018',
    label: 'Anime diffusé après 2018',
    category: 'universe',
    difficulty: 3,
    icon: 'calendar_today',
    validator: char => (char.releaseYear || 2000) >= 2019,
    explanation: 'La première diffusion de l\'anime doit dater de 2019 ou plus récent.'
  },

  // --- ATTRIBUTS PHYSIQUES ---
  {
    id: 'phys-white-hair',
    label: 'A des cheveux blancs ou argentés',
    category: 'physical',
    difficulty: 2,
    icon: 'face',
    validator: char => char.hairColor.toLowerCase().includes('blanc') || char.hairColor.toLowerCase().includes('gris'),
    explanation: 'Le personnage a une chevelure blanche ou gris argentée.'
  },
  {
    id: 'phys-black-hair',
    label: 'A des cheveux noirs',
    category: 'physical',
    difficulty: 1,
    icon: 'face_6',
    validator: char => char.hairColor.toLowerCase().includes('noir'),
    explanation: 'Le personnage porte des cheveux noirs.'
  },
  {
    id: 'phys-blond-hair',
    label: 'A des cheveux blonds ou jaunes',
    category: 'physical',
    difficulty: 1,
    icon: 'face_3',
    validator: char => char.hairColor.toLowerCase().includes('blond') || char.hairColor.toLowerCase().includes('jaune'),
    explanation: 'Le personnage a des cheveux dorés ou blonds.'
  },
  {
    id: 'phys-female',
    label: 'Est un personnage féminin',
    category: 'physical',
    difficulty: 2,
    icon: 'female',
    validator: char => char.gender === 'female',
    explanation: 'Le personnage est une femme.'
  },
  {
    id: 'phys-wears-sword',
    label: 'Porte ou manie une épée / un sabre',
    category: 'physical',
    difficulty: 2,
    icon: 'colorize',
    validator: char => char.usesSword === true,
    explanation: 'Le personnage combat principalement avec une arme blanche (katana, épée, lames).'
  },
  {
    id: 'phys-eye-scar-mask',
    label: 'Porte un masque ou cache son œil / visage',
    category: 'physical',
    difficulty: 3,
    icon: 'masks',
    validator: char => char.tags.some(t => t.includes('masque') || t.includes('bandeau') || t.includes('cicatrice oeil')),
    explanation: 'Le personnage masque son visage ou a un bandeau / masque caractéristique.'
  },

  // --- POUVOIRS & CAPACITÉS ---
  {
    id: 'pow-fire',
    label: 'Maîtrise le feu ou les flammes',
    category: 'power',
    difficulty: 2,
    icon: 'whatshot',
    validator: char => char.usesFire === true,
    explanation: 'Le personnage utilise des attaques basées sur le feu ou la chaleur.'
  },
  {
    id: 'pow-electricity',
    label: 'Maîtrise l\'électricité ou la foudre',
    category: 'power',
    difficulty: 2,
    icon: 'bolt',
    validator: char => char.usesElectricity === true,
    explanation: 'Le personnage génère ou utilise des attaques électriques ou de foudre.'
  },
  {
    id: 'pow-fly',
    label: 'Peut voler ou léviter librement',
    category: 'power',
    difficulty: 3,
    icon: 'flight',
    validator: char => char.canFly === true,
    explanation: 'Le personnage a la capacité de se déplacer dans les airs.'
  },
  {
    id: 'pow-not-sword',
    label: 'Ne manie AUCUNE épée ni sabre',
    category: 'power',
    difficulty: 2,
    icon: 'block',
    validator: char => char.usesSword === false,
    explanation: 'Le personnage se bat à mains nues ou avec de la magie / ninjutsu / armes à feu.'
  },

  // --- RÔLE & PERSONNALITÉ ---
  {
    id: 'role-protagonist',
    label: 'Est le protagoniste principal',
    category: 'role',
    difficulty: 1,
    icon: 'stars',
    validator: char => char.role === 'protagonist',
    explanation: 'Le héros ou l\'héroïne principale de l\'œuvre.'
  },
  {
    id: 'role-rival-antagonist',
    label: 'Est un rival ou un antagoniste',
    category: 'role',
    difficulty: 2,
    icon: 'swords',
    validator: char => char.role === 'antagonist' || char.role === 'rival',
    explanation: 'Le personnage s\'oppose ou rivalise avec le protagoniste.'
  },
  {
    id: 'role-mentor',
    label: 'Est un maître, professeur ou mentor',
    category: 'role',
    difficulty: 2,
    icon: 'school',
    validator: char => char.role === 'mentor',
    explanation: 'Le personnage guide et enseigne aux plus jeunes.'
  },
  {
    id: 'role-is-dead',
    label: 'Est mort dans l\'histoire canon',
    category: 'role',
    difficulty: 3,
    icon: 'sentiment_very_dissatisfied',
    validator: char => char.isAlive === false,
    explanation: 'Le personnage périt au cours de l\'intrigue canonique.'
  },
  {
    id: 'role-not-akatsuki',
    label: 'N\'est PAS membre de l\'Akatsuki',
    category: 'role',
    difficulty: 2,
    icon: 'do_not_disturb_on',
    validator: char => !char.tags.includes('akatsuki'),
    explanation: 'Le personnage ne porte pas le manteau aux nuages rouges.'
  },

  // --- CHAOS & DÉCALÉ ---
  {
    id: 'chaos-huge-eater',
    label: 'Mange d\'immenses quantités de nourriture',
    category: 'chaos',
    difficulty: 3,
    icon: 'restaurant',
    validator: char => char.eatsHugeAmount === true,
    explanation: 'Un appétit légendaire digne d\'un glouton d\'anime.'
  },
  {
    id: 'chaos-alive-and-kicking',
    label: 'Est toujours vivant dans son univers',
    category: 'chaos',
    difficulty: 1,
    icon: 'favorite',
    validator: char => char.isAlive === true,
    explanation: 'Le personnage a survécu à tous les combats jusqu\'ici.'
  }
];

// Helper to pick 3 compatible criteria that have at least one valid character!
export function pickRandomTriad(difficulty: string): Criteria[] {
  let attempts = 0;
  while (attempts < 50) {
    attempts++;
    // Shuffle and pick 3 criteria from distinct categories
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
      // Validate that at least ONE character in our database matches all 3 criteria!
      const validChars = CHARACTERS_IMPORT_HACK(picked);
      if (validChars.length >= 1) {
        return picked;
      }
    }
  }

  // Fallback guaranteed valid combination: Naruto + Black Hair + Not dead => Sasuke
  return [
    CRITERIA_LIST.find(c => c.id === 'univ-naruto')!,
    CRITERIA_LIST.find(c => c.id === 'phys-wears-sword')!,
    CRITERIA_LIST.find(c => c.id === 'pow-electricity')!
  ];
}

// Temporary helper until CHARACTERS is imported
function CHARACTERS_IMPORT_HACK(criteria: Criteria[]) {
  const chars = (window as unknown as { __CHARACTERS_CACHE__?: any }).__CHARACTERS_CACHE__ || [];
  if (chars.length === 0) return [1]; // bypass check if cache not ready yet
  return chars.filter((char: any) => criteria.every(crit => crit.validator(char)));
}
