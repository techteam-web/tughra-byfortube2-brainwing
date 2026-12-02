// Coordinates are [longitude, latitude].
// The tower stands on the corner of Dr. Anandrao L. Nair Road and Souter Street (Meghraj Sethi Marg).
// Exact building location supplied by the client: 18.972330979560734, 72.82237632533439.
export const TOWER = { name: 'Tughra Royale', area: 'Mumbai Central', at: [72.82237632533439, 18.972330979560734] }

// Mumbai Central Station is listed under Connectivity and Landmarks. The marker is the station's
// north-east corner, where M Sethi Marg from the tower's junction reaches the station. The route is
// fixed to that street (down to the junction, then west along M Sethi Marg), because car routing
// treats M Sethi Marg as one-way and would loop round by the ticket hall instead.
const MUMBAI_CENTRAL_STATION = {
  name: 'Mumbai Central Station',
  note: 'Western Railway & Long-Distance Trains',
  at: [72.82018, 18.97235],
  path: [
    [72.82247, 18.97219], [72.82239, 18.97214], [72.82231, 18.97209], [72.82209, 18.97199], [72.82201, 18.97196],
    [72.82187, 18.97196], [72.82178, 18.97198], [72.82096, 18.97216], [72.82025, 18.97235],
  ],
}

// Well-known, highly rated places around Mumbai Central. Most positions were supplied by the client;
// the rest come from OpenStreetMap (checked November 2026).
// Waypoints that keep a route on the sea front: Sardar Vallabhbhai Patel Road to Opera House, the
// length of Marine Drive to Nariman Point, then Madame Cama Road towards Regal Circle.
const VIA_MARINE_DRIVE = [[72.817984, 18.957435], [72.824284, 18.937999], [72.826869, 18.926545]]

