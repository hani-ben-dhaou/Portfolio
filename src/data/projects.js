export const projects = [
  {
    id: 'student-space',
    index: '01',
    lab: 'Lab 1',
    detail: 'TP1 · Exercise 1',
    title: 'Student Space',
    description:
      'The first lab, where a single page becomes a tree of small components. Header, student card and footer each live in their own file and are composed inside App — the structure every later project builds on.',
    stack: ['React 19', 'Vite'],
    github: 'https://github.com/hani-ben-dhaou/TP1',
    demo: 'https://studentspace-one.vercel.app',
  },
  {
    id: 'tasty-moments',
    index: '02',
    lab: 'Lab 1',
    detail: 'TP1 · Exercise 2',
    title: 'Tasty Moments',
    description:
      'A recipe landing page assembled with React-Bootstrap. A fixed navbar, a full-width hero and a responsive card grid present three recipes, with every row and column handled by the Bootstrap grid.',
    stack: ['React 19', 'React-Bootstrap'],
    github: 'https://github.com/hani-ben-dhaou/TP1-Tasty-moment',
    demo: 'https://tastymoment.vercel.app',
  },
  {
    id: 'my-store',
    index: '03',
    lab: 'Lab 1',
    detail: 'TP1 · Exercise 4',
    title: 'My Store',
    description:
      'A storefront landing page built around React-Bootstrap layout primitives. A carousel introduces the shop, a product grid sits underneath, and a shared navbar and footer frame the page.',
    stack: ['React 19', 'React-Bootstrap'],
    github: 'https://github.com/hani-ben-dhaou/TP1-myStore',
    demo: 'https://mystore-hbnd.vercel.app',
  },
  {
    id: 'fifa-app',
    index: '04',
    lab: 'Lab 2',
    detail: 'TP2',
    title: 'FIFA App',
    description:
      'A football dashboard that renders lists of players, recent matches and national teams. The data lives as arrays of objects in App, is mapped into reusable cards, and travels down the tree through props.',
    stack: ['React 19', 'React-Bootstrap'],
    github: 'https://github.com/hani-ben-dhaou/TP2--Fifa-APP',
    demo: 'https://fifaapp-hbnd.vercel.app',
  },
  {
    id: 'food-app',
    index: '05',
    lab: 'Lab 3',
    detail: 'TP3',
    title: 'Food App',
    description:
      'A restaurant menu with category filtering and a like button on every dish. Two pieces of state drive the page — the active category and a dark-mode flag — while the filtered list is derived at render time.',
    stack: ['React 19', 'Vite'],
    github: 'https://github.com/hani-ben-dhaou/TP3-food-app',
    demo: 'https://foodapp-hbnd.vercel.app',
  },
  {
    id: 'travel-app',
    index: '06',
    lab: 'Labs 4–5',
    detail: 'TP4 & TP5',
    title: 'Travel App',
    description:
      'A destination catalogue combining search, a minimum-rating filter and a modal form for new entries. It then grows real pages: Home, Destinations, About, Contact and a detail view that reads the destination id from the URL.',
    stack: ['React 19', 'React Router', 'React-Bootstrap'],
    github: 'https://github.com/hani-ben-dhaou/TP4-5-Travel-App',
    demo: 'https://travelapp-hbnd.vercel.app',
  },
  {
    id: 'game-library',
    index: '07',
    lab: 'Lab 6',
    detail: 'TP6',
    title: 'Game Library',
    description:
      'A CRUD collection of video games managed through Redux Toolkit. Components read the store with useSelector and dispatch add, update and delete actions, while collection size and total value are derived from that same state.',
    stack: ['React 19', 'Redux Toolkit', 'React-Bootstrap'],
    github: 'https://github.com/hani-ben-dhaou/TP6--Game-Library',
    demo: 'https://gamelibrary-beta.vercel.app',
  },
  {
    id: 'contact-book',
    index: '08',
    lab: 'Lab 7',
    detail: 'TP7',
    title: 'Contact Book',
    description:
      'A contact directory that loads its data with Axios and wraps the list in loading, error and empty states. A search field filters by name, and the chosen light or dark theme is remembered in localStorage.',
    stack: ['React 19', 'Axios', 'Vite'],
    github: 'https://github.com/hani-ben-dhaou/TP7---Contact-Book',
    demo: 'https://foodapp-hbnd.vercel.app',
  },
]

export const labs = [
  {
    number: '01',
    topic: 'Components & composition',
    apps: 'Student Space · Tasty Moments · My Store',
  },
  { number: '02', topic: 'Props & lists', apps: 'FIFA App' },
  { number: '03', topic: 'State & events', apps: 'Food App' },
  { number: '04', topic: 'Hooks & forms', apps: 'Travel App' },
  { number: '05', topic: 'Client-side routing', apps: 'Travel App' },
  { number: '06', topic: 'Redux Toolkit', apps: 'Game Library' },
  { number: '07', topic: 'Data fetching', apps: 'Contact Book' },
]
