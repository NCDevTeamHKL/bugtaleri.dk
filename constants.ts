import type { Product, Course, Testimonial, PortfolioItem, Workshop } from './types';

/**
 * Mock data for products in the webshop.
 */
export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Bugtalerdukke "Frække Frits"',
    description: 'En charmerende og fræk hånddukke, perfekt til begyndere og øvede bugtalere. Håndlavet med kærlighed.',
    price: 799,
    imageUrl: 'https://picsum.photos/seed/frits/400/400',
    category: 'Dukker',
    stock: 15,
    type: 'physical',
  },
  {
    id: 'prod_2',
    name: 'Professionel Bugtaler-Mikrofon',
    description: 'En højkvalitets mikrofon designet til at opfange din stemme klart og tydeligt, mens du holder munden lukket.',
    price: 1499,
    imageUrl: 'https://picsum.photos/seed/mic/400/400',
    category: 'Udstyr',
    stock: 5,
    type: 'physical',
  },
  {
    id: 'prod_3',
    name: '"Jeg Taler Med Mig Selv" T-shirt',
    description: 'Vis din passion for bugtaleri med denne sjove og komfortable T-shirt. Fås i alle størrelser.',
    price: 249,
    imageUrl: 'https://picsum.photos/seed/tshirt/400/400',
    category: 'Merchandise',
    stock: 0, // This item is out of stock
    type: 'physical',
  },
  {
    id: 'prod_4',
    name: 'Bugtalerdukke "Gamle Ole"',
    description: 'En klog gammel mand med masser af historier at fortælle. En klassisk figur der altid er et hit.',
    price: 999,
    imageUrl: 'https://picsum.photos/seed/ole/400/400',
    category: 'Dukker',
    stock: 8,
    type: 'physical',
  },
];

/**
 * Mock data for online courses.
 */
export const MOCK_COURSES: Course[] = [
  {
    id: 'course_1',
    name: 'Bugtaleri for Begyndere',
    description: 'Lær de grundlæggende teknikker i bugtaleri fra bunden. Ingen forudsætninger kræves.',
    longDescription: 'Dette kursus er designet til dig, der aldrig har prøvet bugtaleri før. Vi gennemgår alt fra den grundlæggende stemmeteknik til hvordan du giver din dukke liv og personlighed. Kurset indeholder 10 video-lektioner, øvelser og personlig feedback.',
    price: 1299,
    imageUrl: 'https://picsum.photos/seed/course1/600/400',
    videoCount: 10,
    durationHours: 5,
    type: 'digital',
  },
  {
    id: 'course_2',
    name: 'Avanceret Dukketeknik',
    description: 'Tag dine færdigheder til næste niveau med avancerede teknikker og karakterudvikling.',
    longDescription: 'For dig, der allerede mestrer det grundlæggende. I dette kursus dykker vi ned i komplekse stemmer, synkronisering af bevægelser og hvordan man skriver et fængende show. Få adgang til eksklusive interviews med professionelle bugtalere.',
    price: 2499,
    imageUrl: 'https://picsum.photos/seed/course2/600/400',
    videoCount: 15,
    durationHours: 8,
    type: 'digital',
  },
];

/**
 * Mock data for workshops.
 */
export const MOCK_WORKSHOPS: Workshop[] = [
  {
    id: 'work_1',
    name: 'Intro-workshop: Find Din Indre Bugtaler',
    description: 'En 3-timers intensiv workshop, hvor du får de første redskaber til at tale uden at bevæge læberne. Sjovt, interaktivt og for alle!',
    longDescription: 'Har du altid været fascineret af bugtaleri? På denne workshop får du en praktisk introduktion til de grundlæggende principper. Vi arbejder med vejrtrækning, stemmekontrol og de "svære" bogstaver (B, P, M). Du behøver ikke have din egen dukke med, da der vil være øve-dukker til rådighed. En perfekt og uforpligtende måde at prøve kræfter med kunsten på.',
    price: 499,
    imageUrl: 'https://picsum.photos/seed/workshop1/600/400',
    date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // ~30 days from now
    location: 'Kulturhuset, København',
    spotsAvailable: 12,
    type: 'workshop',
  },
  {
    id: 'work_2',
    name: 'Weekend-workshop: Skab Din Karakter',
    description: 'Fordyb dig en hel weekend og lær at udvikle en unik personlighed og stemme til din dukke.',
    longDescription: 'Denne workshop er for dig, der vil tage dit bugtaleri til det næste niveau. Over to dage arbejder vi med karakteropbygning, manuskriptskrivning og samspil mellem dig og din dukke. Medbring din egen dukke eller lån en af os. Inkluderer frokost begge dage og en lille afsluttende optræden for hinanden.',
    price: 1999,
    imageUrl: 'https://picsum.photos/seed/workshop2/600/400',
    date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(), // ~90 days from now
    location: 'Aarhus Teater, Aarhus',
    spotsAvailable: 0, // This workshop is full
    type: 'workshop',
  },
];