const CATEGORIES_RAW = [
  {
    key: 'connectivity',
    label: 'Connectivity',
    places: [
      MUMBAI_CENTRAL_STATION,
      { name: 'Mumbai Central Metro', note: 'Aqua Line · Jagannath Shankarsheth Stn', at: [72.8213312761598, 18.970730764861575] },
      // South on Dr Anand Rao Nair Marg, back north-west along Patthe Bapurao Marg (Falkland Road) onto the
      // flyover over the tracks, then south down N Bharucha Marg. The drive figures were supplied by the client.
      {
        name: 'Grant Road Station',
        note: 'Western Railway',
        at: [72.8162507663682, 18.96343532319463],
        trip: { drive: { km: 1.8, minutes: 6 } },
        path: [
          [72.82247, 18.97219], [72.82239, 18.97214], [72.82231, 18.97209], [72.82209, 18.97199], [72.82201, 18.97196],
          [72.82187, 18.97196], [72.82178, 18.97198], [72.82166, 18.97168], [72.8215, 18.9712], [72.82135, 18.97071],
          [72.82094, 18.96952], [72.8207, 18.96885], [72.82068, 18.96879], [72.82039, 18.96825], [72.81973, 18.96704],
          [72.81917, 18.96602], [72.81909, 18.96582], [72.81893, 18.96591], [72.8189, 18.96594], [72.81878, 18.96607],
          [72.81804, 18.96677], [72.81747, 18.96732], [72.81694, 18.96738], [72.81667, 18.96664], [72.8166, 18.96646],
          [72.81649, 18.96615], [72.81635, 18.96563], [72.81625, 18.96497], [72.81592, 18.96417], [72.81584, 18.96391],
        ],
      },
      // North on Dr Anand Rao Nair Marg, along Sane Guruji Marg to Sant Gadge Maharaj Chowk, then west
      // over the Mahalakshmi Station Flyover. The drive figures were supplied by the client.
      {
        name: 'Mahalaxmi Station',
        note: 'Western Railway',
        at: [72.82379635515282, 18.981858622927227],
        trip: { drive: { km: 2.8, minutes: 7 } },
        path: [
          [72.82247, 18.97219], [72.82239, 18.97214], [72.82231, 18.97209], [72.82209, 18.97199], [72.82201, 18.97196],
          [72.82187, 18.97196], [72.82178, 18.97198], [72.82187, 18.97214], [72.82219, 18.97273], [72.82254, 18.97329],
          [72.82295, 18.97417], [72.82305, 18.97436], [72.82358, 18.97568], [72.82372, 18.97615], [72.82395, 18.97691],
          [72.82413, 18.97778], [72.82421, 18.97817], [72.82438, 18.97841], [72.82482, 18.9789], [72.825, 18.97911],
          [72.82527, 18.9794], [72.82575, 18.97994], [72.82649, 18.98076], [72.82638, 18.98098], [72.82644, 18.98124],
          [72.82626, 18.98131], [72.82572, 18.98152], [72.82536, 18.98168], [72.82476, 18.9819], [72.82443, 18.98208],
        ],
      },
      // The Coastal Road access point the client gave, just past Sant Gadge Maharaj Chowk (Saat Rasta). The
      // route runs north to the chowk and turns onto the access road. The drive figures were supplied by the client.
      {
        name: 'Coastal Road',
        note: 'Haji Ali Access via Saat Rasta',
        at: [72.82495684214764, 18.980687913041816],
        trip: { drive: { km: 1, minutes: 3 } },
        path: [
          [72.82247, 18.97219], [72.82239, 18.97214], [72.82231, 18.97209], [72.82209, 18.97199], [72.82201, 18.97196],
          [72.82187, 18.97196], [72.82178, 18.97198], [72.82187, 18.97214], [72.82219, 18.97273], [72.82254, 18.97329],
          [72.82295, 18.97417], [72.82305, 18.97436], [72.82358, 18.97568], [72.82372, 18.97615], [72.82395, 18.97691],
          [72.82413, 18.97778], [72.82421, 18.97817], [72.82438, 18.97841], [72.82482, 18.9789], [72.825, 18.97911],
          [72.82527, 18.9794], [72.82575, 18.97994], [72.82649, 18.98076], [72.82638, 18.98098], [72.82584, 18.98089],
          [72.82562, 18.98083],
        ],
      },
      // Drive figures for the Sea Link and CSMT were supplied by the client; the roads come from routing.
      { name: 'Bandra-Worli Sea Link', note: 'Worli Entry', at: [72.81326584277458, 19.004502448937217], trip: { drive: { km: 7.8, minutes: 17 } } },
      // The route runs east along J Boman Behram Marg past Nagpada, then over the JJ Flyover to CSMT.
      {
        name: 'CSMT',
        note: 'Central & Harbour Lines',
        at: [72.8357071761353, 18.94015117385],
        via: [[72.832908, 18.955163]],
        trip: { drive: { km: 6.3, minutes: 15 } },
      },
      // Shortest road route (Parel, Dadar, Sion, LBS Marg, Kurla); distance and time come from routing.
      { name: 'Airport Terminal 2', note: 'International & Domestic Flights', at: [72.87340451300028, 19.103820561169737] },
    ],
  },
  {
    key: 'landmarks',
    label: 'Landmarks',
    places: [
      MUMBAI_CENTRAL_STATION,
      // The route ends at the Haji Ali junction, where the walkway out to the shrine starts.
      { name: 'Haji Ali Dargah', note: 'Shrine in the Sea', at: [72.81117407371475, 18.978257278812595] },
      { name: 'Mahalaxmi Racecourse', note: 'Racecourse & Open Grounds', at: [72.81943518650789, 18.98190812658758] },
      // The route runs west along Sardar Vallabhbhai Patel Road to Opera House, down to Chowpatty and
      // along Marine Drive to the beach. It ends on the southbound side, beside the pin; routing to the
      // pin itself would join the northbound side and loop back.
      {
        name: 'Girgaon Chowpatty',
        note: 'Seafront Beach',
        at: [72.81462368338347, 18.954420255468246],
        via: [[72.817984, 18.957435]],
        routeTo: [72.81483, 18.95455],
      },
      // The route ends at the gate on B G Kher Marg (Ridge Road). Without this it ends in the Coastal
      // Road tunnel under the gardens, 7 km round. Gibbs Road, the direct way up from Kemps Corner, is
      // one-way downhill, so the shortest drive (4.8 km) goes up by Napean Sea Road; walking takes Gibbs Road.
      { name: 'Hanging Gardens', note: 'Malabar Hill Gardens', at: [72.804904, 18.956692], routeTo: [72.805931, 18.956916] },
      // Pinned on Marine Drive opposite Charni Road station. The route runs west along Sardar
      // Vallabhbhai Patel Road to Opera House, down to Chowpatty, then along Marine Drive to the pin.
      {
        name: 'Marine Drive',
        note: 'Queen’s Necklace Promenade',
        at: [72.816637, 18.952504],
        via: [[72.817984, 18.957435]],
      },
      // The route follows the sea front: Opera House, Chowpatty, the length of Marine Drive to Nariman
      // Point, then east along Madame Cama Road to Regal Circle and the Gateway.
      {
        name: 'Gateway of India',
        note: 'Heritage Monument',
        at: [72.83464650481335, 18.922018113532324],
        via: VIA_MARINE_DRIVE,
      },
    ],
  },
  // Drive figures on the places below were supplied by the client (December 2026).
  {
    // Sports and members' clubs. Positions from OpenStreetMap (December 2026).
    key: 'lifestyle',
    label: 'Lifestyle',
    places: [
      { name: 'NSCI', note: 'National Sports Club of India', at: [72.8154749, 18.985961] },
      { name: 'Breach Candy Club', note: 'Swimming & Sports Club', at: [72.8040316, 18.9718962] },
      { name: 'Willingdon Sports Club', note: 'Golf & Sports Club', at: [72.815949, 18.9763497] },
      { name: 'Royal Western India Turf Club', note: 'Racing & Members’ Club, Mahalaxmi', at: [72.81943518650789, 18.98190812658758] },
      { name: 'Parsi Gymkhana', note: 'Sports Club, Marine Drive', at: [72.8234801, 18.9447977] },
      { name: 'Cricket Club of India', note: 'Brabourne Stadium, Churchgate', at: [72.8245471, 18.9314256] },
      { name: 'Bombay Gymkhana', note: 'Sports Club, Fort', at: [72.8311129, 18.9371301] },
      { name: 'Bombay Presidency Radio Club', note: 'Members’ Club, Colaba', at: [72.8317291, 18.9177049] },
    ],
  },
  {
    key: 'healthcare',
    label: 'Healthcare',
    places: [
      { name: 'Nair Hospital', note: 'Teaching Hospital', at: [72.82179349892209, 18.973053274618074] },
      { name: 'Wockhardt Hospital', note: 'Super-Speciality Care', at: [72.82388192583713, 18.975224003514434] },
      { name: 'Bhatia Hospital', note: 'Multi-Speciality Care', at: [72.81323667330311, 18.965867932392847], trip: { drive: { km: 1.5, minutes: 4 } } },
      { name: 'Jaslok Hospital', note: 'Multi-Speciality Care', at: [72.809926, 18.971701], trip: { drive: { km: 2.9, minutes: 7 } } },
      { name: 'Sir H. N. Reliance Hospital', note: 'Multi-Speciality Care', at: [72.82033311519925, 18.958774939036584], trip: { drive: { km: 1.6, minutes: 5 } } },
      { name: 'Breach Candy Hospital', note: 'Multi-Speciality Care', at: [72.804268, 18.972566], trip: { drive: { km: 3.1, minutes: 8 } } },
      { name: 'Saifee Hospital', note: 'Multi-Speciality Care', at: [72.818195, 18.952521], trip: { drive: { km: 2.4, minutes: 7 } } },
    ],
  },
  {
    key: 'hospitality',
    label: 'Hospitality',
    places: [
      { name: 'The St. Regis Mumbai', note: 'Luxury Hotel, Palladium', at: [72.82372043670141, 18.995171400588944], trip: { drive: { km: 3, minutes: 7 } } },
      { name: 'Four Seasons Mumbai', note: 'Luxury Hotel', at: [72.82055793141221, 18.994984003986865], trip: { drive: { minutes: 12 } } },
      { name: 'ITC Grand Central', note: 'Luxury Hotel', at: [72.83872472124136, 18.999144728750828], trip: { drive: { minutes: 9 } } },
      { name: 'The Oberoi Mumbai', note: 'Luxury Hotel', at: [72.820585, 18.926984] },
      { name: 'Trident Nariman Point', note: 'Seafront Hotel', at: [72.821126, 18.927838] },
      // Same sea-front route as the Gateway of India.
      {
        name: 'Taj Mahal Tower',
        note: 'Heritage Hotel',
        at: [72.83319317372491, 18.92169981272087],
        via: VIA_MARINE_DRIVE,
        trip: { drive: { minutes: 16 } },
      },
    ],
  },
  {
    key: 'business',
    label: 'Business',
    places: [
      { name: 'Peninsula Business Park', note: 'Lower Parel Offices', at: [72.829247, 18.998704] },
      { name: 'One Indiabulls Centre', note: 'Lower Parel Office Towers', at: [72.832934, 19.00674] },
      { name: 'Bombay Stock Exchange', note: 'Dalal Street, Fort', at: [72.83340560839316, 18.930003309263377] },
      { name: 'Nariman Point', note: 'Business District', at: [72.823586, 18.927089] },
      { name: 'World Trade Centre', note: 'Cuffe Parade', at: [72.817349, 18.914445] },
      { name: 'Bandra Kurla Complex', note: 'Business District', at: [72.866638, 19.063875] },
    ],
  },
  {
    key: 'schools',
    label: 'Education',
    places: [
      { name: 'Hill Spring International', note: 'IB & IGCSE School, Tardeo', at: [72.812737, 18.972956] },
      { name: 'Activity High School', note: 'School, Pedder Road', at: [72.80886, 18.974314] },
      { name: 'Sophia College', note: 'College, Breach Candy', at: [72.806832, 18.969725] },
      { name: 'Fellowship School', note: 'School, Gowalia Tank', at: [72.811003, 18.962004] },
      { name: 'Walsingham House School', note: 'Girls’ School, Malabar Hill', at: [72.796187, 18.953764] },
      { name: 'St. Xavier’s College', note: 'College, Fort', at: [72.831361, 18.943102] },
      { name: 'Cathedral & John Connon', note: 'School, Fort', at: [72.832551, 18.936118] },
      { name: 'St. Mary’s School (ICSE)', note: 'ICSE School, Mazagaon', at: [72.8355266, 18.9691401] },
      { name: 'Bombay Scottish School', note: 'School, Mahim', at: [72.83911477696665, 19.034425309535248] },
    ],
  },
]

