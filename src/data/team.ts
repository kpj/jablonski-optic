import type { ImageMetadata } from 'astro';
import bettinaPortrait from '../assets/team-bettina.png';
import peterPortrait from '../assets/team-peter.png';
import bettinaSignature from '../assets/signature-bettina.png';
import peterSignature from '../assets/signature-peter.png';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  portrait: ImageMetadata;
  portraitAlt: string;
  signature: ImageMetadata;
  signatureAlt: string;
  bio: string;
  focus: string[];
}

export const teamMembers: TeamMember[] = [
  {
    id: 'bettina',
    name: 'Bettina Bogner-Jablonski',
    role: 'Augenoptikermeisterin',
    portrait: bettinaPortrait,
    portraitAlt: 'Porträt von Bettina Bogner-Jablonski, Augenoptikermeisterin',
    signature: bettinaSignature,
    signatureAlt: 'Unterschrift von Bettina Bogner-Jablonski',
    bio: 'Mit einem sicheren Gespür für Farben, Formen und Gesichtsproportionen nimmt sich Bettina Bogner-Jablonski bewusst Zeit für jede einzelne Brille. Ihr Ziel ist es, dass Sie sich nicht nur auf den ersten Blick wiedererkennen, sondern sich mit Ihrer neuen Fassung jeden Tag wohlfühlen.',
    focus: ['Typgerechte Brillenberatung', 'Auswahl individueller Fassungen', 'Persönliche Betreuung'],
  },
  {
    id: 'peter',
    name: 'Peter Jablonski',
    role: 'Augenoptikermeister & Inhaber',
    portrait: peterPortrait,
    portraitAlt: 'Porträt von Peter Jablonski, Augenoptikermeister und Inhaber',
    signature: peterSignature,
    signatureAlt: 'Unterschrift von Peter Jablonski',
    bio: 'Als staatlich geprüfter Augenoptiker und Augenoptikermeister verbindet Peter Jablonski handwerkliche Präzision mit moderner Messtechnik. Von der entspannten PolaSkop-3D Augenglasbestimmung bis zur feinen Anpassung im Geschäft – oder direkt bei Ihnen zu Hause.',
    focus: ['PolaSkop-3D Augenglasbestimmung', 'Werkstatt & Präzisionsanpassung', 'Hausbesuche in Bremen-Nord'],
  },
];
