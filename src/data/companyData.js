import candyValleyRangeUrl from "../assets/candy-valley-range.jpg";
import candyValleyDisplayUrl from "../assets/candy-valley-display.jpg";
import philippinesFoodUrl from "../assets/philippines-food.jpg";
import chocolatesUrl from "../assets/products/chocolates.png";
import snacksUrl from "../assets/products/snacks-and-sweets.png";
import luckyMeUrl from "../assets/products/lucky-me.jpg";
import oishiUrl from "../assets/products/oishi.jpg";
import nissinUrl from "../assets/products/nissin.jpg";
import purefoodsUrl from "../assets/products/purefoods.jpg";
import delMonteUrl from "../assets/products/del-monte.jpg";
import nestleMaggiUrl from "../assets/products/nestle-maggi.jpg";
import knorrUrl from "../assets/products/knorr.jpg";
import paylessUrl from "../assets/products/payless.jpg";
import nutriSnackUrl from "../assets/products/nutri-snack.jpg";

export const COMPANY = {
  name: "Silent Valley International",
  shortName: "SILENT VALLEY",
  tagline: "INTERNATIONAL",
  founded: 2011,
  experience: "15+ Years in the Saudi Arabian Market",
  headline: "Your Trusted Partner in Food Import & Distribution Across GCC.",
  mainBusiness:
    "Import and Distribution of Filipino Food Products, Chocolates, Candies and Confectionery.",
  summary:
    "Founded in 2011, Silent Valley International brings over 15 years of proven experience in the Saudi Arabian market. Built on hands-on industry expertise gained prior to launch, what started as a focused local operation has grown through dedication, hard work, and continuous investment into an established international food import, wholesale, and distribution partner across the GCC.",
  origins: [
    "Philippines",
    "China",
    "Thailand",
    "South Korea",
    "Vietnam",
    "Southeast Asia",
  ],
  strengths: [
    "Est. 2011 • 15+ Years in KSA",
    "Filipino Food Products Specialists",
    "Candy Valley® House Brand",
  ],
  contact: {
    location: "Riyadh, Kingdom of Saudi Arabia",
    email: "info@silentvalleytrading.com",
    phone: "+966 53 043 8229",
    phones: [
      { label: "Riyadh HQ (KSA)", number: "+966 53 043 8229" },
      { label: "Jeddah Branch (KSA)", number: "+966 53 527 8976" },
      { label: "Doha Branch (Qatar)", number: "+974 3110 0535" },
      { label: "Muscat Branch (Oman)", number: "+968 7920 7533" },
    ],
    whatsappNumber: "966530438229",
  },
};

export const ABOUT_PILLARS = [
  {
    kicker: "OUR JOURNEY",
    title: "Started in 2011",
    description:
      "Our founder gained valuable hands-on experience working in the food distribution industry before launching Silent Valley International in 2011.",
  },
  {
    kicker: "CONTINUOUS GROWTH",
    title: "Small Beginning, International Reach",
    description:
      "What began as a modest trading venture steadily evolved through dedication, hard work, and customer trust into a multi-country GCC distributor.",
  },
  {
    kicker: "EXPERIENCE",
    title: "15+ Years in Saudi Arabia",
    description:
      "Deep understanding of Saudi and Gulf retail, wholesale, and foodservice supply chains backed by 128,600 sq. ft. of warehousing facilities.",
  },
  {
    kicker: "QUALITY COMMITMENT",
    title: "Authentic Sourcing & Faster Delivery",
    description:
      "Direct import partnerships across the Philippines, China, and Southeast Asia ensuring consistent product quality and reliable GCC fulfillment.",
  },
];

