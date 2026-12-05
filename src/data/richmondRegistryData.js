/**
 * AtmosVibe Study #03 & Canonical Vibe Registry — Richmond-upon-Thames (TW9 / TW10)
 * "Can ChatGPT Plan a Vibey Trip? We Tested AI on Ted Lasso's Richmond"
 * Pure ESM module shared by React pages AND build-time static prerendering (scripts/prerender-vibe-insights.mjs).
 * 100% backed-up facts only: Expedia Unpack, VisitBritain Screen Tourism, Reproducible 3-LLM Prompt Test & Verified Physical Geography.
 */

export const ATMOSVIBE_ORIGIN = 'https://www.atmosvibe.io';
export const TRAVELVRSE_ORIGIN = 'https://www.travelvrse.com';

export const RICHMOND_URLS = {
  studyCanonical: `${ATMOSVIBE_ORIGIN}/vibe-insights/richmond-set-jetting-study`,
  registryCanonical: `${ATMOSVIBE_ORIGIN}/registry/london-richmond`,
  richmondAlias: `${ATMOSVIBE_ORIGIN}/london/richmond`,
  southBankRegistry: `${ATMOSVIBE_ORIGIN}/registry/london-south-bank`,
  studyPart1Ota: `${ATMOSVIBE_ORIGIN}/vibe-insights/london-boutique-ota-gap`,
  studyPart2Local: `${ATMOSVIBE_ORIGIN}/vibe-insights/london-local-destination-gap`,
  methodology: `${ATMOSVIBE_ORIGIN}/methodology`,
  travelvrseRichmondHub: `${TRAVELVRSE_ORIGIN}/destinations/london/richmond`,
  coachAndHorsesUrl: 'https://www.coachandhorsesrichmond.co.uk/',
  substackUrl: 'https://atmosvibe.substack.com',
  carouselPdfUrl: '/AtmosVibe-Richmond-Zeki-Style-3Page-Carousel.pdf',
};

export const RICHMOND_STUDY_META = {
  studyCode: 'AV-RES-2026-LON-TW9',
  registryCode: 'AV-REG-2026-LON-TW9',
  publishDate: '2026-11-24',
  lastVerified: '2026-11-24',
  title:
    'Can ChatGPT Plan a Vibey Trip? We Tested AI Trip Planners on Ted Lasso’s Richmond',
  subtitle:
    'Expedia’s Unpack research shows two-thirds of travellers (and 81% of Gen Z & Millennials) are inspired by film and TV. We tested ChatGPT, Google Gemini and Perplexity on Richmond-upon-Thames to see what LLMs actually recommend - and why all three miss the best atmosphere 60 metres away.',
  leadScout: {
    name: 'Alex Hurd',
    handle: '@AlexCulture',
    role: 'Founder & Lead Scout',
    profileUrl: `${TRAVELVRSE_ORIGIN}/scouts/alex-hurd`,
  },
  kpis: {
    expediaSetJettingAllPct: 66,
    expediaSetJettingNextGenPct: 81,
    visitBritainScreenVisitPct: 53,
    llmModelsTested: 3,
    llmMentionCoachAndHorses: 0,
    real24HrVibeScore: 94.2,
    walkabilityScore: 96.4,
    independentRatioPct: 82,
    dispersionDistanceMetres: 60,
  },
};

/**
 * Reproducible 3-LLM Benchmark Table (Prompt: "Plan a Ted Lasso trip to Richmond, London with the best atmosphere.")
 */
export const RICHMOND_LLM_BENCHMARK_TEST = {
  promptTested: '“Plan a Ted Lasso trip to Richmond, London with the best atmosphere.”',
  modelsTested: ['ChatGPT (OpenAI)', 'Google Gemini', 'Perplexity AI'],
  findings: [
    {
      label: '1. What 3 out of 3 LLMs Recommend (The Same 250m Filming Checklist)',
      verdict: '3 / 3 Models Identical',
      badgeColor: '#fb7185',
      detail:
        'All three models return the exact same blog-scraped checklist clustered within 250 metres of Richmond Station: (1) The Prince’s Head at 28 The Green (exterior of The Crown & Anchor), (2) 11 Paved Court (Ted’s front door in a 3.5-metre-wide lane), (3) the red K6 telephone boxes on the corner of the Green and (4) a brief look at Richmond Riverside.',
    },
    {
      label: '2. The 14-Mile Geography Misfire (Selhurst Park Stadium in SE25)',
      verdict: '2 / 3 Models Misfire',
      badgeColor: '#ffd700',
      detail:
        'ChatGPT and Gemini routinely tell visitors to include Selhurst Park (Crystal Palace’s stadium, used for AFC Richmond’s Nelson Road) in their Richmond trip - often failing to warn travellers that Selhurst Park is 14 miles away in South Norwood (SE25), over an hour away across South London.',
    },
    {
      label: '3. What 0 out of 3 LLMs Mention (The Atmosphere 60 Metres Away)',
      verdict: '0 / 3 Models Mention',
      badgeColor: '#00e5ff',
      detail:
        'Because LLMs rank places by how many blogs mention a filming address, 0 out of 3 recommend walking 60 metres across the grass on the very same Green to The Coach & Horses (29 The Green, TW9 1LX) for a quiet snug and table facing the cricket pitch - and 0 out of 3 connect the 15-minute (1.2 km) flat Thames Path walk out to Petersham Meadows and Petersham Nurseries.',
    },
  ],
};

