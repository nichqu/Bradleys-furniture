// Authentic Catalog, Sleep Construction & Brand Data for SaltLakeMattress.com (Bradley's Sleep Center)
// Sourced from Salt Lake City showroom collections: Sleep with Nature, Serta, Double-Sided & Adjustable Bases

window.SLM_DATA = {
  baseOptions: {
    mattressOnly: {
      label: "Mattress Only",
      addPrice: 0,
      couponSavings: 0,
      badge: "Included",
      note: "Compatible with platform beds, slatted Utah rustic frames, or your existing foundation."
    },
    boxSpring: {
      label: "+ Matching Box Spring / Foundation",
      addPrice: 220,
      couponSavings: 100,
      badge: "$100 Coupon",
      note: "Heavy-duty wood foundation or split box spring with instant $100 showroom bundle coupon applied."
    },
    adjustableBasic: {
      label: "+ Head & Foot Adjustable Power Base",
      addPrice: 699,
      couponSavings: 200,
      badge: "$200 Coupon",
      note: "Whisper-quiet head/foot articulation with Zero-Gravity preset & $200 instant bundle savings."
    },
    adjustableDeluxe: {
      label: "+ Deluxe Massage & Under-Bed Light Base",
      addPrice: 999,
      couponSavings: 300,
      badge: "$300 Coupon",
      note: "Leggett & Platt / Reverie / Serta deluxe wireless base with $300 bundle coupon + free local delivery."
    }
  },

  materials: {
    talalay: {
      label: "100% Natural Talalay Latex",
      badge: "20-Yr Warranty · Local SLC",
      detail:
        "Our signature Sleep with Nature™ comfort material. Unlike synthetic petroleum memory foam that traps heat and breaks down, pure open-cell Talalay latex breathes continuously, responds instantly when you turn, and relieves shoulder and hip pressure without sinking into a quicksand pit."
    },
    dunlop: {
      label: "USDA Organic Dunlop Latex",
      badge: "Certified Organic Botanical",
      detail:
        "Sustainably tapped from rubber trees and baked into a denser, deeply supportive core. Featured in our 3-in-1 Dreamer bed-in-a-box and Oeko-Tex certified toppers—naturally hypoallergenic, dust-mite resistant, and built to hold its support profile for decades."
    },
    wool: {
      label: "Organic Wool & Cotton Barrier",
      badge: "Zero Fiberglass · Zero Sprays",
      detail:
        "Many online bed-in-a-box mattresses rely on fiberglass socks or chemical flame retardants to pass fire codes. Every Sleep with Nature™ mattress uses a thick quilted barrier of pure organic wool wrapped in unbleached organic cotton—naturally flame-resistant, cool in summer, and cozy in Utah winters."
    },
    coils: {
      label: "Double-Sided & Zoned Coils",
      badge: "Serta® & Hotel Longevity",
      detail:
        "Prefer classic spring bounce or an ultra-durable flippable bed? Our Serta Perfect Sleeper® Concierge Suite features 800-count continuous coils cushioned on both sides so you can flip and rotate for years of even wear, alongside zoned pocketed coils that eliminate partner motion transfer."
    }
  },

  products: [
    {
      id: "swn-serene-firm",
      name: "Sleep with Nature™ Serene Firm (100% Latex)",
      category: "organic",
      categoryLabel: "Built in Salt Lake City · 100% Natural Latex",
      badges: ["Local SLC Build", "Zero Fiberglass"],
      image: "assets/images/mattress-organic.jpg",
      startingPrice: 1249,
      priceDisplay: "From $1,249",
      firmness: 8,
      firmnessLabel: "Firm (8 / 10)",
      warranty: "20-Year Local Warranty",
      supportsBaseBundle: true,
      sleepTags: ["back", "stomach", "firm", "organic", "adjustable"],
      description:
        "Crafted locally in Salt Lake City from 100% pure natural Talalay & Dunlop latex (6\" supportive core + 1\" plush comfort layer) wrapped in an organic cotton & wool flame-barrier cover.",
      variants: [
        { label: "Twin / Twin XL Mattress", price: 1249, regPrice: 1449 },
        { label: "Full Mattress", price: 1999, regPrice: 2199 },
        { label: "Queen Mattress", price: 1999, regPrice: 2299 },
        { label: "King / Cal King Mattress", price: 2399, regPrice: 2699 },
        { label: "Queen Pillow-Top Latex Upgrade", price: 2299, regPrice: 2599 }
      ],
      specs: [
        "100% natural Talalay & Dunlop latex—zero synthetic memory foam or fiberglass",
        "Unbleached organic cotton knit quilted to a natural wool flame barrier",
        "Locally crafted in Salt Lake City with a 20-year manufacturer warranty",
        "Showroom coupon pricing reflected; pairs seamlessly with adjustable power bases"
      ]
    },
    {
      id: "swn-airy-latex",
      name: "Sleep with Nature™ Airy Latex All-Foam",
      category: "organic",
      categoryLabel: "Sleep with Nature™ · Breathable Medium",
      badges: ["Customer Favorite", "Zero Fiberglass"],
      image: "assets/images/latex-layers.svg",
      startingPrice: 849,
      priceDisplay: "From $849",
      firmness: 6,
      firmnessLabel: "Medium (6 / 10)",
      warranty: "15-Year Warranty",
      supportsBaseBundle: true,
      sleepTags: ["side", "back", "combo", "medium", "organic", "cooling", "adjustable"],
      description:
        "Our versatile all-sleeper favorite uniting pure natural Talalay latex, open-cell CertiPUR-US Airy® comfort foam, and a soybean-oil airflow support core in an organic cotton & wool cover.",
      variants: [
        { label: "Twin Mattress", price: 849, regPrice: 1249 },
        { label: "Full Mattress", price: 1299, regPrice: 1849 },
        { label: "Queen Mattress", price: 1399, regPrice: 2199 },
        { label: "King / Cal King Mattress", price: 1799, regPrice: 2649 }
      ],
      specs: [
        "Pure Talalay latex surface paired with breathable open-cell Airy® & soy-based core",
        "Organic cotton cover and organic wool flame barrier—no chemical sprays",
        "Balanced medium feel designed for side, back, and combination sleepers",
        "Eligible for up to $300 instant showroom coupon with adjustable base"
      ]
    },
    {
      id: "swn-thrive-plush",
      name: "Sleep with Nature™ Thrive Plush Hybrid",
      category: "organic",
      categoryLabel: "Sleep with Nature™ · Natural Latex + Coils",
      badges: ["Plush Relief", "Natural Hybrid"],
      image: "assets/images/pc-mattress.jpg",
      startingPrice: 1099,
      priceDisplay: "From $1,099",
      firmness: 4.5,
      firmnessLabel: "Medium-Plush (4.5 / 10)",
      warranty: "15-Year Warranty",
      supportsBaseBundle: true,
      sleepTags: ["side", "combo", "plush", "organic", "cooling", "adjustable"],
      description:
        "Cloud-like pressure relief for side sleepers without losing spinal alignment—independent pocketed coils topped with buoyant plush Talalay latex, organic cotton, and pure wool.",
      variants: [
        { label: "Twin / Twin XL Mattress", price: 1099, regPrice: 1399 },
        { label: "Full Mattress", price: 1549, regPrice: 1899 },
        { label: "Queen Mattress", price: 1699, regPrice: 2099 },
        { label: "King / Cal King Mattress", price: 2099, regPrice: 2549 }
      ],
      specs: [
        "Individually wrapped pocketed coils isolate partner movement across the bed",
        "Generous plush Talalay latex comfort layers cushion hips and shoulders",
        "Organic wool flame barrier and breathable cotton cover keep sleepers cool",
        "Flexes smoothly on Leggett & Platt, Reverie, and Serta adjustable bases"
      ]
    },
    {
      id: "swn-dreamer-box",
      name: "Sleep with Nature™ 3-in-1 Dreamer Bed-in-a-Box",
      category: "organic",
      categoryLabel: "Made in USA · Ships Free or Pickup",
      badges: ["Ships Free", "Best Organic Value"],
      image: "assets/images/toppers-pillows.svg",
      startingPrice: 549,
      priceDisplay: "From $549",
      firmness: 5.5,
      firmnessLabel: "Medium (5.5 / 10)",
      warranty: "10-Year Warranty",
      supportsBaseBundle: true,
      sleepTags: ["side", "back", "combo", "medium", "organic", "value", "adjustable"],
      description:
        "America-made hybrid convenience with honest organic materials: USDA Organic 2\" or 3\" soft Dunlop latex over a 6\" CertiPUR-US low-VOC comfort core—100% fiberglass-free.",
      variants: [
        { label: "Twin (2\" Organic Dunlop Top)", price: 549, regPrice: 699 },
        { label: "Full (2\" Organic Dunlop Top)", price: 749, regPrice: 929 },
        { label: "Queen (2\" Organic Dunlop Top)", price: 849, regPrice: 1049 },
        { label: "Queen (3\" Organic Dunlop Plush)", price: 999, regPrice: 1199 },
        { label: "King / Cal King (2\" Organic Dunlop)", price: 1099, regPrice: 1349 }
      ],
      specs: [
        "USDA Organic certified Dunlop latex comfort layer—zero fiberglass or ozone depleters",
        "High-gram breathable cotton stretch-knit cover",
        "Free UPS shipping nationwide or same-day boxed pickup at 2255 S 300 W",
        "Ideal for primary bedrooms, Park City guest rooms, and loft staircases"
      ]
    },
    {
      id: "serta-concierge-double-sided",
      name: "Serta Perfect Sleeper® Concierge Suite (Two-Sided)",
      category: "doublesided",
      categoryLabel: "Rare Double-Sided · Hotel Collection",
      badges: ["Flippable 2-Sided", "Hotel Grade"],
      image: "assets/images/serta-bedroom.jpg",
      startingPrice: 699,
      priceDisplay: "From $699",
      firmness: 6.5,
      firmnessLabel: "Plush or Firm (6–7.5 / 10)",
      warranty: "10-Year Serta Warranty",
      supportsBaseBundle: true,
      sleepTags: ["back", "stomach", "combo", "medium", "firm", "value"],
      description:
        "One of Utah’s most requested rare two-sided flippable mattresses. Built with an 800-count continuous coil core and triple-layer Cool Twist® Gel + Pillo-Fill stacked on BOTH sides.",
      variants: [
        { label: "Twin Two-Sided (Plush or Firm)", price: 699, regPrice: 849 },
        { label: "Full Two-Sided (Plush or Firm)", price: 899, regPrice: 1099 },
        { label: "Queen Two-Sided (Plush or Firm)", price: 999, regPrice: 1249 },
        { label: "King / Cal King Two-Sided", price: 1299, regPrice: 1599 }
      ],
      specs: [
        "True double-sided flippable construction dramatically extends mattress lifespan",
        "800-count continuous wire coil support with Cool Twist® Gel zoned foam on each side",
        "Available in Hospitality Plush or Hospitality Firm in our SLC showroom",
        "Engineered to resist body impressions for everyday homes and mountain rentals"
      ]
    },
    {
      id: "serta-hopkins",
      name: "Serta Perfect Sleeper® Hopkins Collection",
      category: "serta",
      categoryLabel: "Serta® Authorized · Adjustable-Ready",
      badges: ["Adjustable-Ready", "Cool Twist Gel"],
      image: "assets/images/serta-bedroom.jpg",
      startingPrice: 599,
      priceDisplay: "From $599",
      firmness: 5.5,
      firmnessLabel: "Firm, Plush or Pillow Top",
      warranty: "10-Year Serta Warranty",
      supportsBaseBundle: true,
      sleepTags: ["side", "back", "combo", "plush", "medium", "firm", "cooling", "value", "adjustable"],
      description:
        "Trusted Serta comfort tailored to your preference—choose Firm, Plush, or Pillow Top with Cool Twist® Gel Memory Foam, zoned coil support, and sturdy foam-encased edges.",
      variants: [
        { label: "Twin (Firm / Plush / Pillow Top)", price: 599, regPrice: 749 },
        { label: "Full (Firm / Plush / Pillow Top)", price: 799, regPrice: 979 },
        { label: "Queen (Firm / Plush / Pillow Top)", price: 899, regPrice: 1129 },
        { label: "King / Cal King", price: 1199, regPrice: 1499 }
      ],
      specs: [
        "Cool Twist® Gel Memory Foam contours while dissipating trapped body heat",
        "Full foam-encased perimeter provides sag-free edge seating and full sleep width",
        "Compatible with Serta, Leggett & Platt, and Reverie adjustable power frames",
        "Test all three comfort levels side-by-side at Bradley’s Sleep Center"
      ]
    },
    {
      id: "serta-icomfort-hybrid",
      name: "Serta iComfort® Hybrid (HB500S Plush)",
      category: "serta",
      categoryLabel: "Serta® iComfort · Cooling Hybrid",
      badges: ["EverCool® Gel", "Duet-Coil® Elite"],
      image: "assets/images/mattress-organic.jpg",
      startingPrice: 1399,
      priceDisplay: "From $1,399",
      firmness: 5,
      firmnessLabel: "Balanced Plush (5 / 10)",
      warranty: "10-Year Serta Warranty",
      supportsBaseBundle: true,
      sleepTags: ["side", "combo", "plush", "medium", "cooling", "adjustable"],
      description:
        "Advanced temperature regulation meets deep dual-stage support—combining EverCool® Plus Gel Memory Foam, EverFeel® Triple Effects beads, and Serta’s Duet-Coil® Elite spring-in-a-spring core.",
      variants: [
        { label: "Twin XL (Split King Ready)", price: 1399, regPrice: 1699 },
        { label: "Queen Mattress", price: 1699, regPrice: 2049 },
        { label: "King / Cal King Mattress", price: 2199, regPrice: 2599 },
        { label: "Split King Pair (2× Twin XL)", price: 2599, regPrice: 3199 }
      ],
      specs: [
        "EverCool® Plus Gel Memory Foam engineered for hot sleepers in dry Utah climates",
        "Duet-Coil® Elite inner and outer coils adapt separately to body weight and posture",
        "Zero-disturbance motion isolation ideal for couples with different schedules",
        "Qualifies for $300 instant bundle savings with any deluxe adjustable base"
      ]
    },
    {
      id: "serta-ramsey-devany",
      name: "Serta Perfect Sleeper® Ramsey & De Vany Series",
      category: "serta",
      categoryLabel: "Serta® Value Classic · Zoned Coils",
      badges: ["Showroom Value", "Low Motion"],
      image: "assets/images/serta-bedroom.jpg",
      startingPrice: 549,
      priceDisplay: "From $549",
      firmness: 6.5,
      firmnessLabel: "Medium-Firm (6.5 / 10)",
      warranty: "10-Year Serta Warranty",
      supportsBaseBundle: true,
      sleepTags: ["back", "stomach", "firm", "medium", "value"],
      description:
        "Dependable everyday support for master bedrooms, teens, and guest suites—featuring Serta zoned pocketed coils that minimize motion transfer and hold firm support year after year.",
      variants: [
        { label: "Twin Mattress", price: 549, regPrice: 679 },
        { label: "Full Mattress", price: 749, regPrice: 899 },
        { label: "Queen Mattress", price: 849, regPrice: 1029 },
        { label: "King / Cal King Mattress", price: 1149, regPrice: 1399 }
      ],
      specs: [
        "Zoned support reinforces the lumbar third where your body carries the most weight",
        "Breathable quilt layers prevent overheating through the night",
        "In-stock sizes ready for prompt local Salt Lake Valley delivery or pickup"
      ]
    },
    {
      id: "adjustable-leggett-reverie",
      name: "Leggett & Platt® & Reverie® Adjustable Power Bases",
      category: "adjustable",
      categoryLabel: "Power Sleep Systems · Zero-Gravity",
      badges: ["Zero-Gravity", "Whisper-Quiet"],
      image: "assets/images/adjustable-base.svg",
      startingPrice: 699,
      priceDisplay: "From $699",
      firmness: null,
      firmnessLabel: "Pairs with Latex, Foam & Hybrids",
      warranty: "Up to 20-Year Limited Base Warranty",
      supportsBaseBundle: false,
      sleepTags: ["adjustable", "cooling", "back", "side"],
      description:
        "Elevate your head to ease snoring and reflux or lift your legs into weightless Zero-Gravity recovery. Test Leggett & Platt and Reverie wireless bases live in our showroom.",
      variants: [
        { label: "Twin XL Adjustable Base", price: 699, regPrice: 899 },
        { label: "Queen Adjustable Base", price: 899, regPrice: 1149 },
        { label: "Queen Deluxe (Massage + Under-Bed LED)", price: 1199, regPrice: 1499 },
        { label: "Split King Pair (2× Twin XL Synced)", price: 1398, regPrice: 1798 }
      ],
      specs: [
        "Independent head & foot articulation with programmable wireless backlit remote",
        "Zero-Gravity & Anti-Snore one-touch presets plus optional wave massage",
        "Fits neatly inside most Utah Rustic Furniture timber bed frames",
        "Save up to $300 instantly when bundled with any Sleep with Nature™ or Serta mattress"
      ]
    },
    {
      id: "adjustable-serta-remotes",
      name: "Serta® & Ergomotion Bases + Replacement Remotes",
      category: "adjustable",
      categoryLabel: "Power Bases & Parts · National Support",
      badges: ["OEM Remotes", "Parts Support"],
      image: "assets/images/adjustable-base.svg",
      startingPrice: 69,
      priceDisplay: "Remotes $69 · Bases $649",
      firmness: null,
      firmnessLabel: "Full Bases & OEM Replacement Kits",
      warranty: "30-Day Guarantee + Factory Warranty",
      supportsBaseBundle: false,
      sleepTags: ["adjustable", "value"],
      description:
        "Authorized Serta Motion & Ergomotion adjustable bases—plus Utah’s dedicated specialist for genuine replacement remotes, sync cables, power supplies, and control boxes shipped nationwide.",
      variants: [
        { label: "Replacement Basic Up/Down Remote Kit", price: 69, regPrice: null },
        { label: "Replacement Deluxe Backlit / Massage Remote", price: 119, regPrice: null },
        { label: "Serta® Motion Essentials Queen Base", price: 649, regPrice: 799 },
        { label: "Serta® Motion Perfect Deluxe Queen Base", price: 1099, regPrice: 1399 }
      ],
      specs: [
        "Need a replacement remote or power box? Call our specialist line at 866-448-6879",
        "Stocking OEM Serta, Leggett & Platt, Reverie, and Ergomotion remotes",
        "30-day compatibility guarantee & fast nationwide shipping on parts",
        "Extended electronic warranty options available on new base purchases"
      ]
    },
    {
      id: "organic-latex-toppers",
      name: "Oeko-Tex® Organic Talalay & Dunlop Latex Toppers",
      category: "accessories",
      categoryLabel: "Natural Upgrade · 1\", 2\" & 3\" Profiles",
      badges: ["Oeko-Tex Certified", "Ships Free"],
      image: "assets/images/toppers-pillows.svg",
      startingPrice: 179,
      priceDisplay: "From $179",
      firmness: 5,
      firmnessLabel: "Choose Soft, Medium or Firm",
      warranty: "5-Year Latex Warranty",
      supportsBaseBundle: false,
      sleepTags: ["organic", "cooling", "side", "plush", "value"],
      description:
        "Revitalize a mattress that feels too firm or hot with pure Oeko-Tex certified natural Talalay or organic Dunlop latex in 1\", 2\", or 3\" thickness—with optional organic cotton zip cover.",
      variants: [
        { label: "Twin 2\" Natural Latex Topper", price: 179, regPrice: 229 },
        { label: "Full 2\" Natural Latex Topper", price: 229, regPrice: 289 },
        { label: "Queen 2\" Natural Latex Topper", price: 269, regPrice: 339 },
        { label: "Queen 3\" Plush Natural Latex Topper", price: 369, regPrice: 449 },
        { label: "King / Cal King 2\" Natural Latex Topper", price: 329, regPrice: 419 }
      ],
      specs: [
        "Available in 1-inch, 2-inch, and 3-inch depths across Twin through Cal King",
        "Instant breathable pressure relief with zero synthetic off-gassing",
        "Optional washable unbleached organic cotton zippered cover",
        "Ships free via UPS or available for same-day Salt Lake City showroom pickup"
      ]
    },
    {
      id: "pillows-protectors-bunk",
      name: "Organic Latex Pillows, Protectors & Cabin Bunk Beds",
      category: "accessories",
      categoryLabel: "Finishing Touches · Custom Cabin & RV Sizes",
      badges: ["Custom Bunk/RV", "Organic Cotton"],
      image: "assets/images/bunk-cabin.jpg",
      startingPrice: 59,
      priceDisplay: "From $59",
      firmness: 6,
      firmnessLabel: "Low-Profile & Custom Sizing",
      warranty: "Showroom Backed",
      supportsBaseBundle: false,
      sleepTags: ["organic", "value", "cooling"],
      description:
        "Complete every bed in your home or Park City cabin: molded or shredded natural Talalay latex pillows, breathable waterproof organic cotton protectors, and low-profile bunk or RV mattresses.",
      variants: [
        { label: "Breathable Organic Cotton Waterproof Protector", price: 59, regPrice: null },
        { label: "100% Natural Talalay Latex Pillow (Queen/King)", price: 89, regPrice: null },
        { label: "Low-Profile 7\" Cabin Bunk Mattress (Twin)", price: 249, regPrice: 319 },
        { label: "Custom RV / Short Queen Organic Latex Quote", price: null, regPrice: null }
      ],
      specs: [
        "Protective organic cotton pads keep mattress warranties intact without plastic crinkle",
        "Low-profile bunk mattresses meet top-bunk guardrail safety heights cleanly",
        "Custom RV Short Queen, boat, and antique bed sizes cut locally in Utah"
      ]
    }
  ]
};
