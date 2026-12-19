import godownRiyadhImg from "../assets/godown-riyadh.jpg";
import godownJeddahImg from "../assets/godown-jeddah.jpg";
import godownOmanImg from "../assets/godown-oman.jpg";
import godownQatarImg from "../assets/godown-qatar.jpg";

/**
 * Configurable multi-country main godown locations for Silent Valley Trading.
 *
 * Countries covered: Saudi Arabia (Riyadh & Jeddah), Qatar, Oman, and United Arab Emirates (UAE).
 */
export const BUSINESS_LOCATIONS = [
  {
    id: "saudi-riyadh",
    country: "Saudi Arabia",
    shortLabel: "Saudi Arabia • Riyadh",
    flag: "🇸🇦",
    branchName: "Riyadh Main Godown – Silent Valley Trading Est.",
    address: "Ad Dar Al Baida District, Riyadh 14531, Saudi Arabia",
    phone: "+966 53 043 8229",
    phoneUnverified: false,
    isPlaceholder: false,
    image: godownRiyadhImg,
    mapsUrl: "https://maps.app.goo.gl/4yvJi9hzf3pmsAdp6?g_st=iwb",
    coordinates: { lat: 24.5724805, lng: 46.8135246 },
    zoom: 15,
  },
  {
    id: "saudi-jeddah",
    country: "Saudi Arabia",
    shortLabel: "Saudi Arabia • Jeddah",
    flag: "🇸🇦",
    branchName: "Jeddah Main Godown – Silent Valley Company",
    address: "6949, 3253, As Sarawat District, Jeddah 22528, Saudi Arabia",
    phone: "+966 535278976",
    phoneUnverified: false,
    isPlaceholder: false,
    image: godownJeddahImg,
    mapsUrl: "https://maps.app.goo.gl/kBdn1eSVqG7WT4kG7?g_st=iwb",
    coordinates: { lat: 21.3358513, lng: 39.2224286 },
    zoom: 15,
  },
  {
    id: "qatar",
    country: "Qatar",
    shortLabel: "Qatar",
    flag: "🇶🇦",
    branchName: "Qatar Main Godown – Silent Valley Trading W.L.L",
    address: "Qatar Main Godown (Exact pin coordinates pending confirmation)",
    phone: "+974 3110 0535",
    phoneUnverified: false,
    isPlaceholder: true,
    image: godownQatarImg,
    mapsUrl: "https://share.google/DPqyyOy7jc1nwgQYe",
    // Country midpoint placeholder until direct pin coordinates are provided
    coordinates: { lat: 25.3548, lng: 51.1839 },
    zoom: 11,
  },
  {
    id: "oman",
    country: "Oman",
    shortLabel: "Oman",
    flag: "🇴🇲",
    branchName: "Oman Main Godown – Silent Valley International LLC",
    address: "Al Sharadi, Seeb, Muscat Governorate 121, Oman",
    phone: "+968 7920 7533",
    phoneUnverified: false,
    isPlaceholder: false,
    image: godownOmanImg,
    mapsUrl: "https://maps.app.goo.gl/aPY3NTt2iEjHhhEd6",
    coordinates: { lat: 23.6689262, lng: 58.1590843 },
    zoom: 15,
  },
  {
    id: "uae",
    country: "United Arab Emirates (UAE)",
    shortLabel: "UAE",
    flag: "🇦🇪",
    branchName: "United Arab Emirates (UAE)",
    address: "United Arab Emirates — Regional distribution location",
    phone: null,
    isPlaceholder: false,
    image: null,
    coordinates: { lat: 23.4241, lng: 53.8478 },
    zoom: 7,
  },
];

/**
 * Builds a cross-platform Google Maps Directions URL that opens in a browser
 * tab and calculates directions from the user's current location.
 */
export function buildDirectionsUrl(coordinates) {
  if (!coordinates || typeof coordinates.lat !== "number" || typeof coordinates.lng !== "number") {
    return null;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`;
}
