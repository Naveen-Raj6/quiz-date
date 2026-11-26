export type QuestionType =
  | 'connect'   // Dual-image visual synthesis
  | 'clue'      // Zoomed photographic location clue
  | 'mcq'       // Tricky riddle / pop-culture logic
  | 'fill'      // Encrypted pass-phrase input
  | 'scramble'  // Interactive tile unscramble
  | 'order'     // Drag/tap word sequence decoder
  | 'match'     // Visual-to-vibe pairing board

export interface Q {
  type: QuestionType
  categoryLabel: string
  prompt: string
  hint?: string
  t: number
  images?: { url: string; label: string; fallbackGradient: string }[]
  options?: string[]
  answer?: string
  answers?: string[]
  pairs?: { img: string; label: string; fallbackGradient: string }[]
}

export interface Place {
  id: string
  name: string
  loc: string
  desc: string
  img: string
  fallbackGradient: string
  tag: string
  vibeScore: string
}

export interface MovieMeme {
  id: string
  movie: string
  character: string
  dialogue: string
  subtext: string
  sticker: string
  accent: string
  img: string
}

export const MOVIE_MEMES: MovieMeme[] = [
  {
    id: 'herapheri',
    movie: 'PHIR HERA PHERI',
    character: 'Babu Rao Style',
    dialogue: '“Utha le re baba! Mereko nahi, is galat answer dene wale ko utha le!”',
    subtext: 'Bro, what are you even thinking?! 😂',
    sticker: '💀👓',
    accent: '#f59e0b',
    img: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'kgf',
    movie: 'K.G.F CHAPTER 2',
    character: 'Rocky Bhai Mode',
    dialogue: '“Violence, violence, violence… I don’t like it. I avoid. But your wrong answer likes violence!”',
    subtext: 'I expected better from you!',
    sticker: '🔥🕶️',
    accent: '#ef4444',
    img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'welcome',
    movie: 'WELCOME',
    character: 'Majnu Bhai Art',
    dialogue: '“Control Uday, control… Yeh kya logic laga diya tumne?!”',
    subtext: 'Are you guessing randomly?',
    sticker: '🎨🐴',
    accent: '#ec4899',
    img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'munnabhai',
    movie: 'MUNNA BHAI M.B.B.S.',
    character: 'Circuit Alert',
    dialogue: '“Bhai, tension nahi lene ka… par itna galat bhi nahi karne ka!”',
    subtext: 'There goes the plan! 😭',
    sticker: '🤕⚡',
    accent: '#22d3ee',
    img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'mirzapur',
    movie: 'MIRZAPUR',
    character: 'Kaleen Bhaiya Stare',
    dialogue: '“Agli baar sahi answer nahi aaya… toh timer bhi nahi bachega.”',
    subtext: 'Lock in and focus!',
    sticker: '🎯🪑',
    accent: '#a855f7',
    img: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
  },
]

export const PRANK_MEME: MovieMeme = {
  id: 'prank-herapheri',
  movie: 'PLOT TWIST · SCAM 1992 VIBES',
  character: 'Mastermind Reveal',
  dialogue: '“Risk hai toh ishq hai… aur woh dono options sirf ek PRANK the!”',
  subtext: 'Waterfalls & Sarakki Lake were pure decoys! Crack the final cipher to unlock Stop 3.',
  sticker: '🎭🚨',
  accent: '#e879f9',
  img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
}

export const ROUND_TITLES = [
  'Chapter 01 · Wild Territory',
  'Chapter 02 · Petals & Premiere',
  'Chapter 03 · The Mirage Protocol',
  'Chapter 04 · Royal Feast Dossier',
  'Chapter 05 · Twilight Cravings',
]

export const CHEERS = [
  'Great choice! One step closer to your surprise! 🎉',
  '“Mogambo khush hua!” — Route locked into the vault. ✨',
  'Elite taste! Your itinerary just leveled up. 🔥',
  '10/10 decision! Even Silk Board traffic approves. 😎',
]

