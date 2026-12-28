import type { ImageMetadata } from 'astro';
import johannImg from '../assets/label-johann-von-goisern.jpg';
import woodFellasImg from '../assets/label-wood-fellas.jpg';
import rayBanImg from '../assets/label-ray-ban.jpg';
import axelSImg from '../assets/label-axel-s.jpg';
import bellingerImg from '../assets/label-bellinger.jpg';
import julboImg from '../assets/label-julbo.jpg';
import braunClassicsImg from '../assets/label-braun-classics.jpg';
import carreraImg from '../assets/label-carrera.jpg';

export interface EyewearLabel {
  id: string;
  name: string;
  origin: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: ImageMetadata;
  imageAlt: string;
  imagePosition?: string;
}

/**
 * Die drei großen Spotlight-Labels (auch als Vorschau auf der Startseite).
 * Hier lassen sich jederzeit weitere Brillenmarken ergänzen.
 */
export const eyewearLabels: EyewearLabel[] = [
  {
    id: 'johann-von-goisern',
    name: 'Johann von Goisern',
    origin: 'Österreich',
    tagline: 'Wenn bunt nicht bunt genug ist!',
    description:
      'Handgefertigte Mehrschicht-Acetatfassungen mit unverwechselbarem Farbspiel. Jede Brille entsteht in liebevoller Kleinarbeit im Salzkammergut und setzt klare, lebensfrohe Akzente – ohne sich aufzudrängen.',
    highlights: ['Ausdrucksstarkes Schicht-Acetat', 'Handarbeit aus Österreich', 'Starke Persönlichkeit'],
    image: johannImg,
    imageAlt: 'Farbenfrohe Acetatbrillen von Johann von Goisern in Rot-Orange und Petrol',
  },
  {
    id: 'wood-fellas',
    name: 'Wood Fellas',
    origin: 'München',
    tagline: 'Damit bist du nicht auf dem Holzweg.',
    description:
      'Urbane Silhouetten treffen auf warme Naturmaterialien: Ausgewählte Hölzer und fein gearbeitete Bügeldetails machen jede Wood-Fellas-Brille angenehm leicht, markant und haptisch besonders.',
    highlights: ['Natürliche Holzakzente', 'Angenehm leichtes Tragegefühl', 'Eigenständiges Design'],
    image: woodFellasImg,
    imageAlt: 'Detailaufnahme einer Wood-Fellas-Brille mit hellem Holzbügel und Metall-Inlay',
  },
  {
    id: 'ray-ban',
    name: 'Ray-Ban',
    origin: 'Klassiker',
    tagline: 'Zu Ray-Ban muss man nichts sagen.',
    description:
      'Zeitlose Ikonen, die seit Jahrzehnten Korrektions- und Sonnenbrillen prägen. Ob klassische Wayfarer-Anmutung oder schlanke Alltagsvariante – wir verglasen Ihr Wunschmodell präzise in Ihrer Sehstärke.',
    highlights: ['Ikonische Formen', 'Korrektions- & Sonnenbrillen', 'Zuverlässiger Klassiker'],
    image: rayBanImg,
    imageAlt: 'Ray-Ban Korrektions- und Sonnenbrillen getragen in stimmungsvollem Licht',
  },
];

/**
 * Weitere ausgewählte Lieblingslabels mit eigenen Slogans und Bildmotiven.
 */
export const taglineLabels: EyewearLabel[] = [
  {
    id: 'axel-s',
    name: 'Axel S.',
    origin: 'Deutschland',
    tagline: 'Bringt Farbe in dein Leben!',
    description:
      'Lebendige Farbkombinationen, feine Details und hoher Tragekomfort für alle, die sich mit ihrer Brille bewusst und fröhlich zeigen möchten.',
    highlights: ['Frische Farben', 'Hoher Komfort'],
    image: axelSImg,
    imageAlt: 'Lächelnde Frau mit farbenfroher Brillenfassung von Axel S.',
    imagePosition: 'object-top',
  },
  {
    id: 'bellinger',
    name: 'Bellinger',
    origin: 'Dänemark',
    tagline: 'Design that makes you feel!',
    description:
      'Skandinavisches Brillenhandwerk mit mutigen Linien, überraschenden Farbübergängen und einer markanten Formensprache.',
    highlights: ['Skandinavisches Design', 'Markante Formen'],
    image: bellingerImg,
    imageAlt: 'Frau mit ausdrucksstarker Brille von Bellinger vor warmem Orange-Rot',
    imagePosition: 'object-top',
  },
  {
    id: 'julbo',
    name: 'Julbo',
    origin: 'Frankreich',
    tagline: 'Jenseits aller Grenzen.',
    description:
      'Spezialisiert auf Outdoor- und Sportbrillen mit verlässlichem Sonnenschutz, sicherem Sitz und kontraststarkem Sehen – auch in Ihrer Sehstärke.',
    highlights: ['Outdoor & Sport', 'Starker Sonnenschutz'],
    image: julboImg,
    imageAlt: 'Bergsportler mit verspiegelter Sportsonnenbrille von Julbo',
    imagePosition: 'object-center',
  },
  {
    id: 'braun-classics',
    name: 'Braun Classics',
    origin: 'Deutschland',
    tagline: 'Mehr Retro geht nicht!',
    description:
      'Zeitlose Vintage-Formen mit fein abgestimmten Acetat- und Metallfassungen – inspiriert von klassischen Brillenikonen aus München.',
    highlights: ['Zeitloser Retro-Look', 'Feine Verarbeitung'],
    image: braunClassicsImg,
    imageAlt: 'Runde Braun-Classics-Brille auf einem geprägten schwarzen Etui',
    imagePosition: 'object-center',
  },
  {
    id: 'carrera',
    name: 'Carrera',
    origin: 'Italien',
    tagline: 'Schnell und sportlich.',
    description:
      'Dynamische Silhouetten und kontrastreiche Akzente für einen aktiven Alltag – leicht, robust und unverkennbar im Auftritt.',
    highlights: ['Sportliche Linie', 'Robuste Qualität'],
    image: carreraImg,
    imageAlt: 'Schwarze Carrera-Brille mit roten Bügelakzenten auf einem dunklen Etui',
    imagePosition: 'object-center',
  },
];

/**
 * Weitere Marken, die wir regelmäßig oder saisonal in unserem Sortiment führen.
 */
export const additionalBrands: string[] = [
  'Silhouette',
  'Oakley',
  'Marc Cain',
  'Goldfinch',
  'Tommy Hilfiger',
  'Neubau',
  'Titanflex',
  'JOOP!',
  'SEA2SEE',
  'Na und?',
  'Black Forest',
  'JOS.',
  'Switch-it',
];
