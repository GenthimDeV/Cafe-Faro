import type { Dictionary } from './es';
import { priceIn } from '../data/plan';

const price = priceIn('en');

export const en: Dictionary = {
  meta: {
    title: 'Café Faro, freshly roasted coffee every month',
    description:
      'A different specialty coffee every month, freshly roasted, ground for your brewer and at your door within 72 hours.',
    ogImageAlt:
      'A red and white striped moka pot that is also a lit lighthouse, standing in a sea of coffee.',
  },
  a11y: { skipToContent: 'Skip to content' },
  header: {
    homeLabel: 'Café Faro, home',
    navLabel: 'Main',
    links: { coffees: 'The coffees', grind: 'Grind', month: 'How it works', plan: 'The plan' },
    langSwitch: 'Español',
    langShort: 'ES',
  },
  hero: {
    title: ['Switch on', 'the morning'],
    text: 'Freshly roasted coffee, at your door every month.',
    cta: `Subscribe, ${price} a month`,
    towerAlt: 'A red and white striped moka pot that is also a lit lighthouse',
    turnOn: 'Switch the lighthouse on',
    turnOff: 'Switch the lighthouse off',
    hint: 'Tap me',
  },
  coffees: {
    title: 'A new port every month',
    pick: 'Pick a coffee',
    notes: 'Tastes of',
    bagAlt: 'Bag of {name} coffee',
    cta: 'Start with {name}',
    items: [
      {
        when: 'January, Colombia',
        roast: 'Medium roast',
        text: 'Sweet and round. A good first step into specialty coffee.',
        notes: ['Panela', 'Orange', 'Cocoa'],
      },
      {
        when: 'February, Ethiopia',
        roast: 'Light roast',
        text: 'Floral and bright. At its best as filter or V60.',
        notes: ['Jasmine', 'Lemon', 'Black tea'],
      },
      {
        when: 'March, Brazil',
        roast: 'Medium-dark roast',
        text: 'Full body, low acidity. Made for espresso and moka.',
        notes: ['Hazelnut', 'Chocolate', 'Caramel'],
      },
    ],
  },
  grind: {
    title: 'Ground for your brewer',
    legend: 'How do you brew it?',
    fine: 'Finer',
    coarse: 'Coarser',
    cta: 'I want it like this',
    items: [
      {
        name: 'Espresso',
        text: 'As fine as icing sugar, so the water has to work its way through.',
        recipe: [
          ['18 g', 'of coffee'],
          ['36 g', 'in the cup'],
          ['28 s', 'to pull'],
        ],
        alt: 'A red and white striped portafilter pouring a double espresso',
      },
      {
        name: 'Moka',
        text: 'Like table salt. Fill the basket without pressing and take it off when it starts to gurgle.',
        recipe: [
          ['15 g', 'of coffee'],
          ['150 ml', 'of water'],
          ['4 min', 'on low heat'],
        ],
        alt: 'The Café Faro moka pot with its lantern lit',
      },
      {
        name: 'Filter',
        text: 'Like beach sand. Rinse the paper first and pour in circles, taking your time.',
        recipe: [
          ['15 g', 'of coffee'],
          ['250 ml', 'of water'],
          ['3 min', 'to drip'],
        ],
        alt: 'A red and white striped filter cone on a glass jug of coffee',
      },
      {
        name: 'Beans',
        text: 'Whole, for you to grind right before brewing. It keeps the aroma the longest.',
        recipe: [
          ['250 g', 'whole'],
          ['30 days', 'at their best'],
          ['0', 'rush'],
        ],
        alt: 'A red and white striped hand mill full of coffee beans',
      },
    ],
  },
  month: {
    title: 'A month at the lighthouse',
    dial: 'Day of the month',
    day: 'Day {n}',
    hint: 'Turn the light to move through the days',
    phases: [
      { days: '1 and 2', name: 'We roast your batch', text: 'Twelve kilos at a time and not one more. There is no warehouse here.' },
      { days: '3 and 4', name: 'It’s on its way', text: 'It leaves freshly ground and reaches your door within 72 hours.' },
      { days: '5 to 24', name: 'You drink it', text: 'About {n} cups of filter coffee left in the bag.', last: 'One last cup left. Don’t run out.' },
      { days: '25 to 28', name: 'You change or pause', text: 'Another grind, another address or a month off. One click, free of charge.' },
      { days: '29 and 30', name: 'We count bags', text: 'Orders close and we weigh exactly that much coffee. Then it starts again.' },
    ],
  },
  plan: {
    title: 'Just one plan',
    price,
    period: 'a month, shipping included',
    features: [
      'One freshly roasted 250 g bag',
      'Ground for your brewer, or whole bean',
      'A tasting card with the recipe that suits it best',
      'Pause or cancel whenever you like, free of charge',
    ],
    cta: 'Subscribe',
    demo: 'Café Faro is a made-up brand: nothing is charged here and your details are not stored.',
    boxAlt: 'An open striped box with a bag of Huila coffee and its tasting card',
  },
  faq: {
    title: 'Before you set sail',
    items: [
      {
        q: 'When does my first bag arrive?',
        a: 'We roast on the 1st and 2nd of each month and ship right after. It will be at your door within 72 hours of roasting.',
      },
      {
        q: 'Can I change the grind?',
        a: 'Yes, every month. Pick espresso, moka, filter or whole bean before the 28th and the next batch leaves that way.',
      },
      {
        q: 'How do I pause or cancel?',
        a: 'From your account, in one click and free of charge. Do it before the 28th and that month’s batch is not roasted.',
      },
      {
        q: 'How many cups are in a bag?',
        a: '250 g makes about 16 cups of filter coffee or 13 double espressos.',
      },
      {
        q: 'Is this a real shop?',
        a: 'No. Café Faro is a fictional brand, made as a portfolio project: no charges, no orders and no stored data.',
      },
    ],
  },
  closing: {
    title: ['See you', 'tomorrow'],
    text: 'The next batch is roasted on the 1st.',
    cta: 'Save my bag',
  },
  subscribe: {
    title: 'Café Faro subscription',
    closeLabel: 'Close the subscription',
    progress: 'Step {n} of {total}',
    steps: { coffee: 'Which one first?', delivery: 'Where do we leave it?', summary: 'All good?' },
    coffeeNote: 'After that, you get the next one each month.',
    coffeeLegend: 'First coffee',
    grindLegend: 'Grind',
    back: 'Back',
    next: 'Next',
    choiceError: 'Pick a coffee and a grind to continue.',
    delivery: {
      name: 'Full name',
      email: 'Email',
      address: 'Address',
      postal: 'Postal code',
      city: 'City',
      required: 'This one is missing.',
      emailInvalid: 'Enter a full email, like name@mail.com.',
      postalInvalid: 'Postal codes have 4 to 10 letters or numbers.',
    },
    summary: {
      coffee: 'Coffee',
      delivery: 'Delivery',
      price: 'Price',
      priceValue: `${price} a month, shipping included`,
      edit: 'Change',
      editCoffee: 'Change coffee and grind',
      editDelivery: 'Change delivery details',
      confirm: 'Confirm',
      confirming: 'Switching on…',
    },
    demo: 'This is a demo: nothing is charged and your details are not stored.',
    done: {
      title: 'It’s morning, {name}',
      text: 'Your first bag of {coffee} would be roasted on the 1st.',
      demo: 'This was a demo: nothing has been charged and no details have been stored.',
      close: 'Back to the lighthouse',
    },
  },
  footer: {
    note: 'Fictional brand. Portfolio project, not for commercial use.',
    madeBy: 'Design and development:',
  },
};