/** Great-circle distance in km. */
export function distanceKm([lon1, lat1], [lon2, lat2]) {
  const r = Math.PI / 180
  const dLat = (lat2 - lat1) * r
  const dLon = (lon2 - lon1) * r
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(dLon / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(a))
}

/** Compass bearing in degrees (0 = north) from a to b. */
export function bearingDeg([lon1, lat1], [lon2, lat2]) {
  const r = Math.PI / 180
  const y = Math.sin((lon2 - lon1) * r) * Math.cos(lat2 * r)
  const x = Math.cos(lat1 * r) * Math.sin(lat2 * r) - Math.sin(lat1 * r) * Math.cos(lat2 * r) * Math.cos((lon2 - lon1) * r)
  return (Math.atan2(y, x) / r + 360) % 360
}

export const PLACE_CATEGORIES = CATEGORIES_RAW.map((c) => ({
  ...c,
  places: c.places
    .map((p) => ({ ...p, id: `${c.key}:${p.name}`, km: distanceKm(TOWER.at, p.at) }))
    .sort((a, b) => a.km - b.km),
}))

export const TRAVEL_MODES = {
  drive: {
    label: 'By Car',
    short: 'by car',
    osrm: 'https://routing.openstreetmap.de/routed-car/route/v1/driving',
    kmh: 28,
  },
  walk: {
    label: 'Walking',
    short: 'walking',
    osrm: 'https://routing.openstreetmap.de/routed-foot/route/v1/foot',
    kmh: 4.8,
  },
}