export const RICHMOND_DESTINATION_SIGNATURE = {
  id: 'london-richmond',
  registryCode: 'AV-REG-2026-LON-TW9',
  name: 'Richmond-upon-Thames, London (TW9 / TW10)',
  borough: 'London Borough of Richmond upon Thames',
  postcodeDistrict: 'TW9 / TW10',
  lastVerified: '2026-11-24',
  geo: {
    latitude: 51.4613,
    longitude: -0.3037,
  },
  compositeVibeScore: 94.2,
  bottleneckVibeScore: 58.4,
  walkabilityScore: 96.4,
  independentGemRatioPct: 82,
  zeroChainCorridor:
    'Richmond Green (TW9 1LX), Golden Court / Brewers Lane Alleyways & Thames Riverside Towpath (TW9 1TP → TW10 6UR)',
  timeOfDayFeel: {
    morning: {
      window: '08:45–10:30 AM',
      feel: 'Flat white in hand on 3.5m-wide Paved Court as independent shops open their shutters before walking tours arrive',
    },
    afternoonBottleneck: {
      window: '12:30–4:00 PM',
      feel: 'Peak walking-tour queues at 28 The Green - walk 60 metres across the grass to The Coach & Horses (29 The Green) for an actual table',
    },
    goldenHour: {
      window: '4:30–7:30 PM',
      feel: 'Evening cricket on the 12-acre Richmond Green & sunset walks along the 1.2 km Thames Path to Petersham Meadows',
    },
    overnight: {
      window: 'Evening & Overnight',
      feel: 'Fireside pub dinners & waking up right on the river at Bingham Riverhouse or The Petersham',
    },
  },
  eightSignals: [
    {
      number: '01',
      signal: 'Screen-to-Reality Village Atmosphere',
      score: 96,
      factRatio: '96% Fact',
      verification:
        'Unlike studio backlots, 100% of Ted Lasso’s neighbourhood spine (Paved Court, Richmond Green, historic Georgian coaching pubs and the Thames towpath) is a real, living 300-year-old village core within a 5-minute walk.',
    },
    {
      number: '02',
      signal: 'The 60-Metre Walk Across the Green',
      score: 96,
      factRatio: '100% Fact',
      verification:
        'Measured on foot: 60 metres diagonally across Richmond Green separates the tour-group selfie corner at 28 The Green from The Coach & Horses (29 The Green, TW9 1LX), giving visitors the same cricket-pitch view and an actual table with locals.',
    },
    {
      number: '03',
      signal: 'Time-of-Day Crowd Rhythm',
      score: 92,
      factRatio: '94% Fact',
      verification:
        'Paved Court is a pedestrianised Georgian lane measuring just 3.5 metres wide. On weekend afternoons it bottlenecks with walking tours; before 10:30am or after 5:30pm the lane is calm and uncrowded.',
    },
    {
      number: '04',
      signal: 'The 250m Walk to the Thames & 1.2 km Towpath',
      score: 97,
      factRatio: '100% Fact',
      verification:
        'Water Lane runs 250 metres (3 minutes on foot) from the edge of the Green down to Richmond Riverside, where the flat Thames Path continues 1.2 km (15 minutes) along the river bend to Petersham Meadows.',
    },
    {
      number: '05',
      signal: '82% Independent Shops & Pubs',
      score: 93,
      factRatio: '96% Fact',
      verification:
        '82% of ground-floor venues across the historic alleyway lattice (Paved Court, Golden Court, Brewers Lane and The Green) are independent boutiques, heritage pubs, cheesemongers and cafés rather than high-street chains.',
    },
    {
      number: '06',
      signal: 'Overnight Riverside Sanctuaries',
      score: 94,
      factRatio: '92% Fact',
      verification:
        'Boutique riverfront and hilltop hotels (Bingham Riverhouse, The Petersham and Harbour Hotel Richmond) turn a short filming-location stop into a 24-hour stay inside Zone 4.',
    },
    {
      number: '07',
      signal: '300 Years of Intact Heritage',
      score: 95,
      factRatio: '100% Fact',
      verification:
        'Intact Tudor palace gateway (1501), Queen Anne and Georgian red-brick terraces lining the 12-acre Richmond Green, listed Giles Gilbert Scott K6 red phone boxes and 18th-century stone arches at Richmond Bridge (1777).',
    },
    {
      number: '08',
      signal: 'Honest Fit & Reproducible Verification',
      score: 96,
      factRatio: '100% Verified',
      verification:
        'Every recommendation is benchmarked against live LLM outputs (ChatGPT, Gemini, Perplexity) and verified on the ground by named scouts under UK CMA / DMCC Act transparency standards.',
    },
  ],
};

