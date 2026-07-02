export interface Sighting {
  id: string;
  aircraftName: string;
  category: 'Commercial' | 'Military' | 'Private' | 'Vintage';
  carrier: string;
  location: string;
  description: string;
  image: string;
  likes: number;
  comments: Comment[];
  camera?: {
    body: string;
    lens: string;
    settings: string;
  };
  submittedBy: string;
  submittedByAvatar?: string;
  date: string;
}

export interface Comment {
  id: string;
  user: string;
  text: string;
  date: string;
  avatarColor: string;
}

export interface Event {
  id: string;
  date: string;
  title: string;
  description: string;
  location: string;
  rsvpd: boolean;
  pinsCount: number;
}

export interface SpecAircraft {
  id: string;
  name: string;
  category: 'Commercial' | 'Military' | 'Private' | 'Vintage';
  engine: string;
  wingspan: string;
  speed: string;
  range: string;
  maxAltitude: string;
  passengerCapacity: string;
  description: string;
  imageUrl: string;
  history: string;
}

export interface Thread {
  id: string;
  title: string;
  category: 'Pilots' | 'Photography' | 'Tech' | 'General';
  content: string;
  repliesCount: number;
  votesCount: number;
  author: string;
  date: string;
  replies: ThreadReply[];
  hasVoted?: boolean;
}

export interface ThreadReply {
  id: string;
  author: string;
  content: string;
  date: string;
  avatarColor: string;
}

export interface FlightTelemetry {
  id: string;
  flightNumber: string;
  aircraftType: string;
  airline: string;
  departure: string;
  destination: string;
  altitude: number; // in feet
  speed: number; // in knots
  heading: number; // in degrees
  squawk: string;
  lat: number; // simulated screen offsets x/y or coordinate offsets
  lng: number;
  status: 'En Route' | 'Ascending' | 'Descending' | 'Emergency';
  fuelPercentage: number;
  captain: string;
}