// Replace `image: null` and `name` when your founder photograph and details are ready.
export const FOUNDER_DATA = {
  eyebrow: "OUR FOUNDER",
  name: "Founder & Managing Director",
  designation: "Founder & Managing Director • Silent Valley International",
  image: null,
  imageSlotLabel: "Founder's Photograph",
  imageSlotHint: "Free image space — add a professional portrait (3:4 ratio) later",
  quote:
    "When we started Silent Valley International in 2011, we carried years of hands-on experience in this industry and a simple promise: deliver authentic quality food products with honesty, reliability, and care.",
  message:
    "Before establishing our own company, I spent years learning every part of the food import and distribution trade in the region. Starting from a small business, our team built Silent Valley International step by step through hard work, long-term supplier relationships, and unwavering commitment to our retail and wholesale partners. Today, as we serve growing markets across the GCC, that same dedication to quality and trust guides every shipment we deliver.",
  milestones: [
    "Pre-2011: Hands-On Food Industry Experience",
    "2011: Founded Silent Valley International",
    "15+ Years: Expanded Across GCC Markets",
  ],
};

export const SCALE_METRICS = [
  {
    value: "2011",
    label: "Established Year",
    detail: "Over a decade of steady international expansion",
  },
  {
    value: "15+ Years",
    label: "Saudi Market Experience",
    detail: "Proven track record in KSA & regional wholesale",
  },
  {
    value: "600+",
    label: "Skilled Employees",
    detail: "Dedicated logistics, sales & operations team",
  },
  {
    value: "128,600 sq. ft.",
    label: "Facility Footprint",
    detail: "Modern warehousing & cold/dry storage capacity",
  },
];

export const SERVICE_SEGMENTS = [
  {
    id: "retail",
    number: "01",
    title: "Retail",
    description:
      "End-to-end supply for supermarkets, hypermarkets, minimarts, and specialty stores with high-turnover Filipino foods, chocolates, snacks, and Candy Valley confectionery.",
    highlights: [
      "Shelf-ready retail packaging",
      "Consistent stock replenishment",
      "Fast GCC & KSA dispatch",
    ],
  },
  {
    id: "industrial-bulk",
    number: "02",
    title: "Industrial & Bulk",
    description:
      "Scalable palletized and container-load procurement for wholesalers, regional distributors, and trading partners.",
    highlights: [
      "High-volume wholesale pricing",
      "128,600 sq. ft. storage backing",
      "Scheduled bulk fulfillment",
    ],
  },
  {
    id: "food-service",
    number: "03",
    title: "Food Service",
    description:
      "Dependable kitchen-grade ingredients, pantry staples, and packaged foods tailored for restaurants, catering companies, and hospitality venues.",
    highlights: [
      "Consistent batch quality",
      "Timely kitchen replenishment",
      "Multi-category food sourcing",
    ],
  },
];

