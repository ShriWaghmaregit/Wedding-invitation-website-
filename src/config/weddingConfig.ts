export interface WeddingEventItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venueArea: string;
  attire: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  moment: string;
}

export interface WeddingConfig {
  couple: {
    groomFirstName: string;
    groomFullName: string;
    brideFirstName: string;
    brideFullName: string;
    monogram: string;
    tagline: string;
    cityState: string;
  };
  parents: {
    groomParentsPrefix: string;
    groomParentsNames: string;
    groomGrandparentsNote: string;
    brideParentsPrefix: string;
    brideParentsNames: string;
    brideGrandparentsNote: string;
  };
  opening: {
    image: string;
    imageAlt: string;
    kicker: string;
    subline: string;
    ctaLabel: string;
  };
  ganesha: {
    invocationHeader: string;
    sanskritVerse: string[];
    marathiBlessing: string[];
    englishBlessing: string;
  };
  invitationCard: {
    headerBlessing: string;
    openingLine: string;
    joiningText: string;
    blessingFootnote: string;
  };
  date: {
    /** ISO 8601 date-time with timezone offset for accurate countdown and calendar export */
    isoDate: string;
    endIsoDate: string;
    /** Exact display text from reference invitation */
    displayDay: string;
    displayDate: string;
    muhuratTime: string;
    calendarTitle: string;
    calendarDescription: string;
  };
  scratchCard: {
    kicker: string;
    promptText: string;
    helperText: string;
    revealedKicker: string;
    revealedHeadline: string;
    revealedDateLine: string;
    revealedMessage: string;
  };
  story: {
    kicker: string;
    title: string;
    leadQuote: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    milestones: Array<{ year: string; label: string }>;
  };
  events: WeddingEventItem[];
  venue: {
    kicker: string;
    title: string;
    /** Editable placeholder venue details — replace with your actual wedding venue */
    name: string;
    addressLines: string[];
    cityPostal: string;
    landmarkNote: string;
    /** Query used for Google Maps embed & directions link */
    mapQuery: string;
    googleMapsUrl: string;
    directionsUrl: string;
  };
  contact: {
    whatsappNumber: string;
    whatsappDisplay: string;
    whatsappPrefillMessage: string;
    email: string;
    groomInstagram?: string;
    brideInstagram?: string;
    weddingHashtag: string;
  };
  intro: {
    laceBackdropImage: string;
    waxSealImage: string;
    ganeshVideoSrc: string;
    topLabel: string;
    buttonLabel: string;
    skipLabel: string;
    subtitle: string;
  };
  rsvp: {
    kicker: string;
    title: string;
    subtitle: string;
    respondByNote: string;
  };
  footer: {
    auspiciousText: string;
    closingNote: string;
    creditPrefix: string;
    creditBrand: string;
  };
  gallery: GalleryPhoto[];
}

/**
 * CENTRALIZED WEDDING CONFIGURATION
 * Edit any field below to personalize names, parents, dates, events, venue, photos, and contacts.
 */
