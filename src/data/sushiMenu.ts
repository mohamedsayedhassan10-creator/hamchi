export type MenuCategory = 'All' | 'Nigiri' | 'Sashimi' | 'Signature Rolls' | 'Omakase Boxes';

export interface SushiDish {
  id: string;
  name: string;
  japaneseName: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  pieces: string;
  origin: string;
  agingOrPrep: string;
  ricePairing: string;
  description: string;
  tastingNotes: string;
  allergens: string[];
  image?: string;
  featured: boolean;
  availability: 'Seasonal Catch' | 'Daily Preparation' | 'Limited Evening Run';
}

export interface CraftStage {
  index: string;
  title: string;
  subtitle: string;
  detail: string;
  temperatureOrTime: string;
}

export interface EditorialQuote {
  quote: string;
  author: string;
  role: string;
  publication: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_omakase_platter_1796565898638.jpg';
export const CRAFT_IMAGE = '/src/assets/images/craft_itamae_sushi_1796565900884.jpg';

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Nigiri',
  'Sashimi',
  'Signature Rolls',
  'Omakase Boxes',
];

export const SUSHI_DISHES: SushiDish[] = [
  {
    id: 'hon-maguro-otoro',
    name: 'Hon-Maguro Otoro Nigiri',
    japaneseName: '本鮪大トロ握り',
    category: 'Nigiri',
    price: 28,
    pieces: '2 Pieces',
    origin: 'Oma Strait, Aomori',
    agingOrPrep: '10-Day Cedar Aged',
    ricePairing: 'Aged Akazu Shari',
    description:
      'Wild winter bluefin belly scored with fine kakushi-bocho cuts, brushed with house nikiri soy and freshly grated Shizuoka mountain wasabi.',
    tastingNotes: 'Silky marbling, warm umami melt, crisp fermented red-vinegar finish.',
    allergens: ['Fish', 'Soy', 'Wheat'],
    image: '/src/assets/images/dish_otoro_nigiri_1796565898449.jpg',
    featured: true,
    availability: 'Limited Evening Run',
  },
  {
    id: 'ora-king-salmon-sashimi',
    name: 'Ora King Salmon Belly Sashimi',
    japaneseName: 'キングサーモン腹身刺身',
    category: 'Sashimi',
    price: 26,
    pieces: '5 Slices',
    origin: 'Marlborough Sounds, NZ',
    agingOrPrep: 'Kombu Cured 24h',
    ricePairing: 'Served over Crushed Ice & Shiso',
    description:
      'Thick-cut marbled salmon belly rested in Rishiri kelp to concentrate flavor, plated alongside hand-shaved white daikon ribbons and fresh wasabi root.',
    tastingNotes: 'Clean oceanic sweetness, velvety texture, aromatic green shiso lift.',
    allergens: ['Fish', 'Soy'],
    image: '/src/assets/images/dish_salmon_sashimi_1796565898605.jpg',
    featured: true,
    availability: 'Daily Preparation',
  },
  {
    id: 'seared-unagi-uramaki',
    name: 'Seared Unagi & Avocado Uramaki',
    japaneseName: '炙り鰻とアボカド巻',
    category: 'Signature Rolls',
    price: 24,
    pieces: '8 Pieces',
    origin: 'Shizuoka Freshwater Eel',
    agingOrPrep: 'Binchotan Flame-Seared',
    ricePairing: 'Koshihikari Rice & Toasted Sesame',
    description:
      'Crisp tiger prawn tempura and cucumber inside toasted Ariake nori, crowned with flame-seared unagi, fanned avocado, and simmered bone-stock tare.',
    tastingNotes: 'Smoky caramelized glaze, crisp tempura snap, creamy avocado balance.',
    allergens: ['Fish', 'Shellfish', 'Soy', 'Wheat', 'Sesame'],
    image: '/src/assets/images/dish_unagi_roll_1796565899591.jpg',
    featured: true,
    availability: 'Daily Preparation',
  },
  {
    id: 'kuroshio-grand-bento',
    name: 'Kuroshio Grand Cedar Bento',
    japaneseName: '黒潮特製二段折詰',
    category: 'Omakase Boxes',
    price: 68,
    pieces: '12 Pieces & Chirashi',
    origin: 'Toyosu & Hokkaido Direct',
    agingOrPrep: 'Chef Curated Nightly',
    ricePairing: 'Dual-Seasoned Akazu & White Shari',
    description:
      'Dual-tier lacquered cedarwood tasting box pairing Hokkaido Bafun uni, jewel ikura, sweet botan ebi, seared otoro, castella tamago, and five seasonal nigiri.',
    tastingNotes: 'Complete Edomae progression from delicate white fish to rich sea urchin.',
    allergens: ['Fish', 'Shellfish', 'Egg', 'Soy', 'Wheat'],
    image: '/src/assets/images/dish_omakase_box_1796565900478.jpg',
    featured: true,
    availability: 'Limited Evening Run',
  },
  {
    id: 'hokkaido-bafun-uni',
    name: 'Hokkaido Bafun Uni Gunkan',
    japaneseName: '北海道馬糞雲丹軍艦',
    category: 'Nigiri',
    price: 26,
    pieces: '2 Pieces',
    origin: 'Rishiri Island, Hokkaido',
    agingOrPrep: 'Cold Saltwater Packed',
    ricePairing: 'Warm Akazu Shari & Crisp Ariake Nori',
    description:
      'Cold-water red sea urchin roe resting in hand-torched seaweed with a pinch of Noto Peninsula sea salt.',
    tastingNotes: 'Custard-like richness, clean brine, lingering sweet finish.',
    allergens: ['Shellfish', 'Soy'],
    featured: false,
    availability: 'Seasonal Catch',
  },
  {
    id: 'shima-aji-yuzu',
    name: 'Shima Aji & Yuzu Kosho',
    japaneseName: '縞鯵柚子胡椒握り',
    category: 'Nigiri',
    price: 18,
    pieces: '2 Pieces',
    origin: 'Ehime Prefecture',
    agingOrPrep: '48-Hour Dry Aged',
    ricePairing: 'Light Komezu Shari',
    description:
      'Line-caught striped jack trimmed to reveal crisp silver skin, finished with house-fermented green yuzu citrus chili paste.',
    tastingNotes: 'Firm crisp bite, bright citrus heat, balanced mineral depth.',
    allergens: ['Fish', 'Soy', 'Wheat'],
    featured: false,
    availability: 'Daily Preparation',
  },
  {
    id: 'botan-ebi-kanimiso',
    name: 'Botan Ebi & Roasted Kanimiso',
    japaneseName: '牡丹海老蟹味噌添え',
    category: 'Nigiri',
    price: 22,
    pieces: '2 Pieces',
    origin: 'British Columbia Cold Water',
    agingOrPrep: 'Raw Sweet Prawn & Torched Misoyaki',
    ricePairing: 'Warm Akazu Shari',
    description:
      'Sweet spotted prawn lightly pressed onto warm red-vinegar rice and topped with gently torched snow crab butter.',
    tastingNotes: 'Silky sweet shellfish flesh contrasted with savory roasted crab richness.',
    allergens: ['Shellfish', 'Soy'],
    featured: false,
    availability: 'Seasonal Catch',
  },
  {
    id: 'bluefin-akami-chutoro',
    name: 'Wild Bluefin Akami & Chutoro Duo',
    japaneseName: '本鮪赤身・中トロ刺身',
    category: 'Sashimi',
    price: 36,
    pieces: '6 Slices',
    origin: 'Oma Strait, Aomori',
    agingOrPrep: '7-Day Aged & Zuke Marinated',
    ricePairing: 'Accompanied by House Tamari',
    description:
      'Three cuts of soy-marinated lean ruby akami alongside three thick slices of medium-fatty chutoro cut to order on hinoki wood.',
    tastingNotes: 'Deep iron-rich akami depth beside supple medium-marbled chutoro.',
    allergens: ['Fish', 'Soy', 'Wheat'],
    featured: false,
    availability: 'Daily Preparation',
  },
  {
    id: 'hokkaido-hotate-sudachi',
    name: 'Hokkaido Hotate & Sudachi',
    japaneseName: '北海道帆立すだち塩',
    category: 'Sashimi',
    price: 24,
    pieces: '5 Slices',
    origin: 'Saroma Lagoon, Hokkaido',
    agingOrPrep: 'Live Shucked to Order',
    ricePairing: 'Flaked Maldon Salt & Pressed Sudachi',
    description:
      'Sweet diver scallop sliced horizontally into translucent medallions, dressed only with Tokushima sudachi lime juice and sea salt.',
    tastingNotes: 'Delicate snap, pure natural sweetness, aromatic green lime zest.',
    allergens: ['Shellfish'],
    featured: false,
    availability: 'Seasonal Catch',
  },
  {
    id: 'negitoro-takuan-hosomaki',
    name: 'Negitoro & Kyoto Takuan Roll',
    japaneseName: 'とろたく細巻',
    category: 'Signature Rolls',
    price: 19,
    pieces: '6 Pieces',
    origin: 'Oma Bluefin & Kyoto Daikon',
    agingOrPrep: 'Hand-Chopped to Order',
    ricePairing: 'First-Harvest Ariake Nori',
    description:
      'Finely hand-minced fatty tuna belly folded with scallion whites and crisp smoked pickled daikon radish in tight traditional hosomaki.',
    tastingNotes: 'Rich melt-in-mouth tuna paired with bright, crunchy pickled radish.',
    allergens: ['Fish', 'Soy'],
    featured: false,
    availability: 'Daily Preparation',
  },
  {
    id: 'snow-crab-truffle-roll',
    name: 'Zuwaigani Snow Crab & Truffle Roll',
    japaneseName: 'ずわい蟹トリュフ巻',
    category: 'Signature Rolls',
    price: 27,
    pieces: '8 Pieces',
    origin: 'Tottori Prefecture Crab',
    agingOrPrep: 'Dashi Poached & Hand-Pulled',
    ricePairing: 'Soy-Paper & Koshihikari Rice',
    description:
      'Delicately poached winter snow crab leg meat, crisp English cucumber, and a restrained shaving of black Périgord truffle.',
    tastingNotes: 'Sweet briny crab strand texture lifted by earthy truffle aroma.',
    allergens: ['Shellfish', 'Soy'],
    featured: false,
    availability: 'Seasonal Catch',
  },
  {
    id: 'itamae-14pc-assortment',
    name: 'Itamae 14-Piece Tasting Assortment',
    japaneseName: '板前お任せ十四貫',
    category: 'Omakase Boxes',
    price: 84,
    pieces: '14 Pieces',
    origin: 'Seasonal Toyosu & Pacific Catch',
    agingOrPrep: 'Individual Piece Glazing',
    ricePairing: 'Aged Red-Vinegar Akazu Shari',
    description:
      'Twelve chef-selected Edomae nigiri glazed individually before packing, paired with a hand-rolled negitoro temaki and house-pickled ginger.',
    tastingNotes: 'Full counter-grade omakase cadence structured for home or private dining.',
    allergens: ['Fish', 'Shellfish', 'Egg', 'Soy', 'Wheat'],
    featured: false,
    availability: 'Limited Evening Run',
  },
];

