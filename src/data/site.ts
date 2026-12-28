export interface OpeningHour {
  day: string;
  hours: string;
  note?: string;
}

export interface NoticeItem {
  id: string;
  enabled: boolean;
  title: string;
  message: string;
}

export const site = {
  name: 'Jablonski Optic',
  legalName: 'Jablonski Optic e.K.',
  tagline: 'alles klar !',
  claim: 'Perfekt sehen und aussehen.',
  owner: 'Peter Jablonski',
  street: 'Gerhard-Rohlfs-Straße 36B',
  postalCode: '28757',
  city: 'Bremen',
  district: 'Bremen-Vegesack',
  country: 'Deutschland',
  phoneDisplay: '0421 664005',
  phoneHref: 'tel:+49421664005',
  mobileDisplay: '01522 920 7267',
  mobileHref: 'tel:+4915229207267',
  whatsappDisplay: '01522 920 7267',
  whatsappHref:
    'https://wa.me/4915229207267?text=Hallo%20Jablonski%20Optic%2C%20ich%20m%C3%B6chte%20gerne%20einen%20Termin%20anfragen.',
  email: 'jablonski-optic@t-online.de',
  appointmentMailto:
    'mailto:jablonski-optic@t-online.de?subject=Terminanfrage%20bei%20Jablonski%20Optic&body=Hallo%20Team%20Jablonski%20Optic%2C%0A%0Aich%20m%C3%B6chte%20gerne%20einen%20Termin%20vereinbaren.%0A%0AGew%C3%BCnschtes%20Anliegen%20(bitte%20ausw%C3%A4hlen)%3A%20Brillenberatung%20%2F%20PolaSkop-3D%20Sehtest%20%2F%20Kontaktlinsen%20%2F%20Hausbesuch%0AWunschtag%20%26%20Uhrzeit%3A%20%0ATelefonnummer%20f%C3%BCr%20R%C3%BCckfragen%3A%20%0A%0AVielen%20Dank%20und%20freundliche%20Gr%C3%BC%C3%9Fe',
  social: {
    facebook: 'https://www.facebook.com/jablonskioptic/',
    instagram: 'https://www.instagram.com/jablonski.optic',
  },
  maps: {
    googleMapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d38263.52874029443!2d8.59228789421233!3d53.17353852233546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b6d350536debed%3A0x26ba7cf49e482aee!2sJablonski%20Optic!5e0!3m2!1sde!2sde!4v1635868909441!5m2!1sde!2sde',
    googleMapsLink:
      'https://www.google.com/maps/search/?api=1&query=Jablonski+Optic+Gerhard-Rohlfs-Stra%C3%9Fe+36B+28757+Bremen',
    appleMapsLink:
      'https://maps.apple.com/?q=Jablonski+Optic&address=Gerhard-Rohlfs-Stra%C3%9Fe+36B,28757+Bremen,Deutschland',
  },
  openingHours: [
    { day: 'Montag', hours: '09:30 – 13:00 & 14:30 – 18:00' },
    { day: 'Dienstag', hours: '09:30 – 13:00 & 14:30 – 18:00' },
    { day: 'Mittwoch', hours: '09:30 – 13:00', note: 'Nachmittag nach Absprache' },
    { day: 'Donnerstag', hours: '09:30 – 13:00 & 14:30 – 18:00' },
    { day: 'Freitag', hours: '09:30 – 13:00 & 14:30 – 18:00' },
    { day: 'Samstag', hours: 'nach Absprache', note: 'Vormittag' },
  ] satisfies OpeningHour[],
  flexibleHoursNote:
    'Zusätzlich sind wir nach Absprache gerne außerhalb der regulären Öffnungszeiten für Sie da – insbesondere mittwochnachmittags und samstagvormittags. Kommen Sie spontan vorbei oder vereinbaren Sie bequem Ihren Wunschtermin.',
  homeVisitsNote:
    'Für ältere sowie mobilitätseingeschränkte Menschen bieten wir selbstverständlich auch persönliche Hausbesuche in der Umgebung an.',
  legal: {
    vatId: 'DE 155120550',
    chamberName: 'Handwerkskammer Bremen',
    chamberAddress: 'Ansgaritorstraße 24, 28195 Bremen',
    chamberUrl: 'https://www.hwk-bremen.de',
    profession: 'Staatlich geprüfter Augenoptiker und Augenoptikermeister (verliehen in Köln, Deutschland)',
  },
};

/**
 * Zentrale Steuerung für aktuelle Hinweise (z. B. geänderte Öffnungszeiten
 * oder Störung der Telefonleitung). Einfach `enabled: true` setzen, speichern
 * und neu veröffentlichen – schon erscheinen die Hinweise auf der Website.
 */
export const notices: NoticeItem[] = [
  {
    id: 'opening-hours',
    enabled: false,
    title: 'Vorübergehend geänderte Öffnungszeiten',
    message:
      'Bitte beachten Sie unsere vorübergehend geänderten Öffnungszeiten. Bei Fragen erreichen Sie uns jederzeit telefonisch oder per WhatsApp.',
  },
  {
    id: 'phone-outage',
    enabled: false,
    title: 'Hinweis zur Telefonleitung',
    message:
      'Aktuell ist unsere Festnetzleitung gestört. Sie erreichen uns mobil und per WhatsApp unter 01522 920 7267.',
  },
];

export const activeNotices = notices.filter((notice) => notice.enabled);

export const navItems = [
  { label: 'Startseite', href: '/' },
  { label: 'Team', href: '/team' },
  { label: 'PolaSkop 3D', href: '/polaskop' },
  { label: 'Labels', href: '/labels' },
  { label: 'Kontakt', href: '/kontakt' },
];