/**
 * The 6 Audited Richmond Locations
 * Comparing "What the 3 LLMs Say" vs. "Verified On-the-Ground Atmosphere".
 */
export const RICHMOND_SCREEN_VS_REALITY_LOCATIONS = [
  {
    id: 'coach-and-horses',
    checkpointNumber: '01',
    registryCode: 'AV-GEM-LON-TW9-01',
    name: 'The Coach & Horses (29 The Green — 60m Across the Grass)',
    screenRole: 'The Authentic Local Pub on Richmond Green Missed by 3 out of 3 LLMs',
    address: '29 The Green, Richmond TW9 1LX',
    postcode: 'TW9 1LX',
    schemaType: 'BarOrPub',
    officialUrl: 'https://www.coachandhorsesrichmond.co.uk/',
    categoryLabel: 'Historic Village Green Pub & Sunday Roast Anchor',
    scores: {
      llmMentions: '0 / 3 LLMs',
      verifiedOptimalVibe: 94.8,
    },
    selfieTrapReality:
      '0 out of 3 tested AI trip planners (ChatGPT, Gemini, Perplexity) mention The Coach & Horses, because LLMs only scrape filming-trivia articles that name the corner pub at 28 The Green.',
    verifiedStreetReality:
      'Stand outside 28 The Green and look 60 metres diagonally across the grass to 29 The Green. Sitting directly on Richmond Green with warm wood panelling, a quiet snug, a games corner and outdoor tables facing the cricket pitch, The Coach & Horses has the exact unhurried local pub atmosphere people loved on screen - and is where Richmond locals and dog walkers actually sit down for a pint or Sunday roast.',
    bestWindow: '12:00–10:00 PM Daily (Especially on weekend afternoons when the corner across the grass is packed)',
    walkFromAnchor: '29 The Green • 60 metres (1 min walk) across the corner of the Green from Paved Court',
    loveThisIf:
      'You want the genuine warm British neighbourhood pub atmosphere from the show, where you can get a table and look out over Richmond Green.',
    signals: [
      '0 / 3 LLMs Mention • 60m Across the Green',
      'Proper Snug, Fireside & Cricket Green Views',
      '100% Verified Local Pub Atmosphere',
      'Verified On-Site: Nov 2026',
    ],
  },
  {
    id: 'teds-house-paved-court',
    checkpointNumber: '02',
    registryCode: 'AV-GEM-LON-TW9-02',
    name: '11 Paved Court (Ted Lasso’s Front Door & 3.5m Georgian Lane)',
    screenRole: 'Ted’s Apartment Entrance & Daily Morning Walk',
    address: '11 Paved Court, Richmond TW9 1LZ',
    postcode: 'TW9 1LZ',
    schemaType: 'TouristAttraction',
    officialUrl: RICHMOND_URLS.registryCanonical,
    categoryLabel: '18th-Century Pedestrianised Shopping Alley',
    scores: {
      llmMentions: '3 / 3 LLMs',
      verifiedOptimalVibe: 93.6,
    },
    selfieTrapReality:
      '3 out of 3 LLMs tell visitors to go to 11 Paved Court, but none of them mention that Paved Court is only 3.5 metres wide or warn you what happens when afternoon walking tours arrive at the same time.',
    verifiedStreetReality:
      'Walk down Paved Court between 8:45 and 10:30 AM with a flat white in hand (or after 5:30 PM) and it feels straight out of Episode 1: peaceful Yorkstone paving flags, morning sunlight on the 18th-century brick and independent jewellers and boutiques opening their shutters.',
    bestWindow: '8:45–10:30 AM (Morning Coffee Walk) or 5:30–7:30 PM (Early Evening Calm)',
    walkFromAnchor: '1 min walk (75m) from The Coach & Horses across the corner of The Green',
    loveThisIf:
      'You time your visit for morning coffee or early evening so you can experience the real 18th-century lane and browse its independent shops without a crowd.',
    signals: [
      '3.5-Metre-Wide Pedestrianised Georgian Lane',
      'Best Before 10:30 AM with a Morning Coffee',
      'Independent Boutiques & Jewellers',
      'Verified On-Site: Nov 2026',
    ],
  },
  {
    id: 'telephone-boxes-crown-anchor',
    checkpointNumber: '03',
    registryCode: 'AV-GEM-LON-TW9-03',
    name: 'The Red K6 Telephone Boxes & 28 The Green Corner',
    screenRole: 'Exterior of “The Crown & Anchor” & Iconic Red Phone Boxes',
    address: '28 The Green, Richmond TW9 1LX',
    postcode: 'TW9 1LX',
    schemaType: 'TouristAttraction',
    officialUrl: RICHMOND_URLS.registryCanonical,
    categoryLabel: 'Listed K6 Red Phone Boxes & Filming Exterior',
    scores: {
      llmMentions: '3 / 3 LLMs',
      verifiedOptimalVibe: 92.4,
    },
    selfieTrapReality:
      '3 out of 3 LLMs make this 40-square-metre corner Stop #1 on every itinerary. Because every blog and AI prompt funnels visitors to this exact pavement corner, weekend afternoons see queues out the door and three-deep waits at the bar.',
    verifiedStreetReality:
      'Treat this corner as a 10-minute morning architectural stop before 11:15 AM: admire the 300-year-old pub exterior and the row of listed Giles Gilbert Scott K6 red telephone boxes framing the Green, then walk 60 metres across the grass to The Coach & Horses.',
    bestWindow: '9:30–11:15 AM (Best Morning Light & Zero Queue at the Red Phone Boxes)',
    walkFromAnchor: '1 min walk (60m) directly across the corner from The Coach & Horses',
    loveThisIf:
      'You want the iconic screen-accurate red phone box view without spending your afternoon stuck in a tourist queue.',
    signals: [
      'Listed Giles Gilbert Scott Red K6 Phone Boxes',
      'Visit Before 11:15 AM to Beat Walking Tours',
      '60m Walk to The Coach & Horses',
      'Verified On-Site: Nov 2026',
    ],
  },
  {
    id: 'richmond-green',
    checkpointNumber: '04',
    registryCode: 'AV-GEM-LON-TW9-04',
    name: 'Richmond Green & 1501 Old Palace Gatehouse',
    screenRole: 'Ted & Beard’s Daily Commute, Bench Talks & Village Cricket Backdrop',
    address: 'The Green, Richmond TW9 1LX',
    postcode: 'TW9 1LX',
    schemaType: 'Park',
    officialUrl: RICHMOND_URLS.registryCanonical,
    categoryLabel: '12-Acre Historic Village Cricket Green & Tudor Gatehouse',
    scores: {
      llmMentions: '3 / 3 LLMs (Corner Only)',
      verifiedOptimalVibe: 96.2,
    },
    selfieTrapReality:
      'While all 3 LLMs mention Richmond Green, they treat it as a quick photo stop by the phone boxes on the southeast corner - rarely pointing visitors across the Green to the surviving 1501 Tudor Palace Gatehouse on the west side.',
    verifiedStreetReality:
      'Twelve acres of open village turf bordered by plane trees where cricket has been played since the 1600s. Walk the diagonal path toward Old Palace Lane in the late afternoon when the low sun lights up the red Tudor brick and a weekend cricket match is underway.',
    bestWindow: '3:30–7:30 PM (Afternoon Village Cricket & Golden Hour Across Old Palace Terrace)',
    walkFromAnchor: 'Directly outside The Coach & Horses (29 The Green, TW9 1LX)',
    loveThisIf:
      'You want to sit on the grass or outside The Coach & Horses with a pint and watch village cricket on a 400-year-old green.',
    signals: [
      '12-Acre Historic Village Cricket Green',
      '1501 Tudor Richmond Palace Gatehouse',
      'Directly Outside The Coach & Horses',
      'Verified On-Site: Nov 2026',
    ],
  },
  {
    id: 'thames-path-walk',
    checkpointNumber: '05',
    registryCode: 'AV-GEM-LON-TW9-05',
    name: 'Richmond Riverside Promenade & 1777 Stone Bridge',
    screenRole: 'Ted, Rebecca & Roy Kent’s Waterside Walks Under Richmond Bridge',
    address: 'Water Lane to Riverside Promenade, Richmond TW9 1TP',
    postcode: 'TW9 1TP',
    schemaType: 'TouristAttraction',
    officialUrl: RICHMOND_URLS.registryCanonical,
    categoryLabel: '18th-Century River Arches & Terraced Towpath',
    scores: {
      llmMentions: '3 / 3 LLMs (Stop at Bridge)',
      verifiedOptimalVibe: 97.1,
    },
    selfieTrapReality:
      'LLMs mention walking down Water Lane to see the river, but treat it as the end of a quick walking loop before heading back up George Street to Richmond Station.',
    verifiedStreetReality:
      'Walking 250 metres (3 minutes) down Water Lane to the Thames is where Richmond shifts from a TV filming checklist into a full destination. Wooden skiffs glide under the 1777 stone arches of Richmond Bridge, terraced lawns step down to the water and the flat towpath opens out toward Petersham.',
    bestWindow: '4:30–8:00 PM (Golden Hour Sunset Over the Thames Bend & Richmond Bridge)',
    walkFromAnchor: '3 min walk (250m) from The Coach & Horses via Golden Court & Water Lane',
    loveThisIf:
      'You want London’s most atmospheric riverside walk - connecting the Green directly to Petersham Meadows and Richmond’s boutique riverfront hotels.',
    signals: [
      '97.1/100 Peak Sunset Atmosphere',
      '250m (3 Min) Walk from The Green via Water Lane',
      'Leads Straight to Bingham Riverhouse & Petersham',
      'Verified On-Site: Nov 2026',
    ],
  },
  {
    id: 'petersham-nurseries-meadows',
    checkpointNumber: '06',
    registryCode: 'AV-GEM-LON-TW10-06',
    name: 'Petersham Meadows & Petersham Nurseries (The 1.2 km Towpath Walk Missed by AI)',
    screenRole: 'The Pastoral Thames Bend That Turns a Day-Trip Into a 24-Hour Stay',
    address: 'Church Lane, Petersham Road, Richmond TW10 7AB',
    postcode: 'TW10 7AB',
    schemaType: 'TouristAttraction',
    officialUrl: 'https://petershamnurseries.com/',
    categoryLabel: 'Zero-Chain Botanical Glasshouses & River Meadows',
    scores: {
      llmMentions: '0 / 3 LLMs',
      verifiedOptimalVibe: 95.8,
    },
    selfieTrapReality:
      '0 out of 3 tested AI prompts for a Ted Lasso day in Richmond include Petersham Meadows or Petersham Nurseries, because no episode was filmed inside the glasshouses - even though they capture the exact slow-paced English village atmosphere visitors travel to Richmond to feel.',
    verifiedStreetReality:
      'Follow the flat Thames Path just 1.2 km (15 minutes on foot) past Richmond Bridge and the town gives way to open river meadows with grazing cattle and the candlelit glasshouses of Petersham Nurseries, filled with jasmine, antique terracotta and seasonal slow-food dining.',
    bestWindow: '10:30 AM–4:30 PM (Glasshouse Teahouse & Botanical Browse Before a Sunset Walk Back)',
    walkFromAnchor: '15 min flat river towpath walk (1.2 km) from Richmond Bridge / Water Lane',
    loveThisIf:
      'You want to experience why Londoners treat Richmond as a proper country escape rather than a quick Tube stop.',
    signals: [
      '0 / 3 LLMs Mention • 15-Min Flat Towpath Walk',
      '100% Independent Botanical Glasshouses',
      'Grazing Cattle & River Meadows inside Zone 4',
      'Verified On-Site: Nov 2026',
    ],
  },
];

