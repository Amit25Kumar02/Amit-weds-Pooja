import { Language } from "@/config/wedding";

export interface TranslationDictionary {
  langLabel: string;
  envelope: {
    greeting: string;
    subtitle: string;
    tapToOpen: string;
    skip: string;
    sealText: string;
  };
  hero: {
    ganeshayNamah: string;
    ramRam: string;
    weds: string;
    invitationLine: string;
    haryanviBlessing: string;
    datePlaceholder: string;
    countdownTitle: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    scrollDown: string;
    celebrationBegun: string;
  };
  shagun: {
    sectionTitle: string;
    sectionSubtitle: string;
    chariotCaption: string;
  };
  parivar: {
    sectionTitle: string;
    sectionSubtitle: string;
    varPakshTitle: string;
    varPakshBadge: string;
    vadhuPakshTitle: string;
    vadhuPakshBadge: string;
    gotraLabel: string;
    gaonLabel: string;
    parents: string;
    dadaDadi: string;
    nanaNani: string;
    tauTayi: string;
    chachaChachi: string;
    mamaMami: string;
    fufaBua: string;
    jijaJiji: string;
    siblings: string;
    littleStarsTitle: string;
    littleStarsBadge: string;
  };
  events: {
    sectionTitle: string;
    sectionSubtitle: string;
    mainDayTitle: string;
    mainDayBadge: string;
    stickyChip: string;
    allEventsTitle: string;
    dayLabel: string;
    eveningLabel: string;
    nightLabel: string;
    dateComingSoon: string;
    timeComingSoon: string;
    venueComingSoon: string;
    varHostLabel: string;
    vadhuHostLabel: string;
    viewOnMaps: string;
    addToCalendar: string;
    googleCalendar: string;
    downloadIcs: string;
    dressCodeLabel: string;
    nextDayTag: string;
    dayBhojanTitle: string;
    nightBaraatTitle: string;
    haryanviScheduleNote: string;
    nikasiFromGroom: string;
  };
  logistics: {
    sectionTitle: string;
    sectionSubtitle: string;
    routeTitle: string;
    distanceLabel: string;
    travelTimeLabel: string;
    transportTitle: string;
    assemblyPointLabel: string;
    assemblyTimeLabel: string;
    coordinatorLabel: string;
    bhojanParkingTitle: string;
  };
  venueTravel: {
    sectionTitle: string;
    sectionSubtitle: string;
    groomHomeTab: string;
    brideVenueTab: string;
    openInMaps: string;
    mapComingSoon: string;
    nearestRailway: string;
    nearestBus: string;
    nearestAirport: string;
    hotelsTitle: string;
  };
  confirm: {
    sectionTitle: string;
    sectionSubtitle: string;
    description: string;
    buttonLabel: string;
    whatsappMessage: string;
  };
  footer: {
    contactsTitle: string;
    callLabel: string;
    whatsappLabel: string;
    shareButton: string;
    copiedLink: string;
    waitingLine: string;
    waitingSuffix: string;
    madeWithLove: string;
    musicOn: string;
    musicOff: string;
    petalsOn: string;
    petalsOff: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  hi: {
    langLabel: "हिन्दी",
    envelope: {
      greeting: "राम राम, आप सभी के लिए एक निमंत्रण",
      subtitle: "वर पक्ष की ओर से सपरिवार सादर आमंत्रण",
      tapToOpen: "निमंत्रण खोलने के लिए छुएँ",
      skip: "सीधे आगे बढ़ें",
      sealText: "शुभ विवाह",
    },
    hero: {
      ganeshayNamah: "॥ श्री गणेशाय नमः ॥",
      ramRam: "राम राम सा",
      weds: "परिणय",
      invitationLine: "आप सभी को हमारे परिवार की तरफ से सादर आमंत्रण है।",
      haryanviBlessing: "थारे आशीर्वाद के बिना यो खुशी अधूरी से — ज़रूर पधारना जी।",
      datePlaceholder: "तारीख़ जल्द ही घोषित की जाएगी",
      countdownTitle: "शुभ घड़ी की प्रतीक्षा",
      days: "दिन",
      hours: "घंटे",
      minutes: "मिनट",
      seconds: "सेकंड",
      scrollDown: "नीचे देखें",
      celebrationBegun: "शुभ विवाह उत्सव प्रारंभ हो चुका है!",
    },
    shagun: {
      sectionTitle: "शगुन के शब्द",
      sectionSubtitle: "कुरुक्षेत्र की पावन धरा से मंगल कामना",
      chariotCaption: "श्री कृष्ण-अर्जुन रथ — धर्म, स्नेह और शुभ संकल्प का प्रतीक",
    },
    parivar: {
      sectionTitle: "परिवार परिचय",
      sectionSubtitle: "दो परिवारों का पावन मिलन",
      varPakshTitle: "वर पक्ष",
      varPakshBadge: "निमंत्रक परिवार",
      vadhuPakshTitle: "वधु पक्ष",
      vadhuPakshBadge: "स्नेही समधी परिवार",
      gotraLabel: "गोत्र",
      gaonLabel: "निवास / गाँव",
      parents: "माता-पिता",
      dadaDadi: "दादा-दादी",
      nanaNani: "नाना-नानी",
      tauTayi: "ताऊ-ताई",
      chachaChachi: "चाचा-चाची",
      mamaMami: "मामा-मामी",
      fufaBua: "फूफा-बुआ",
      jijaJiji: "जीजा-जीजी",
      siblings: "भाई-बहन",
      littleStarsTitle: "नन्हे सितारे (बाल आग्रह)",
      littleStarsBadge: "स्नेह भरा आमंत्रण",
    },
    events: {
      sectionTitle: "मांगलिक कार्यक्रम",
      sectionSubtitle: "दिन में प्रीतिभोज, रात्रि में बारात व पाणिग्रहण संस्कार",
      mainDayTitle: "आज का कार्यक्रम (मुख्य विवाह दिवस)",
      mainDayBadge: "दिन का भोजन व रात की बारात",
      stickyChip: "दिन 12:00 PM → रात 8:00 PM",
      allEventsTitle: "अन्य मांगलिक रस्में",
      dayLabel: "दिन (दोपहर)",
      eveningLabel: "शाम",
      nightLabel: "रात",
      dateComingSoon: "तारीख़ जल्द ही",
      timeComingSoon: "समय जल्द ही बताया जाएगा",
      venueComingSoon: "स्थान जल्द ही बताया जाएगा",
      varHostLabel: "वर पक्ष की तरफ से",
      vadhuHostLabel: "वधु पक्ष के यहाँ",
      viewOnMaps: "Google Maps पे देखो",
      addToCalendar: "कैलेंडर में जोड़ें",
      googleCalendar: "Google Calendar",
      downloadIcs: "डाउनलोड (.ics)",
      dressCodeLabel: "परिधान",
      nextDayTag: "अगली सुबह / मध्यरात्रि उपरांत",
      dayBhojanTitle: "दिन का भोजन / Lunch",
      nightBaraatTitle: "रात की बारात / Night Baraat",
      haryanviScheduleNote: "दिन में रोटी-पानी का इंतज़ाम से, रात ने बारात चढ़ेगी।",
      nikasiFromGroom: "निकासी: दूल्हा के घर से",
    },
    logistics: {
      sectionTitle: "बारात का रूट एवं व्यवस्था",
      sectionSubtitle: "बारातियों के लिए प्रस्थान एवं पार्किंग जानकारी",
      routeTitle: "बारात प्रस्थान मार्ग",
      distanceLabel: "अनुमानित दूरी",
      travelTimeLabel: "यात्रा समय",
      transportTitle: "बारात परिवहन (Transport)",
      assemblyPointLabel: "एकत्रित होने का स्थान",
      assemblyTimeLabel: "पहुँचने का समय",
      coordinatorLabel: "बारात संयोजक",
      bhojanParkingTitle: "भोजन पार्किंग व्यवस्था",
    },
    venueTravel: {
      sectionTitle: "विवाह स्थल एवं यात्रा जानकारी",
      sectionSubtitle: "आने-जाने व ठहरने से जुड़ी प्रमुख जानकारियाँ",
      groomHomeTab: "वर निवास (भोजन व निकासी)",
      brideVenueTab: "वधु विवाह स्थल (मिलनी व फेरे)",
      openInMaps: "Google Maps में खोलें",
      mapComingSoon: "मानचित्र (Map) स्थान तय होने पर यहाँ दिखाई देगा",
      nearestRailway: "निकटतम रेलवे स्टेशन",
      nearestBus: "निकटतम बस स्टैंड",
      nearestAirport: "निकटतम हवाई अड्डा",
      hotelsTitle: "ठहरने की व्यवस्था / धर्मशाला",
    },
    confirm: {
      sectionTitle: "उपस्थिति की पुष्टि करें",
      sectionSubtitle: "आपकी उपस्थिति हमारे लिए आशीर्वाद होगी",
      description:
        "कृपया व्हाट्सएप पर एक संदेश भेजकर अपने आने की सूचना दें ताकि हम आपके स्वागत और भोजन की उत्तम व्यवस्था कर सकें।",
      buttonLabel: "WhatsApp पे कन्फर्म करें",
      whatsappMessage: "राम राम! हम शादी में सपरिवार पधार रहे हैं।",
    },
    footer: {
      contactsTitle: "संपर्क सूत्र",
      callLabel: "कॉल करें",
      whatsappLabel: "WhatsApp",
      shareButton: "WhatsApp पर निमंत्रण शेयर करें",
      copiedLink: "लिंक कॉपी हो गया!",
      waitingLine: "आपके इंतज़ार में:",
      waitingSuffix: "एवं समस्त ग्रामवासी",
      madeWithLove: "स्नेह एवं हरियाणवी परंपरा के साथ निर्मित",
      musicOn: "संगीत चालू",
      musicOff: "संगीत बंद",
      petalsOn: "पुष्प वर्षा चालू",
      petalsOff: "पुष्प वर्षा बंद",
    },
  },
  en: {
    langLabel: "English",
    envelope: {
      greeting: "Warm Greetings, an invitation for you all",
      subtitle: "Cordially hosted by the Groom's Family",
      tapToOpen: "Tap to Open Invitation",
      skip: "Skip Intro",
      sealText: "Wedding Invite",
    },
    hero: {
      ganeshayNamah: "|| Shri Ganeshaya Namah ||",
      ramRam: "Cordial Invitation",
      weds: "weds",
      invitationLine: "You are cordially invited by our entire family to bless this union.",
      haryanviBlessing: "Your presence and blessings will make our celebration complete.",
      datePlaceholder: "Wedding Date Will Be Announced Soon",
      countdownTitle: "Counting Down To The Auspicious Hour",
      days: "Days",
      hours: "Hours",
      minutes: "Mins",
      seconds: "Secs",
      scrollDown: "Scroll to Explore",
      celebrationBegun: "The Wedding Celebrations Have Begun!",
    },
    shagun: {
      sectionTitle: "Sacred Verses & Blessings",
      sectionSubtitle: "Auspicious Wishes from the Land of Kurukshetra",
      chariotCaption: "Shri Krishna-Arjun Chariot — Symbol of Dharma, Grace & Sacred Duty",
    },
    parivar: {
      sectionTitle: "Our Families",
      sectionSubtitle: "Two Families Uniting in Tradition & Joy",
      varPakshTitle: "Groom's Family",
      varPakshBadge: "Host Family",
      vadhuPakshTitle: "Bride's Family",
      vadhuPakshBadge: "Honoured In-Laws",
      gotraLabel: "Gotra",
      gaonLabel: "Village / City",
      parents: "Parents",
      dadaDadi: "Paternal Grandparents",
      nanaNani: "Maternal Grandparents",
      tauTayi: "Elder Uncle & Aunt",
      chachaChachi: "Uncle & Aunt",
      mamaMami: "Maternal Uncle & Aunt",
      fufaBua: "Aunt & Uncle",
      jijaJiji: "Sister & Brother-in-law",
      siblings: "Siblings",
      littleStarsTitle: "Little Stars",
      littleStarsBadge: "Special Invite",
    },
    events: {
      sectionTitle: "Wedding Programme",
      sectionSubtitle: "Afternoon Lunch at Groom's Residence, Evening Procession to Bride's Venue",
      mainDayTitle: "Wedding Day Schedule",
      mainDayBadge: "Day Lunch & Night Procession",
      stickyChip: "Day 12:00 PM → Night 8:00 PM",
      allEventsTitle: "Pre-Wedding & Post-Wedding Rituals",
      dayLabel: "Afternoon",
      eveningLabel: "Evening",
      nightLabel: "Night",
      dateComingSoon: "Date Coming Soon",
      timeComingSoon: "Time to be announced",
      venueComingSoon: "Venue Coming Soon",
      varHostLabel: "Hosted by Groom's Family",
      vadhuHostLabel: "Hosted by Bride's Family",
      viewOnMaps: "View on Google Maps",
      addToCalendar: "Add to Calendar",
      googleCalendar: "Google Calendar",
      downloadIcs: "Download (.ics)",
      dressCodeLabel: "Dress Code",
      nextDayTag: "Past Midnight / Next Morning",
      dayBhojanTitle: "Afternoon Feast (Lunch)",
      nightBaraatTitle: "Night Procession (Baraat)",
      haryanviScheduleNote: "Daytime feast at our residence, followed by the evening wedding procession.",
      nikasiFromGroom: "Departure: From Groom's Home",
    },
    logistics: {
      sectionTitle: "Procession Route & Logistics",
      sectionSubtitle: "Departure, Transport & Parking Information",
      routeTitle: "Procession Departure Route",
      distanceLabel: "Approx. Distance",
      travelTimeLabel: "Travel Time",
      transportTitle: "Procession Transport",
      assemblyPointLabel: "Assembly Point",
      assemblyTimeLabel: "Assemble By",
      coordinatorLabel: "Coordinator",
      bhojanParkingTitle: "Lunch Parking",
    },
    venueTravel: {
      sectionTitle: "Venues & Travel Info",
      sectionSubtitle: "Directions, Transit & Accommodation Details",
      groomHomeTab: "Groom's Home (Lunch & Departure)",
      brideVenueTab: "Bride's Venue (Ceremony & Pheras)",
      openInMaps: "Open in Google Maps",
      mapComingSoon: "Interactive map will appear once venue coordinates are finalized",
      nearestRailway: "Nearest Railway Station",
      nearestBus: "Nearest Bus Stand",
      nearestAirport: "Nearest Airport",
      hotelsTitle: "Hotels & Guest Houses",
    },
    confirm: {
      sectionTitle: "Confirm Your Attendance",
      sectionSubtitle: "Your presence will be a blessing for us",
      description:
        "Kindly send us a quick WhatsApp message to let us know you are coming so we can welcome you warmly.",
      buttonLabel: "Confirm on WhatsApp",
      whatsappMessage: "Hello! We will be attending the wedding with family.",
    },
    footer: {
      contactsTitle: "Family Contacts",
      callLabel: "Call",
      whatsappLabel: "WhatsApp",
      shareButton: "Share Invitation on WhatsApp",
      copiedLink: "Link Copied!",
      waitingLine: "Awaiting your presence:",
      waitingSuffix: "and the entire family",
      madeWithLove: "Crafted with love & Haryanvi heritage",
      musicOn: "Music On",
      musicOff: "Music Off",
      petalsOn: "Petals On",
      petalsOff: "Petals Off",
    },
  },
  hinglish: {
    langLabel: "हरियाणवी",
    envelope: {
      greeting: "राम राम, आप सब खातर एक न्यौता सै",
      subtitle: "वर पक्ष की तरफ तै सपरिवार सादर न्यौता",
      tapToOpen: "न्यौता खोलण खातर छुओ",
      skip: "सीधे आगे बढ़ो",
      sealText: "शुभ ब्याह",
    },
    hero: {
      ganeshayNamah: "॥ श्री गणेशाय नमः ॥",
      ramRam: "राम राम सा",
      weds: "संग",
      invitationLine: "आप सब नै म्हारे परिवार की तरफ तै सादर न्यौता सै।",
      haryanviBlessing: "थारे आशीर्वाद बिना या खुशी अधूरी सै — ज़रूर पधारियो जी।",
      datePlaceholder: "तारीख़ जल्दी ए बताई जावेगी",
      countdownTitle: "शुभ घड़ी का इंतज़ार",
      days: "दिन",
      hours: "घंटे",
      minutes: "मिनट",
      seconds: "सेकंड",
      scrollDown: "नीचे देखो",
      celebrationBegun: "ब्याह का उत्सव शुरू हो लिया सै!",
    },
    shagun: {
      sectionTitle: "शगुन के बोल",
      sectionSubtitle: "कुरुक्षेत्र की पावन धरती तै मंगल कामना",
      chariotCaption: "श्री कृष्ण-अर्जुन रथ — धर्म, स्नेह अर शुभ संकल्प का प्रतीक",
    },
    parivar: {
      sectionTitle: "परिवार परिचय",
      sectionSubtitle: "दो कुणब्यां का पावन मिलन",
      varPakshTitle: "वर पक्ष (छोरे का परिवार)",
      varPakshBadge: "न्यौता देण आले",
      vadhuPakshTitle: "वधु पक्ष (छोरी का परिवार)",
      vadhuPakshBadge: "स्नेही समधी परिवार",
      gotraLabel: "गोत्र",
      gaonLabel: "गाँव / शहर",
      parents: "माँ-बाबूजी",
      dadaDadi: "दादा - दादी",
      nanaNani: "नाना - नानी",
      tauTayi: "ताऊ - ताई",
      chachaChachi: "चाचा - चाची",
      mamaMami: "मामा - मामी",
      fufaBua: "फूफा - बुआ",
      jijaJiji: "जीजा - जीजी",
      siblings: "भाई - बहन",
      littleStarsTitle: "नन्हे सितारे (बाल आग्रह)",
      littleStarsBadge: "प्यारा न्यौता",
    },
    events: {
      sectionTitle: "ब्याह के कार्यक्रम",
      sectionSubtitle: "दिन में रोटी-पाणी का इंतज़ाम सै, रात नै बारात चढ़ेगी",
      mainDayTitle: "आज का कार्यक्रम (मुख्य ब्याह दिवस)",
      mainDayBadge: "दिन का भोज अर रात की बारात",
      stickyChip: "दिन 12:00 PM → रात 8:00 PM",
      allEventsTitle: "सारी रस्में अर कार्यक्रम",
      dayLabel: "दिन (दुपहर)",
      eveningLabel: "शाम",
      nightLabel: "रात",
      dateComingSoon: "तारीख़ जल्दी ए",
      timeComingSoon: "टैम जल्दी ए बताया जावेगा",
      venueComingSoon: "जगह जल्दी ए बताई जावेगी",
      varHostLabel: "वर पक्ष की तरफ तै",
      vadhuHostLabel: "वधु पक्ष के यहाँ",
      viewOnMaps: "Google Maps पै देखो",
      addToCalendar: "कैलेंडर में जोड़ो",
      googleCalendar: "Google Calendar",
      downloadIcs: "डाउनलोड (.ics)",
      dressCodeLabel: "पहरावा",
      nextDayTag: "अगली सुबह / आधी रात के बाद",
      dayBhojanTitle: "दिन का भोज / Lunch",
      nightBaraatTitle: "रात की बारात / Night Baraat",
      haryanviScheduleNote: "म्हारे घर पै दिन का भोज सै, ज़रूर पधारियो जी।",
      nikasiFromGroom: "निकासी: छोरे के घर तै",
    },
    logistics: {
      sectionTitle: "बारात का रूट अर इंतज़ाम",
      sectionSubtitle: "बारात निकासी, गाड़ियाँ अर पार्किंग की जानकारी",
      routeTitle: "बारात रवानगी रूट",
      distanceLabel: "अंदाज़न दूरी",
      travelTimeLabel: "सफर का टैम",
      transportTitle: "बारात वाहन इंतज़ाम",
      assemblyPointLabel: "इकट्ठे होण की जगह",
      assemblyTimeLabel: "पहुँचण का टैम",
      coordinatorLabel: "बारात संयोजक",
      bhojanParkingTitle: "भोज पार्किंग",
    },
    venueTravel: {
      sectionTitle: "जगह अर आवण-जाण की जानकारी",
      sectionSubtitle: "रस्ते, स्टेशन अर ठहरण की जानकारी",
      groomHomeTab: "छोरे का घर (भोज अर निकासी)",
      brideVenueTab: "छोरी की जगह (मिलनी अर फेरे)",
      openInMaps: "Google Maps पै खोलो",
      mapComingSoon: "जगह तय होण पै नक्शा यहाँ दिख जावेगा",
      nearestRailway: "नजदीकी रेलवे स्टेशन",
      nearestBus: "नजदीकी बस अड्डा",
      nearestAirport: "नजदीकी हवाई अड्डा",
      hotelsTitle: "होटल / धर्मशाला",
    },
    confirm: {
      sectionTitle: "पक्की हाज़िरी बताओ",
      sectionSubtitle: "थारी हाज़िरी म्हारे खातर आशीर्वाद होगी",
      description:
        "कृपया WhatsApp पै एक छोटा सा मैसेज भेजकै पक्का कर दो, ताकी हम थारे स्वागत अर रोटी-पाणी की बढ़िया तैयारी कर सकाँ।",
      buttonLabel: "WhatsApp पै पक्का करो",
      whatsappMessage: "राम राम! हम सपरिवार ब्याह में आ रहे हाँ।",
    },
    footer: {
      contactsTitle: "परिवार संपर्क",
      callLabel: "कॉल करो",
      whatsappLabel: "WhatsApp",
      shareButton: "WhatsApp पै न्यौता शेयर करो",
      copiedLink: "लिंक कॉपी हो गया!",
      waitingLine: "थारे इंतज़ार में:",
      waitingSuffix: "अर सारा गाँव/मोहल्ला",
      madeWithLove: "प्यार अर हरियाणवी संस्कृति के साथ",
      musicOn: "गाणे चालू",
      musicOff: "गाणे बंद",
      petalsOn: "फूल चालू",
      petalsOff: "फूल बंद",
    },
  },
};
