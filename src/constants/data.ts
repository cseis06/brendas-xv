export const EVENT = {
  name: 'Brenda Gonzales Bareiro',
  firstName: 'Brenda',

  ceremony: {
    date: 'Martes, 1 de Julio',
    time: '18:00 hs',
    venue: 'Iglesia de San Lorenzo',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Iglesia+San+Lorenzo+Paraguay',
    whatsappUrl: 'https://wa.me/595984877312?text=%C2%A1Hola!%20Quiero%20confirmar%20mi%20asistencia%20a%20la%20misa%20de%20los%20XV%20de%20Brenda.',
  },

  party: {
    date: 'Viernes, 4 de Julio',
    time: '21:00 hs',
    venue: 'Los Tucanes y Las Camelias 1234',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Los+Tucanes+Las+Camelias+1234+Paraguay',
    whatsappUrl: 'https://wa.me/595984877312?text=%C2%A1Hola!%20Quiero%20confirmar%20mi%20asistencia%20a%20la%20fiesta%20de%20los%20XV%20de%20Brenda.',
  },

  dressCode: {
    style: 'Elegante · Formal',
    femStyle: 'Vestidos de gala, trajes sastre o conjuntos elegantes, con tacones, sandalias o chatitas.',
    mascStyle: 'Traje formal o smoking. Evitar los "championes".',
    forbiddenColors: [
      { label: 'Blanco', badgeClass: 'white' },
      { label: 'Dorado', badgeClass: 'gold' },
      { label: 'Rosado', badgeClass: 'rose' },
    ] as const,
    outfits: {
      femenino: [
        { src: '/images/outfit-fem-1.jpeg', alt: 'Inspiración outfit femenino 1' },
        { src: '/images/outfit-fem-3.jpeg', alt: 'Inspiración outfit femenino 2' },
        { src: '/images/outfit-fem-2.jpeg', alt: 'Inspiración outfit femenino 3' },
      ],
      masculino: [
        { src: '/images/outfit-masc-2.jpeg', alt: 'Inspiración outfit masculino 1' },
        { src: '/images/outfit-masc-1.jpeg', alt: 'Inspiración outfit masculino 2' },
        { src: '/images/outfit-masc-3.jpeg', alt: 'Inspiración outfit masculino 3' },
      ],
    },
  },
} as const