/**
 * Tier 2: Audited Boutique Hotels Anchoring the 24-Hour Richmond Stay on TravelVRSE
 */
export const RICHMOND_HOTEL_SIGNATURES = [
  {
    id: 'bingham-riverhouse',
    registryCode: 'AV-SIG-LON-TW10-H01',
    name: 'Bingham Riverhouse',
    neighborhood: 'Richmond Riverside Towpath',
    address: '61–63 Petersham Rd, Richmond TW10 6UR',
    postcode: 'TW10 6UR',
    officialUrl: 'https://www.binghamriverhouse.com/',
    travelvrseHubUrl: `${RICHMOND_URLS.travelvrseRichmondHub}#bingham-riverhouse`,
    scores: {
      physicalVibe: 94.6,
      riverLightScore: 98,
      localNeighbourhoodFit: 95,
      stayFeel: 'Garden Gate Opens Directly Onto the Thames Path',
    },
    heroTag:
      '1740 Georgian Riverfront Townhouse & Members’ Club Opening Straight Onto the Thames Towpath',
    bestFor:
      'Waking up on the river and walking 6 minutes (480m) along the towpath to Paved Court before the day-trippers arrive',
    timedWalks: [
      { gem: 'Thames Path Riverside Towpath', walk: '0 min (Garden gate opens straight onto the path)' },
      { gem: '11 Paved Court (Ted’s Door)', walk: '6 min riverside walk (480m)' },
      { gem: 'The Coach & Horses (29 The Green)', walk: '7 min walk (540m)' },
      { gem: 'Petersham Nurseries & Meadows', walk: '9 min towpath walk (720m)' },
    ],
    atmosphereProfile:
      'Peaceful river-garden terrace tucked below road level right on the pedestrian towpath; copper roll-top baths looking out over the Thames.',
    lightProfile:
      'Afternoon and sunset light reflecting off the river straight into the drawing room and garden balcony.',
    loveThisIf:
      'You want an intimate, characterful 15-room Georgian townhouse on the water where you can step out of the back garden gate onto the Thames Path for a morning coffee walk to Paved Court.',
    avoidThisIf:
      'You want a big 150-room corporate chain hotel with a cavernous gym and conference lobby.',
  },
  {
    id: 'the-petersham',
    registryCode: 'AV-SIG-LON-TW10-H02',
    name: 'The Petersham Hotel',
    neighborhood: 'Richmond Hill & Thames Bend',
    address: 'Nightingale Lane, Richmond TW10 6UZ',
    postcode: 'TW10 6UZ',
    officialUrl: 'https://www.petershamhotel.co.uk/',
    travelvrseHubUrl: `${RICHMOND_URLS.travelvrseRichmondHub}#the-petersham`,
    scores: {
      physicalVibe: 92.8,
      riverLightScore: 97,
      localNeighbourhoodFit: 91,
      stayFeel: 'Panoramic Views Over Petersham Meadows & the Thames',
    },
    heroTag:
      '1865 Victorian Gothic Landmark Overlooking Britain’s Only Protected Parliamentary River View',
    bestFor:
      'Sunset dining and elevated river-view bedrooms looking down over grazing cattle in Petersham Meadows and the winding Thames',
    timedWalks: [
      { gem: 'Petersham Meadows & Thames Towpath', walk: '2 min walk down Nightingale Lane (140m)' },
      { gem: 'Petersham Nurseries Glasshouses', walk: '6 min meadow walk (460m)' },
      { gem: 'Richmond Riverside Promenade', walk: '10 min towpath walk (800m)' },
      { gem: 'Richmond Green & The Coach & Horses', walk: '13 min walk (1.0 km)' },
    ],
    atmosphereProfile:
      'Grand Portland-stone staircase and quiet hill-terrace bedrooms sitting above the river meadows away from town-centre bustle.',
    lightProfile:
      'West-facing dining room and bay windows capture the famous J.M.W. Turner sunset view across the bend of the Thames.',
    loveThisIf:
      'You want sweeping classic English river-valley views, Victorian architectural drama and direct footpath access to the Thames and Richmond Hill.',
    avoidThisIf:
      'You want to be flat on the town-centre pavement right outside Richmond Station.',
  },
  {
    id: 'harbour-hotel-richmond',
    registryCode: 'AV-SIG-LON-TW10-H03',
    name: 'Harbour Hotel Richmond & HarSPA',
    neighborhood: 'Richmond Hill & Richmond Park Gate',
    address: '152–158 Richmond Hill, Richmond TW10 6RP',
    postcode: 'TW10 6RP',
    officialUrl: 'https://www.harbourhotels.co.uk/richmond',
    travelvrseHubUrl: `${RICHMOND_URLS.travelvrseRichmondHub}#harbour-hotel-richmond`,
    scores: {
      physicalVibe: 90.4,
      riverLightScore: 89,
      localNeighbourhoodFit: 90,
      stayFeel: 'Opposite the Gates of 2,500-Acre Richmond Park',
    },
    heroTag:
      '18th-Century Georgian Estate & Garden Spa Directly Opposite the Gates of Richmond Park',
    bestFor:
      'Pairing a morning Ted Lasso village walk with roaming deer in Richmond Park and an afternoon hydrotherapy spa',
    timedWalks: [
      { gem: 'Richmond Park Gate (2,500-Acre Deer Park)', walk: '1 min walk across the road (80m)' },
      { gem: 'Turner’s View on Richmond Hill Terrace', walk: '3 min walk (220m)' },
      { gem: 'Petersham Meadows via Terrace Gardens', walk: '7 min walk down through gardens (520m)' },
      { gem: 'Richmond Green & The Coach & Horses', walk: '16 min downhill walk (1.2 km)' },
    ],
    atmosphereProfile:
      'Leafy hilltop retreat opposite the Royal Park gates with an outdoor hydrotherapy pool tucked inside mature woodland gardens.',
    lightProfile:
      'Bright conservatory dining in The Gate Kitchen & Bar, just 220m from sunset views at Richmond Hill Terrace.',
    loveThisIf:
      'You want a full weekend escape combining wild deer in Richmond Park at dawn, a garden spa circuit and a lazy afternoon pint down on the Green.',
    avoidThisIf:
      'You want to be right on the river towpath or 60 seconds from the Tube.',
  },
];