export const ROUNDS: Q[][] = [
  // ROUND 1: Main Attraction
  [
    {
      type: 'connect',
      categoryLabel: 'Visual Synthesis · 01',
      prompt: 'Combine both visual clues to decode the theme of Stop 1:',
      hint: 'Apex predator + caged transport.',
      t: 65,
      images: [
        {
          url: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=700&q=80',
          label: 'Clue Alpha',
          fallbackGradient: 'linear-gradient(135deg,#78350f,#b45309)',
        },
        {
          url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80',
          label: 'Clue Beta',
          fallbackGradient: 'linear-gradient(135deg,#1e3a8a,#0f766e)',
        },
      ],
      options: [
        'Jungle Bus Safari',
        'BMTC Volvo Night Patrol',
        'Cubbon Park Skate Race',
        'Lalbagh Pedal Boat',
      ],
      answer: 'Jungle Bus Safari',
    },
    {
      type: 'clue',
      categoryLabel: 'Geo-Recon · 02',
      prompt: 'You sit behind steel mesh while Bengal tigers walk 10 feet away. Which Bengaluru stretch is this?',
      t: 55,
      images: [
        {
          url: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80',
          label: 'Satellite Intercept',
          fallbackGradient: 'linear-gradient(135deg,#14532d,#854d0e)',
        },
      ],
      options: [
        'Bannerghatta Road',
        'Church Street',
        'Brigade Road',
        'Airport Flyover',
      ],
      answer: 'Bannerghatta Road',
    },
    {
      type: 'mcq',
      categoryLabel: 'Tactical Riddle · 03',
      prompt: 'Why does a Non-AC Safari Bus beat an AC coach inside a wildlife reserve?',
      t: 50,
      options: [
        'Open mesh windows let you hear real roars & snap glare-free photos',
        'Lions refuse to pose for air-conditioned tourists',
        'AC buses automatically turn into submarines',
        'Because Bengaluru weather is already a natural AC',
      ],
      answer: 'Open mesh windows let you hear real roars & snap glare-free photos',
    },
  ],

  // ROUND 2: Activity / Entertainment
  [
    {
      type: 'scramble',
      categoryLabel: 'Cipher Unscramble · 01',
      prompt: 'Unscramble the word representing Bengaluru’s botanical spectacle:',
      hint: 'Petals, color, and glasshouse blooms.',
      t: 65,
      answer: 'BLOSSOM',
    },
    {
      type: 'fill',
      categoryLabel: 'Cinema Vault · 02',
      prompt: 'Complete the movie title: "Aakasamlo Oka ____" (A Star in the Sky)',
      hint: 'Four-letter word meaning star.',
      t: 50,
      answers: ['tara', 'taara'],
    },
    {
      type: 'match',
      categoryLabel: 'Neural Pairing · 03',
      prompt: 'Link each photographic clue on the left to its exact outing vibe on the right:',
      t: 75,
      pairs: [
        {
          img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=500&q=80',
          label: 'Cuddle Therapy',
          fallbackGradient: 'linear-gradient(135deg,#701a75,#be185d)',
        },
        {
          img: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=500&q=80',
          label: 'Garden Stroll',
          fallbackGradient: 'linear-gradient(135deg,#15803d,#ca8a04)',
        },
        {
          img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=500&q=80',
          label: 'Premiere Night',
          fallbackGradient: 'linear-gradient(135deg,#312e81,#6d28d9)',
        },
      ],
    },
  ],

  // ROUND 3: Surprise Destination & Prank
  [
    {
      type: 'order',
      categoryLabel: 'Sequence Override · 01',
      prompt: 'Arrange the intercepted tokens in exact order to expose the real Stop 3:',
      t: 70,
      answer: 'STILL WATERS GLOW BRIGHTEST AFTER SUNSET',
    },
    {
      type: 'mcq',
      categoryLabel: 'Final Mirage Check · 02',
      prompt: 'I have ripples without an ocean, reflections without a mirror, and city lights dancing on my surface at night. What am I?',
      t: 55,
      options: [
        'A serene Bengaluru lake at night',
        'A puddle near Silk Board junction',
        'A glossy smartphone screen',
        'An overflowing filter coffee tumbler',
      ],
      answer: 'A serene Bengaluru lake at night',
    },
  ],

  // ROUND 4: Lunch Selection
  [
    {
      type: 'connect',
      categoryLabel: 'Culinary Synthesis · 01',
      prompt: 'Saffron grains + slow-cooked masala + sealed handi = which Bengaluru obsession?',
      t: 55,
      images: [
        {
          url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
          label: 'Aroma Signal',
          fallbackGradient: 'linear-gradient(135deg,#9a3412,#d97706)',
        },
        {
          url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80',
          label: 'Smoke Signal',
          fallbackGradient: 'linear-gradient(135deg,#7f1d1d,#b45309)',
        },
      ],
      options: [
        'Royal Dum Biriyani Feast',
        'Steamed Kale Smoothie',
        'Plain Ice Cubes',
        'Boiled Cardboard',
      ],
      answer: 'Royal Dum Biriyani Feast',
    },
    {
      type: 'mcq',
      categoryLabel: 'Post-Lunch Physics · 02',
      prompt: 'Scientific fact: What happens 45 minutes after finishing a heavy Bengaluru biriyani?',
      t: 45,
      options: [
        'Immediate horizontal gravity & philosophical silence',
        'You unlock supersonic flight over Outer Ring Road',
        'Your laptop compiles code 10x faster',
        'You immediately order a second full bucket',
      ],
      answer: 'Immediate horizontal gravity & philosophical silence',
    },
  ],

  // ROUND 5: Snacks Selection
  [
    {
      type: 'fill',
      categoryLabel: 'Street Legend · 01',
      prompt: 'Fill in the blank: Golden, crunchy, triangular evening snack stuffed with spiced potatoes = ______',
      t: 50,
      answers: ['samosa', 'samosas'],
    },
    {
      type: 'scramble',
      categoryLabel: 'Final Vault Lock · 02',
      prompt: 'Unscramble the ultimate 5 PM bakery indulgence:',
      t: 60,
      answer: 'PASTRY',
    },
  ],
]

