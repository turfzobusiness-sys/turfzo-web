/**
 * Editorial city data for the /cities and /cities/[city]/[sport] hubs.
 *
 * Geography and sport-culture notes only — deliberately no venue counts,
 * average prices, ratings, or venue names, because none of those are sourced
 * from the backend here and inventing them would publish fabricated facts as
 * metadata (and as FAQ structured data).
 *
 * Keep the slug list in sync with `INDEXABLE_CITY_SLUGS` in lib/seo.ts and the
 * `CITY_DATA` keys here; both city routes import this module.
 */

export interface CityData {
  /** Canonical short name used in copy. */
  name: string;
  /** Longer display name when the short name is ambiguous (CSN). */
  displayName?: string;
  /** Extra keyword phrases used only in the meta keywords array. */
  extraKeywords?: string[];
  /** State shown in breadcrumbs and quick facts. */
  state: string;
  /** Locality names used as browse entry points. */
  highlights: string[];
  /** One or two editorial paragraphs about playing sport in the city. */
  intro: string[];
  /** Short, area-specific note keyed by a value in `highlights`. */
  areaNotes: Record<string, string>;
  /** What sports and formats the city is known for. */
  sportsScene: string;
  /** Practical booking advice specific to the city. */
  bookingTips: string[];
  /** One city-specific FAQ rendered on the city page. */
  localFaq: { question: string; answer: string };
}

