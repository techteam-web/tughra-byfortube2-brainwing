// The Vision page, in order: the story behind the name, then the words of the architect, the
// interior designer and the structural designer, as supplied by the client (December 2026).
// `photo` is the portrait, always shown whole inside a frame of the same size for everyone.
// Without a photo the page shows the gold seal and the person's initials; with `emblem`, the
// Tughra Royale logo; with `card`, the person's name written large. A `cutout` photo has a clear background, and stands at the foot of the frame
// on a warm glow. `firm` is the person's practice and `logo` its round seal, shown by the name.
export const VISIONS = [
  {
    id: 'tughra',
    heading: 'The Signature of Your Kingdom',
    name: 'TUGHRA ROYALE',
    role: 'Your Home. Your Kingdom.',
    emblem: true,
    paragraphs: [
      'In Ottoman history, a Tughra Royale was the Emperor’s Seal — the imperial signature of a Monarch.',
      'Inspired by this symbolism, we believe a home is perhaps the most personal decree a person can ever create. A home is never merely concrete, stone and structure; it bears the mark of those who reign within it — their vision, their legacy and the freedom to rule their world as they choose.',
      'A home is more than an address or a display of wealth. It is your own proclamation of how you live, what you cherish and the realm you build. Here, royalty lies not in grandeur alone, but in the privilege of a world that answers only to you.',
      'At TUGHRA ROYALE, we translate this philosophy into an experience of exceptional luxury, privacy and quiet grandeur. A place where the sea, the breeze, the expansiveness and the architecture come together to create a world that belongs entirely to you.',
    ],
  },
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
    firm: 'Mika Design Inc.',
    logo: { src: '/media/vision/mika-design-inc.webp', alt: 'Mika Design Inc.' },
    paragraphs: [
      'We are delighted to be associated with TUGHRA ROYALE, a project that reflects a thoughtful approach to creating a boutique residential address. A development where expression of luxury living, a commitment to exceptional quality and a clear vision for refined living come together.',
      'As interior designers, our endeavour is to build on this vision by creating spaces that are elegant, comfortable and personal. We believe that every material, detail and design element should have a purpose, that are both beautiful and practical.',
      'For us, the true value of TUGHRA ROYALE lies in the thought and care behind every aspect of the project, and ultimately, in creating homes where people feel a genuine sense of comfort, belonging and pride.',
    ],
  },
  {
    id: 'structure',
    heading: 'Strength You Will Never See',
    name: 'Zainuddin Tole',
    role: 'Structural Designer',
    firm: 'ZZ Consultants',
    photo: '/media/vision/zainuddin-tole.webp',
    paragraphs: [
      'When I first saw the plans for TUGHRA ROYALE, I had one goal: give it a commanding height, and keep the structure out of the way of the homes inside.',
      'Most towers solve height by adding columns and beams wherever they’re needed. Here we did the opposite. The tower stands on a high-rise RCC shear-wall system, and we placed the columns almost entirely along the edges of the building. Inside your home, no column cuts into a room and no beam hangs low over a living space. You get open floors, clear views and furniture that goes where you want it.',
      'To make that possible, we used high-strength concrete with ductile steel. It keeps the columns slim and gives you more carpet area, and it lets the building flex safely in an earthquake instead of resisting it rigidly. Every part of the frame is designed to the relevant IS codes for gravity, wind and seismic loads.',
      'Below ground, TUGHRA ROYALE rests on rock-socketed pile foundations, anchored into the rock beneath the city and finalised with our geotechnical consultant. Refuge floors and podium levels are built into the frame itself, so safety and function are part of the structure from the start.',
      'My work is done well if you never think about it. You should notice the space, the light and the sea, and simply trust that what holds it all up will last.',
    ],
  },
]