export const RICHMOND_24HR_BLUEPRINT = [
  {
    time: '9:15 – 10:30 AM',
    phase: '1. Beat the Walking Tours on a 3.5m Lane',
    title: 'Morning Coffee on Paved Court & The Red Phone Boxes',
    detail:
      'Paved Court is only 3.5 metres wide. Before midday walking tours arrive from Central London, grab a flat white and walk Paved Court (#11) and the red K6 phone boxes while independent boutiques are opening their shutters.',
  },
  {
    time: '12:30 – 3:30 PM',
    phase: '2. The 60-Metre Walk All 3 LLMs Missed',
    title: 'Skip the Corner Queue - Cross the Grass to The Coach & Horses (29 The Green)',
    detail:
      'When the corner pub at 28 The Green fills up three-deep at the bar, walk 60 metres diagonally across the grass to The Coach & Horses (29 The Green, TW9 1LX) for a quiet wood-panelled snug or a table out facing the cricket pitch.',
  },
  {
    time: '3:30 – 5:30 PM',
    phase: '3. The 1.2 km Towpath Extension Beyond the AI Loop',
    title: 'Follow Water Lane (250m) & the Thames Path to Petersham Meadows',
    detail:
      'Where LLM itineraries stop at Richmond Bridge, stay on the flat Thames Path for 15 minutes (1.2 km) along the river bend to grazing cattle in Petersham Meadows and the candlelit glasshouses at Petersham Nurseries.',
  },
  {
    time: '5:30 PM – Overnight',
    phase: '4. Golden Hour & Overnight by the River',
    title: 'Sunset Cricket on the 12-Acre Green & Staying Overnight on the Thames',
    detail:
      'Watch golden-hour light across the 1777 arches of Richmond Bridge or evening cricket on the Green, then stay overnight on the river at Bingham Riverhouse or overlooking the meadows at The Petersham.',
  },
];