export const PLACES: Record<number, Place[]> = {
  0: [
    {
      id: 'bannerghatta',
      name: 'Bannerghatta Biological Park – Zoo + Non-AC Bus Safari',
      loc: 'Bannerghatta Road, Bengaluru',
      desc: 'Open-mesh bus safari through lion & tiger territories followed by a walk through the sprawling zoo.',
      img: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#14532d,#854d0e)',
      tag: 'Wild Safari',
      vibeScore: '98% Adrenaline',
    },
    {
      id: 'prani',
      name: 'Prani – The Pet Sanctuary',
      loc: 'Kanakapura Road, Bengaluru',
      desc: 'Hands-on animal sanctuary where you can pet, feed, and hang out with rescued horses, llamas & exotic birds.',
      img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#701a75,#be185d)',
      tag: 'Pet Sanctuary',
      vibeScore: '99% Wholesome',
    },
  ],
  1: [
    {
      id: 'cubbon',
      name: 'Cubbon Park Flower Show',
      loc: 'Kasturba Road, Central Bengaluru',
      desc: 'Vibrant floral sculptures, shaded bamboo avenues, and golden-hour strolls in the heart of the city.',
      img: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#15803d,#ca8a04)',
      tag: 'Botanical Vibes',
      vibeScore: '96% Aesthetic',
    },
    {
      id: 'aakasamlo',
      name: 'Aakasamlo Oka Tara – Movie',
      loc: 'PVR / INOX Multiplex, Bengaluru',
      desc: 'Plush recliners, caramel popcorn, and a big-screen theatrical escape.',
      img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#312e81,#6d28d9)',
      tag: 'Cinema Escape',
      vibeScore: '97% Chill',
    },
  ],
  3: [
    {
      id: 'zamzam',
      name: 'Zam Zam Biriyani BC',
      loc: 'Frazer Town / Mosque Road, Bengaluru',
      desc: 'Aromatic, spice-laden bucket biriyani famous for tender meat and rich masala.',
      img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#9a3412,#d97706)',
      tag: 'Biriyani Legend',
      vibeScore: '99% Feast',
    },
    {
      id: 'albek',
      name: 'Al-Bek',
      loc: 'Malleshwaram / Rajajinagar, Bengaluru',
      desc: 'Iconic Bengaluru institution known for smoky charcoal shawarma, tandoori platters & Mughlai gravies.',
      img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#7f1d1d,#b45309)',
      tag: 'Grill & Mughlai',
      vibeScore: '96% Smoky',
    },
    {
      id: 'calburrito',
      name: 'California Burrito',
      loc: 'Indiranagar / Church Street, Bengaluru',
      desc: 'Loaded Mexican rice bowls, peri-peri burritos, fresh guacamole & crispy nachos.',
      img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#15803d,#ca8a04)',
      tag: 'Fresh & Zesty',
      vibeScore: '95% Zesty',
    },
    {
      id: 'firdos',
      name: "Firdo's BC",
      loc: 'Bengaluru',
      desc: 'Flavor-packed biriyani combo served piping hot with brinjal gravy and cool raita.',
      img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#7c2d12,#b45309)',
      tag: 'Biriyani Feast',
      vibeScore: '97% Savory',
    },
    {
      id: 'ramen',
      name: 'Budget-Friendly Ramen / Korean Noodles Spot',
      loc: 'Koramangala / Indiranagar, Bengaluru',
      desc: 'Steaming bowls of spicy gochujang broth, springy noodles, soft egg & crispy kimchi.',
      img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#881337,#be123c)',
      tag: 'Slurp & Chill',
      vibeScore: '96% Cozy',
    },
    {
      id: 'madurai',
      name: 'Madurai Mess / Hotel',
      loc: 'Gandhi Bazaar / Indiranagar, Bengaluru',
      desc: 'Authentic Tamil-style banana-leaf meals, fiery pepper chicken, flaky parotta & home gravies.',
      img: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#14532d,#854d0e)',
      tag: 'South Indian Classic',
      vibeScore: '98% Soulful',
    },
  ],
  4: [
    {
      id: 'cakefactory',
      name: 'The Cake Factory',
      loc: 'Bengaluru',
      desc: 'Decadent Belgian chocolate truffle slices, warm brownies & fresh cream pastries.',
      img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#4a044e,#831843)',
      tag: 'Sweet Indulgence',
      vibeScore: '98% Sugar Rush',
    },
    {
      id: 'thoms',
      name: "Thom's Bakery",
      loc: 'Wheeler Road, Frazer Town, Bengaluru',
      desc: 'Heritage Bengaluru bakery famous for hot mutton puffs, plum cakes & freshly baked buns.',
      img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#78350f,#b45309)',
      tag: 'Heritage Bakery',
      vibeScore: '97% Nostalgia',
    },
    {
      id: 'dirtydogs',
      name: 'Dirty Dogs',
      loc: 'Koramangala / Indiranagar, Bengaluru',
      desc: 'Loaded gourmet hot dogs piled high with caramelized onions, jalapeños & melted cheese.',
      img: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#7c2d12,#dc2626)',
      tag: 'Street Gourmet',
      vibeScore: '96% Loaded',
    },
    {
      id: 'shivajinagar',
      name: 'Shivajinagar Samosa',
      loc: 'Russell Market / Shivajinagar, Bengaluru',
      desc: 'Golden, ultra-crispy samosas straight out of the kadhai with fresh mint chutney.',
      img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
      fallbackGradient: 'linear-gradient(135deg,#9a3412,#15803d)',
      tag: 'Crispy Legend',
      vibeScore: '99% Crunch',
    },
  ],
}