export const weddingConfig: WeddingConfig = {
  couple: {
    groomFirstName: 'Jayvardhan',
    groomFullName: 'Jayvardhan Deshmukh',
    brideFirstName: 'Anushka',
    brideFullName: 'Anushka Kulkarni',
    monogram: 'J & A',
    tagline: 'Two hearts, one timeless promise',
    cityState: 'Pune, Maharashtra',
  },
  parents: {
    groomParentsPrefix: 'Son of',
    groomParentsNames: 'Smt. Vasudha & Shri Rajendra Deshmukh',
    groomGrandparentsNote: 'With the blessings of Late Shri Dattatray & Smt. Sunanda Deshmukh',
    brideParentsPrefix: 'Daughter of',
    brideParentsNames: 'Smt. Madhuri & Shri Pradeep Kulkarni',
    brideGrandparentsNote: 'With the blessings of Shri Prabhakar & Smt. Sulabha Kulkarni',
  },
  opening: {
    image: '/src/assets/images/wedding_entrance_arch_1796486996166.jpg',
    imageAlt:
      'Carved wooden Indian wedding entrance archway adorned with white flowing fabric, blush pink roses, green foliage, and warm fairy lights',
    kicker: 'You Are Cordially Invited To The Royal Wedding Of',
    subline: 'Sunday · 14th December 2026 · Pune, Maharashtra',
    ctaLabel: 'Open Invitation',
  },
  ganesha: {
    invocationHeader: '|| श्री गणेशाय नमः ||',
    sanskritVerse: [
      'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।',
      'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
    ],
    marathiBlessing: [
      'शुभमंगल सावधान — ईश्वराच्या कृपेने व वडीलधाऱ्यांच्या आशीर्वादाने,',
      'जयवर्धन आणि अनुष्का यांच्या शुभविवाह सोहळ्यास आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय आहे.',
    ],
    englishBlessing:
      'Invoking the sacred grace of Lord Ganesha as our families come together in love, gratitude, and timeless tradition to celebrate a new beginning.',
  },
  invitationCard: {
    headerBlessing: 'With the blessings of our elders & loved ones',
    openingLine: 'Together with their families, joyfully invite your gracious presence to celebrate the wedding of',
    joiningText: 'with',
    blessingFootnote:
      'Your presence and warm blessings are the most cherished gift as they step into a lifetime of togetherness.',
  },
  date: {
    isoDate: '2026-12-14T11:30:00+05:30',
    endIsoDate: '2026-12-14T22:30:00+05:30',
    displayDay: 'SUNDAY',
    displayDate: '14th December 2026',
    muhuratTime: 'Shubh Muhurat · 11:30 AM IST',
    calendarTitle: 'Wedding of Jayvardhan & Anushka',
    calendarDescription:
      'Join us to celebrate the royal wedding of Jayvardhan & Anushka. Ceremonies begin with the morning Wedding Rituals followed by the Baraat, Main Celebration, and Reception Gala.',
  },
  scratchCard: {
    kicker: 'A Little Surprise For You',
    promptText: 'SCRATCH TO REVEAL',
    helperText: 'Gently rub the rose foil with your finger or cursor',
    revealedKicker: 'Save The Auspicious Day',
    revealedHeadline: 'Jayvardhan & Anushka Are Getting Married!',
    revealedDateLine: 'Sunday, 14th December 2026 · 11:30 AM',
    revealedMessage:
      'We cannot wait to celebrate love, laughter, music, and sacred vows with you beneath the winter sky.',
  },
  story: {
    kicker: 'HOW IT ALL BEGAN',
    title: 'Our Story',
    leadQuote: 'Some meetings feel less like coincidence and more like coming home.',
    paragraphs: [
      'What began over a quiet monsoon evening conversation and shared laughter soon blossomed into an effortless companionship rooted in warmth, family, and mutual admiration.',
      'Through sunlit travels, festive gatherings, and countless cups of filter coffee, Jayvardhan and Anushka discovered that the finest moments in life are simply the ones spent side by side.',
      'Now, surrounded by the heritage, grace, and blessings of everyone they hold dear, they are ready to write their forever chapter together.',
    ],
    image: '/src/assets/images/couple_our_story_1796486997368.jpg',
    imageAlt:
      'Jayvardhan and Anushka smiling together in pastel blush and ivory royal Indian wedding attire beneath a sunlit sandstone arch',
    milestones: [
      { year: '2023', label: 'First Coffee & Conversation' },
      { year: '2025', label: 'The Royal Proposal' },
      { year: '2026', label: 'Forever Begins' },
    ],
  },
  events: [
    {
      id: 'wedding-ceremony',
      title: 'Wedding Ceremony',
      subtitle: 'Sacred Vows & Saptapadi',
      date: '14th December 2026',
      time: '11:30 AM Onwards',
      venueArea: 'The Sandstone Courtyard Mandap',
      attire: 'Traditional Silk & Pastel Ethnic',
      description:
        'Beneath a floral canopy of blush roses and fragrant mogra, witness the sacred Mangalashtak, Antarpat, and seven vows uniting two souls in timeless grace.',
      image: '/src/assets/images/event_ceremony_mandap_1796486998016.jpg',
      imageAlt:
        'Royal Indian wedding mandap decorated with ivory silk drapes, blush roses, mogra jasmine garlands, and brass diyas',
    },
    {
      id: 'baraat',
      title: 'Baraat',
      subtitle: 'The Royal Groom Procession',
      date: '14th December 2026',
      time: '4:00 PM Onwards',
      venueArea: 'Heritage Courtyard Promenade',
      attire: 'Festive Royal Indian Wear',
      description:
        'Step into the rhythm of dhol, brass melodies, and showered rose petals as Jayvardhan arrives in regal splendour with joyful dancing family and friends.',
      image: '/src/assets/images/event_baraat_procession_1796487000118.jpg',
      imageAlt:
        'Royal Indian wedding Baraat procession at golden hour with groom on a decorated white mare surrounded by joyful family and floral umbrellas',
    },
    {
      id: 'main-celebration',
      title: 'Main Wedding Celebration',
      subtitle: 'Varmala & Evening Soirée',
      date: '14th December 2026',
      time: '6:30 PM Onwards',
      venueArea: 'The Lantern & Floral Courtyard',
      attire: 'Ivory, Blush & Antique Gold',
      description:
        'As dusk settles over the heritage arches, gather under glowing chandeliers and fairy lights for the floral Varmala exchange, music, and celebratory toasts.',
      image: '/src/assets/images/event_celebration_sangeet_1796486999839.jpg',
      imageAlt:
        'Twilight heritage palace courtyard glowing with fairy lights, floral chandeliers, and candlelit sandstone arches',
    },
    {
      id: 'reception',
      title: 'Reception',
      subtitle: 'Grand Royal Dinner Gala',
      date: '14th December 2026',
      time: '8:00 PM Onwards',
      venueArea: 'The Grand Heritage Ballroom',
      attire: 'Formal Indian & Evening Elegance',
      description:
        'Conclude the celebrations over a curated royal feast, warm conversations, and heartfelt blessings beneath crystal chandeliers and cascading blush florals.',
      image: '/src/assets/images/event_reception_gala_1796487004006.jpg',
      imageAlt:
        'Grand royal Indian wedding reception pavilion with crystal chandeliers, ivory linen tables, candles, and cascading blush pink rose arrangements',
    },
  ],
  venue: {
    kicker: 'FIND YOUR WAY TO US',
    title: 'The Venue',
    name: 'Royal Heritage Courtyard & Lawns',
    addressLines: [
      'Heritage Pavilion Estate (Editable Venue Address)',
      'Baner – Pashan Estate Road, Pune',
    ],
    cityPostal: 'Maharashtra 411045, India',
    landmarkNote: 'Valet parking and hospitality concierge available at the main teakwood entrance gate.',
    mapQuery: 'Pune, Maharashtra, India',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pune,+Maharashtra,+India',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Pune,+Maharashtra,+India',
  },
  contact: {
    whatsappNumber: '919800000000',
    whatsappDisplay: '+91 98000 00000',
    whatsappPrefillMessage:
      'Warm greetings! Reaching out regarding Jayvardhan & Anushka’s wedding celebration on 14th December 2026.',
    email: 'celebrations@jayvardhananushka.example',
    groomInstagram: 'https://instagram.com',
    brideInstagram: 'https://instagram.com',
    weddingHashtag: '#JayvardhanWedsAnushka',
  },
  intro: {
    laceBackdropImage: '/src/assets/images/envelope_lace_bg_1797045499134.jpg',
    waxSealImage: '/om-wax-seal.png',
    ganeshVideoSrc: '/ganesh-invitation.mp4',
    topLabel: 'ROYAL WEDDING INVITATION',
    buttonLabel: 'TAP TO OPEN',
    skipLabel: 'Skip Intro',
    subtitle: 'Jayvardhan & Anushka',
  },
  rsvp: {
    kicker: 'KINDLY RESPOND',
    title: 'Celebrate With Us',
    subtitle:
      'Your gracious presence will make our celebration truly complete. Please share your attendance details below so our families may welcome you warmly.',
    respondByNote: 'Kindly respond by 5th December 2026',
  },
  footer: {
    auspiciousText: 'शुभ विवाह',
    closingNote: 'With love and warmth from the Deshmukh & Kulkarni families',
    creditPrefix: 'Crafted with love by',
    creditBrand: 'Royal Heirloom Invites',
  },
  gallery: [
    {
      id: 'gal-1',
      src: '/src/assets/images/couple_our_story_1796486997368.jpg',
      caption: 'Jayvardhan & Anushka — Golden Hour Portrait',
      moment: 'Our Story',
    },
    {
      id: 'gal-2',
      src: '/src/assets/images/wedding_entrance_arch_1796486996166.jpg',
      caption: 'The Carved Teakwood & Floral Entrance Archway',
      moment: 'Welcome',
    },
    {
      id: 'gal-3',
      src: '/src/assets/images/event_ceremony_mandap_1796486998016.jpg',
      caption: 'Morning Mandap in Blush Roses & Mogra',
      moment: 'Wedding Ceremony',
    },
    {
      id: 'gal-4',
      src: '/src/assets/images/event_baraat_procession_1796487000118.jpg',
      caption: 'The Royal Baraat Procession at Golden Hour',
      moment: 'Baraat',
    },
    {
      id: 'gal-5',
      src: '/src/assets/images/event_celebration_sangeet_1796486999839.jpg',
      caption: 'Candlelit Courtyard & Floral Chandeliers',
      moment: 'Main Celebration',
    },
    {
      id: 'gal-6',
      src: '/src/assets/images/event_reception_gala_1796487004006.jpg',
      caption: 'Grand Royal Reception Gala',
      moment: 'Reception',
    },
  ],
};
