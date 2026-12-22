export interface Celebrant {
  id: string;
  name: string;
  role: string;
  department: string;
  birthDate: string; // Display format, e.g. "12 Tháng 01"
  shortIntro: string;
  personalWish: string;
  candleWish: string;
  portraitUrl: string;
  accentColor: string;
  accentSoft: string;
  monogram: string;
  quote: string;
}

export interface TimelineItem {
  id: string;
  time: string;
  title: string;
  description: string;
  icon: 'welcome' | 'camera' | 'toast' | 'cake' | 'dining' | 'sparkles';
}

export interface EventPalette {
  burgundy: string;
  burgundyDeep: string;
  cream: string;
  creamWarm: string;
  champagne: string;
  champagneLight: string;
  dustyRose: string;
  ink: string;
}

export interface EventConfig {
  eventName: string;
  tagline: string;
  subtitle: string;
  heroQuote: string;
  companyName: string;
  companyLogoText: string;
  companyLogoUrl?: string;
  heroImageUrl: string;
  envelope: {
    teaser: string;
    buttonLabel: string;
    sealText: string;
    editionLabel: string;
  };
  invitation: {
    salutation: string;
    guestGroup: string;
    message: string;
    dateDisplay: string;
    timeDisplay: string;
    venueName: string;
    venueAddress: string;
    dressCode: string;
    dressCodeColors: { name: string; hex: string }[];
    googleMapsUrl: string;
  };
  dateTime: {
    /** ISO 8601 string with +07:00 offset for Asia/Ho_Chi_Minh */
    startIso: string;
    endIso: string;
    timezone: string;
    startedMessage: string;
  };
  audio: {
    /** Optional URL to a royalty-free MP3/OGG track. If empty, uses the built-in Web Audio warm ambient piano melody. */
    backgroundMusicUrl: string;
    trackTitle: string;
    defaultVolume: number;
  };
  palette: EventPalette;
  celebrants: [Celebrant, Celebrant, Celebrant, Celebrant];
  timeline: TimelineItem[];
  departments: string[];
  initialWishes: WishEntry[];
}

export interface WishEntry {
  id: string;
  sender_name: string;
  recipient_id: string; // celebrant id or 'all'
  recipient_label: string;
  message: string;
  created_at: string;
  is_mine?: boolean;
}

export interface RsvpEntry {
  id: string;
  full_name: string;
  department: string;
  attending: boolean;
  guest_count: number;
  note: string;
  created_at: string;
}
