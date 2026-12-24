
/* =========================================================
   NANDI SEEDS - PRODUCT CATEGORIES
   Categories are generated automatically from PRODUCTS.
========================================================= */

/* =========================================================
   PRODUCT PACKSHOT IMAGES
========================================================= */

export const PEARL_MILLET_PACKSHOTS = {
  hiPearl51: "/images/products/Hi-Pearl%2051%20Packshot.png",

  nandi5: "/images/products/Nandi-5%20Packshot.png",
  nandi11: "/images/products/Nandi-11%20Packshot.png",

  nandi31: "/images/products/Nandi-31%20Packshot.png",

  nandi52: "/images/products/Nandi-52%20Packshot.png",

  nandi61: "/images/products/Nandi-61%20Packshot.png",

  nandi64: "/images/products/Nandi-64%20Packshot.png",

  nandi65: "/images/products/Nandi-65%20Packshot.png",

  nandi75: "/images/products/Nandi-75%20Packshot.png",

  nandi99: "/images/products/Nandi-99%20Packshot.png",

  hhb67: "/images/products/HHB67.png",
};

const PRODUCT_BANNER_ROOT = "/images/products";
const productBanners = (folder, files) =>
  files.map(
    (file) =>
      `${PRODUCT_BANNER_ROOT}/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`
  );

const BIOLOGY_PACKSHOT_ROOT = "/images/products/biology%20Seeds/fwdcornproductdetails";
const biologyPackshot = (filename) =>
  `${BIOLOGY_PACKSHOT_ROOT}/${encodeURIComponent(filename)}`;

/* =========================================================
   PEARL MILLET PRODUCTS
========================================================= */