// 5 Core Product Categories — Category 1 (Filipino Food Products) carries highest priority.
// Free image slots (`image: null`) are ready for you to plug in photos anytime.
export const PRODUCT_CATEGORIES = [
  {
    id: "filipino-food-products",
    number: "01",
    isPrimary: true,
    name: "Filipino Food Products",
    badge: "MAIN BUSINESS CATEGORY",
    origin: "Direct from Philippines • Priority GCC Line",
    packSize: "Retail, Supermarket & Bulk Cases",
    image: philippinesFoodUrl,
    imageSlotLabel: "Filipino Food Products Showcase",
    imageSlotHint: "Primary category banner image",
    description:
      "Our flagship category and #1 specialty across Saudi Arabia and the GCC—supplying authentic Filipino pantry staples, canned meats & seafood, noodles, condiments, snacks, biscuits, and everyday grocery favourites.",
    highlights: [
      "Pantry & Cooking Staples",
      "Canned Goods & Noodles",
      "Filipino Snacks & Beverages",
    ],
  },
  {
    id: "chocolates-chocolate-products",
    number: "02",
    isPrimary: false,
    name: "Chocolates & Chocolate Products",
    badge: "High-Demand Category",
    origin: "International & House Selections",
    packSize: "Bars, Cups, Gift Boxes & Wholesale Cartons",
    image: chocolatesUrl,
    imageSlotLabel: "Chocolates & Chocolate Products Image",
    imageSlotHint: "Free image space — add chocolate bars, pralines or display photo later",
    description:
      "Rich selection of chocolate bars, chocolate biscuit cups, wafer chocolates, and assorted cocoa treats tailored for retail shelves, impulse counters, and bulk wholesale distribution.",
  },
  {
    id: "chinese-candies-confectionery",
    number: "03",
    isPrimary: false,
    name: "Chinese Candies & Confectionery",
    badge: "Direct Import Line",
    origin: "China • Specialty Confectionery",
    packSize: "Display Jars, Boxes & Bulk Cartons",
    image: candyValleyRangeUrl,
    imageSlotLabel: "Chinese Candies & Confectionery Image",
    imageSlotHint: "Add or swap Chinese candies display photo",
    description:
      "Fast-moving novelty and classic Chinese candies including fruit jellies, sour sticks, lollipops, spray candies, soft chews, and colourful jar displays popular with retail and wholesale buyers.",
  },
  {
    id: "snacks-and-sweets",
    number: "04",
    isPrimary: false,
    name: "Snacks & Sweets",
    badge: "Everyday Fast-Movers",
    origin: "Philippines, Thailand, Vietnam & Asia",
    packSize: "Single Packs, Multipacks & Master Cartons",
    image: snacksUrl,
    imageSlotLabel: "Snacks & Sweets Image",
    imageSlotHint: "Free image space — add savoury snacks, wafers & sweet packs photo later",
    description:
      "Crispy savoury snacks, biscuits, wafers, and traditional sweet treats sourced from leading Asian manufacturers for supermarkets, minimarts, and regional wholesalers.",
  },
  {
    id: "candy-valley-products",
    number: "05",
    isPrimary: false,
    name: "Candy Valley Products",
    badge: "House Brand",
    origin: "Candy Valley® • Silent Valley House Brand",
    packSize: "Retail Pouches, Jars & Display Cartons",
    image: candyValleyDisplayUrl,
    imageSlotLabel: "Candy Valley Products Image",
    imageSlotHint: "Add or swap Candy Valley product line photo",
    description:
      "Our proprietary Candy Valley® line featuring jellies, gummies, marshmallows, chewing gum, chocolate biscuit cups, and novelty candies crafted for vibrant shelf presence.",
  },
];

export const CANDY_VALLEY_BRAND = {
  eyebrow: "OWN HOUSE BRAND",
  name: "CANDY VALLEY®",
  tagline: "A House Brand of Silent Valley International.",
  description:
    "Candy Valley® represents Silent Valley International’s dedicated confectionery brand—offering an exciting assortment of chocolates, jellies, fruit gummies, marshmallows, sour sticks, and chewing gum backed by our full GCC warehousing and distribution strength.",
  highlights: [
    "Chocolates & Biscuit Cups",
    "Worms, Cola & Fruit Jellies",
    "Marshmallows & Sour Gummy Sticks",
    "Rainbow & Novelty Chewing Gum",
  ],
  gallery: [
    {
      id: "cv-gallery-1",
      title: "Jelly & Gummy Collection",
      subtitle: "Worms Jelly, Cola Jelly, Fruit & Eyeball Gummies",
      image: candyValleyRangeUrl,
      slotHint: "Existing Candy Valley range image",
    },
    {
      id: "cv-gallery-2",
      title: "Confectionery Retail Displays",
      subtitle: "Countertop jars, display boxes & wholesale cartons",
      image: candyValleyDisplayUrl,
      slotHint: "Existing Candy Valley display image",
    },
    // {
    //   id: "cv-gallery-3",
    //   title: "Chocolates & Biscuit Cups",
    //   subtitle: "Chocolate treats & creamy filled confectionery",
    //   image: null,
    //   slotHint: "Free image space — add Candy Valley chocolates photo later",
    // },
    // {
    //   id: "cv-gallery-4",
    //   title: "Marshmallows & Chewing Gum",
    //   subtitle: "Soft marshmallows, sour sticks & bubble gum packs",
    //   image: null,
    //   slotHint: "Free image space — add marshmallows & gum photo later",
    // },
  ],
};