/** Rough door-to-door estimate used until a real route arrives (or the figures given for the place). */
export function estimateTrip(place, mode) {
  const km = place.km * 1.3
  const estimate = { km, minutes: Math.max(1, Math.round((km / TRAVEL_MODES[mode].kmh) * 60)), approx: true }
  const fixed = place.trip?.[mode]
  // Given figures are exact; a distance still to be measured keeps the estimate marked approximate.
  return fixed ? { ...estimate, ...fixed, approx: fixed.km == null } : estimate
}

const routeCache = new Map()

/**
 * Fetch a road route from the tower to a place. Falls back to a curved line if routing is unavailable.
 * A place with a fixed `path` is drawn along it. A place's `trip` figures for a mode, when given,
 * replace the measured distance and time. A place's `routeTo` is where the road route ends, when
 * that differs from its pin (cars cannot reach the pin, or would have to loop past it), and its
 * `via` points are passed on the way, to keep the route on the roads it should take.
 */
export function fetchRoute(place, mode) {
  const fixed = place.trip?.[mode]
  if (place.path) {
    const coords = [TOWER.at, ...place.path, place.at]
    if (fixed) return Promise.resolve({ coords, ...fixed, approx: false })
    const km = coords.slice(1).reduce((sum, p, i) => sum + distanceKm(coords[i], p), 0)
    return Promise.resolve({ coords, km, minutes: Math.max(1, Math.round((km / TRAVEL_MODES[mode].kmh) * 60)), approx: false })
  }
  const key = `${mode}:${place.id}`
  if (routeCache.has(key)) return routeCache.get(key)
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 8000)
  const end = place.routeTo ?? place.at
  const stops = [TOWER.at, ...(place.via ?? []), end].map((p) => p.join(',')).join(';')
  const url = `${TRAVEL_MODES[mode].osrm}/${stops}?overview=full&geometries=geojson`
  const promise = fetch(url, { signal: ctrl.signal })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((data) => {
      const route = data.routes?.[0]
      if (!route?.geometry?.coordinates?.length) throw new Error('no route')
      return {
        coords: [TOWER.at, ...route.geometry.coordinates, end, ...(place.routeTo ? [place.at] : [])],
        km: route.distance / 1000,
        minutes: Math.max(1, Math.round(route.duration / 60)),
        ...fixed,
        approx: false,
      }
    })
    .catch(() => {
      routeCache.delete(key) // allow a retry next time
      return { coords: curve(TOWER.at, end), ...estimateTrip(place, mode) }
    })
    .finally(() => clearTimeout(timer))
  routeCache.set(key, promise)
  return promise
}

