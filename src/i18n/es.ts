import { priceIn } from '../data/plan';

const price = priceIn('es');

export const es = {
  meta: {
    title: 'Café Faro, café recién tostado cada mes',
    description:
      'Un café de especialidad distinto cada mes, recién tostado, molido para tu cafetera y en tu puerta en menos de 72 horas.',
    ogImageAlt:
      'Una cafetera italiana de rayas rojas y blancas que también es un faro encendido, sobre un mar de café.',
  },
  a11y: { skipToContent: 'Saltar al contenido' },
  header: {
    homeLabel: 'Café Faro, inicio',
    navLabel: 'Principal',
    links: { coffees: 'Los cafés', grind: 'Molienda', month: 'Cómo funciona', plan: 'El plan' },
    langSwitch: 'English',
    langShort: 'EN',
  },
  hero: {
    title: ['Enciende', 'la mañana'],
    text: 'Café recién tostado, cada mes en tu puerta.',
    cta: `Suscribirme, ${price} al mes`,
    towerAlt: 'Una cafetera italiana de rayas rojas y blancas que también es un faro encendido',
    turnOn: 'Encender el faro',
    turnOff: 'Apagar el faro',
    hint: 'Tócame',
  },
  coffees: {
    title: 'Cada mes, otro puerto',
    pick: 'Elige un café',
    notes: 'Sabe a',
    bagAlt: 'Bolsa de café de {name}',
    cta: 'Empezar con {name}',
    items: [
      {
        when: 'Enero, Colombia',
        roast: 'Tueste medio',
        text: 'Dulce y redondo. Para quien empieza en el café de especialidad.',
        notes: ['Panela', 'Naranja', 'Cacao'],
      },
      {
        when: 'Febrero, Etiopía',
        roast: 'Tueste claro',
        text: 'Floral y brillante. Luce mejor en filtro o en V60.',
        notes: ['Jazmín', 'Limón', 'Té negro'],
      },
      {
        when: 'Marzo, Brasil',
        roast: 'Tueste medio-oscuro',
        text: 'Cuerpo denso y poca acidez. Hecho para espresso y moka.',
        notes: ['Avellana', 'Chocolate', 'Caramelo'],
      },
    ],
  },
  grind: {
    title: 'Molido para tu cafetera',
    legend: '¿Cómo lo preparas?',
    fine: 'Más fino',
    coarse: 'Más grueso',
    cta: 'Lo quiero así',
    items: [
      {
        name: 'Espresso',
        text: 'Fino como el azúcar glas, para que el agua tenga que abrirse paso.',
        recipe: [
          ['18 g', 'de café'],
          ['36 g', 'en la taza'],
          ['28 s', 'de extracción'],
        ],
        alt: 'Un portafiltro de rayas rojas y blancas sirviendo un espresso doble',
      },
      {
        name: 'Moka',
        text: 'Como la sal fina. Llena el filtro sin apretar y apágala cuando empiece a borbotear.',
        recipe: [
          ['15 g', 'de café'],
          ['150 ml', 'de agua'],
          ['4 min', 'a fuego bajo'],
        ],
        alt: 'La cafetera moka de Café Faro, con su linterna encendida',
      },
      {
        name: 'Filtro',
        text: 'Como la arena de playa. Moja el papel antes y vierte en círculos, sin prisa.',
        recipe: [
          ['15 g', 'de café'],
          ['250 ml', 'de agua'],
          ['3 min', 'de goteo'],
        ],
        alt: 'Un cono de filtro de rayas rojas y blancas sobre una jarra de vidrio con café',
      },
      {
        name: 'En grano',
        text: 'Entero, para molerlo tú justo antes. Es como más tiempo guarda el aroma.',
        recipe: [
          ['250 g', 'enteros'],
          ['30 días', 'en su mejor momento'],
          ['0', 'prisas'],
        ],
        alt: 'Un molinillo de manivela de rayas rojas y blancas, lleno de granos de café',
      },
    ],
  },
  month: {
    title: 'Un mes en el faro',
    dial: 'Día del mes',
    day: 'Día {n}',
    hint: 'Gira la luz para pasar los días',
    phases: [
      { days: '1 y 2', name: 'Tostamos tu lote', text: 'Doce kilos por tanda, y ninguno de más. Aquí no hay almacén.' },
      { days: '3 y 4', name: 'Va de camino', text: 'Sale recién molido y llega a tu puerta en menos de 72 horas.' },
      { days: '5 al 24', name: 'Te lo tomas', text: 'Quedan unas {n} tazas de filtro en la bolsa.', last: 'Queda la última taza. Que no te pille sin café.' },
      { days: '25 al 28', name: 'Cambias o pausas', text: 'Otra molienda, otra dirección o un mes de descanso. Un clic, sin coste.' },
      { days: '29 y 30', name: 'Contamos bolsas', text: 'Cerramos los pedidos y pesamos justo ese café. Vuelta a empezar.' },
    ],
  },
  plan: {
    title: 'Un solo plan',
    price,
    period: 'al mes, con el envío incluido',
    features: [
      'Una bolsa de 250 g recién tostada',
      'Molida para tu cafetera, o en grano',
      'Ficha de cata con la receta que mejor le va',
      'Pausa o cancela cuando quieras, sin coste',
    ],
    cta: 'Suscribirme',
    demo: 'Café Faro es una marca inventada: aquí no se cobra nada ni se guardan tus datos.',
    boxAlt: 'Una caja a rayas abierta con una bolsa de café Huila y su ficha de cata',
  },
  faq: {
    title: 'Antes de zarpar',
    items: [
      {
        q: '¿Cuándo llega mi primera bolsa?',
        a: 'Tostamos los días 1 y 2 de cada mes y enviamos al terminar. La tendrás en casa en menos de 72 horas desde el tueste.',
      },
      {
        q: '¿Puedo cambiar la molienda?',
        a: 'Sí, todos los meses. Elige espresso, moka, filtro o grano entero antes del día 28 y el siguiente lote sale ya así.',
      },
      {
        q: '¿Cómo pauso o cancelo?',
        a: 'Desde tu cuenta, en un clic y sin coste. Si lo haces antes del día 28, tu lote de ese mes no se tuesta.',
      },
      {
        q: '¿Para cuántas tazas da una bolsa?',
        a: 'Con 250 g salen unas 16 tazas de filtro o unos 13 espressos dobles.',
      },
      {
        q: '¿Esto es una tienda de verdad?',
        a: 'No. Café Faro es una marca ficticia, creada como proyecto de portfolio: no hay cobros, pedidos ni datos guardados.',
      },
    ],
  },
  closing: {
    title: ['Hasta', 'mañana'],
    text: 'El próximo lote se tuesta el día 1.',
    cta: 'Guardar mi bolsa',
  },
  subscribe: {
    title: 'Suscripción a Café Faro',
    closeLabel: 'Cerrar la suscripción',
    progress: 'Paso {n} de {total}',
    steps: { coffee: '¿Con cuál empiezas?', delivery: '¿Dónde lo dejamos?', summary: '¿Todo bien?' },
    coffeeNote: 'Después, cada mes te toca el siguiente.',
    coffeeLegend: 'Primer café',
    grindLegend: 'Molienda',
    back: 'Atrás',
    next: 'Siguiente',
    choiceError: 'Elige un café y una molienda para seguir.',
    delivery: {
      name: 'Nombre y apellidos',
      email: 'Correo',
      address: 'Dirección',
      postal: 'Código postal',
      city: 'Ciudad',
      required: 'Falta este dato.',
      emailInvalid: 'Escribe un correo completo, como nombre@correo.com.',
      postalInvalid: 'El código postal lleva entre 4 y 10 letras o números.',
    },
    summary: {
      coffee: 'Café',
      delivery: 'Entrega',
      price: 'Precio',
      priceValue: `${price} al mes, con el envío incluido`,
      edit: 'Cambiar',
      editCoffee: 'Cambiar café y molienda',
      editDelivery: 'Cambiar datos de entrega',
      confirm: 'Confirmar',
      confirming: 'Encendiendo…',
    },
    demo: 'Es una demostración: no se cobra nada ni se guardan tus datos.',
    done: {
      title: 'Ya es de día, {name}',
      text: 'Tu primera bolsa de {coffee} se tostaría el día 1.',
      demo: 'Era una demostración: no se ha cobrado nada ni se ha guardado ningún dato.',
      close: 'Volver al faro',
    },
  },
  footer: {
    note: 'Marca ficticia. Proyecto de portfolio, sin fines comerciales.',
    madeBy: 'Diseño y desarrollo:',
  },
};

// El inglés se tipa con esta forma: si falta una clave, el proyecto no compila.
export type Dictionary = typeof es;