// Default High-Fidelity Aviation Data
export const INITIAL_SIGHTINGS: Sighting[] = [
  {
    id: 'sighting-1',
    aircraftName: 'Glass Cockpit Architecture',
    category: 'Private',
    carrier: 'Garmin G3000 Integrated Flight Deck',
    location: 'Sarasota International (KSRQ)',
    description: 'Stunning dusk photo capturing the radiant avionics screens, multi-functional touch controllers, and ambient flight deck instrumentation of a Phenom 300E.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsfSFpXwmHE4y84RV9HE2r6zLKsVzyeD7myH4kS_dq7fHeCT7iLjG_IDqh7LeHuHnbs1cqef6MSKtIBqiKsCzLzu3_GbmUJHYFbMK3hoOOFdkLf47KxmJv7IQOwq9dQXKQLUm9zPr6s3rEtxcJ270SMKhcLp2COajWAYn7i1FXNkDuekyzECUbU2e96FInULLm-McgYvkbcawkXXHzXZ9kDME7H9rkTYPv0MaI81wrbHQ7SS4gg7zO8w',
    likes: 342,
    submittedBy: 'Capt. Alex Mercer',
    submittedByAvatar: 'AM',
    date: '2026-06-28',
    camera: {
      body: 'Sony A7R V',
      lens: 'FE 24-70mm f/2.8 GM II',
      settings: 'f/2.8, 1/40s, ISO 1600'
    },
    comments: [
      {
        id: 'c1',
        user: 'SierraAlpha',
        text: 'That glass cockpit configuration is clean! Love the night lighting.',
        date: '2026-06-29',
        avatarColor: 'bg-emerald-600'
      },
      {
        id: 'c2',
        user: 'MachOnePilot',
        text: 'G3000 makes cockpit management such a breeze compared to older steam gauges.',
        date: '2026-06-30',
        avatarColor: 'bg-indigo-600'
      }
    ]
  },
  {
    id: 'sighting-2',
    aircraftName: 'Boeing 787-9 Dreamliner',
    category: 'Commercial',
    carrier: 'AeroVista Airways',
    location: 'Los Angeles Intl Airport (KLAX)',
    description: 'Captured at the perfect golden hour moment. The elegant wing flex of the Dreamliner is visible as it rotates and begins its long-haul flight across the Pacific.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqK0j4VXKTI4f6qVU733-a_fP_gj1hi8g3FLkVGDUoi99xIeFf-EE6cXqFtdjKnXoldNv_3GvuRexW6AQGoNxM26BRC33TQOS_Hc8yAurrus0SG6SHZnwc02-7u4NWKuNxKMu5egrjBh4IYm5F6V_BHT2zdOkHezwlo82qC1wjIr1IJ0WZ68eCVJvAxthgARd-NN2P0JgrYT4etEtxXvPfflPLCEIpcPPHmBaWvEYRXQkHZAhiVADNzQ',
    likes: 512,
    submittedBy: 'Elena Rostova',
    submittedByAvatar: 'ER',
    date: '2026-06-30',
    camera: {
      body: 'Canon EOS R3',
      lens: 'RF 100-500mm f/4.5-7.1 L IS USM',
      settings: 'f/5.6, 1/1250s, ISO 400'
    },
    comments: [
      {
        id: 'c3',
        user: 'SkySpotter99',
        text: 'Absolute masterpiece of a photo. The sunset coloring on the fuselage is perfect.',
        date: '2026-06-30',
        avatarColor: 'bg-amber-600'
      }
    ]
  },
  {
    id: 'sighting-3',
    aircraftName: 'F-35A Lightning II',
    category: 'Military',
    carrier: 'US Air Force (USAF)',
    location: 'Nellis AFB Range, Nevada',
    description: 'High-speed banked maneuver pulling serious Gs over the snow-covered alpine ridges. Vapor squeeze condensation forming around the intake cowlings.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf4n3hyw3UqRQv-BOp_Y1hJbKVo61429XjqCRkqTj8pYWRlURKlXA_uN2-0w94NAFbsfLXTWB1Ntmh-00v-lKQl2dtVG5p33_F5VYRizZn88GmKNI9Yf0W5dAQVPiP0ys3lfctwMIruKpUOMrNeOPW6s2aMgKzoRSOaylccKazRfgOksloxTOH86O96LwdqINTBmqKHb_bEmAqDwd7F1wdrh6kvTX-4_1aQqXe7OyUQUToVouMzBZHOg',
    likes: 729,
    submittedBy: 'Lt. Marcus Vance',
    submittedByAvatar: 'MV',
    date: '2026-07-01',
    camera: {
      body: 'Nikon Z9',
      lens: 'NIKKOR Z 400mm f/2.8 TC VR S',
      settings: 'f/4, 1/3200s, ISO 200'
    },
    comments: [
      {
        id: 'c4',
        user: 'AvGeekHQ',
        text: 'The sheer power in this shot is unbelievable. Stealth meets snow.',
        date: '2026-07-01',
        avatarColor: 'bg-red-600'
      }
    ]
  },
  {
    id: 'sighting-4',
    aircraftName: 'Supermarine Spitfire Mk IX',
    category: 'Vintage',
    carrier: 'Royal Air Force Memorial Flight',
    location: 'Duxford Airfield (EGSU)',
    description: 'Perfect flying condition classic Spitfire with its gorgeous elliptical wings roaring low over the grass runway during the Heritage Air Show.',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1200&q=80',
    likes: 189,
    submittedBy: 'Oliver Churchill',
    submittedByAvatar: 'OC',
    date: '2026-06-25',
    camera: {
      body: 'Fujifilm X-T5',
      lens: 'XF 100-400mm f/4.5-5.6',
      settings: 'f/8, 1/250s, ISO 160'
    },
    comments: []
  },
  {
    id: 'sighting-5',
    aircraftName: 'Gulfstream G650ER',
    category: 'Private',
    carrier: 'Executive Air Charter',
    location: 'Geneva Cointrin Airport (LSGG)',
    description: 'An immaculate ultra-long-range luxury corporate jet parked on the pristine apron, reflecting the gorgeous Swiss Alps in its highly polished engine nacelles.',
    image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1200&q=80',
    likes: 224,
    submittedBy: 'Sebastian Vance',
    submittedByAvatar: 'SV',
    date: '2026-06-27',
    camera: {
      body: 'Sony A1',
      lens: 'FE 70-200mm f/2.8 GM OSS II',
      settings: 'f/4, 1/800s, ISO 100'
    },
    comments: []
  }
];

