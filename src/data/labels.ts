import type { ImageMetadata } from 'astro';
import johannImg from '../assets/label-johann-von-goisern.jpg';
import woodFellasImg from '../assets/label-wood-fellas.jpg';
import rayBanImg from '../assets/label-ray-ban.jpg';

export interface EyewearLabel {
  id: string;
  name: string;
  origin: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: ImageMetadata;
  imageAlt: string;
}

/**
 * Hier lassen sich jederzeit weitere Brillenmarken ergänzen.
 * Einfach einen neuen Eintrag im Array anlegen und das passende Foto in `src/assets/` speichern.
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
