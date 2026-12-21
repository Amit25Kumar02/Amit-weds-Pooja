export type Language = "hi" | "en" | "hinglish";

export type ThemePresetId =
  | "maroon-gold"
  | "phulkari"
  | "sarson-field"
  | "rajasthani-palace"
  | "soft-peach";

export interface LocalizedText {
  hi: string;
  en: string;
  hinglish: string;
}

export interface FamilySideConfig {
  familyName: string;
  gotra?: string | null;
  gaon?: string | null;
  father?: string | null;
  mother?: string | null;
  dadaDadi?: string | null;
  nanaNani?: string | null;
  tauTayi?: string | null;
  chachaChachi?: string | null;
  mamaMami?: string | null;
  fufaBua?: string | null;
  jijaJiji?: string | null;
  siblings?: string | null;
}

export interface VenueConfig {
  venueName?: string | null;
  address?: string | null;
  city?: string | null;
  landmark?: string | null;
  mapsLink?: string | null;
  embedMapUrl?: string | null;
  parkingNote?: string | null;
}

export type EventIconType =
  | "roka"
  | "bhaat"
  | "mata"
  | "haldi"
  | "mehndi"
  | "sangeet"
  | "banna"
  | "ghudchadi"
  | "bhojan"
  | "baraat"
  | "milni"
  | "jaimala"
  | "pheras"
  | "vidai"
  | "reception";

export interface WeddingEventConfig {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  date: string | null; // Format: "YYYY-MM-DD" or null if not finalized
  startTime: string | null; // 24h format "HH:MM" (e.g., "12:00", "20:00") or null
  endTime: string | null; // 24h format "HH:MM" or null
  endsNextDay?: boolean;
  timeOfDay: "day" | "evening" | "night";
  locationRef: "groomHome" | "brideVenue";
  hostSide: "var" | "vadhu";
  isMainDay?: boolean;
  dressCode?: LocalizedText | null;
  note?: LocalizedText | null;
  icon: EventIconType;
  enabled: boolean;
}

export interface ContactPerson {
  name: string;
  relation: LocalizedText;
  phone: string;
  whatsapp?: boolean;
}

export interface HotelInfo {
  name: string;
  distance?: string | null;
  note?: string | null;
}

export interface WeddingConfig {
  groomName: string;
  brideName: string;
  weddingDate: string | null; // Main wedding date "YYYY-MM-DD" or null
  themePreset: ThemePresetId;
  hashtag: string;
  countdownTarget: "bhojan" | "baraat" | "firstEvent";
  whatsappConfirmNumber: string | null; // Digits with country code, e.g. "919876543210"
  shlok: {
    sanskrit: string;
    transliteration: string;
    meaning: LocalizedText;
  };
  varPaksh: FamilySideConfig;
  vadhuPaksh: FamilySideConfig;
  groomHome: VenueConfig | null;
  brideVenue: VenueConfig | null;
  baraatLogistics: {
    travelNote?: LocalizedText | null;
    distanceKm?: number | null;
    travelTime?: string | null;
    assemblyPoint?: LocalizedText | null;
    assemblyTime?: string | null;
    vehicleNote?: LocalizedText | null;
    coordinatorName?: string | null;
    coordinatorPhone?: string | null;
    bhojanParkingNote?: LocalizedText | null;
  } | null;
  travelInfo: {
    railwayStation?: string | null;
    busStand?: string | null;
    airport?: string | null;
    hotels?: HotelInfo[];
  } | null;
  contacts: ContactPerson[];
  littleStars?: {
    names: string[];
    message?: LocalizedText | null;
  } | null;
  events: WeddingEventConfig[];
  features: {
    enableMusic: boolean;
    enablePetals: boolean;
    showEnvelopeIntro: boolean;
    showDiyaLoader: boolean;
  };
}