export const INITIAL_EVENTS: Event[] = [
  {
    id: 'event-1',
    date: 'AUG 12-15',
    title: 'National Air & Space Expo',
    description: 'Washington D.C. • Spectacular static displays, modern fighter jet demonstrations, and world-class aerobatic team performances over the capital.',
    location: 'Joint Base Andrews, MD',
    rsvpd: false,
    pinsCount: 124
  },
  {
    id: 'event-2',
    date: 'SEP 05',
    title: 'Vintage Flight Heritage Day',
    description: 'Duxford, UK • Rare warbird flypasts, Merlin engine startups, dynamic formation flights, and technical aircraft restoration workshops.',
    location: 'Imperial War Museum Duxford, UK',
    rsvpd: false,
    pinsCount: 89
  },
  {
    id: 'event-3',
    date: 'OCT 22-24',
    title: 'Aerospace Tech Summit',
    description: 'Seattle, WA • Discover the future of flight. Cutting-edge eVTOL exhibitions, next-gen flight deck simulator previews, and premier networking with industry leaders.',
    location: 'Museum of Flight, Seattle',
    rsvpd: false,
    pinsCount: 210
  }
];

export const INITIAL_AIRCRAFT_SPECS: SpecAircraft[] = [
  {
    id: 'spec-concorde',
    name: 'Concorde',
    category: 'Commercial',
    engine: '4 × Rolls-Royce/Snecma Olympus 593 turbojets with reheat',
    wingspan: '25.6 m (84 ft 0 in)',
    speed: 'Mach 2.04 (2,179 km/h / 1,354 mph) cruise',
    range: '7,222 km (4,488 mi)',
    maxAltitude: '60,000 ft (18,300 m)',
    passengerCapacity: '92 to 128 passengers',
    description: 'The legendary Anglo-French turbojet-powered supersonic passenger airliner. Flying twice the speed of sound, it reduced London-New York travel time to under 3.5 hours, representing the ultimate peak of civilian aviation engineering.',
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80',
    history: 'First flown in 1969, Concorde entered service in 1976 and operated for 27 years. It is one of only two supersonic transports to have operated commercially. It flew at the very edge of space, where passengers could view the curvature of the Earth.'
  },
  {
    id: 'spec-sr71',
    name: 'Lockheed SR-71 Blackbird',
    category: 'Military',
    engine: '2 × Pratt & Whitney J58 continuous-bleed afterburning turbojets',
    wingspan: '16.94 m (55 ft 7 in)',
    speed: 'Mach 3.3 (3,540 km/h / 2,200 mph)',
    range: '5,400 km (2,900 nmi)',
    maxAltitude: '85,000 ft (25,900 m)',
    passengerCapacity: '2 (Pilot and Reconnaissance Systems Officer)',
    description: 'The fastest air-breathing manned aircraft ever built. Developed in secrecy by Lockheed\'s legendary Skunk Works, the SR-71 operated at extreme speeds and altitudes, allowing it to easily outrun surface-to-air missiles by simply accelerating.',
    imageUrl: 'https://images.unsplash.com/photo-1519074069444-1ba4e6663104?auto=format&fit=crop&w=800&q=80',
    history: 'Designed by Kelly Johnson, the Blackbird was constructed out of titanium alloy to withstand the extreme friction-induced temperatures of Mach 3 travel (reaching up to 260°C). Over its active career, no SR-71 was ever lost to enemy action.'
  },
  {
    id: 'spec-f35',
    name: 'F-35 Lightning II',
    category: 'Military',
    engine: '1 × Pratt & Whitney F135-PW-100 afterburning turbofan',
    wingspan: '10.7 m (35 ft 0 in)',
    speed: 'Mach 1.6 (1,960 km/h / 1,200 mph)',
    range: '2,800 km (1,500 nmi)',
    maxAltitude: '50,000 ft (15,000 m)',
    passengerCapacity: '1 (Pilot)',
    description: 'A 5th Generation stealth multirole fighter. The F-35 combines advanced stealth with speed, sensor fusion, and unparalleled situational awareness, acting as a highly survivable, connected node in modern aerospace combat.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf4n3hyw3UqRQv-BOp_Y1hJbKVo61429XjqCRkqTj8pYWRlURKlXA_uN2-0w94NAFbsfLXTWB1Ntmh-00v-lKQl2dtVG5p33_F5VYRizZn88GmKNI9Yf0W5dAQVPiP0ys3lfctwMIruKpUOMrNeOPW6s2aMgKzoRSOaylccKazRfgOksloxTOH86O96LwdqINTBmqKHb_bEmAqDwd7F1wdrh6kvTX-4_1aQqXe7OyUQUToVouMzBZHOg',
    history: 'Developed by Lockheed Martin with main partners Northrop Grumman and BAE Systems. Features an incredibly futuristic Helmet Mounted Display System (HMDS) that allows the pilot to effectively "look through" the aircraft skin using distributed external cameras.'
  },
  {
    id: 'spec-b787',
    name: 'Boeing 787-9 Dreamliner',
    category: 'Commercial',
    engine: '2 × General Electric GEnx-1B or Rolls-Royce Trent 1000',
    wingspan: '60.17 m (197 ft 5 in)',
    speed: 'Mach 0.85 (903 km/h / 561 mph) cruise',
    range: '14,140 km (7,635 nmi)',
    maxAltitude: '43,000 ft (13,100 m)',
    passengerCapacity: '290 to 330 (Typical class config)',
    description: 'A revolutionary wide-body airliner constructed primarily of carbon-fiber composite materials. The Dreamliner offers unprecedented fuel efficiency, larger dimmable windows, quieter engines, and a lower cabin altitude environment for reduced jetlag.',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    history: 'Entering commercial service in 2011, the 787 was the first major airliner to use composites for most of its primary structure. This permitted higher cabin humidity (preventing dry eyes and skin) and lower pressurization levels, greatly improving guest comfort.'
  },
  {
    id: 'spec-c172',
    name: 'Cessna 172 Skyhawk',
    category: 'Private',
    engine: '1 × Lycoming IO-360-L2A four-cylinder horizontally opposed piston engine',
    wingspan: '11.0 m (36 ft 1 in)',
    speed: '124 knots (230 km/h / 142 mph) max',
    range: '1,185 km (640 nmi)',
    maxAltitude: '13,500 ft (4,100 m)',
    passengerCapacity: '1 Pilot + 3 Passengers',
    description: 'The most produced aircraft in history. Serving as the primary gateway flight trainer for generations of pilots worldwide, the Skyhawk is renowned for its forgiving flight characteristics, outstanding reliability, and simple, rugged high-wing design.',
    imageUrl: 'https://images.unsplash.com/photo-1559064501-4475477b8b54?auto=format&fit=crop&w=800&q=80',
    history: 'First flown in 1955, Cessna has built over 44,000 Skyhawks. It holds the world record for the longest refueling-endurance flight in history, staying aloft for over 64 consecutive days, 22 hours, and 19 minutes in 1958.'
  }
];

