// Authentic Catalog & Brand Data for Utah Rustic Furniture by Bradley's
// Sourced from Salt Lake City showroom collections, pricing, wood specs & delivery policies

window.URF_DATA = {
  finishTiers: {
    standard: {
      label: "All-Over or Two-Tone Stain",
      multiplier: 1.0,
      badge: "Included",
      detail:
        "Standard hand-rubbed all-over or two-tone rustic stains showcase natural Rocky Mountain grain and knots at no extra cost. Stop by our showroom to inspect physical wood boards in natural light."
    },
    custom: {
      label: "Custom & Shaded Finishes",
      multiplier: 1.05,
      badge: "+5%",
      detail:
        "Layered custom blends and hand-shaded edges add depth and heirloom patina to rough-cut timber and barnwood builds (+5% over base price)."
    },
    roughcut: {
      label: "Upgraded Rough-Cut Stains",
      multiplier: 1.1,
      badge: "+10%",
      detail:
        "Rich multi-step rough-cut stains formulated to highlight saw marks, weathered texture, and deep mountain timber tones (+10% over base price)."
    },
    painted: {
      label: "Solid & Distressed Paints",
      multiplier: 1.15,
      badge: "+15%",
      detail:
        "Hand-distressed cabin paints—including alpine sage, warm cream, and charcoal—paired with contrasting stained timber tops (+15% over base price)."
    }
  },

  products: [
    {
      id: "rugged-canyon-bed",
      name: "Rugged Canyon Rough-Cut Bed",
      room: "bedroom",
      categoryLabel: "Made in Utah · Rough-Cut Timber",
      badges: ["Made in Utah", "Custom Sizing"],
      image: "assets/images/pc-rugged-canyon-bed.jpg",
      startingPrice: 1299,
      priceDisplay: "From $1,299",
      leadTime: "4–6 weeks (Local Utah Build)",
      description:
        "Our flagship Utah-built rough-cut timber bed featuring heavy-timber posts, rich Rocky Mountain saw-textured grain, and optional headboard-only ordering (50% of complete bed price).",
      variants: [
        { label: "Twin Complete Bed", price: 1299 },
        { label: "Full Complete Bed", price: 1499 },
        { label: "Queen Complete Bed", price: 1599 },
        { label: "King / Cal King Complete Bed", price: 1699 },
        { label: "Queen Headboard Only (50%)", price: 800 }
      ],
      specs: [
        "Handcrafted locally in Utah from Rocky Mountain rough-cut solid wood",
        "Custom heights & headboard dimensions available—often at no extra charge",
        "Matching bedside tables ($499), nightstands ($599–$699) & dressers ($1,499+)"
      ]
    },
    {
      id: "minersville-barnwood-bed",
      name: "Minersville Barnwood Slat Bed",
      room: "bedroom",
      categoryLabel: "Made in Utah · Reclaimed Barnwood",
      badges: ["Made in Utah", "Best Value"],
      image: "assets/images/pc-barnwood-bed.jpg",
      startingPrice: 999,
      priceDisplay: "Queen $999",
      leadTime: "4–6 weeks (Local Utah Build)",
      description:
        "Authentic reclaimed barnwood warmth with clean horizontal slat joinery at extraordinary family-showroom value. Built right here in Utah.",
      variants: [
        { label: "Queen Complete Bed", price: 999 },
        { label: "King Complete Bed (Est.)", price: 1149 },
        { label: "Twin / Full Custom Quote", price: null }
      ],
      specs: [
        "Hand-selected reclaimed barnwood slats with genuine weathered patina",
        "Pairs seamlessly with Rugged Canyon dressers & nightstands",
        "Available in All-Over, Two-Tone, or Upgraded Rough-Cut stains"
      ]
    },
    {
      id: "rugged-canyon-dresser",
      name: "Rugged Canyon Dresser, Mirror & Chests",
      room: "bedroom",
      categoryLabel: "Made in Utah · Bedroom Casegoods",
      badges: ["Made in Utah", "Custom Drawers"],
      image: "assets/images/pc-rugged-canyon-dresser.jpg",
      startingPrice: 499,
      priceDisplay: "From $499",
      leadTime: "4–6 weeks (Local Utah Build)",
      description:
        "Complete your mountain bedroom with heavy rough-cut nightstands, 6-drawer dressers, matching timber mirrors, and tall chests—optional forged iron rod handles (+$60).",
      variants: [
        { label: "Bedside Table", price: 499 },
        { label: "Matching Mirror", price: 559 },
        { label: "Nightstand (2–3 Drawer)", price: 599 },
        { label: "6-Drawer Dresser", price: 1499 },
        { label: "Tall Chest of Drawers", price: 1699 }
      ],
      specs: [
        "Optional upgraded forged iron rod handles (+$60 per piece)",
        "Custom drawer counts & width adjustments built to your room layout",
        "100% solid-wood back/drawer bottom upgrade quoted on request"
      ]
    },
    {
      id: "value-wood-metal-beds",
      name: "Benchcraft B280 & Value Wood/Metal Beds",
      room: "bedroom",
      categoryLabel: "In-Stock Value · Wood, Metal & Fabric",
      badges: ["In-Stock Value"],
      image: "assets/images/pc-value-bed.jpg",
      startingPrice: 269,
      priceDisplay: "From $269",
      leadTime: "Showroom In-Stock / Fast Order",
      description:
        "Rustic industrial and farmhouse character for guest rooms, rentals, and cabins on a smart budget—featuring Livingston Coaster, Benchcraft B280, and Homelegance 1882.",
      variants: [
        { label: "Livingston Coaster Twin Bed", price: 269 },
        { label: "Benchcraft B280 Twin Complete", price: 299 },
        { label: "Benchcraft B280 Full Complete", price: 349 },
        { label: "Benchcraft B280 Queen Complete", price: 369 },
        { label: "Homelegance 1882 Complete Bed", price: 589 }
      ],
      specs: [
        "Budget-friendly metal, distressed wood, and upholstered rustic silhouettes",
        "Ideal for vacation rentals, guest bedrooms, and fast move-ins",
        "Pair with our in-stock natural organic or Serta mattresses"
      ]
    },
    {
      id: "wasatch-trestle-dining",
      name: "Wasatch Barnwood & Rough-Cut Dining Set",
      room: "dining",
      categoryLabel: "Custom Utah Build · Dining Room",
      badges: ["Made in Utah", "Custom Lengths"],
      image: "assets/images/pc-dining.jpg",
      startingPrice: null,
      priceDisplay: "Custom Quote",
      leadTime: "4–6 weeks (Local) · 8–12 weeks (Amish)",
      description:
        "Gather the whole family around a thick-plank reclaimed barnwood or rough-cut trestle table—built to your exact length with matching chairs, benches, and extension leaves.",
      variants: [
        { label: "60\"–72\" Table (Seats 6)", price: null },
        { label: "84\"–96\" Table (Seats 8–10)", price: null },
        { label: "108\"–120\" Lodge Table (Seats 12+)", price: null }
      ],
      specs: [
        "Choose reclaimed barnwood, rough-cut pine, alder, solid oak, or walnut",
        "Matching solid wood benches, cross-back or ladder-back chairs & hutches",
        "Durable catalyzed finish built for everyday family meals"
      ]
    },
    {
      id: "american-leather-sofas",
      name: "American-Made Leather & Fabric Sofa Collection",
      room: "living",
      categoryLabel: "Customizable US Upholstery · Living Room",
      badges: ["Made in USA", "Custom Leather"],
      image: "assets/images/pc-sofa.jpg",
      startingPrice: null,
      priceDisplay: "Showroom Quote",
      leadTime: "6–10 weeks Custom Upholstery",
      description:
        "Sink-in comfort engineered for mountain living. Customize silhouettes, sectionals, nailhead trim, and over 50 top-grain American leathers and performance lodge fabrics in our showroom.",
      variants: [
        { label: "3-Seat Top-Grain Leather Sofa", price: null },
        { label: "Lodge Sectional Configuration", price: null },
        { label: "Loveseat & Matching Accent Chair", price: null }
      ],
      specs: [
        "Kiln-dried hardwood frames built in the USA for long-term durability",
        "Full-grain & distressed saddle leathers plus stain-resistant cabin fabrics",
        "Sit-test multiple cushion densities at our 2255 S 300 W showroom"
      ]
    },
    {
      id: "barnwood-tv-stands",
      name: "Reclaimed Barnwood TV Stands & Media Consoles",
      room: "living",
      categoryLabel: "Made in Utah · Living & Media",
      badges: ["Made in Utah", "Exact Sizing"],
      image: "assets/images/pc-tv-stand.jpg",
      startingPrice: null,
      priceDisplay: "Custom Quote",
      leadTime: "4–6 weeks (Local Utah Build)",
      description:
        "Handcrafted media consoles with sliding barn doors, dovetailed storage drawers, or open soundbar bays—sized specifically for 65\", 75\", or 85\"+ displays.",
      variants: [
        { label: "60\" Media Console", price: null },
        { label: "72\"–84\" Barn Door Console", price: null },
        { label: "Custom Fireplace / Built-In Width", price: null }
      ],
      specs: [
        "Clean cable-management cutouts placed where your gear sits",
        "Available in reclaimed barnwood, rough-cut timber, or live-edge tops",
        "Pair with matching coffee tables & end tables"
      ]
    },
    {
      id: "alpine-log-bunkbed",
      name: "Alpine Lodgepole & Rough-Cut Bunkbeds",
      room: "bunk",
      categoryLabel: "Made in Utah · Bunk & Youth Rooms",
      badges: ["Heavy Timber", "Cabin Favorite"],
      image: "assets/images/pc-bunk.jpg",
      startingPrice: null,
      priceDisplay: "Custom Quote",
      leadTime: "4–6 weeks (Local Utah Build)",
      description:
        "Rock-solid bunkbeds built for adults and kids alike—available in peeled lodgepole pine, solid aspen, or rough-cut barnwood with built-in under-bed drawers or trundles.",
      variants: [
        { label: "Twin over Twin Bunk", price: null },
        { label: "Twin over Full / Queen Bunk", price: null },
        { label: "Queen over Queen Cabin Bunk", price: null }
      ],
      specs: [
        "Engineered with mortise-and-tenon log or heavy timber joinery",
        "Optional staircase drawers, trundle bed, or under-bed storage drawers",
        "Pair with custom-height organic bunk mattresses in our showroom"
      ]
    },
    {
      id: "snow-fence-wall-bed",
      name: "Snow Fence Custom Wall Bed (Murphy Bed)",
      room: "bunk",
      categoryLabel: "Handcrafted in Utah · Space-Saving",
      badges: ["Custom Build", "Made in Utah"],
      image: "assets/images/pc-wall-bed.jpg",
      startingPrice: null,
      priceDisplay: "Custom Quote",
      leadTime: "4–6 weeks (Local Utah Build)",
      description:
        "Turn any mountain office or bonus room into an inviting guest suite in seconds. Handcrafted with authentic weathered snow fence, reclaimed barnwood, and optional flanking bookcases.",
      variants: [
        { label: "Full Vertical Wall Bed", price: null },
        { label: "Queen Vertical Wall Bed", price: null },
        { label: "Queen Wall Bed + Side Cabinets", price: null }
      ],
      specs: [
        "Smooth counterbalanced lift mechanism for effortless daily opening",
        "Matches any Rustic Office desk or shelving stain in the same room",
        "Accommodates standard depth mattresses up to 12\" thick"
      ]
    },
    {
      id: "farmhouse-barnwood-vanity",
      name: "Reclaimed Barnwood Bathroom Vanities",
      room: "vanity",
      categoryLabel: "Made in Utah · Rustic Bath",
      badges: ["Made in Utah", "Custom Plumbing"],
      image: "assets/images/pc-vanity.jpg",
      startingPrice: null,
      priceDisplay: "Custom Quote",
      leadTime: "4–6 weeks (Local Utah Build)",
      description:
        "Moisture-sealed reclaimed barnwood and rough-cut timber single and double vanities, built to your exact alcove width with custom drawer-around-plumbing layouts.",
      variants: [
        { label: "30\"–42\" Single Sink Vanity", price: null },
        { label: "48\"–60\" Single or Double Vanity", price: null },
        { label: "72\"–84\" Master Double Vanity", price: null }
      ],
      specs: [
        "Multi-coat water-resistant conversion varnish for bath humidity",
        "Custom sink-center cutouts & matching framed barnwood mirrors",
        "Works with granite, travertine, quartz, or hammered copper vessel sinks"
      ]
    },
    {
      id: "rustic-home-office",
      name: "Rough-Cut Executive Desk & Home Office",
      room: "accents",
      categoryLabel: "Made in Utah · Rustic Office",
      badges: ["Made in Utah", "Custom Sizing"],
      image: "assets/images/pc-office.jpg",
      startingPrice: null,
      priceDisplay: "Custom Quote",
      leadTime: "4–6 weeks (Local Utah Build)",
      description:
        "Work from your mountain home at a commanding solid timber executive desk, L-shaped corner desk, lateral file cabinet, or floor-to-ceiling rustic bookcase.",
      variants: [
        { label: "60\" Solid Timber Writing Desk", price: null },
        { label: "Executive Double-Pedestal Desk", price: null },
        { label: "Custom L-Shaped Desk & Bookcase", price: null }
      ],
      specs: [
        "Built-in keyboard trays, locking file drawers & concealed cord grommets",
        "Available in rough-cut timber, reclaimed barnwood, alder, oak, or walnut",
        "Pairs cleanly with our Snow Fence Custom Wall Beds"
      ]
    },
    {
      id: "cabin-lighting-bedding-accents",
      name: "Rustic Lighting, Bedding Sets & Cabin Accents",
      room: "accents",
      categoryLabel: "Finishing Touches · Showroom & Order",
      badges: ["Showroom Curated"],
      image: "assets/images/pc-lighting.jpg",
      startingPrice: null,
      priceDisplay: "In Showroom",
      leadTime: "In-Stock & Special Order",
      description:
        "Layer warmth into every room with wrought-iron and antler chandeliers, luxury lodge comforter sets, live-edge sofa tables, mirrors, and Rocky Mountain wall decor.",
      variants: [
        { label: "Rustic Comforter & Bedding Set", price: null },
        { label: "Lodge Chandelier / Wall Sconce", price: null },
        { label: "Live-Edge Sofa / Bar Table", price: null }
      ],
      specs: [
        "Curated western & mountain textiles sized for Twin through Cal King",
        "Custom live-edge parota, walnut, and rough-cut accent tables",
        "Ask our showroom team to coordinate bedding & lighting with your wood stain"
      ]
    }
  ]
};