export const DECOYS: Place[] = [
  {
    id: 'waterfalls',
    name: 'Waterfalls in Bangalore (Natural & Artificial Cascades)',
    loc: 'Chunchi Falls / Hebbal Cascade',
    desc: 'Misty rock cascades and landscaped artificial waterfall backdrops for dramatic snapshots.',
    img: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'linear-gradient(135deg,#0369a1,#1e3a8a)',
    tag: 'Option A',
    vibeScore: 'Classified',
  },
  {
    id: 'sarakki',
    name: 'Sarakki Lake',
    loc: 'JP Nagar, South Bengaluru',
    desc: 'Quiet neighborhood lakeside trail surrounded by greenery and evening birds.',
    img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'linear-gradient(135deg,#065f46,#1e40af)',
    tag: 'Option B',
    vibeScore: 'Classified',
  },
]

export const SANKEY: Place = {
  id: 'sankey',
  name: 'Sankey Tank – Night View',
  loc: 'Malleshwaram / Sadashivanagar, Bengaluru',
  desc: 'Shimmering city lights reflecting across calm waters, cool evening breeze, and scenic night boardwalk views.',
  img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
  fallbackGradient: 'linear-gradient(135deg,#090d26,#311042)',
  tag: 'True Stop 03',
  vibeScore: '100% Magic',
}