export const VISION_2030 = {
  eyebrow: "OUR VISION 2030",
  title: "Our Vision 2030 – Bringing Quality Food Across the GCC.",
  lead:
    "Our vision is to expand our distribution network across all GCC countries by 2030 and become one of the most trusted names in food import, wholesale, and distribution.",
  goals: [
    {
      number: "01",
      title: "Deliver Quality Food Across the GCC",
      description:
        "Ensure every market across the Gulf receives authentic, safely stored, and consistently fresh food products and confectionery.",
    },
    {
      number: "02",
      title: "Build Strong Business Partnerships",
      description:
        "Strengthen long-term relationships with international food manufacturers, regional supermarkets, wholesalers, and retail chains.",
    },
    {
      number: "03",
      title: "Expand International Distribution Network",
      description:
        "Scale warehousing, cold/dry logistics, and regional fleet operations to reach every GCC country seamlessly by 2030.",
    },
  ],
  gccMarkets: [
    { name: "Saudi Arabia", status: "Active Hubs • Riyadh & Jeddah" },
    { name: "Qatar", status: "Active Hub • Doha" },
    { name: "Oman", status: "Active Hub • Muscat" },
    { name: "United Arab Emirates", status: "Active Hub • UAE" },
    { name: "Kuwait", status: "2030 Network Expansion" },
    { name: "Bahrain", status: "2030 Network Expansion" },
  ],
};

export const FILIPINO_PRODUCT_LINES = [
  {
    id: "lucky-me",
    brand: "Lucky Me!",
    category: "Instant Noodles & Cup Noodles",
    image: luckyMeUrl,
    items: "Pancit Canton (Chilimansi, Kalamansi, Original), Chicken, Bulalo, Batchoy, Beef & Chicken Mami, Jjampong, Seafood",
  },
  {
    id: "oishi",
    brand: "Oishi",
    category: "Savory & Sweet Crispy Snacks",
    image: oishiUrl,
    items: "Prawn Crackers, Pillows, Marty's Cracklin', Fishda, Bread Pan, Choco Lo, Cheez-It Chips, Sponge Crunch, Popcorn",
  },
  {
    id: "nissin",
    brand: "Nissin",
    category: "Ramen & Cup Noodles",
    image: nissinUrl,
    items: "Nissin Ramen (Creamy Seafood, Beef, Spicy Seafood, Chicken, Seafood) & Cup Noodles (Batchoy, Creamy Seafood, Spicy Seafood, Beef)",
  },
  {
    id: "purefoods",
    brand: "Purefoods",
    category: "Meats & Canned Classics",
    image: purefoodsUrl,
    items: "Tender Juicy Hotdog, Corned Beef (Hash, Chili Garlic, Hot & Spicy), Luncheon Meat, Vienna Sausage, Chorizo Bilbao, Spaghetti Sauce, Liver Spread",
  },
  {
    id: "del-monte",
    brand: "Del Monte",
    category: "Fruits, Juices & Culinary Sauces",
    image: delMonteUrl,
    items: "Pineapple Slices, Tidbits, 100% Pineapple Juice, Fiesta Fruit Cocktail, Nata de Coco, Olives & Spaghetti Sauces",
  },
  {
    id: "nestle-maggi",
    brand: "Nestlé & Maggi",
    category: "Beverages, Milk & Seasonings",
    image: nestleMaggiUrl,
    items: "Milo Activ-Go, Bear Brand Fortified & Adult Plus, Maggi Savor Liquid Seasoning, Magic Sarap & Real Soup Mixes",
  },
  {
    id: "knorr",
    brand: "Knorr",
    category: "Seasonings, Soups & Broth Cubes",
    image: knorrUrl,
    items: "Original Liquid Seasoning, Chicken & Corn / Crab & Corn / Mushroom Real Soups & Beef, Chicken, Shrimp Broth Cubes",
  },
  {
    id: "payless",
    brand: "Payless",
    category: "Pancit Canton Xtra Big",
    image: paylessUrl,
    items: "Xtra Big Pancit Canton in Chilimansi, Original, Xtra Hot, Sweet & Spicy & Kalamansi flavors",
  },
  {
    id: "nutri-snack",
    brand: "Nutri Snack",
    category: "Puffed & Crunchy Snacks",
    image: nutriSnackUrl,
    items: "Pee Wee, Roller Coaster, Cheez-It, Moby Caramel & Chocolato, Ri-Chee, Okeji & Nutri Star",
  },
];