const RAW_PRODUCTS = [

  /* =====================================================
     01. NANDI 75
  ===================================================== */

  {
    slug: "nandi-75",
    name: "Nandi 75",
    crop: "Pearl Millet",
    category: "Cereals & Grains",
    badge: null,

    image: PEARL_MILLET_PACKSHOTS.nandi75,
    imageAlt: "Nandi 75 Pearl Millet seed packshot",
    carouselImages: productBanners("Nandi 75", ["75.png", "75.1.png", "75.2.png"]),

    short:
      "85–88 Days. Very tall and profusely tillering plant with a very compact cylindrical panicle. Expected yield: 28–42 q/ha.",

    description:
      "Nandi 75 has an 85–88 Days maturity period. It features a very tall and profusely tillering plant, a very compact cylindrical panicle, and erect growth with a well-exerted panicle. Expected yield: 28–42 q/ha.",

    highlights: [
      "85–88 Days",
      "Very tall and profusely tillering plant",
      "Expected yield: 28–42 q/ha",
      "Very compact cylindrical panicle",
      "Erect growth with well-exerted panicle",
    ],

    specs: {
      maturity: "85–88 Days",
      expectedYield: "28–42 q/ha",
      plantType: "Very tall and profusely tillering plant",
      panicle: "Very compact cylindrical panicle",
      growthHabit: "Erect growth with well-exerted panicle",
    },
  },


  /* =====================================================
     02. NANDI 11
  ===================================================== */

  {
    slug: "nandi-11",
    name: "Nandi 11",
    crop: "Pearl Millet",
    category: "Cereals & Grains",
    badge: null,

    image: PEARL_MILLET_PACKSHOTS.nandi11,
    imageAlt: "Nandi 11 Pearl Millet seed packshot",
    carouselImages: productBanners("product-carousel", ["11.png", "11.1.png", "11.2.png"]),

    short:
      "75–80 Days. Medium-tall plant (200–220 cm) with a long, compact cylindrical panicle. Expected yield: 26–34 q/ha.",

    description:
      "Nandi 11 has a 75–80 Days maturity period. It features a medium-tall plant (200–220 cm), a long, compact cylindrical panicle, and an erect plant with a fully exerted panicle. Expected yield: 26–34 q/ha.",

    highlights: [
      "75–80 Days",
      "Medium-tall plant (200–220 cm)",
      "Expected yield: 26–34 q/ha",
      "Long, compact cylindrical panicle",
      "Erect plant with fully exerted panicle",
    ],

    specs: {
      maturity: "75–80 Days",
      plantHeight: "200–220 cm",
      expectedYield: "26–34 q/ha",
      panicle: "Long, compact cylindrical panicle",
      growthHabit: "Erect plant with fully exerted panicle",
    },
  },


  /* =====================================================
     03. NANDI 31
  ===================================================== */

  {
    slug: "nandi-31",
    name: "Nandi 31",
    crop: "Pearl Millet",
    category: "Cereals & Grains",
    badge: null,

    image: PEARL_MILLET_PACKSHOTS.nandi31,
    imageAlt: "Nandi 31 Pearl Millet seed packshot",
    carouselImages: productBanners("Nandi 31", ["31.png", "31.1.png", "31.2.png"]),

    short:
      "80–82 Days. Medium-tall plant (200–220 cm) with a long, very compact cylindrical panicle. Expected yield: 28–42 q/ha.",

    description:
      "Nandi 31 has an 80–82 Days maturity period. It features a medium-tall plant (200–220 cm), a long, very compact cylindrical panicle, and an erect and fully exerted panicle. Expected yield: 28–42 q/ha.",

    highlights: [
      "80–82 Days",
      "Expected yield: 28–42 q/ha",
      "Medium-tall plant (200–220 cm)",
      "Long, very compact cylindrical panicle",
      "Erect and fully exerted panicle",
    ],

    specs: {
      maturity: "80–82 Days",
      expectedYield: "28–42 q/ha",
      plantHeight: "200–220 cm",
      panicle: "Long, very compact cylindrical panicle",
      growthHabit: "Erect and fully exerted panicle",
    },
  },


  /* =====================================================
     04. NANDI 5 IMP
  ===================================================== */

  {
    slug: "nandi-5-imp",
    name: "Nandi 5 IMP",
    crop: "Pearl Millet",
    category: "Cereals & Grains",
    badge: null,

    image: PEARL_MILLET_PACKSHOTS.nandi5,
    imageAlt: "Nandi 5 IMP Pearl Millet seed packshot",
    carouselImages: productBanners("Nandi 5 IMP", ["5.png", "5.1.png", "5.2.png"]),

    short:
      "75–80 Days. Tall plant (200–220 cm) with a long, very compact cylindrical panicle. Expected yield: 26–30 q/ha.",

    description:
      "Nandi 5 IMP has a 75–80 Days maturity period. It features a tall plant (200–220 cm), a long, very compact cylindrical panicle, and an erect plant with a fully exerted panicle. Expected yield: 26–30 q/ha.",

    highlights: [
      "75–80 Days",
      "Expected yield: 26–30 q/ha",
      "Tall plant (200–220 cm)",
      "Long, very compact cylindrical panicle",
      "Erect plant with fully exerted panicle",
    ],

    specs: {
      maturity: "75–80 Days",
      expectedYield: "26–30 q/ha",
      plantHeight: "200–220 cm",
      panicle: "Long, very compact cylindrical panicle",
      growthHabit: "Erect plant with fully exerted panicle",
    },
  },


  /* =====================================================
     05. NANDI 52
  ===================================================== */

  {
    slug: "nandi-52",
    name: "Nandi 52",
    crop: "Pearl Millet",
    category: "Cereals & Grains",
    badge: null,

    image: PEARL_MILLET_PACKSHOTS.nandi52,
    imageAlt: "Nandi 52 Pearl Millet seed packshot",
    carouselImages: productBanners("Nandi 52", ["52.png", "52.1.png", "52.2.png"]),

    short:
      "75–80 Days with early maturity. Medium plant height (200–210 cm), long, compact panicle, and expected yield of 26–32 q/ha.",

    description:
      "Nandi 52 has a 75–80 Days maturity period and is described as early maturity. It features a medium plant height (200–210 cm) and a long, compact panicle. Expected yield: 26–32 q/ha.",

    highlights: [
      "75–80 Days",
      "Early maturity",
      "Expected yield: 26–32 q/ha",
      "Medium plant height (200–210 cm)",
      "Long, compact panicle",
    ],

    specs: {
      maturity: "75–80 Days",
      maturityNote: "Early maturity",
      expectedYield: "26–32 q/ha",
      plantHeight: "200–210 cm",
      panicle: "Long, compact panicle",
    },
  },


  /* =====================================================
     06. NANDI 65
  ===================================================== */

  {
    slug: "nandi-65",
    name: "Nandi 65",
    crop: "Pearl Millet",
    category: "Cereals & Grains",
    badge: null,

    image: PEARL_MILLET_PACKSHOTS.nandi65,
    imageAlt: "Nandi 65 Pearl Millet seed packshot",
    carouselImages: productBanners("Nandi 65", ["65.png", "65.1.png", "65.2.png"]),

    short:
      "80–82 Days. Medium-tall plant (180–210 cm) with a long, very compact conical panicle. Expected yield: 26–34 q/ha.",

    description:
      "Nandi 65 has an 80–82 Days maturity period. It features a medium-tall plant (180–210 cm), a long, very compact conical panicle, and an erect and fully exerted panicle. Expected yield: 26–34 q/ha.",

    highlights: [
      "80–82 Days",
      "Expected yield: 26–34 q/ha",
      "Medium-tall plant (180–210 cm)",
      "Long, very compact conical panicle",
      "Erect and fully exerted panicle",
    ],

    specs: {
      maturity: "80–82 Days",
      expectedYield: "26–34 q/ha",
      plantHeight: "180–210 cm",
      panicle: "Long, very compact conical panicle",
      growthHabit: "Erect and fully exerted panicle",
    },
  },


  /* =====================================================
     07. HI PEARL 51
  ===================================================== */

  {
    slug: "hi-pearl-51",
    name: "Hi Pearl 51",
    crop: "Pearl Millet",
    category: "Cereals & Grains",
    badge: null,

    image: PEARL_MILLET_PACKSHOTS.hiPearl51,
    imageAlt: "Hi Pearl 51 Pearl Millet seed packshot",
    carouselImages: productBanners("Hi Pearl 51", ["P51.png", "P51.1.png", "P51.2.png"]),

    short:
      "80–82 Days. Medium-tall plant (200–220 cm) with a long, very compact cylindrical panicle. Expected yield: 28–38 q/ha.",

    description:
      "Hi Pearl 51 has an 80–82 Days maturity period. It features a medium-tall plant (200–220 cm), a long, very compact cylindrical panicle, and an erect and fully exerted panicle. Expected yield: 28–38 q/ha.",

    highlights: [
      "80–82 Days",
      "Expected yield: 28–38 q/ha",
      "Medium-tall plant (200–220 cm)",
      "Long, very compact cylindrical panicle",
      "Erect and fully exerted panicle",
    ],

    specs: {
      maturity: "80–82 Days",
      expectedYield: "28–38 q/ha",
      plantHeight: "200–220 cm",
      panicle: "Long, very compact cylindrical panicle",
      growthHabit: "Erect and fully exerted panicle",
    },
  },


  /* =====================================================
     08. HHB 67 IMP
  ===================================================== */

  {
    slug: "hhb-67-imp",
    name: "HHB 67 IMP",
    crop: "Pearl Millet",
    category: "Cereals & Grains",
    badge: null,

    image: PEARL_MILLET_PACKSHOTS.hhb67,
    imageAlt: "HHB 67 IMP Pearl Millet seed packshot",
    carouselImages: productBanners("HHB 67 IMP", ["67imp.png", "67imp.1.png", "67imp.2.png"]),

    short:
      "70–72 Days with early maturity, high tillering and drought resistance. Expected yield: 10–12 q/ha (Kharif only).",

    description:
      "HHB 67 IMP has a 70–72 Days maturity period and is described as early maturity. The supplied USPs highlight high tillering and drought resistance. Expected yield: 10–12 q/ha (Kharif only).",

    highlights: [
      "70–72 Days",
      "Early maturity",
      "High tillering",
      "Drought resistance",
      "Expected yield: 10–12 q/ha (Kharif only)",
    ],

    specs: {
      maturity: "70–72 Days",
      maturityNote: "Early maturity",
      plantType: "High tillering",
      tolerance: "Drought resistance",
      expectedYield: "10–12 q/ha",
      season: "Kharif only",
    },
  },


  /* =====================================================
     09. NANDI 99
  ===================================================== */

  {
    slug: "nandi-99",
    name: "Nandi 99",
    crop: "Pearl Millet",
    category: "Cereals & Grains",
    badge: null,

    image: PEARL_MILLET_PACKSHOTS.nandi99,
    imageAlt: "Nandi 99 Pearl Millet seed packshot",
    carouselImages: productBanners("Nandi 99", ["99.png", "99.1.png", "99.2.png"]),

    short:
      "72–75 Days with early maturity, high tillering and a very long 32–35 cm panicle. Expected yield: 13–15 q/ha (Kharif only).",

    description:
      "Nandi 99 has a 72–75 Days maturity period and is described as early maturity. It features a very long panicle (32–35 cm) and high tillering. Expected yield: 13–15 q/ha (Kharif only).",

    highlights: [
      "72–75 Days",
      "Early maturity",
      "Very long panicle (32–35 cm)",
      "High tillering",
      "Expected yield: 13–15 q/ha (Kharif only)",
    ],

    specs: {
      maturity: "72–75 Days",
      maturityNote: "Early maturity",
      panicleLength: "32–35 cm",
      plantType: "High tillering",
      expectedYield: "13–15 q/ha",
      season: "Kharif only",
    },
  },


  /* =====================================================
     10. NANDI 61
  ===================================================== */

  {
    slug: "nandi-61",
    name: "Nandi 61",
    crop: "Pearl Millet",
    category: "Cereals & Grains",
    badge: null,

    image: PEARL_MILLET_PACKSHOTS.nandi61,
    imageAlt: "Nandi 61 Pearl Millet seed packshot",
    carouselImages: productBanners("Nandi 61", ["61.png", "61.1.png", "61.2.png"]),

    short:
      "Pearl Millet variety with the supplied Nandi 61 packshot.",

    description:
      "Nandi 61 is included in the Pearl Millet product catalogue. The supplied official packshot is displayed in full without cropping.",

    highlights: [
      "Pearl Millet variety",
      "Official Nandi 61 packshot",
      "The supplied official packshot is displayed in full without cropping.",
    ],

    specs: {
      maturity: "70–75 Days",
      maturityNote: "Early maturity",
      panicleLength: "30–35 cm",
      plantType: "High tillering",
      expectedYield: "10–15 q/ha",
      season: "Kharif only",
    },
  },


  /* =====================================================
     11. NANDI 64
  ===================================================== */

  {
    slug: "nandi-64",
    name: "Nandi 64",
    crop: "Pearl Millet",
    category: "Cereals & Grains",
    badge: null,

    image: PEARL_MILLET_PACKSHOTS.nandi64,
    imageAlt: "Nandi 64 Pearl Millet seed packshot",
    carouselImages: productBanners("Nandi 64", ["64.png", "64.1.png", "64.2.png"]),

    short:
      "Pearl Millet variety with the supplied Nandi 64 packshot.",

    description:
      "Nandi 64 is included in the Pearl Millet product catalogue. The supplied official packshot is displayed in full without cropping.",

    highlights: [
      "Pearl Millet variety",
      "Official Nandi 64 packshot",
      "The supplied official packshot is displayed in full without cropping.",
    ],

    specs: {
      maturity: "80–82 Days",
      expectedYield: "26–34 q/ha",
      plantHeight: "180–210 cm",
      panicle: "Long, very compact conical panicle",
      growthHabit: "Erect and fully exerted panicle",
    },
  },

  /* =====================================================
     BIOLOGY SEEDS - HYBRID MAIZE
  ===================================================== */

  {
    slug: "nandi-402",
    name: "Nandi 402",
    crop: "Hybrid Maize",
    category: "Biological",
    badge: null,
    image: biologyPackshot("Nandi Nandi 402 Packshot_4 kg.png"),
    imageAlt: "Nandi 402 Hybrid Maize seed packshot",
    short:
      "105–115 days. High yield potential, bold and uniform cobs, and a strong stay-green crop.",
    description:
      "Nandi 402 is a hybrid maize variety with 105–115 days maturity. It has high yield potential, bold and uniform cobs, and a strong stay-green crop. Expected yield: Kharif 60–80 q/ha; Rabi 80–110 q/ha.",
    highlights: [
      "105–115 days maturity",
      "High yield potential",
      "Bold and uniform cobs",
      "Strong and stay-green crop",
      "Grain type: Capsule",
      "Grain color: Light Orange",
      "Expected yield: Kharif 60–80 q/ha; Rabi 80–110 q/ha",
    ],
    specs: {
      maturity: "105–115 Days",
      expectedYield: "Kharif 60–80 q/ha; Rabi 80–110 q/ha",
      plantType: "Strong and stay-green crop",
      grainType: "Capsule",
      grainColor: "Light Orange",
    },
  },
  {
    slug: "nandi-404",
    name: "Nandi 404",
    crop: "Hybrid Maize",
    category: "Biological",
    badge: null,
    image: biologyPackshot("Nandi Nandi 404 Packshot_4 kg.png"),
    imageAlt: "Nandi 404 Hybrid Maize seed packshot",
    short:
      "95–105 days. Assured yield under adverse conditions, with bold, well-filled cobs and stay-green characteristics.",
    description:
      "Nandi 404 is a dual-purpose hybrid maize variety with 95–105 days maturity. It offers assured yield under adverse conditions, bold and well-filled cobs, and stay-green characteristics until maturity. Expected yield: Kharif 50–70 q/ha.",
    highlights: [
      "95–105 days maturity",
      "Assured yield under adverse conditions",
      "Bold, well-filled cobs",
      "Dual-purpose hybrid",
      "Stay-green characteristics until maturity",
      "Grain type: Capsule",
      "Grain color: Light Orange",
      "Expected yield: Kharif 50–70 q/ha",
    ],
    specs: {
      maturity: "95–105 Days",
      expectedYield: "Kharif 50–70 q/ha",
      plantType: "Stay-green until maturity",
      grainType: "Capsule",
      grainColor: "Light Orange",
    },
  },
  {
    slug: "nandi-407",
    name: "Nandi 407",
    crop: "Hybrid Maize",
    category: "Biological",
    badge: null,
    image: biologyPackshot("Nandi Nandi 407 Packshot_4 kg.png"),
    imageAlt: "Nandi 407 Hybrid Maize seed packshot",
    short:
      "92–100 days. High-yielding hybrid with attractive, bold grains and disease-tolerant characteristics.",
    description:
      "Nandi 407 is a high-yielding hybrid maize variety with 92–100 days maturity. It has attractive, bold grains, disease-tolerant characteristics, and flexibility across seasons. Expected yield: Kharif 45–60 q/ha.",
    highlights: [
      "92–100 days maturity",
      "High-yielding hybrid",
      "Attractive, bold grains",
      "Disease-tolerant characteristics",
      "Flexible across seasons",
      "Grain type: Capsule",
      "Grain color: Light Orange",
      "Expected yield: Kharif 45–60 q/ha",
    ],
    specs: {
      maturity: "92–100 Days",
      expectedYield: "Kharif 45–60 q/ha",
      tolerance: "Disease-tolerant characteristics",
      grainType: "Capsule",
      grainColor: "Light Orange",
    },
  },
  {
    slug: "paraam",
    name: "Paraam",
    crop: "Hybrid Maize",
    category: "Biological",
    badge: null,
    image: biologyPackshot("Nandi Paraam Packshot_4 kg.png"),
    imageAlt: "Paraam Hybrid Maize seed packshot",
    short:
      "105–115 days. Assured yield under rainfed conditions, with strong, well-filled cobs and lodging tolerance.",
    description:
      "Paraam is a hybrid maize variety with 105–115 days maturity. It offers assured yield under rainfed conditions, strong and well-filled cobs, stay-green characteristics, and lodging tolerance. Expected yield: Kharif 60–75 q/ha; Rabi 60–85 q/ha.",
    highlights: [
      "105–115 days maturity",
      "Assured yield under rainfed conditions",
      "Strong and well-filled cobs",
      "Stay-green characteristics",
      "Lodging-tolerant crop",
      "Grain type: Capsule",
      "Grain color: Light Orange",
      "Expected yield: Kharif 60–75 q/ha; Rabi 60–85 q/ha",
    ],
    specs: {
      maturity: "105–115 Days",
      expectedYield: "Kharif 60–75 q/ha; Rabi 60–85 q/ha",
      plantType: "Stay-green crop",
      tolerance: "Lodging-tolerant",
      grainType: "Capsule",
      grainColor: "Light Orange",
    },
  },
  {
    slug: "hi-corn-2005",
    name: "Hi Corn 2005",
    crop: "Hybrid Maize",
    category: "Biological",
    badge: null,
    image: biologyPackshot("Nandi Hi-Corn 2005 Packshot_4 kg.png"),
    imageAlt: "Hi Corn 2005 Hybrid Maize seed packshot",
    short:
      "105–115 days. High yield potential with bold, attractive cobs and wide adaptability.",
    description:
      "Hi Corn 2005 is a hybrid maize variety with 105–115 days maturity. It has high yield potential, bold and attractive cobs, and resilient, widely adaptable characteristics. Expected yield: Kharif 60–75 q/ha; Rabi 60–85 q/ha.",
    highlights: [
      "105–115 days maturity",
      "High yield potential",
      "Bold and attractive cobs",
      "Resilient and widely adaptable",
      "Grain type: Capsule",
      "Grain color: Light Orange",
      "Expected yield: Kharif 60–75 q/ha; Rabi 60–85 q/ha",
    ],
    specs: {
      maturity: "105–115 Days",
      expectedYield: "Kharif 60–75 q/ha; Rabi 60–85 q/ha",
      plantType: "Resilient and widely adaptable",
      grainType: "Capsule",
      grainColor: "Light Orange",
    },
  },
  {
    slug: "nandi-415",
    name: "Nandi 415",
    crop: "Hybrid Maize",
    category: "Biological",
    badge: null,
    image: biologyPackshot("Nandi Nandi 415 Packshot_4 kg.png"),
    imageAlt: "Nandi 415 Hybrid Maize seed packshot",
    short:
      "100–105 days. Early maturity with high yield potential, uniform grains, and a strong stay-green plant.",
    description:
      "Nandi 415 is a hybrid maize variety with 100–105 days maturity. It combines early maturity with high yield potential, uniform and attractive grains, and a strong stay-green plant. Expected yield: Kharif 60–75 q/ha; Rabi 80–95 q/ha.",
    highlights: [
      "100–105 days maturity",
      "Early maturity with high yield potential",
      "Uniform and attractive grains",
      "Strong stay-green plant",
      "Grain type: Capsule",
      "Expected yield: Kharif 60–75 q/ha; Rabi 80–95 q/ha",
    ],
    specs: {
      maturity: "100–105 Days",
      expectedYield: "Kharif 60–75 q/ha; Rabi 80–95 q/ha",
      plantType: "Strong stay-green plant",
      grainType: "Capsule",
    },
  },
  {
    slug: "nandi-441",
    name: "Nandi 441",
    crop: "Hybrid Maize",
    category: "Biological",
    badge: null,
    image: biologyPackshot("Nandi Nandi 441 Packshot_4 kg.png"),
    imageAlt: "Nandi 441 Hybrid Maize seed packshot",
    short:
      "105–115 days. High-yielding, dual-season hybrid with large cobs and bold orange kernels.",
    description:
      "Nandi 441 is a high-yielding, dual-season hybrid maize variety with 105–115 days maturity. It has large cobs with bold orange kernels and is suitable for both grain and fodder purposes. Expected yield: Kharif 65–85 q/ha; Rabi 80–100 q/ha.",
    highlights: [
      "105–115 days maturity",
      "High-yielding, dual-season hybrid",
      "Large cobs with bold orange kernels",
      "Suitable for grain and fodder purposes",
      "Grain type: Capsule",
      "Grain color: Light Orange",
      "Expected yield: Kharif 65–85 q/ha; Rabi 80–100 q/ha",
    ],
    specs: {
      maturity: "105–115 Days",
      expectedYield: "Kharif 65–85 q/ha; Rabi 80–100 q/ha",
      season: "Kharif and Rabi",
      grainType: "Capsule",
      grainColor: "Light Orange",
    },
  },
  {
    slug: "leader",
    name: "Leader",
    crop: "Hybrid Maize",
    category: "Biological",
    badge: null,
    image: biologyPackshot("Leader.png"),
    imageAlt: "Leader Hybrid Maize seed packshot",
    short:
      "92–100 days. High-yielding hybrid with attractive, bold grains and disease-tolerant characteristics.",
    description:
      "Leader is a high-yielding hybrid maize variety with 92–100 days maturity. It has attractive, bold grains, disease-tolerant characteristics, and flexibility across seasons. Expected yield: Kharif 45–60 q/ha.",
    highlights: [
      "92–100 days maturity",
      "High-yielding hybrid",
      "Attractive, bold grains",
      "Disease-tolerant characteristics",
      "Flexible across seasons",
      "Grain type: Capsule",
      "Grain color: Light Orange",
      "Expected yield: Kharif 45–60 q/ha",
    ],
    specs: {
      maturity: "92–100 Days",
      expectedYield: "Kharif 45–60 q/ha",
      tolerance: "Disease-tolerant characteristics",
      grainType: "Capsule",
      grainColor: "Light Orange",
    },
  },
  {
    slug: "missile",
    name: "Missile",
    crop: "Hybrid Maize",
    category: "Biological",
    badge: null,
    image: biologyPackshot("Nandi Missile Packshot_4 kg.png"),
    imageAlt: "Missile Hybrid Maize seed packshot",
    short:
      "105–115 days. High yield potential, excellent grain quality, and good crop tolerance and performance.",
    description:
      "Missile is a hybrid maize variety with 105–115 days maturity. It has high yield potential, excellent grain quality, and good crop tolerance and performance. Expected yield: Kharif 60–75 q/ha; Rabi 60–85 q/ha.",
    highlights: [
      "105–115 days maturity",
      "High yield potential",
      "Excellent grain quality",
      "Good crop tolerance and performance",
      "Grain type: Capsule",
      "Grain color: Light Orange",
      "Expected yield: Kharif 60–75 q/ha; Rabi 60–85 q/ha",
    ],
    specs: {
      maturity: "105–115 Days",
      expectedYield: "Kharif 60–75 q/ha; Rabi 60–85 q/ha",
      tolerance: "Good crop tolerance and performance",
      grainType: "Capsule",
      grainColor: "Light Orange",
    },
  },
  {
    slug: "nandi-414",
    name: "Nandi 414",
    crop: "Hybrid Maize",
    category: "Biological",
    badge: null,
    image: biologyPackshot("Nandi Nandi 414 Packshot_4 kg.png"),
    imageAlt: "Nandi 414 Hybrid Maize seed packshot",
    short:
      "80–90 days. High yield potential with uniform, solid cobs and good heat tolerance.",
    description:
      "Nandi 414 is a hybrid maize variety with 80–90 days maturity. It has high yield potential, uniform and solid cobs, excellent grain quality, and good heat tolerance. It is suitable for dual-purpose grain and fodder use. Expected yield: Spring 30–50 q/ha.",
    highlights: [
      "80–90 days maturity",
      "High yield potential",
      "Uniform and solid cobs",
      "Excellent grain quality",
      "Good heat tolerance",
      "Suitable for dual-purpose grain and fodder",
      "Grain type: Capsule",
      "Grain color: Light Orange",
      "Expected yield: Spring 30–50 q/ha",
    ],
    specs: {
      maturity: "80–90 Days",
      expectedYield: "Spring 30–50 q/ha",
      tolerance: "Good heat tolerance",
      grainType: "Capsule",
      grainColor: "Light Orange",
    },
  },

];