export const INITIAL_THREADS: Thread[] = [
  {
    id: 'thread-1',
    title: 'Next-Gen Avionics Systems: Touchscreens in the Cockpit',
    category: 'Tech',
    content: 'The transition from G1000 to the latest Garmin G3000 and touch-screen flight decks has completely changed our cockpit workflow. While it simplifies flight planning and splits submenus nicely, some pilots feel tactile buttons are safer during severe turbulence. Let\'s discuss the reliability and ergonomics of modern touch panels versus mechanical rotary knobs in real-world IMC.',
    repliesCount: 4,
    votesCount: 2420,
    author: 'Captain_Lima',
    date: '2026-06-29',
    replies: [
      {
        id: 'r1',
        author: 'MachOnePilot',
        content: 'Spot on. Trying to precisely tap a tiny waypoint on a glass screen when getting thrown around in a moderate updraft is incredibly stressful. Physical bezel knobs on the G1000 were easy to anchor your hand on.',
        date: '2026-06-30',
        avatarColor: 'bg-indigo-600'
      },
      {
        id: 'r2',
        author: 'AvionicsTechguy',
        content: 'Newer systems are implementing virtual bezel tactile grids and smart stabilizing hand-rests. It\'s definitely the future, but needs proper physical ergonomics design.',
        date: '2026-06-30',
        avatarColor: 'bg-teal-600'
      },
      {
        id: 'r3',
        author: 'SierraAlpha',
        content: 'I fly a Cirrus with the Garmin Perspective Touch. Standard procedures require anchoring your index and middle finger on the screen casing while operating with your thumb. Once you practice that, it works beautifully!',
        date: '2026-07-01',
        avatarColor: 'bg-emerald-600'
      }
    ]
  },
  {
    id: 'thread-2',
    title: 'Best plane-spotting vantage points around KLAX',
    category: 'Photography',
    content: 'Heading to Los Angeles next week and looking to capture some long-haul departures at sunset. Is the classic In-N-Out park on Sepulveda still the best location, or are there better elevated fields near Imperial Hill for getting those perfect under-belly wing flex shots?',
    repliesCount: 2,
    votesCount: 145,
    author: 'Elena_Rostova',
    date: '2026-06-30',
    replies: [
      {
        id: 'r4',
        author: 'SkySpotter99',
        content: 'Imperial Hill (Clutter\'s Park) on Imperial Hwy is unmatched for heavy departures on runway 25R/25L. Bring a 100-400mm lens. The Sepulveda In-N-Out is perfect for close-ups of arrivals on 24R, but too low for departures.',
        date: '2026-07-01',
        avatarColor: 'bg-amber-600'
      },
      {
        id: 'r5',
        author: 'ShutterSpeed9',
        content: 'Agreed! Imperial Hill has dedicated benches and is excellent for capturing the heat haze off the engines against the Pacific Ocean backdrop.',
        date: '2026-07-01',
        avatarColor: 'bg-purple-600'
      }
    ]
  },
  {
    id: 'thread-3',
    title: 'Tips for transitioning from high-wing to low-wing aircraft',
    category: 'Pilots',
    content: 'After spending 60 hours in a Cessna 172, I am transitioning to a Piper Archer PA-28 next week. What should I look out for during my checkride? I hear ground-effect is noticeably stronger during landing flare, and fuel tank management obviously requires manual switching.',
    repliesCount: 1,
    votesCount: 88,
    author: 'Aviator_Sam',
    date: '2026-07-01',
    replies: [
      {
        id: 'r6',
        author: 'SierraAlpha',
        content: 'Exactly correct! Ground effect will make the PA-28 float a bit more than the 172. Also, remember you can\'t see "down and around" as easily during turns because the wing is below you. Clear your turns carefully!',
        date: '2026-07-01',
        avatarColor: 'bg-emerald-600'
      }
    ]
  }
];