export const CITY_DATA: Record<string, CityData> = {
  bangalore: {
    name: "Bangalore",
    state: "Karnataka",
    highlights: ["HSR Layout", "Koramangala", "Indiranagar", "Whitefield", "Marathahalli"],
    intro: [
      "Bangalore's tech workforce made the city one of India's biggest markets for pay-and-play sport. Turfs cluster around the startup and IT corridors, and the mild, year-round weather means games are possible in almost any month — even if a sudden evening shower is always on the cards.",
      "Weeknight football after work is practically a ritual here, alongside box cricket, badminton and an expanding tennis scene. Venues range from rooftop five-a-side pitches to larger complexes that host several sports under one roof.",
    ],
    areaNotes: {
      "HSR Layout": "Startup central with a high density of five-a-side turfs and young teams looking for weeknight games.",
      Koramangala: "Restaurant-and-office belt where after-work football and box cricket fill quickly.",
      Indiranagar: "Central, well-connected and packed with teams from both the old city and the tech corridors.",
      Whitefield: "IT campus hub on the eastern edge; weekday evening demand is heavy.",
      Marathahalli: "Outer Ring Road corridor with easy access from Bellandur and Kadubeesanahalli.",
    },
    sportsScene:
      "Football leads, especially 5-a-side and 7-a-side. Box cricket has a devoted following on turf wickets and nets, while badminton thrives in indoor courts across the city. Tennis and multipurpose venues round out the options for groups that mix sports.",
    bookingTips: [
      "Rain can arrive fast; keep a backup covered court or indoor slot in mind during the monsoon months.",
      "After-work slots from 7 to 10 pm are the peak — book a day or two ahead.",
      "Weekend mornings are often easier to secure and less crowded than weekday evenings.",
      "Outer Ring Road traffic is real; pick a venue near your group's commute rather than the city centre.",
    ],
    localFaq: {
      question: "What is the best time to book a turf in Bangalore?",
      answer:
        "Weekday evenings fill first, so book two or three days ahead for a prime 7–10 pm slot. Weekend mornings are usually easier to get and a comfortable option during the monsoon, when covered venues are worth prioritising.",
    },
  },
  mumbai: {
    name: "Mumbai",
    state: "Maharashtra",
    highlights: ["Andheri", "Bandra", "Powai", "Lower Parel", "Goregaon"],
    intro: [
      "Mumbai plays sport in every gap the city can spare — rooftops, reclaimed mill land, school grounds and the maidans that host everything from casual knockabouts to club cricket. Space is the constraint, so the city's turfs tend to be compact, floodlit and built for fast games after office hours.",
      "The season shapes the booking calendar. Monsoon afternoons belong to indoor courts and covered nets, while the cooler months bring football and cricket bookings deep into the evening. Late-night slots are a Mumbai habit, and the best venues sell out first on Friday and Saturday nights.",
    ],
    areaNotes: {
      Andheri: "A dense commercial and residential belt with easy access from the western suburbs and the airport corridor.",
      Bandra: "Sea-facing neighbourhoods and the BKC offices make this one of the busiest demand zones on weekday evenings.",
      Powai: "Lakeside towers and the Hiranandani complex draw a young, sports-heavy crowd; evening slots go early.",
      "Lower Parel": "Mill-land offices and rooftop arenas mean a lot of after-work football and box cricket.",
      Goregaon: "Western suburbs hub with good connectivity to Film City and the Malad belt.",
    },
    sportsScene:
      "Football is the anchor sport, played mostly 5-a-side and 7-a-side on artificial turf. Box cricket is the other big draw, especially among teams that play through the monsoon under nets. Indoor badminton and tennis fit the city's space constraints and stay busy year-round.",
    bookingTips: [
      "Book Friday and Saturday evenings several days ahead — those are the first slots to go.",
      "During the monsoon, prefer covered or indoor venues and confirm the surface type before you pay.",
      "Late-night slots are common here; check the venue's operating hours before assuming availability.",
      "If you commute from the western suburbs, Andheri and Goregaon cut travel time for evening games.",
    ],
    localFaq: {
      question: "Can I play turf football in Mumbai during the monsoon?",
      answer:
        "Yes, but choose the venue for the weather. Covered nets, indoor courts and floodlit arenas with drainage handle heavy rain far better than open turf. Confirm the surface and any weather policy with the venue before booking during June to September.",
    },
  },
  delhi: {
    name: "Delhi",
    state: "Delhi",
    highlights: ["Saket", "Hauz Khas", "Dwarka", "Rohini", "Vasant Kunj"],
    intro: [
      "Delhi mixes formal sporting infrastructure with an energetic private turf scene. DDA grounds, school complexes and dedicated pay-and-play arenas all feed a calendar packed with football, cricket and badminton.",
      "The weather splits the year in two: summer pushes games late into the evening, while winter fog can delay early-morning starts. Turf venues across south and south-west Delhi stay busy through both, and tournament culture is strong.",
    ],
    areaNotes: {
      Saket: "South Delhi hub with malls, offices and good access from Malviya Nagar and Panchsheel Park.",
      "Hauz Khas": "Student neighbourhood with a steady supply of late-afternoon and evening teams.",
      Dwarka: "Planned residential sectors with room for larger grounds and sports complexes.",
      Rohini: "North-west Delhi hub with a dense residential catchment and active local leagues.",
      "Vasant Kunj": "Leafy south-west neighbourhood close to the airport corridor and Ambience Mall.",
    },
    sportsScene:
      "Football, cricket and badminton all have deep roots. Winter is peak tournament season, and box cricket nights are popular among corporate groups. Tennis and multipurpose facilities serve the city's racket-sport crowd.",
    bookingTips: [
      "In summer, favour slots after 7 pm; evening heat lingers well past sunset.",
      "Winter fog can delay morning games in December and January — build in buffer time.",
      "Weekend tournaments book grounds early; reserve consecutive slots well ahead.",
      "If you are near the airport or the Gurugram border, south-west Delhi venues cut your commute.",
    ],
    localFaq: {
      question: "When is the best season to play outdoor turf sports in Delhi?",
      answer:
        "October to March is the most comfortable window for outdoor games. Summer bookings work best after sunset, and winter mornings can start foggy, so afternoon and evening slots are the safer choice in December and January.",
    },
  },
  hyderabad: {
    name: "Hyderabad",
    state: "Telangana",
    highlights: ["Gachibowli", "Jubilee Hills", "Madhapur", "Kondapur", "Banjara Hills"],
    intro: [
      "Hyderabad's sports scene has grown fast alongside the tech corridor in the west of the city. Gachibowli, Madhapur and Kondapur now have a solid spread of floodlit turfs, indoor courts and tournament venues, and the city's corporate leagues keep demand steady.",
      "Evenings are the default for outdoor games, and the weather is kind enough to play through most of the year. Badminton has a particularly strong indoor culture, while football and box cricket dominate the turf calendar.",
    ],
    areaNotes: {
      Gachibowli: "The tech corridor's heart — financial district offices and campuses feed weeknight demand.",
      "Jubilee Hills": "Upscale central-west neighbourhood with a mix of residents, offices and event venues.",
      Madhapur: "Restaurant-and-startup belt where after-work football and cricket slots fill quickly.",
      Kondapur: "Residential hub with growing numbers of sports complexes and easy ORR access.",
      "Banjara Hills": "Central, affluent and well-connected, with venues serving residents and nearby offices.",
    },
    sportsScene:
      "Football dominates turf bookings, with box cricket close behind. Badminton's indoor courts are busy across the city, and tennis is growing steadily. Corporate tournaments and weekend leagues are a big part of the calendar.",
    bookingTips: [
      "Weeknights after 7 pm are the busiest — reserve early if your team has a fixed day.",
      "Badminton courts inside indoor academies are often booked for entire seasons; check availability early.",
      "For corporate leagues, ask venues about multi-slot blocks rather than booking hour by hour.",
      "Outer Ring Road traffic peaks around 6 to 8 pm; pick a venue on your group's side of the corridor.",
    ],
    localFaq: {
      question: "Where do most turf bookings happen in Hyderabad?",
      answer:
        "The western corridor around Gachibowli, Madhapur and Kondapur sees the heaviest demand because it serves the financial district and IT campuses. Central neighbourhoods such as Banjara Hills and Jubilee Hills are convenient for teams coming from both sides of the city.",
    },
  },
  pune: {
    name: "Pune",
    state: "Maharashtra",
    highlights: ["Koregaon Park", "Viman Nagar", "Kothrud", "Baner", "Hinjewadi"],
    intro: [
      "Pune's student population and IT corridors give it one of India's most active amateur sports scenes outside the metros. From Kothrud to Hinjewadi, turfs and indoor courts fill up with college teams, office groups and weekend tournaments.",
      "The weather is generally forgiving, though summer afternoons and monsoon showers reshape the calendar. Football and cricket are the anchors, with badminton and tennis serving a growing base of regulars.",
    ],
    areaNotes: {
      "Koregaon Park": "Central, lively and popular with young teams from nearby offices and colleges.",
      "Viman Nagar": "Close to the airport and IT parks; weeknight demand is strong.",
      Kothrud: "Traditional residential hub with a steady local sports culture and busy evening slots.",
      Baner: "Restaurant-and-office belt with a growing number of turfs and indoor venues.",
      Hinjewadi: "The IT park's catchment makes evening football and cricket bookings intense.",
    },
    sportsScene:
      "Football is the biggest draw on artificial turf, usually 5-a-side and 7-a-side. Box cricket is strong among college and office groups, and badminton has a dedicated indoor following. Tournaments and office leagues run through the year.",
    bookingTips: [
      "Hinjewadi and Baner slots vanish fastest on weeknights — book ahead.",
      "Monsoon showers can be sudden; covered nets and indoor courts are the safe pick between June and September.",
      "College groups should ask about off-peak afternoon rates.",
      "For weekend tournaments, book consecutive morning slots early.",
    ],
    localFaq: {
      question: "Are turf bookings in Pune cheaper on weekdays?",
      answer:
        "Many venues price weekday afternoons below evening peak, but rates are set per venue and confirmed at checkout. Compare the hourly rate on each listing and check for promotions before you book.",
    },
  },
  chennai: {
    name: "Chennai",
    state: "Tamil Nadu",
    highlights: ["T Nagar", "Anna Nagar", "Adyar", "Velachery", "OMR"],
    intro: [
      "Chennai's sporting identity runs deep through cricket and badminton, with a growing football and fitness culture. The heat and humidity shape play: early mornings and late evenings are prime time, and indoor courts stay in demand all year.",
      "Turfs are concentrated across the central neighbourhoods and along the OMR corridor, serving both neighbourhood teams and the city's large IT workforce.",
    ],
    areaNotes: {
      "T Nagar": "Central shopping district with good bus and metro access and a steady stream of evening teams.",
      "Anna Nagar": "Planned residential zone with parks, schools and a strong local sports culture.",
      Adyar: "Leafy south-central neighbourhood close to the coast and a cluster of clubs.",
      Velachery: "Fast-growing residential hub with easy access from the southern IT corridors.",
      OMR: "IT expressway corridor where office leagues and weeknight games dominate.",
    },
    sportsScene:
      "Cricket — especially box cricket and nets — is the anchor, with badminton a close second indoors. Football is growing quickly among younger groups, and tennis has a long-established base through clubs and academies.",
    bookingTips: [
      "Beat the heat: early-morning and post-7 pm slots are the most comfortable.",
      "During the northeast monsoon from October to December, indoor courts and covered nets are the reliable option.",
      "Badminton courts near OMR book out for office leagues — plan ahead.",
      "If you are coming from the south, Velachery and OMR venues save cross-city travel.",
    ],
    localFaq: {
      question: "Is it too hot to play outdoor turf sports in Chennai?",
      answer:
        "Midday summer slots are uncomfortable, so most teams play early morning or after 7 pm. Indoor and covered venues are the practical choice during the northeast monsoon, when short, heavy showers are common.",
    },
  },
  kolkata: {
    name: "Kolkata",
    state: "West Bengal",
    highlights: ["Salt Lake", "Park Street", "Ballygunge", "New Town", "Howrah"],
    intro: [
      "Kolkata's relationship with football is part of the city's identity, from the maidan to neighbourhood clubs. That passion carries into the city's turf scene, where evening five-a-side games and weekend tournaments draw teams from across the city.",
      "Cricket and badminton are strong second and third sports, and the monsoon months push players toward covered venues. The city's sporting calendar is lively, with local leagues and community tournaments running through the year.",
    ],
    areaNotes: {
      "Salt Lake": "Planned township with offices, stadiums and a strong sports culture.",
      "Park Street": "Central commercial heart with easy access from the city's core neighbourhoods.",
      Ballygunge: "South Kolkata's established residential belt, close to clubs and schools.",
      "New Town": "Newer IT and residential hub with modern sports facilities.",
      Howrah: "Across the river, with its own local teams and growing venue options.",
    },
    sportsScene:
      "Football leads by a distance, played in five-a-side, seven-a-side and larger formats. Cricket — especially box cricket — is popular, and badminton has a large base of regular players. Community tournaments are a big part of the scene.",
    bookingTips: [
      "Friday and Saturday evenings are the peak; book early for a prime slot.",
      "During the monsoon, covered nets and indoor courts are the safe choice.",
      "For community tournaments, check venue rules on spectators and outside food.",
      "If you are crossing the river, factor in Howrah Bridge traffic at peak hours.",
    ],
    localFaq: {
      question: "What sports are most popular on Kolkata turfs?",
      answer:
        "Football is the clear favourite, usually five-a-side or seven-a-side. Box cricket and badminton follow, and the city has a strong culture of local and community tournaments that book venues for full days.",
    },
  },
  ahmedabad: {
    name: "Ahmedabad",
    state: "Gujarat",
    highlights: ["Satellite", "Bodakdev", "Vastrapur", "SG Highway", "Prahlad Nagar"],
    intro: [
      "Ahmedabad's sports scene leans on cricket and badminton, with football gaining ground among younger players. The city's newer western suburbs — along SG Highway and around Satellite — have the densest cluster of turfs and indoor courts.",
      "Summer heat is the biggest scheduling factor: games move to late evenings and early mornings, and indoor venues stay busy through the hottest months. Winter is the most comfortable season for outdoor tournaments.",
    ],
    areaNotes: {
      Satellite: "Central-west residential hub with good access to offices and schools.",
      Bodakdev: "Upscale neighbourhood with clubs, academies and a steady evening crowd.",
      Vastrapur: "Lakeside area close to universities and a young, active population.",
      "SG Highway": "Commercial corridor with the largest concentration of newer sports facilities.",
      "Prahlad Nagar": "Corporate and residential mix with strong weeknight demand.",
    },
    sportsScene:
      "Cricket dominates, especially box cricket and practice nets. Badminton's indoor courts are busy across the city, and football is growing quickly in the western suburbs. Tennis and multipurpose facilities serve a loyal base.",
    bookingTips: [
      "Avoid midday summer slots — late evening and early morning are far more comfortable.",
      "SG Highway venues are easiest to reach by car, but traffic builds around 6 to 8 pm.",
      "Indoor badminton courts book out for academy sessions; check timings before you plan.",
      "Winter from November to February is the best window for outdoor tournaments.",
    ],
    localFaq: {
      question: "When should I book outdoor turf time in Ahmedabad?",
      answer:
        "Play early morning or after sunset outside winter, when the heat drops. November to February is the most comfortable stretch for outdoor football and cricket, and weekend tournaments in that window book out well in advance.",
    },
  },
  aurangabad: {
    name: "Chhatrapati Sambhajinagar",
    displayName: "Chhatrapati Sambhajinagar (Aurangabad / CSN)",
    extraKeywords: [
      "turf in csn",
      "football turf in csn",
      "turf booking aurangabad",
      "football turf in aurangabad",
      "box cricket csn",
    ],
    state: "Maharashtra",
    highlights: ["CIDCO", "Osmanpura", "Garkheda", "Jalna Road", "Beed Bypass"],
    intro: [
      "Chhatrapati Sambhajinagar — still widely known as Aurangabad — is building a young, active sports scene around cricket, football and badminton. Turfs and indoor courts are appearing across the city's growing residential belts, and local teams are quick to organise weekend games and tournaments.",
      "The weather is dry for most of the year, with summer heat and a monsoon window that shapes bookings. Evening slots are the busiest, and the city's sports community revolves around college leagues and local tournaments.",
    ],
    areaNotes: {
      CIDCO: "Planned residential and commercial zone with good access to the airport corridor.",
      Osmanpura: "Central neighbourhood close to colleges and the city's commercial core.",
      Garkheda: "Growing residential belt with easy access from Jalna Road.",
      "Jalna Road": "One of the city's main arteries, connecting residential areas with the industrial belt.",
      "Beed Bypass": "Fast-developing corridor with newer facilities and easier parking.",
    },
    sportsScene:
      "Cricket is the biggest draw, with box cricket and nets popular among college teams. Football is growing steadily, and badminton's indoor courts serve a dedicated base. Local tournaments and college leagues keep the calendar active.",
    bookingTips: [
      "Weekend evenings are the busiest — book a day or two ahead.",
      "Summer afternoons are best avoided; late evening slots are the norm.",
      "For college tournaments, ask venues about block bookings across multiple slots.",
      "Check whether a venue lists itself under Aurangabad or Chhatrapati Sambhajinagar when filtering.",
    ],
    localFaq: {
      question: "Are there turf options if I search for Aurangabad instead of Chhatrapati Sambhajinagar?",
      answer:
        "Yes. Turfzo treats Aurangabad, CSN and Chhatrapati Sambhajinagar as the same city for search and listings, and the city page lives at /cities/aurangabad. Use either name and you will reach the same venues.",
    },
  },
};

/**
 * Footer/navigation link list. Kept as standalone literals (not derived from
 * CITY_DATA) so importing it into the client Footer does not ship the full
 * editorial copy for nine cities in the browser bundle.
 */
export const CITY_LINKS: Array<{ slug: string; label: string }> = [
  { slug: "bangalore", label: "Bangalore" },
  { slug: "mumbai", label: "Mumbai" },
  { slug: "delhi", label: "Delhi" },
  { slug: "hyderabad", label: "Hyderabad" },
  { slug: "pune", label: "Pune" },
  { slug: "chennai", label: "Chennai" },
  { slug: "kolkata", label: "Kolkata" },
  { slug: "ahmedabad", label: "Ahmedabad" },
  { slug: "aurangabad", label: "CSN (Aurangabad)" },
];