export const HERO_PILLARS = [
  {
    index: '01.',
    title: 'Air-Flown Daily',
    detail: 'Toyosu & Hokkaido auctions',
  },
  {
    index: '02.',
    title: 'Akazu Shari',
    detail: '3-year aged red sake-lees vinegar',
  },
  {
    index: '03.',
    title: 'Cedar Dry-Aging',
    detail: 'Up to 14 days controlled maturation',
  },
  {
    index: '04.',
    title: 'Hinoki Counter',
    detail: '12 intimate seats nightly',
  },
];

export const CRAFT_STAGES: CraftStage[] = [
  {
    index: '01',
    title: 'Dawn Auction Sourcing',
    subtitle: 'Wild Pacific & Toyosu Selection',
    detail:
      'Whole bluefin tuna, live Hokkaido scallops, and seasonal silver-skinned fish arrive every morning via cold-chain air freight and are inspected personally by Head Itamae Kenjiro Sato.',
    temperatureOrTime: '05:30 JST Dispatch',
  },
  {
    index: '02',
    title: 'Jukusei Cedar Maturation',
    subtitle: 'Moisture & Enzyme Control',
    detail:
      'Rather than serving fish stiff from rigor, select loins are wrapped in breathable washi paper and rested in hinoki cedar chambers to break down inosine monophosphate into deep savory umami.',
    temperatureOrTime: '1.5°C · 4 to 14 Days',
  },
  {
    index: '03',
    title: 'Body-Temperature Akazu Shari',
    subtitle: 'Niigata Koshihikari & Red Vinegar',
    detail:
      'Rice is cooked in heavy cast-iron hagama pots, seasoned with three-year barrel-aged akazu vinegar and sea salt, then held in woven straw ohitsu baskets so each grain stays distinct and warm.',
    temperatureOrTime: '37°C Serving Temp',
  },
  {
    index: '04',
    title: 'Single-Stroke Yanagiba',
    subtitle: 'Minimal Cell Disruption',
    detail:
      'Every cut is drawn in one continuous pull of a carbon-steel yanagiba blade, leaving microscopic surface ridges that catch nikiri soy glaze and release aroma immediately on the palate.',
    temperatureOrTime: '12° Blade Bevel',
  },
];

export const EDITORIAL_TESTIMONIALS: EditorialQuote[] = [
  {
    quote:
      'Before Kuroshio opened its hinoki counter, few kitchens outside Tokyo treated cedar dry-aging with such restraint. Ten days on the Oma otoro turns marbling into pure liquid silk.',
    author: 'Kenji Takahashi',
    role: 'Senior Dining Critic',
    publication: 'Pacific Table Quarterly',
  },
  {
    quote:
      'Switching to their warm akazu shari pairing transformed our private cellar tastings—each nigiri holds structure while melting cleanly alongside dry Junmai Daiginjo.',
    author: 'Elena Vance',
    role: 'Beverage Director',
    publication: 'Atelier Nine Hospitality',
  },
];