function curve(a, b, steps = 48) {
  const mid = [(a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.18, (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.18]
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const u = 1 - t
    return [u * u * a[0] + 2 * u * t * mid[0] + t * t * b[0], u * u * a[1] + 2 * u * t * mid[1] + t * t * b[1]]
  })
}

// Landmark tags shown on the 360° view. `placeId` links to the Location page.
export const VIEW_LANDMARKS = [
  // The open sea off the Mahalakshmi coast, left of Haji Ali in the view. It names an area, so it is
  // shown just above the horizon and without a distance.
  { label: 'Arabian Sea', at: [72.79929, 18.98076], dot: 'gold', placeId: null, area: true },
  { label: 'Mahalaxmi Racecourse', at: [72.81943518650789, 18.98190812658758], dot: 'blue', placeId: 'landmarks:Mahalaxmi Racecourse' },
  // Raised a little (radians) so the tag sits above the dargah instead of covering it.
  { label: 'Haji Ali Dargah', at: [72.80899889768484, 18.98282067840381], dot: 'blue', placeId: 'landmarks:Haji Ali Dargah', lift: 0.035 },
  { label: 'Marine Drive', at: [72.82263750445065, 18.944011065877188], dot: 'blue', placeId: 'landmarks:Marine Drive' },
]

// What lies in each compass direction from the tower (for the "Facing …" pill).
export const DIRECTION_HINTS = {
  North: 'Mahalaxmi & Worli Skyline',
  'North-East': 'Lower Parel Towers',
  East: 'Byculla & Eastern Harbour',
  'South-East': 'Nagpada & South Mumbai',
  South: 'Girgaon & Marine Drive',
  'South-West': 'Malabar Hill',
  West: 'Tardeo & Arabian Sea',
  'North-West': 'Haji Ali Bay',
}
