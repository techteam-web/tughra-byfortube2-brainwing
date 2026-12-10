// The words of the architect and the interior designers, as supplied by the client (December 2026).
// `photo` is the portrait, always shown whole inside a frame of the same size for everyone.
// Without a photo the page shows a placeholder. A `cutout` photo has a clear background, and
// stands at the foot of the frame on a warm glow.
// `logo` is the practice's round seal, shown beside the person's name.
export const VISIONS = [
  {
    id: 'architect',
    heading: 'The Architect’s Vision',
    name: 'Ar. Reza Kabul',
    role: 'Architect',
    photo: '/media/vision/reza-kabul.webp',
    cutout: true,
    paragraphs: [
      'Our vision for this prestigious development in Bombay Central is to create an iconic expression of ultra-luxury, where architecture becomes a statement of exclusivity, wealth and timeless sophistication. Drawing inspiration from contemporary design and the grandeur of Neo-Art Deco, TUGHRA ROYALE is conceived to reflect an extraordinary standard of living.',
      'Sculptural curves, bold vertical forms and an opulent palette of bronze, copper, glass and rich textures come together to create a striking architectural identity. Every element, from the dramatic façade to the grand arrival experience and illuminated crown, is carefully crafted to evoke a sense of scale, prestige and understated extravagance.',
      'More than just a residential tower, our aspiration is to create a landmark that embodies the finest expression of luxury living — exclusive, distinguished and unmistakably iconic in the skyline of Mumbai.',
    ],
  },
  {
    id: 'interior',
    heading: 'The Interior Designers’ Vision',
    name: 'Ar. Miehtal Furia',
    role: 'Interior Designer',
    photo: '/media/vision/miehtal-furia.webp',
    logo: { src: '/media/vision/mika-design-inc.webp', alt: 'Mika Design Inc.' },
    paragraphs: [
      'We are delighted to be associated with TUGHRA ROYALE, a project that reflects a thoughtful approach to creating a boutique residential address. A development where expression of luxury living, a commitment to exceptional quality and a clear vision for refined living come together.',
      'As interior designers, our endeavour is to build on this vision by creating spaces that are elegant, comfortable and personal. We believe that every material, detail and design element should have a purpose, that are both beautiful and practical.',
      'For us, the true value of TUGHRA ROYALE lies in the thought and care behind every aspect of the project, and ultimately, in creating homes where people feel a genuine sense of comfort, belonging and pride.',
    ],
  },
]