export const weddingConfig: WeddingConfig = {
  groomName: "Amit Kumar",
  brideName: "Pooja",
  weddingDate: "2027-01-19", // Set to "YYYY-MM-DD" once finalized, e.g., "2026-12-15"
  themePreset: "maroon-gold",
  hashtag: "#AmitWedsPooja",
  countdownTarget: "bhojan",
  whatsappConfirmNumber: "918053571572", // WhatsApp number with country code

  littleStars: {
    names: ["Yashika", "Maanit"],
    message: {
      hi: "हमारे परिवार की खुशियों और शादी के जश्न में ज़रूर-ज़रूर पधारना जी!",
      en: "Please join us to bless the couple—we can't wait to welcome you!",
      hinglish: "म्हारे घर के ब्याह में ज़रूर-ज़रूर पधारियो जी, थारा इंतज़ार रहेगा!",
    },
  },

  shlok: {
    sanskrit:
      "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
    transliteration:
      "Vakratunda Mahakaya Suryakoti Samaprabha |\nNirvighnam Kuru Me Deva Sarva-Karyeshu Sarvada ||",
    meaning: {
      hi: "हे वक्रतुण्ड महाकाय श्रीगणेश, हमारे सभी मांगलिक कार्य सदैव निर्विघ्न एवं शुभता के साथ संपन्न हों।",
      en: "Marriages are made in heaven but celebrated on earth — may Lord Ganesha bless this sacred union without obstacles.",
      hinglish:
        "हे विघ्नहर्ता श्रीगणेश, म्हारे सारे मांगलिक काम सदा निर्विघ्न अर शुभता तै पूरे हों।",
    },
  },

  varPaksh: {
    familyName: "Dhatterwal Family",
    gotra: "Dhatterwal",
    gaon: "Vill. Chitain (Tohana-Fatehabad), Haryana",
    father: "Sh. Basau Ram Dhatterwal",
    mother: "Smt. Guddi Devi",
    dadaDadi: "Smt. Reshma Devi (W/o Late Sh. Tek Ram Dhatterwal)",
  },

  vadhuPaksh: {
    familyName: "Reddu Family",
    gotra: "Reddu",
    gaon: "Balak (Barwala-Hisar), Haryana",
    father: "Sh. Virender Reddu",
    mother: "Smt. Sunita Devi",
    dadaDadi: null,
    siblings: null,
  },

  groomHome: {
    venueName: "Dhatterwal Residence",
    address: "Vill. Chitain (Tohana-Fatehabad)",
    city: "Haryana",
    landmark: "Main Chowk",
    mapsLink:
      "https://www.google.com/maps/place/HW57%2B8C8,+Haryana+125113,+India/@29.557485,75.917858,1515m/data=!3m1!1e3!4m15!1m8!3m7!1s0x39118fb6c673228f:0x909776ab5ac62b13!2sChitan,+Haryana,+India!3b1!8m2!3d29.5497837!4d75.9405178!16s%2Fg%2F12hl6800z!3m5!1s0x39118f9227e4ed61:0x5a4af4990caac632!8m2!3d29.5583053!4d75.9136268!16s%2Fg%2F11tf9xkjtp?hl=en-US&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    embedMapUrl:
      "https://www.google.com/maps?q=29.5583053,75.9136268&z=16&output=embed",
    parkingNote: "Ghar ke paas khule maidan mein gaadiyon ki parking ka intezaam rahega.",
  },

  brideVenue: {
    // venueName: "",
    address: "Vill. Balak",
    city: "Barwala-Hisar, Haryana",
    landmark: null,
    mapsLink: null,
    embedMapUrl: null,
    parkingNote: null,
  },

  baraatLogistics: {
    travelNote: {
      hi: "बारात ग्राम चितैन (टोहाना-फतेहाबाद) से बालक (बरवाला-हिसार) के लिए पूरे हर्षोल्लास के साथ रवाना होगी।",
      en: "The Baraat will depart from Vill. Chitain (Tohana-Fatehabad) to Balak (Barwala-Hisar) with full celebration.",
      hinglish:
        "बारात गाँव चितैन (टोहाना-फतेहाबाद) तै बालक (बरवाला-हिसार) खातर धूम-धाम तै रवाना होगी।",
    },
    distanceKm: null, // e.g., 45
    travelTime: null, // e.g., "1 hr 15 mins"
    assemblyPoint: {
      hi: "वर निवास — ग्राम चितैन (टोहाना-फतेहाबाद)",
      en: "Groom's Residence — Vill. Chitain (Tohana-Fatehabad)",
      hinglish: "वर निवास — गाँव चितैन (टोहाना-फतेहाबाद)",
    },
    assemblyTime: "18:30",
    vehicleNote: {
      hi: "सभी बारातियों के लिए कारों का समुचित प्रबंध रहेगा।",
      en: "Cars will be arranged for all Baraatis from the groom's residence.",
      hinglish:
        "सारे बारातियाँ खातर कारों का पूरा इंतज़ाम घर तै ए रहेगा।",
    },
    coordinatorName: "Sh. Basau Ram Dhatterwal",
    coordinatorPhone: "+91 94674 90707",
    bhojanParkingNote: {
      hi: "दिन के भोजन के समय मुख्य मार्ग के पास पार्किंग की व्यवस्था उपलब्ध रहेगी।",
      en: "Dedicated parking near the main road will be available during the afternoon Bhojan.",
      hinglish:
        "दिन के भोज के टैम घर के पास पार्किंग का पूरा इंतज़ाम रहेगा।",
    },
  },

  travelInfo: {
    railwayStation: "Gajuwala Railway Station",
    busStand: "Bithmara Bus Stand",
    airport: null,
    hotels: [],
  },

  contacts: [
    {
      name: "Sh. Basau Ram Dhatterwal",
      relation: {
        hi: "वर पक्ष (पिताजी)",
        en: "Groom's Father",
        hinglish: "वर पक्ष (बाबूजी)",
      },
      phone: "+91 94674 90707",
      whatsapp: true,
    },
    {
      name: "Amandeep",
      relation: {
        hi: "बड़ा भाईk",
        en: "Elder Brother",
        hinglish: "बड़ा भाई",
      },
      phone: "+91 97281 35729",
      whatsapp: true,
    },
    {
      name: "Amit Kumar",
      relation: {
        hi: "दूल्हा",
        en: "Groom",
        hinglish: "दूल्हा",
      },
      phone: "+91 80535 71572",
      whatsapp: true,
    },
  ],

  events: [
    {
      id: "roka-tilak",
      name: {
        hi: "रोका एवं तिलक",
        en: "Roka & Tilak",
        hinglish: "रोका / तिलक",
      },
      subtitle: {
        hi: "शुभ सगाई व तिलक रस्म",
        en: "Auspicious Engagement & Tilak Ceremony",
        hinglish: "शुभ सगाई अर तिलक",
      },
      date: null,
      startTime: null,
      endTime: null,
      timeOfDay: "day",
      locationRef: "groomHome",
      hostSide: "var",
      dressCode: {
        hi: "पारंपरिक परिधान",
        en: "Traditional Indian",
        hinglish: "पारंपरिक पहरावा",
      },
      note: null,
      icon: "roka",
      enabled: true,
    },
    {
      id: "bhaat-mayra",
      name: {
        hi: "भात / मायरा",
        en: "Bhaat / Mayra",
        hinglish: "भात / मायरा",
      },
      subtitle: {
        hi: "ननिहाल पक्ष द्वारा शुभ भात स्वागत",
        en: "Maternal Uncle's Traditional Blessing",
        hinglish: "ननिहाल पक्ष का शुभ भात",
      },
      date: null,
      startTime: null,
      endTime: null,
      timeOfDay: "day",
      locationRef: "groomHome",
      hostSide: "var",
      dressCode: {
        hi: "पारंपरिक हरियाणवी / पीला-लाल परिधान",
        en: "Traditional Festive Attire",
        hinglish: "हरियाणवी / पीला-लाल पहरावा",
      },
      note: null,
      icon: "bhaat",
      enabled: true,
    },
    {
      id: "mata-pujan",
      name: {
        hi: "माता पूजन / कुआँ पूजन",
        en: "Mata Pujan / Kuan Pujan",
        hinglish: "माता पूजन / कुआँ पूजन",
      },
      subtitle: {
        hi: "कुलदेवी एवं मंगल गीत रस्म",
        en: "Sacred Ancestral & Folk Prayer",
        hinglish: "कुलदेवी पूजा अर मंगल गीत",
      },
      date: null,
      startTime: null,
      endTime: null,
      timeOfDay: "day",
      locationRef: "groomHome",
      hostSide: "var",
      dressCode: null,
      note: null,
      icon: "mata",
      enabled: true,
    },
    {
      id: "tel-batna",
      name: {
        hi: "तेल-बटना (हल्दी)",
        en: "Tel-Batna (Haldi)",
        hinglish: "तेल-बटना (हल्दी)",
      },
      subtitle: {
        hi: "शुभ हल्दी एवं उबटन रस्म",
        en: "Sacred Turmeric & Oil Blessing",
        hinglish: "शुभ हल्दी अर बटना रस्म",
      },
      date: null,
      startTime: null,
      endTime: null,
      timeOfDay: "day",
      locationRef: "groomHome",
      hostSide: "var",
      dressCode: {
        hi: "पीला परिधान",
        en: "Shades of Yellow",
        hinglish: "पीला पहरावा",
      },
      note: null,
      icon: "haldi",
      enabled: true,
    },
    {
      id: "mehndi",
      name: {
        hi: "मेहंदी उत्सव",
        en: "Mehndi Celebration",
        hinglish: "मेहंदी",
      },
      subtitle: {
        hi: "हाथों में शगुन की मेहंदी",
        en: "Henna & Folk Songs",
        hinglish: "शगुन की मेहंदी अर गीत",
      },
      date: null,
      startTime: null,
      endTime: null,
      timeOfDay: "day",
      locationRef: "groomHome",
      hostSide: "var",
      dressCode: {
        hi: "हरा / मेहंदी रंग",
        en: "Shades of Green",
        hinglish: "हरा रंग",
      },
      note: null,
      icon: "mehndi",
      enabled: true,
    },
    {
      id: "ladies-sangeet",
      name: {
        hi: "लेडीज़ संगीत / डीजे नाइट",
        en: "Ladies Sangeet / DJ Night",
        hinglish: "लेडीज़ संगीत / डीजे नाइट",
      },
      subtitle: {
        hi: "लोकगीत, नृत्य एवं उत्सव की शाम",
        en: "Evening of Folk Music & Dance",
        hinglish: "हरियाणवी गीत, नाच अर जश्न",
      },
      date: null,
      startTime: null,
      endTime: null,
      timeOfDay: "evening",
      locationRef: "groomHome",
      hostSide: "var",
      dressCode: {
        hi: "रंग-बिरंगा उत्सव परिधान",
        en: "Festive Indo-Western",
        hinglish: "रंग-बिरंगा पहरावा",
      },
      note: null,
      icon: "sangeet",
      enabled: true,
    },
    {
      id: "banna-banni",
      name: {
        hi: "बन्ना-बन्नी गीत",
        en: "Banna-Banni Folk Evening",
        hinglish: "बन्ना-बन्नी गीत",
      },
      subtitle: {
        hi: "पारंपरिक हरियाणवी मंगल गीत",
        en: "Traditional Haryanvi Wedding Songs",
        hinglish: "पारंपरिक हरियाणवी ब्याह के गीत",
      },
      date: null,
      startTime: null,
      endTime: null,
      timeOfDay: "evening",
      locationRef: "groomHome",
      hostSide: "var",
      dressCode: null,
      note: null,
      icon: "banna",
      enabled: true,
    },
    {
      id: "ghudchadi",
      name: {
        hi: "घुड़चढ़ी",
        en: "Ghudchadi",
        hinglish: "घुड़चढ़ी",
      },
      subtitle: {
        hi: "दूल्हे की शाही सवारी व आरती",
        en: "Ceremonial Groom Procession Ritual",
        hinglish: "बन्ने की शाही घुड़चढ़ी अर आरती",
      },
      date: "2027-01-19",
      startTime: "17:00",
      endTime: null,
      timeOfDay: "evening",
      locationRef: "groomHome",
      hostSide: "var",
      isMainDay: true,
      dressCode: null,
      note: null,
      icon: "ghudchadi",
      enabled: true,
    },
    {
      id: "bhojan",
      name: {
        hi: "भोजन / दिन का खाना",
        en: "Afternoon Feast (Lunch)",
        hinglish: "भोज / दिन की रोटी",
      },
      subtitle: {
        hi: "वर पक्ष के निवास पर प्रीतिभोज",
        en: "Community Feast at Groom's Residence",
        hinglish: "म्हारे घर पै दिन का भोज सै",
      },
      date: "2027-01-19",
      startTime: "10:00",
      endTime: "15:00",
      timeOfDay: "day",
      locationRef: "groomHome",
      hostSide: "var",
      isMainDay: true,
      dressCode: null,
      note: {
        hi: "हमारे गृह पर दिन के भोजन का आयोजन है। आप सभी को सादर आमंत्रण।",
        en: "Lunch is hosted at the groom's home. Your gracious presence is warmly awaited.",
        hinglish:
          "म्हारे घर पै दिन के भोज का इंतज़ाम सै। आप सब नै सादर न्यौता सै, ज़रूर पधारियो जी।",
      },
      icon: "bhojan",
      enabled: true,
    },
    {
      id: "baraat-nikasi",
      name: {
        hi: "बारात / निकासी",
        en: "Wedding Procession (Baraat)",
        hinglish: "बारात / निकासी",
      },
      subtitle: {
        hi: "निकासी: दूल्हा के घर से",
        en: "Departure from Groom's Home",
        hinglish: "निकासी: छोरे के घर तै",
      },
      date: null,
      startTime: "19:00",
      endTime: null,
      timeOfDay: "night",
      locationRef: "groomHome",
      hostSide: "var",
      isMainDay: true,
      dressCode: null,
      note: {
        hi: "बारात निकासी: ग्राम चितैन से शाम 7:00 बजे।",
        en: "Departure of Baraat from Vill. Chitain at 7:00 PM.",
        hinglish: "बारात निकासी: गाँव चितैन तै शाम 7:00 बजे।",
      },
      icon: "baraat",
      enabled: true,
    },
    {
      id: "milni",
      name: {
        hi: "मिलनी एवं बारात स्वागत",
        en: "Milni & Baraat Welcome",
        hinglish: "मिलनी",
      },
      subtitle: {
        hi: "वधु पक्ष द्वारा बारात का स्नेहपूर्ण स्वागत",
        en: "Warm Reception by Bride's Family",
        hinglish: "वधु पक्ष द्वारा बारात का स्वागत",
      },
      date: null,
      startTime: "21:00",
      endTime: null,
      timeOfDay: "night",
      locationRef: "brideVenue",
      hostSide: "vadhu",
      isMainDay: true,
      dressCode: null,
      note: null,
      icon: "milni",
      enabled: true,
    },
    {
      id: "jaimala",
      name: {
        hi: "जयमाला (वरमाला)",
        en: "Jaimala (Varmala)",
        hinglish: "जयमाला",
      },
      subtitle: {
        hi: "वर-वधु द्वारा मंगल वरमाला",
        en: "Exchange of Floral Garlands",
        hinglish: "छोरे-छोरी की शुभ वरमाला",
      },
      date: "2027-01-20",
      startTime: "01:00",
      endTime: null,
      timeOfDay: "night",
      locationRef: "brideVenue",
      hostSide: "vadhu",
      isMainDay: true,
      dressCode: null,
      note: null,
      icon: "jaimala",
      enabled: true,
    },
    {
      id: "pheras",
      name: {
        hi: "शुभ फेरे (पाणिग्रहण)",
        en: "Sacred Pheras",
        hinglish: "शुभ फेरे",
      },
      subtitle: {
        hi: "अग्नि के सात फेरों संग पावन विवाह संस्कार",
        en: "Seven Sacred Vows Around the Holy Fire",
        hinglish: "अग्नि के सात फेरों संग पावन बंधन",
      },
      date: "2027-01-20",
      startTime: "02:00",
      endTime: null,
      endsNextDay: true,
      timeOfDay: "night",
      locationRef: "brideVenue",
      hostSide: "vadhu",
      isMainDay: true,
      dressCode: null,
      note: {
        hi: "फेरे मध्यरात्रि के उपरांत भी चल सकते हैं।",
        en: "Pheras may continue past midnight into the early hours.",
        hinglish: "फेरे आधी रात के बाद तक चल सकें सैं।",
      },
      icon: "pheras",
      enabled: true,
    },
    {
      id: "vidai",
      name: {
        hi: "विदाई",
        en: "Vidai (Next Morning)",
        hinglish: "विदाई",
      },
      subtitle: {
        hi: "अगली सुबह शुभ विदाई व नववधु आगमन",
        en: "Emotional Farewell & Homecoming",
        hinglish: "अगली सुबह शुभ विदाई",
      },
      date: null,
      startTime: null,
      endTime: null,
      endsNextDay: true,
      timeOfDay: "day",
      locationRef: "brideVenue",
      hostSide: "vadhu",
      isMainDay: false,
      dressCode: null,
      note: null,
      icon: "vidai",
      enabled: true,
    },
    {
      id: "reception",
      name: {
        hi: "आशीर्वाद एवं प्रीतिभोज (रिसेप्शन)",
        en: "Reception",
        hinglish: "प्रीतिभोज (रिसेप्शन)",
      },
      subtitle: {
        hi: "नवदंपति के सम्मान में स्वागत समारोह",
        en: "Post-Wedding Celebration & Blessings",
        hinglish: "नव-दंपति के सम्मान में प्रीतिभोज",
      },
      date: null,
      startTime: null,
      endTime: null,
      timeOfDay: "evening",
      locationRef: "groomHome",
      hostSide: "var",
      dressCode: null,
      note: null,
      icon: "reception",
      enabled: false, // Toggle to true if hosting a separate reception
    },
  ],

  features: {
    enableMusic: false,
    enablePetals: true,
    showEnvelopeIntro: true,
    showDiyaLoader: true,
  },
};
