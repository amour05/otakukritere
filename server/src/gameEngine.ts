export interface ServerCharacter {
  id: string;
  name: string;
  romajiName?: string;
  anime: string;
  role: 'protagonist' | 'antagonist' | 'mentor' | 'secondary' | 'rival';
  gender: 'male' | 'female' | 'other';
  hairColor: string;
  tags: string[];
  mainPower: string;
  imageUrl: string;
  isAlive: boolean;
  usesSword?: boolean;
  usesFire?: boolean;
  usesElectricity?: boolean;
  canFly?: boolean;
  eatsHugeAmount?: boolean;
  studio?: string;
  releaseYear?: number;
}

export interface ServerCriterion {
  id: string;
  label: string;
  category: 'universe' | 'physical' | 'power' | 'role' | 'chaos';
  difficulty: number;
  icon: string;
  emoji: string;
  validator: (char: ServerCharacter) => boolean;
}

export const SERVER_CHARACTERS: ServerCharacter[] = [
  { id: 'naruto-uzumaki', name: 'Naruto Uzumaki', romajiName: 'Uzumaki Naruto', anime: 'Naruto', role: 'protagonist', gender: 'male', hairColor: 'jaune / blond', tags: ['ninja', 'hokage', 'rasengan'], mainPower: 'Chakra de Kyubi & Rasengan', imageUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: false, usesElectricity: false, canFly: true, eatsHugeAmount: true, studio: 'Pierrot', releaseYear: 2002 },
  { id: 'sasuke-uchiha', name: 'Sasuke Uchiha', romajiName: 'Uchiha Sasuke', anime: 'Naruto', role: 'rival', gender: 'male', hairColor: 'noir', tags: ['ninja', 'sharingan', 'chidori'], mainPower: 'Sharingan, Chidori & Susanô', imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: true, usesFire: true, usesElectricity: true, canFly: false, eatsHugeAmount: false, studio: 'Pierrot', releaseYear: 2002 },
  { id: 'kakashi-hatake', name: 'Kakashi Hatake', romajiName: 'Hatake Kakashi', anime: 'Naruto', role: 'mentor', gender: 'male', hairColor: 'blanc / gris', tags: ['ninja', 'sharingan', 'masque', 'bandeau'], mainPower: 'Sharingan & Raikiri', imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: true, usesElectricity: true, canFly: false, eatsHugeAmount: false, studio: 'Pierrot', releaseYear: 2002 },
  { id: 'itachi-uchiha', name: 'Itachi Uchiha', romajiName: 'Uchiha Itachi', anime: 'Naruto', role: 'antagonist', gender: 'male', hairColor: 'noir', tags: ['akatsuki', 'sharingan', 'amaterasu'], mainPower: 'Mangekyo Sharingan & Amaterasu', imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&auto=format&fit=crop&q=80', isAlive: false, usesSword: true, usesFire: true, usesElectricity: false, canFly: false, eatsHugeAmount: false, studio: 'Pierrot', releaseYear: 2002 },
  { id: 'monkey-d-luffy', name: 'Monkey D. Luffy', romajiName: 'Luffy', anime: 'One Piece', role: 'protagonist', gender: 'male', hairColor: 'noir', tags: ['pirate', 'chapeau de paille', 'gear 5'], mainPower: 'Hito Hito no Mi modèle Nika', imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: true, usesElectricity: false, canFly: true, eatsHugeAmount: true, studio: 'Toei Animation', releaseYear: 1999 },
  { id: 'roronoa-zoro', name: 'Roronoa Zoro', romajiName: 'Zoro', anime: 'One Piece', role: 'secondary', gender: 'male', hairColor: 'vert', tags: ['epeeiste', '3 sabres', 'cicatrice oeil'], mainPower: 'Santoryu', imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: true, usesFire: true, usesElectricity: false, canFly: false, eatsHugeAmount: true, studio: 'Toei Animation', releaseYear: 1999 },
  { id: 'sanji', name: 'Sanji Vinsmoke', romajiName: 'Sanji', anime: 'One Piece', role: 'secondary', gender: 'male', hairColor: 'jaune / blond', tags: ['cuisinier', 'diable jambe'], mainPower: 'Diable Jambe & Ifrit Jambe', imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: true, usesElectricity: false, canFly: true, eatsHugeAmount: false, studio: 'Toei Animation', releaseYear: 1999 },
  { id: 'portgas-d-ace', name: 'Portgas D. Ace', romajiName: 'Ace', anime: 'One Piece', role: 'secondary', gender: 'male', hairColor: 'noir', tags: ['feu', 'pirate', 'mort'], mainPower: 'Mera Mera no Mi', imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80', isAlive: false, usesSword: false, usesFire: true, usesElectricity: false, canFly: false, eatsHugeAmount: true, studio: 'Toei Animation', releaseYear: 1999 },
  { id: 'satoru-gojo', name: 'Satoru Gojo', romajiName: 'Gojo Satoru', anime: 'Jujutsu Kaisen', role: 'mentor', gender: 'male', hairColor: 'blanc / gris', tags: ['exorciste', 'bandeau'], mainPower: 'Infini & Sphère de l\'Espace Infini', imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80', isAlive: false, usesSword: false, usesFire: false, usesElectricity: false, canFly: true, eatsHugeAmount: false, studio: 'MAPPA', releaseYear: 2020 },
  { id: 'ryomen-sukuna', name: 'Ryomen Sukuna', romajiName: 'Sukuna', anime: 'Jujutsu Kaisen', role: 'antagonist', gender: 'male', hairColor: 'rose / violet', tags: ['roi des fleaux', 'feu'], mainPower: 'Lacération & Autel Démoniaque', imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&auto=format&fit=crop&q=80', isAlive: false, usesSword: false, usesFire: true, usesElectricity: false, canFly: false, eatsHugeAmount: false, studio: 'MAPPA', releaseYear: 2020 },
  { id: 'yuji-itadori', name: 'Yuji Itadori', romajiName: 'Itadori Yuji', anime: 'Jujutsu Kaisen', role: 'protagonist', gender: 'male', hairColor: 'rose / violet', tags: ['exorciste', 'rayon noir'], mainPower: 'Rayon Noir (Black Flash)', imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: false, usesElectricity: false, canFly: false, eatsHugeAmount: true, studio: 'MAPPA', releaseYear: 2020 },
  { id: 'megumi-fushiguro', name: 'Megumi Fushiguro', romajiName: 'Fushiguro Megumi', anime: 'Jujutsu Kaisen', role: 'rival', gender: 'male', hairColor: 'noir', tags: ['ombres', 'shikigami'], mainPower: 'Technique des Dix Ombres', imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: true, usesFire: false, usesElectricity: true, canFly: false, eatsHugeAmount: false, studio: 'MAPPA', releaseYear: 2020 },
  { id: 'eren-yeager', name: 'Eren Yeager', romajiName: 'Eren Jaeger', anime: 'L\'Attaque des Titans', role: 'protagonist', gender: 'male', hairColor: 'brun / marron', tags: ['titan'], mainPower: 'Titan Assaillant & Originel', imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&auto=format&fit=crop&q=80', isAlive: false, usesSword: true, usesFire: false, usesElectricity: false, canFly: false, eatsHugeAmount: false, studio: 'MAPPA', releaseYear: 2013 },
  { id: 'levi-ackerman', name: 'Levi Ackerman', romajiName: 'Rivaille', anime: 'L\'Attaque des Titans', role: 'mentor', gender: 'male', hairColor: 'noir', tags: ['caporal', 'ackerman'], mainPower: 'Tridimensionnalité', imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: true, usesFire: false, usesElectricity: false, canFly: false, eatsHugeAmount: false, studio: 'WIT Studio', releaseYear: 2013 },
  { id: 'mikasa-ackerman', name: 'Mikasa Ackerman', romajiName: 'Mikasa', anime: 'L\'Attaque des Titans', role: 'secondary', gender: 'female', hairColor: 'noir', tags: ['echarpe rouge', 'ackerman'], mainPower: 'Capacités Ackerman', imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: true, usesFire: false, usesElectricity: false, canFly: false, eatsHugeAmount: false, studio: 'WIT Studio', releaseYear: 2013 },
  { id: 'tanjiro-kamado', name: 'Tanjiro Kamado', romajiName: 'Kamado Tanjiro', anime: 'Demon Slayer', role: 'protagonist', gender: 'male', hairColor: 'brun / rouge', tags: ['pourfendeur', 'soleil'], mainPower: 'Souffle du Soleil & Eau', imageUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: true, usesFire: true, usesElectricity: false, canFly: false, eatsHugeAmount: false, studio: 'ufotable', releaseYear: 2019 },
  { id: 'nezuko-kamado', name: 'Nezuko Kamado', romajiName: 'Kamado Nezuko', anime: 'Demon Slayer', role: 'secondary', gender: 'female', hairColor: 'noir', tags: ['demone', 'bambou'], mainPower: 'Flammes Explosives', imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: true, usesElectricity: false, canFly: false, eatsHugeAmount: false, studio: 'ufotable', releaseYear: 2019 },
  { id: 'zenitsu-agatsuma', name: 'Zenitsu Agatsuma', romajiName: 'Agatsuma Zenitsu', anime: 'Demon Slayer', role: 'secondary', gender: 'male', hairColor: 'jaune / blond', tags: ['foudre', 'eclair'], mainPower: 'Souffle de la Foudre', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: true, usesFire: false, usesElectricity: true, canFly: false, eatsHugeAmount: false, studio: 'ufotable', releaseYear: 2019 },
  { id: 'kyojuro-rengoku', name: 'Kyojuro Rengoku', romajiName: 'Rengoku Kyojuro', anime: 'Demon Slayer', role: 'mentor', gender: 'male', hairColor: 'jaune / blond', tags: ['pilier', 'flamme'], mainPower: 'Souffle de la Flamme', imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80', isAlive: false, usesSword: true, usesFire: true, usesElectricity: false, canFly: false, eatsHugeAmount: true, studio: 'ufotable', releaseYear: 2019 },
  { id: 'son-goku', name: 'Son Goku', romajiName: 'Goku', anime: 'Dragon Ball Z', role: 'protagonist', gender: 'male', hairColor: 'noir', tags: ['saiyan', 'kamehameha'], mainPower: 'Kamehameha & Ultra Instinct', imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: false, usesElectricity: true, canFly: true, eatsHugeAmount: true, studio: 'Toei Animation', releaseYear: 1989 },
  { id: 'vegeta', name: 'Vegeta', romajiName: 'Bejita', anime: 'Dragon Ball Z', role: 'rival', gender: 'male', hairColor: 'noir', tags: ['saiyan', 'final flash'], mainPower: 'Final Flash & Ultra Ego', imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: false, usesElectricity: true, canFly: true, eatsHugeAmount: true, studio: 'Toei Animation', releaseYear: 1989 },
  { id: 'killua-zoldyck', name: 'Killua Zoldyck', romajiName: 'Kirua', anime: 'Hunter x Hunter', role: 'secondary', gender: 'male', hairColor: 'blanc / gris', tags: ['assassin', 'foudre'], mainPower: 'Nen Électricité (Godspeed)', imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: false, usesElectricity: true, canFly: false, eatsHugeAmount: false, studio: 'Madhouse', releaseYear: 2011 },
  { id: 'gon-freecss', name: 'Gon Freecss', romajiName: 'Gon', anime: 'Hunter x Hunter', role: 'protagonist', gender: 'male', hairColor: 'noir / vert', tags: ['hunter', 'jajanken'], mainPower: 'Renforcement & Jajanken', imageUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: false, usesElectricity: false, canFly: false, eatsHugeAmount: false, studio: 'Madhouse', releaseYear: 2011 },
  { id: 'hisoka-morow', name: 'Hisoka Morow', romajiName: 'Hisoka', anime: 'Hunter x Hunter', role: 'antagonist', gender: 'male', hairColor: 'rose / rouge', tags: ['bungee gum'], mainPower: 'Bungee Gum', imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: false, usesElectricity: false, canFly: false, eatsHugeAmount: false, studio: 'Madhouse', releaseYear: 2011 },
  { id: 'light-yagami', name: 'Light Yagami', romajiName: 'Kira', anime: 'Death Note', role: 'protagonist', gender: 'male', hairColor: 'brun / marron', tags: ['kira'], mainPower: 'Death Note', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80', isAlive: false, usesSword: false, usesFire: false, usesElectricity: false, canFly: false, eatsHugeAmount: false, studio: 'Madhouse', releaseYear: 2006 },
  { id: 'l-lawliet', name: 'L Lawliet', romajiName: 'L', anime: 'Death Note', role: 'antagonist', gender: 'male', hairColor: 'noir', tags: ['detective'], mainPower: 'Déduction analytique', imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&auto=format&fit=crop&q=80', isAlive: false, usesSword: false, usesFire: false, usesElectricity: false, canFly: false, eatsHugeAmount: true, studio: 'Madhouse', releaseYear: 2006 },
  { id: 'ichigo-kurosaki', name: 'Ichigo Kurosaki', romajiName: 'Kurosaki Ichigo', anime: 'Bleach', role: 'protagonist', gender: 'male', hairColor: 'orange', tags: ['shinigami', 'bankai'], mainPower: 'Zangetsu & Getsuga Tensho', imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: true, usesFire: false, usesElectricity: false, canFly: true, eatsHugeAmount: false, studio: 'Pierrot', releaseYear: 2004 },
  { id: 'edward-elric', name: 'Edward Elric', romajiName: 'Ed', anime: 'Fullmetal Alchemist', role: 'protagonist', gender: 'male', hairColor: 'jaune / blond', tags: ['alchimiste'], mainPower: 'Alchimie sans cercle', imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: true, usesFire: false, usesElectricity: true, canFly: false, eatsHugeAmount: false, studio: 'Bones', releaseYear: 2009 },
  { id: 'izuku-midoriya', name: 'Izuku Midoriya', romajiName: 'Deku', anime: 'My Hero Academia', role: 'protagonist', gender: 'male', hairColor: 'vert', tags: ['one for all'], mainPower: 'One For All', imageUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: false, usesElectricity: true, canFly: true, eatsHugeAmount: false, studio: 'Bones', releaseYear: 2016 },
  { id: 'katsuki-bakugo', name: 'Katsuki Bakugo', romajiName: 'Kacchan', anime: 'My Hero Academia', role: 'rival', gender: 'male', hairColor: 'jaune / blond', tags: ['explosion'], mainPower: 'Explosion', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: true, usesElectricity: false, canFly: true, eatsHugeAmount: false, studio: 'Bones', releaseYear: 2016 },
  { id: 'sung-jin-woo', name: 'Sung Jin-woo', romajiName: 'Jinwoo', anime: 'Solo Leveling', role: 'protagonist', gender: 'male', hairColor: 'noir', tags: ['monarque des ombres'], mainPower: 'Nécromancie des Ombres', imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: true, usesFire: false, usesElectricity: false, canFly: true, eatsHugeAmount: false, studio: 'A-1 Pictures', releaseYear: 2024 },
  { id: 'denji', name: 'Denji', romajiName: 'Chainsaw Man', anime: 'Chainsaw Man', role: 'protagonist', gender: 'male', hairColor: 'jaune / blond', tags: ['tronconneuse'], mainPower: 'Diable Tronçonneuse', imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: false, usesElectricity: false, canFly: false, eatsHugeAmount: true, studio: 'MAPPA', releaseYear: 2022 },
  { id: 'saitama', name: 'Saitama', romajiName: 'Caped Baldy', anime: 'One Punch Man', role: 'protagonist', gender: 'male', hairColor: 'chauve', tags: ['one punch'], mainPower: 'Coup de poing unique', imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=400&auto=format&fit=crop&q=80', isAlive: true, usesSword: false, usesFire: false, usesElectricity: false, canFly: false, eatsHugeAmount: false, studio: 'Madhouse', releaseYear: 2015 },
];

export const SERVER_CRITERIA: ServerCriterion[] = [
  { id: 'univ-naruto', label: 'Vient de Naruto', category: 'universe', difficulty: 1, icon: 'auto_stories', emoji: '🍥', validator: c => c.anime === 'Naruto' },
  { id: 'univ-one-piece', label: 'Vient de One Piece', category: 'universe', difficulty: 1, icon: 'sailing', emoji: '🏴‍☠️', validator: c => c.anime === 'One Piece' },
  { id: 'univ-jjk', label: 'Vient de Jujutsu Kaisen', category: 'universe', difficulty: 2, icon: 'cyclone', emoji: '🌀', validator: c => c.anime === 'Jujutsu Kaisen' },
  { id: 'univ-aot', label: "Vient de L'Attaque des Titans", category: 'universe', difficulty: 2, icon: 'shield', emoji: '🛡️', validator: c => c.anime === "L'Attaque des Titans" },
  { id: 'univ-demon-slayer', label: 'Vient de Demon Slayer', category: 'universe', difficulty: 2, icon: 'local_fire_department', emoji: '🔥', validator: c => c.anime === 'Demon Slayer' },
  { id: 'univ-dragon-ball', label: 'Vient de Dragon Ball', category: 'universe', difficulty: 1, icon: 'stars', emoji: '🐉', validator: c => c.anime.includes('Dragon Ball') },
  { id: 'univ-hxh', label: 'Vient de Hunter x Hunter', category: 'universe', difficulty: 2, icon: 'bolt', emoji: '⚡', validator: c => c.anime === 'Hunter x Hunter' },
  { id: 'univ-mappa', label: 'Produit par le studio MAPPA', category: 'universe', difficulty: 3, icon: 'movie', emoji: '🎬', validator: c => c.studio === 'MAPPA' },
  { id: 'univ-after-2018', label: 'Anime diffusé après 2018', category: 'universe', difficulty: 3, icon: 'calendar_today', emoji: '📅', validator: c => (c.releaseYear || 2000) >= 2019 },
  { id: 'phys-white-hair', label: 'A des cheveux blancs ou argentés', category: 'physical', difficulty: 2, icon: 'face', emoji: '❄️', validator: c => c.hairColor.toLowerCase().includes('blanc') || c.hairColor.toLowerCase().includes('gris') },
  { id: 'phys-black-hair', label: 'A des cheveux noirs', category: 'physical', difficulty: 1, icon: 'face_6', emoji: '🖤', validator: c => c.hairColor.toLowerCase().includes('noir') },
  { id: 'phys-blond-hair', label: 'A des cheveux blonds ou jaunes', category: 'physical', difficulty: 1, icon: 'face_3', emoji: '✨', validator: c => c.hairColor.toLowerCase().includes('blond') || c.hairColor.toLowerCase().includes('jaune') },
  { id: 'phys-female', label: 'Est un personnage féminin', category: 'physical', difficulty: 2, icon: 'female', emoji: '👩', validator: c => c.gender === 'female' },
  { id: 'phys-wears-sword', label: 'Porte ou manie une épée / un sabre', category: 'physical', difficulty: 2, icon: 'colorize', emoji: '⚔️', validator: c => c.usesSword === true },
  { id: 'pow-fire', label: 'Maîtrise le feu ou les flammes', category: 'power', difficulty: 2, icon: 'whatshot', emoji: '🔥', validator: c => c.usesFire === true },
  { id: 'pow-electricity', label: "Maîtrise l'électricité ou la foudre", category: 'power', difficulty: 2, icon: 'bolt', emoji: '⚡', validator: c => c.usesElectricity === true },
  { id: 'pow-fly', label: 'Peut voler ou léviter librement', category: 'power', difficulty: 3, icon: 'flight', emoji: '🕊️', validator: c => c.canFly === true },
  { id: 'pow-not-sword', label: 'Ne manie AUCUNE épée ni sabre', category: 'power', difficulty: 2, icon: 'block', emoji: '🚫', validator: c => c.usesSword === false },
  { id: 'role-protagonist', label: 'Est le protagoniste principal', category: 'role', difficulty: 1, icon: 'stars', emoji: '⭐', validator: c => c.role === 'protagonist' },
  { id: 'role-rival-antagonist', label: 'Est un rival ou un antagoniste', category: 'role', difficulty: 2, icon: 'swords', emoji: '😈', validator: c => c.role === 'antagonist' || c.role === 'rival' },
  { id: 'role-mentor', label: 'Est un maître, professeur ou mentor', category: 'role', difficulty: 2, icon: 'school', emoji: '🎓', validator: c => c.role === 'mentor' },
  { id: 'role-is-dead', label: "Est mort dans l'histoire canon", category: 'role', difficulty: 3, icon: 'sentiment_very_dissatisfied', emoji: '💀', validator: c => c.isAlive === false },
  { id: 'role-not-akatsuki', label: "N'est PAS membre de l'Akatsuki", category: 'role', difficulty: 2, icon: 'do_not_disturb_on', emoji: '☁️', validator: c => !c.tags.includes('akatsuki') },
  { id: 'chaos-huge-eater', label: "Mange d'immenses quantités de nourriture", category: 'chaos', difficulty: 3, icon: 'restaurant', emoji: '🍜', validator: c => c.eatsHugeAmount === true },
  { id: 'chaos-alive-and-kicking', label: 'Est toujours vivant dans son univers', category: 'chaos', difficulty: 1, icon: 'favorite', emoji: '❤️', validator: c => c.isAlive === true },
];

export function pickServerTriad(): ServerCriterion[] {
  for (let attempt = 0; attempt < 60; attempt++) {
    const shuffled = [...SERVER_CRITERIA].sort(() => 0.5 - Math.random());
    const picked: ServerCriterion[] = [];
    const usedCats = new Set<string>();
    for (const c of shuffled) {
      if (!usedCats.has(c.category)) {
        picked.push(c);
        usedCats.add(c.category);
        if (picked.length === 3) break;
      }
    }
    if (picked.length === 3 && SERVER_CHARACTERS.some(ch => picked.every(cr => cr.validator(ch)))) {
      return picked;
    }
  }
  return [
    SERVER_CRITERIA.find(c => c.id === 'univ-naruto')!,
    SERVER_CRITERIA.find(c => c.id === 'phys-wears-sword')!,
    SERVER_CRITERIA.find(c => c.id === 'pow-electricity')!,
  ];
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        a[i - 1].toLowerCase() === b[j - 1].toLowerCase()
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

export function findMatchingCharacter(input: string): ServerCharacter | null {
  const clean = normalize(input);
  if (clean.length < 2) return null;

  for (const ch of SERVER_CHARACTERS) {
    const cn = normalize(ch.name);
    const cr = ch.romajiName ? normalize(ch.romajiName) : '';
    if (cn === clean || cr === clean) return ch;
    if (cn.includes(clean) || (cr && cr.includes(clean))) return ch;
    for (const part of cn.split(' ')) {
      if (part.length >= 3 && part === clean) return ch;
    }
    const maxErr = clean.length <= 5 ? 1 : clean.length <= 9 ? 2 : 3;
    if (levenshtein(clean, cn) <= maxErr) return ch;
    if (cr && levenshtein(clean, cr) <= maxErr) return ch;
  }
  return null;
}

export function serializeCriteria(criteria: ServerCriterion[]) {
  return criteria.map(c => ({
    id: c.id,
    label: c.label,
    category: c.category,
    difficulty: c.difficulty,
    icon: c.icon,
    emoji: c.emoji,
  }));
}
