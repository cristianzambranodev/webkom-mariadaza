// Temas de su bio de Instagram: «Ansiedad • Autoestima • Relaciones». Textos redactados por Webkom para que ella los revise.
// Sin promesas de resultados ni diagnósticos (buenas prácticas de publicidad en psicología, Ley 1090 de 2006).
export type Tema = { slug: string; t: string; icon: string; corto: string; intro: string; teSuena: string[]; trabajamos: { t: string; d: string }[]; frase: string };
export const temas: Tema[] = [
  {
    slug: 'ansiedad', t: 'Ansiedad', icon: 'wind',
    corto: 'Entender qué te pasa y encontrar formas de recuperar la calma en tu día a día.',
    intro: 'La ansiedad no es un defecto ni algo que tengas que aguantar sola. Es una señal de que algo te está pesando, y se puede trabajar.',
    teSuena: ['Tu mente no se apaga, ni siquiera cuando intentas dormir.', 'Sientes el pecho apretado o el estómago revuelto sin una razón clara.', 'Le das mil vueltas a lo que dijiste o a lo que podría salir mal.', 'Evitas planes o conversaciones porque te generan angustia.'],
    trabajamos: [
      { t: 'Ponerle nombre', d: 'Identificamos qué dispara tu ansiedad y cómo aparece en tu cuerpo y en tus pensamientos.' },
      { t: 'Herramientas para el momento', d: 'Practicamos formas concretas de bajar la intensidad cuando llega la angustia.' },
      { t: 'Cambiar el diálogo interno', d: 'Revisamos los pensamientos que te asustan y construimos otros más realistas.' },
    ],
    frase: 'No tienes que tenerlo todo bajo control para estar bien.',
  },
  {
    slug: 'autoestima', t: 'Autoestima', icon: 'heart',
    corto: 'Volver a mirarte con cariño y reconocer tu valor sin compararte.',
    intro: 'Cómo te hablas a ti misma marca cómo vives todo lo demás. La autoestima se construye, y nunca es tarde para empezar.',
    teSuena: ['Te comparas todo el tiempo y sientes que te quedas corta.', 'Te cuesta decir que no por miedo a decepcionar.', 'Pones las necesidades de los demás siempre por delante de las tuyas.', 'Eres muy dura contigo cuando algo sale mal.'],
    trabajamos: [
      { t: 'Escuchar tu voz interna', d: 'Notamos cómo te hablas y de dónde vienen esas exigencias.' },
      { t: 'Reconocer tu valor', d: 'Recuperamos lo que eres y lo que has logrado, sin compararte.' },
      { t: 'Elegirte', d: 'Practicamos límites y decisiones que te cuidan.' },
    ],
    frase: 'Mereces el mismo cariño que le das a los demás.',
  },
  {
    slug: 'relaciones', t: 'Relaciones', icon: 'users',
    corto: 'Poner límites, comunicarte mejor y construir vínculos más sanos.',
    intro: 'Pareja, familia, amistades o la relación contigo misma: los vínculos pueden ser nuestro mayor apoyo y también lo que más nos duele.',
    teSuena: ['Sientes que siempre terminas cediendo para evitar conflictos.', 'Las discusiones se repiten y no logran entenderse.', 'Te cuesta salir de una relación que ya no te hace bien.', 'Te sientes sola aunque estés rodeada de gente.'],
    trabajamos: [
      { t: 'Entender tus patrones', d: 'Miramos cómo te vinculas y qué se repite en tus relaciones.' },
      { t: 'Comunicarte con claridad', d: 'Practicamos cómo decir lo que sientes y lo que necesitas.' },
      { t: 'Poner límites', d: 'Aprendemos a cuidarte sin sentir culpa.' },
    ],
    frase: 'Un vínculo sano no te pide que te hagas pequeña.',
  },
];