/**
 * Mock data for testimonials.
 */
export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    quote: "Sines show var et kæmpe hit til vores søns 7-års fødselsdag! Både børn og voksne var tryllebundet og skraldgrinede fra start til slut. Kan varmt anbefales!",
    author: "Mette Jensen",
    relation: "Mor til August, 7 år",
    sourceUrl: "#", // Placeholder for a real link to e.g. Facebook
  },
  {
    quote: "Vi hyrede Sine til vores firmafest, og det var den bedste beslutning. Hendes voksenshow var intelligent, frækt og utroligt underholdende. En fantastisk isbryder!",
    author: "Lars Thomsen",
    relation: "Eventkoordinator, Tech A/S",
  },
  {
    quote: "Jeg har altid drømt om at lære bugtaleri, og Sines onlinekursus er fantastisk. Pædagogisk, sjovt og nemt at følge. Jeg har allerede givet min første lille optræden for familien.",
    author: "Camilla Nielsen",
    relation: "Kursusdeltager",
    sourceUrl: "#", // Placeholder for a real link
  },
];


/**
 * Mock data for gallery images.
 */
export const MOCK_GALLERY_IMAGES: string[] = [
  'https://picsum.photos/seed/gallery1/500/500',
  'https://picsum.photos/seed/gallery2/500/500',
  'https://picsum.photos/seed/gallery3/500/500',
  'https://picsum.photos/seed/gallery4/500/500',
  'https://picsum.photos/seed/gallery5/500/500',
  'https://picsum.photos/seed/gallery6/500/500',
  'https://picsum.photos/seed/gallery7/500/500',
  'https://picsum.photos/seed/gallery8/500/500',
];

/**
 * Mock data for portfolio items.
 */
export const MOCK_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'port_1',
    type: 'image',
    title: 'Firmafest for Tech A/S',
    description: 'Underholdning for 200 medarbejdere med frække Frits. En aften med masser af grin og overraskelser.',
    imageUrl: 'https://picsum.photos/seed/portfolio1/800/600',
    year: 2023,
  },
  {
    id: 'port_2',
    type: 'video',
    title: 'Augusts 7-års Fødselsdag',
    description: 'Et magisk børneshow, hvor børnene blev en del af forestillingen. Her ses et klip fra showet.',
    imageUrl: 'https://picsum.photos/seed/portfolio2/800/600', // This will be the video thumbnail
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', // Placeholder video
    year: 2022,
  },
  {
    id: 'port_4',
    type: 'image',
    title: 'Juleshow på Børnehospitalet',
    description: 'En hjertevarmende eftermiddag med nisser, julemagi og gaver til børnene.',
    imageUrl: 'https://picsum.photos/seed/portfolio4/800/600',
    year: 2020,
  },
  {
    id: 'port_3',
    type: 'image',
    title: 'Walk-around i Byparken',
    description: 'Spontan gadeunderholdning, der skabte smil og glæde blandt de besøgende på en solrig lørdag.',
    imageUrl: 'https://picsum.photos/seed/portfolio3/800/600',
    year: 2018,
  },
  {
    id: 'port_5',
    type: 'image',
    title: 'Debut på Bakkens Friluftsscene',
    description: 'Et kig tilbage i arkiverne! En ung Sine med sin første professionelle dukke "Pjerrot". Dette show markerede starten på en lang og succesfuld karriere.',
    imageUrl: 'https://picsum.photos/seed/portfolio-retro/800/600?grayscale&blur=1',
    year: 1995,
  },
];