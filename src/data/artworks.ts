import { Artwork, Artist } from '../types';
import { IMAGES } from './images';

export const ARTISTS: Artist[] = [
  {
    id: 'artist-5',
    name: 'Pooja Naik',
    photo: IMAGES.artistPooja,
    bio: 'I am Pooja Naik, an Indian contemporary artist. My artwork is inspired by India\'s beautiful culture, music, and spiritual traditions. I paint colorful and highly detailed oil paintings, using materials like acrylic, mixed media, and gold leaf on canvas. My art tries to bring peace and joy to your space. Each painting represents a personal journey into music, nature, and spirituality, bridging classic traditions with modern styles.',
    style: 'Modern Indian Heritage and Spiritual Expressionism',
    awards: [
      'Lalit Kala Akademi National Award, India (2023)',
      'POOJA Fine Arts Grant Recipient (2026)',
      'Modern Indian Creator of the Year (2024)'
    ],
    featuredWorks: ['Mystic Lotus of Mumbai', 'Eternal Raga of Varanasi'],
    social: {
      instagram: '@poojanaik_fineart',
      twitter: '@poojanaik_paint',
      website: 'https://poojanaik.studio'
    }
  }
];

export const ARTWORKS: Artwork[] = [
  {
    id: 'art-1',
    title: 'Whispers of the Cosmos',
    artistId: 'artist-5',
    artistName: 'Pooja Naik',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80'
    ],
    category: 'Abstract',
    medium: 'Acrylic and Mixed Media on Archival Linen',
    year: 2024,
    size: '150 x 150 cm',
    description: 'A masterpiece of contemporary abstract movement, "Whispers of the Cosmos" features dynamic, highly textured layers of ultramarine, cerulean, and gold dust. Rostova captures the chaotic but elegant explosion of cosmic particles, utilizing fluid kinetic brush strokes. This physical canvas commands attention in any luxury space with its rich texturing and ambient presence.',
    price: 14500,
    availability: true,
    rating: 4.9,
    reviews: [
      {
        id: 'rev-1',
        author: 'Marcus Sterling',
        rating: 5,
        comment: 'An absolute masterpiece. The texture in person is breathtaking, capturing the play of light beautifully. It has become the centerpiece of our residential gallery.',
        date: '2026-05-12'
      },
      {
        id: 'rev-2',
        author: 'Dr. Evelyn Carter',
        rating: 5,
        comment: 'Rostova’s brushwork is incredibly expressive. A phenomenal addition to any serious art collector’s estate.',
        date: '2026-06-03'
      }
    ]
  },
  {
    id: 'art-2',
    title: 'The Ethereal Tide',
    artistId: 'artist-5',
    artistName: 'Pooja Naik',
    image: 'https://images.unsplash.com/photo-1552353617-3bfd679b3bad?auto=format&fit=crop&w=1200&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1552353617-3bfd679b3bad?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80'
    ],
    category: 'Landscape',
    medium: 'Oil on Belgian Canvas with Amber Glaze',
    year: 2023,
    size: '180 x 120 cm',
    description: 'Vance’s ultimate study of the ocean at dawn. Using over thirty layers of thin, hand-mixed amber glazes, he achieves an almost magical luminescence in the sea fog. The painting slowly transforms throughout the day, catching the natural shifts of room lighting and producing a hauntingly peaceful, immersive environment.',
    price: 18200,
    availability: true,
    rating: 4.8,
    reviews: [
      {
        id: 'rev-3',
        author: 'Sir Alistair Thorne',
        rating: 5,
        comment: 'The depth achieved by the glazing is historical. It sits on my wall with a presence reminiscent of the 17th-century masters.',
        date: '2025-11-20'
      }
    ]
  },
  {
    id: 'art-3',
    title: 'Zen Meditation No. 4',
    artistId: 'artist-5',
    artistName: 'Pooja Naik',
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1501472312651-726afd116ff1?auto=format&fit=crop&w=1200&q=80'
    ],
    category: 'Minimalism',
    medium: 'Japanese Sumi Ink and Charcoal on Washi paper, Mounted on Wood Panel',
    year: 2025,
    size: '100 x 140 cm',
    description: 'A radical exploration of "Ma"—the Japanese philosophy of emptiness and spacing. Takahashi applies a singular, flawless sweep of pure black charcoal and Sumi ink across an off-white organic Washi paper backdrop. The piece evokes instant tranquility, inviting the viewer to pause, inhale, and reflect on the beauty of simplicity.',
    price: 8900,
    availability: true,
    rating: 4.7,
    reviews: [
      {
        id: 'rev-4',
        author: 'Yuki Tanaka',
        rating: 5,
        comment: 'So quiet, yet so incredibly loud. Takahashi-san understands the weight of nothingness. Pure elegance.',
        date: '2026-03-14'
      }
    ]
  },
  {
    id: 'art-4',
    title: 'Luminous Arboretum',
    artistId: 'artist-5',
    artistName: 'Pooja Naik',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80'
    ],
    category: 'Surrealism',
    medium: 'Tempera and Fine Oils on Oak Panel',
    year: 2024,
    size: '110 x 135 cm',
    description: 'An enchanting, highly detailed landscape that blends anatomical cardiovascular structures with blossoming botanical root networks. Alvarez uses a brilliant palette of deep carmines, vivid viridians, and metallic pigments. This piece challenges the partition between human vitality and forest ecology, inviting viewers into an otherworldly botanical dream.',
    price: 16000,
    availability: false, // SOLD OUT
    rating: 5.0,
    reviews: [
      {
        id: 'rev-5',
        author: 'Clara Dupond',
        rating: 5,
        comment: 'A breathtakingly detailed surreal canvas. I could stare at the biological root details for hours. Wish I had bought it before it sold out!',
        date: '2026-01-25'
      }
    ]
  },
  {
    id: 'art-5',
    title: 'Symphony of the Golden Hour',
    artistId: 'artist-5',
    artistName: 'Pooja Naik',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80'
    ],
    category: 'Abstract',
    medium: 'Heavy-Texture Oil and 24k Gold Leaf on Canvas',
    year: 2023,
    size: '120 x 160 cm',
    description: 'Capturing the blinding, sublime energy of sunset reflecting over polished metallic cities. Rostova embeds delicate sheets of 24-karat gold leaf beneath thick, architectural palette-knife swipes of pure white, ochre, and deep crimson. Under direct gallery lighting, the golden veins glint, casting an elegant warm glow across the entire room.',
    price: 21000,
    availability: true,
    rating: 4.9,
    reviews: [
      {
        id: 'rev-6',
        author: 'Hassan Al-Maktoum',
        rating: 5,
        comment: 'The incorporation of the gold leaf is breathtaking. It radiates warmth and luxury. Tremendous craftsmanship.',
        date: '2026-04-09'
      }
    ]
  },
  {
    id: 'art-6',
    title: 'Echoes of the Renaissance',
    artistId: 'artist-5',
    artistName: 'Pooja Naik',
    image: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&w=1200&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80'
    ],
    category: 'Classical',
    medium: 'Chiaroscuro Oil on Wood Panel',
    year: 2022,
    size: '95 x 120 cm',
    description: 'An intimate, high-contrast study of still life and classical drapery. Vance masterfully employs dramatic chiaroscuro (contrast between light and dark) to illuminate a simple setting, creating an atmosphere of quiet historical contemplation. The detail on the velvet fabrics is so hyper-realistic it seems to rustle under one’s breath.',
    price: 15800,
    availability: true,
    rating: 4.8,
    reviews: [
      {
        id: 'rev-7',
        author: 'Charlotte Vane',
        rating: 4,
        comment: 'Stunning chiaroscuro detail. A perfect blend of old-world discipline and modern-day atmosphere.',
        date: '2025-08-30'
      }
    ]
  },
  {
    id: 'art-7',
    title: 'Architectural Silence',
    artistId: 'artist-5',
    artistName: 'Pooja Naik',
    image: 'https://images.unsplash.com/photo-1501472312651-726afd116ff1?auto=format&fit=crop&w=1200&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1501472312651-726afd116ff1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80'
    ],
    category: 'Minimalism',
    medium: 'Pigmented Concrete on Engineered Oak Matrix',
    year: 2024,
    size: '120 x 80 cm',
    description: 'Bridges sculpture and canvas. Takahashi sprays thin, tinted micro-concrete across a mathematically perfect grid of dark oak. This physical relief work explores architectural rhythm, casting subtle geometric shadows that shift continuously as the sun moves across the sky.',
    price: 11200,
    availability: true,
    rating: 4.6,
    reviews: [
      {
        id: 'rev-8',
        author: 'Niels Hesselberg',
        rating: 5,
        comment: 'Very brutalist but incredibly elegant. Fits our minimalist architecture perfectly.',
        date: '2026-02-18'
      }
    ]
  },
  {
    id: 'art-8',
    title: 'Metamorphic Chrysalis',
    artistId: 'artist-5',
    artistName: 'Pooja Naik',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80'
    ],
    category: 'Surrealism',
    medium: 'Gilding, Resin, and Fine Oils on Canvas',
    year: 2025,
    size: '140 x 170 cm',
    description: 'Part of Alvarez’s highly acclaimed Solo Exhibition, "Metamorphic Chrysalis" displays a beautiful cocoon suspended in a crystalline structure, with butterflies carrying clock gears into the skies. A majestic expression of temporal transformation, painted with a combination of luminous varnishes and microscopic brush strokes.',
    price: 24000,
    availability: true,
    rating: 4.9,
    reviews: [
      {
        id: 'rev-9',
        author: 'Genevieve Beaulieu',
        rating: 5,
        comment: 'Absolute masterpiece of Spanish modern surrealism. We are honored to have viewed it in Paris, and we hope to buy it soon.',
        date: '2026-05-30'
      }
    ]
  },
  {
    id: 'art-9',
    title: 'Mystic Lotus of Mumbai',
    artistId: 'artist-5',
    artistName: 'Pooja Naik',
    image: IMAGES.mysticLotus,
    additionalImages: [
      IMAGES.mysticLotus
    ],
    category: 'Classical',
    medium: 'Oil and Gold Leaf on Fine Linen Canvas',
    year: 2026,
    size: '120 x 160 cm',
    description: 'An elegant fine art oil masterpiece of a glowing mystical lotus flower floating on sacred dark waters. Embellished with real 24k gold leaf accents, the canvas possesses a soft divine illumination and rich texturing that explores Indian spiritual heritage and inner reflection.',
    price: 19500,
    availability: true,
    rating: 5.0,
    reviews: [
      {
        id: 'rev-10',
        author: 'Aarav Mehta',
        rating: 5,
        comment: 'An absolutely stunning interpretation of Indian spiritual energy. The gold leaf glows with an otherworldly presence in natural daylight.',
        date: '2026-06-15'
      }
    ]
  },
  {
    id: 'art-10',
    title: 'Eternal Raga of Varanasi',
    artistId: 'artist-5',
    artistName: 'Pooja Naik',
    image: IMAGES.eternalRaga,
    additionalImages: [
      IMAGES.eternalRaga
    ],
    category: 'Abstract',
    medium: 'Acrylic and Mixed Media on Belgian Linen',
    year: 2025,
    size: '150 x 150 cm',
    description: 'An abstract depiction of Indian classical music ragas, blending rich warm tones of sunset orange, deep crimson, and shimmering gold. Sitar outlines and spiritual music notes emerge and fade within fluid, energetic color fields.',
    price: 21000,
    availability: true,
    rating: 4.9,
    reviews: [
      {
        id: 'rev-11',
        author: 'Priyah Sharma',
        rating: 5,
        comment: 'You can almost hear the music when looking at this canvas. Pooja’s capture of Indian ragas is outstanding.',
        date: '2026-06-20'
      }
    ]
  }
];

export const CATEGORIES = ['All', 'Abstract', 'Landscape', 'Minimalism', 'Surrealism', 'Classical'];