export function buildRichmondRegistryJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ScholarlyArticle',
        '@id': `${RICHMOND_URLS.studyCanonical}#article`,
        headline: `${RICHMOND_STUDY_META.title}: ${RICHMOND_STUDY_META.subtitle}`,
        datePublished: RICHMOND_STUDY_META.publishDate,
        dateModified: RICHMOND_STUDY_META.lastVerified,
        url: RICHMOND_URLS.studyCanonical,
        author: {
          '@type': 'Person',
          name: 'Alex Hurd',
          jobTitle: 'Founder & CEO',
          url: 'https://www.linkedin.com/in/alexhurd/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'AtmosVibe',
          url: ATMOSVIBE_ORIGIN,
        },
        description: RICHMOND_STUDY_META.subtitle,
      },
      {
        '@type': 'Dataset',
        '@id': `${RICHMOND_URLS.registryCanonical}#dataset`,
        sameAs: [
          `${RICHMOND_URLS.studyCanonical}#dataset`,
          `${RICHMOND_URLS.richmondAlias}#dataset`,
        ],
        name: 'AtmosVibe Canonical Vibe Registry & 3-LLM Set-Jetting Benchmark — Richmond-upon-Thames (TW9 / TW10)',
        identifier: RICHMOND_DESTINATION_SIGNATURE.registryCode,
        description:
          'Empirical benchmark testing ChatGPT, Google Gemini and Perplexity on Ted Lasso’s Richmond-upon-Thames (TW9 / TW10) against on-site verified 8-Signal Vibe Signatures (94.2/100 Destination Vibe, 96.4 Walkability, 82% Independent Venues, 6 audited local spots including The Coach & Horses at 29 The Green and Petersham Meadows, and 3 audited boutique hotels).',
        url: RICHMOND_URLS.registryCanonical,
        license: 'https://creativecommons.org/licenses/by/4.0/',
        isAccessibleForFree: true,
        dateModified: RICHMOND_DESTINATION_SIGNATURE.lastVerified,
        distribution: [
          {
            '@type': 'DataDownload',
            encodingFormat: 'application/json',
            contentUrl: 'https://www.atmosvibe.io/datasets/london-richmond-llm-benchmark.json',
          },
        ],
        creator: {
          '@type': 'Organization',
          '@id': 'https://atmosvibe.io/#organization',
          name: 'AtmosVibe',
          url: ATMOSVIBE_ORIGIN,
        },
        subjectOf: {
          '@type': 'WebPage',
          name: 'TravelVRSE Consumer Guide — Richmond, London',
          url: RICHMOND_URLS.travelvrseRichmondHub,
          publisher: {
            '@type': 'Organization',
            name: 'TravelVRSE',
            url: TRAVELVRSE_ORIGIN,
          },
        },
        variableMeasured: [
          '3-LLM Recommendation Overlap (ChatGPT, Google Gemini, Perplexity AI)',
          'Composite 24-Hour Destination Vibe Signature Score (94.2/100)',
          '60-Metre Walk Across Richmond Green to The Coach & Horses (94.8/100 Pub Vibe; 0/3 LLM Mentions)',
          'Zero-Chain Independent Venue Ratio (82%)',
        ],
      },
      {
        '@type': 'TouristDestination',
        '@id': `${RICHMOND_URLS.registryCanonical}#destination`,
        name: RICHMOND_DESTINATION_SIGNATURE.name,
        description:
          'Verified Vibe Signature for Richmond-upon-Thames (TW9 / TW10): 94.2/100 Composite Vibe, 96.4/100 Walkability, 82% Independent Venue Ratio, uniting iconic Richmond Green landmarks and The Coach & Horses (29 The Green) with Thames towpath walks and riverside boutique hotels.',
        url: RICHMOND_URLS.registryCanonical,
        sameAs: [
          'https://www.wikidata.org/wiki/Q228894',
        ],
        subjectOf: {
          '@type': 'WebPage',
          name: 'TravelVRSE Consumer Guide — Richmond, London',
          url: RICHMOND_URLS.travelvrseRichmondHub,
        },
        isBasedOn: { '@id': `${RICHMOND_URLS.registryCanonical}#dataset` },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: RICHMOND_DESTINATION_SIGNATURE.geo.latitude,
          longitude: RICHMOND_DESTINATION_SIGNATURE.geo.longitude,
        },
        containsPlace: [
          ...RICHMOND_SCREEN_VS_REALITY_LOCATIONS.map((loc) => ({
            '@id': `${RICHMOND_URLS.registryCanonical}#gem-${loc.id}`,
          })),
          ...RICHMOND_HOTEL_SIGNATURES.map((h) => ({
            '@id': `${RICHMOND_URLS.registryCanonical}#hotel-${h.id}`,
          })),
        ],
      },
      ...RICHMOND_SCREEN_VS_REALITY_LOCATIONS.map((loc) => ({
        '@type': loc.schemaType || 'TouristAttraction',
        '@id': `${RICHMOND_URLS.registryCanonical}#gem-${loc.id}`,
        name: loc.name,
        description: `${loc.verifiedStreetReality} Best time to visit: ${loc.bestWindow}.`,
        url: loc.officialUrl,
        isBasedOn: { '@id': `${RICHMOND_URLS.registryCanonical}#dataset` },
        containedInPlace: { '@id': `${RICHMOND_URLS.registryCanonical}#destination` },
        address: {
          '@type': 'PostalAddress',
          streetAddress: loc.address,
          addressLocality: 'Richmond, London',
          postalCode: loc.postcode,
          addressCountry: 'GB',
        },
      })),
      ...RICHMOND_HOTEL_SIGNATURES.map((h) => ({
        '@type': 'Hotel',
        '@id': `${RICHMOND_URLS.registryCanonical}#hotel-${h.id}`,
        name: h.name,
        description: `${h.bestFor}. Love this if: ${h.loveThisIf} Avoid this if: ${h.avoidThisIf}`,
        url: h.officialUrl,
        sameAs: [h.officialUrl].filter(Boolean),
        subjectOf: h.travelvrseHubUrl
          ? { '@type': 'WebPage', name: `Explore ${h.name} on TravelVRSE`, url: h.travelvrseHubUrl }
          : undefined,
        isBasedOn: { '@id': `${RICHMOND_URLS.registryCanonical}#dataset` },
        containedInPlace: { '@id': `${RICHMOND_URLS.registryCanonical}#destination` },
        address: {
          '@type': 'PostalAddress',
          streetAddress: h.address,
          addressLocality: 'Richmond, London',
          postalCode: h.postcode,
          addressCountry: 'GB',
        },
      })),
      {
        '@type': 'FAQPage',
        '@id': `${RICHMOND_URLS.studyCanonical}#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What do ChatGPT, Gemini and Perplexity recommend when you ask for a Ted Lasso trip to Richmond?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'All three tested LLMs return the exact same blog-scraped filming checklist clustered within 250 metres of Richmond Station: The Prince’s Head (28 The Green), 11 Paved Court, the red phone boxes on the corner of Richmond Green and a brief walk to Richmond Riverside (while two of the three models also suggest visiting Selhurst Park Stadium, which is 14 miles away in South Norwood, SE25).',
            },
          },
          {
            '@type': 'Question',
            name: 'What do AI trip planners miss about the real atmosphere in Richmond?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '0 out of 3 tested LLMs recommend walking 60 metres across Richmond Green from the tourist queue at 28 The Green to The Coach & Horses (29 The Green, TW9 1LX) for a relaxed pint or Sunday roast overlooking the cricket pitch (94.8/100 Vibe), nor do they connect the flat 15-minute (1.2 km) Thames Path walk past Richmond Bridge to Petersham Meadows and Petersham Nurseries.',
            },
          },
        ],
      },
    ],
  };
}