export const PRODUCTS = RAW_PRODUCTS.map((product) => ({
  ...product,
  category: "Seeds",
}));


/* =========================================================
   PRODUCT CATEGORIES

   - Uses only categories assigned to products in PRODUCTS.
   - Ignores blank values and keeps category names unique.
   - Keeps "All" as the first option.
========================================================= */

const PRODUCT_CATEGORIES = PRODUCTS.reduce((categories, product) => {
  if (typeof product.category !== "string") {
    return categories;
  }

  const category = product.category.trim();
  if (
    !category ||
    category.toLowerCase() === "all" ||
    categories.some((existing) => existing.toLowerCase() === category.toLowerCase())
  ) {
    return categories;
  }

  categories.push(category);
  return categories;
}, []);

export const SEED_CATEGORIES = ["All", ...PRODUCT_CATEGORIES];


/* =========================================================
   PRODUCT HELPERS
========================================================= */

/**
 * Find a product using its unique slug.
 *
 * @param {string} slug
 * @returns {object|undefined}
 */
export function getProductBySlug(slug) {
  if (typeof slug !== "string" || !slug.trim()) {
    return undefined;
  }

  return PRODUCTS.find(
    (product) => product.slug === slug
  );
}


/**
 * Return related products from the same category.
 *
 * @param {string} slug
 * @param {number} limit
 * @returns {Array}
 */
export function getRelatedProducts(slug, limit = 3) {
  const current = getProductBySlug(slug);

  if (!current) {
    return [];
  }

  const safeLimit = Number.isFinite(Number(limit))
    ? Math.max(0, Math.floor(Number(limit)))
    : 3;

  return PRODUCTS
    .filter(
      (product) =>
        product.slug !== slug &&
        product.category === current.category
    )
    .slice(0, safeLimit);
}


/**
 * Return products filtered by category.
 *
 * @param {string} category
 * @returns {Array}
 */
export function getProductsByCategory(category = "All") {
  if (
    typeof category !== "string" ||
    category.trim().toLowerCase() === "all"
  ) {
    return PRODUCTS;
  }

  const selectedCategory = category.trim().toLowerCase();

  return PRODUCTS.filter(
    (product) =>
      typeof product.category === "string" &&
      product.category.trim().toLowerCase() === selectedCategory
  );
}