export const INITIAL_FLIGHTS: FlightTelemetry[] = [
  {
    id: 'f1',
    flightNumber: 'AV-402',
    aircraftType: 'Boeing 787-9',
    airline: 'Aerovantage Airways',
    departure: 'KLAX (Los Angeles)',
    destination: 'RJTT (Tokyo Haneda)',
    altitude: 35000,
    speed: 485,
    heading: 285,
    squawk: '1200',
    lat: 42,
    lng: 25,
    status: 'En Route',
    fuelPercentage: 78,
    captain: 'Elena Rostova'
  },
  {
    id: 'f2',
    flightNumber: 'ST-009',
    aircraftType: 'F-35A Lightning II',
    airline: 'USAF Fighter Wing',
    departure: 'KLSV (Nellis AFB)',
    destination: 'KNFL (Fallon NAS)',
    altitude: 48000,
    speed: 950,
    heading: 345,
    squawk: '7700',
    lat: 30,
    lng: 45,
    status: 'Emergency',
    fuelPercentage: 42,
    captain: 'Lt. Marcus Vance'
  },
  {
    id: 'f3',
    flightNumber: 'LX-772',
    aircraftType: 'Gulfstream G650ER',
    airline: 'Executive Air Charter',
    departure: 'LSGG (Geneva)',
    destination: 'KJFK (New York)',
    altitude: 41000,
    speed: 510,
    heading: 270,
    squawk: '2105',
    lat: 58,
    lng: 60,
    status: 'En Route',
    fuelPercentage: 88,
    captain: 'Sebastian Vance'
  },
  {
    id: 'f4',
    flightNumber: 'TR-172',
    aircraftType: 'Cessna 172 Skyhawk',
    airline: 'Aviation Flight School',
    departure: 'KSRQ (Sarasota)',
    destination: 'KORL (Orlando Exec)',
    altitude: 4500,
    speed: 115,
    heading: 45,
    squawk: '1200',
    lat: 72,
    lng: 78,
    status: 'Ascending',
    fuelPercentage: 92,
    captain: 'Oliver Churchill'
  }
];
