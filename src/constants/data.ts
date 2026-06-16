export const EVENT = {
  name: 'Brenda Gonzales Bareiro',
  firstName: 'Brenda',

  ceremony: {
    date: 'Miércoles, 1 de Julio',
    time: '18:00 hs',
    venue: 'Parroquia Virgen de los Remedios',
    mapsUrl: 'https://www.google.com/maps/place/Parroquia+Virgen+de+los+Remedios/@-25.3159823,-57.4965936,1321m/data=!3m1!1e3!4m12!1m5!3m4!2zMjXCsDE4JzU3LjUiUyA1N8KwMjknMzguNSJX!8m2!3d-25.3159823!4d-57.4940187!3m5!1s0x945dae4f75aaaaab:0x8bd7a75505c322ba!8m2!3d-25.3158931!4d-57.4936609!16s%2Fg%2F11txmz7mb_?hl=es&entry=ttu&g_ep=EgoyMDI2MDYxMy4wIKXMDSoASAFQAw%3D%3D',
    whatsappUrl: 'https://wa.me/595984877312?text=%C2%A1Hola!%20Quiero%20confirmar%20mi%20asistencia%20a%20la%20misa%20de%20los%20XV%20de%20Brenda.',
  },

  party: {
    date: 'Sábado, 4 de Julio',
    time: '21:00 hs',
    venue: 'Los Tucanes y Las Camelias',
    mapsUrl: 'https://www.google.com/maps/place//@-25.3206627,-57.4868471,636m/data=!3m1!1e3!4m6!1m5!3m4!2zMjXCsDE5JzE2LjgiUyA1N8KwMjknMTAuNiJX!8m2!3d-25.3213291!4d-57.4862862?hl=es&entry=ttu&g_ep=EgoyMDI2MDYxMy4wIKXMDSoASAFQAw%3D%3D',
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
