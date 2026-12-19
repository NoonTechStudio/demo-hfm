export type Category = {
  slug: string;
  name: string;
  blurb: string;
  icon: "extruder" | "dryer" | "flame" | "fryer" | "mixer" | "pack";
};

export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  featured?: boolean;
  badge?: string;
  images: { src: string; alt: string }[];
  catalog?: string;
  summary: string;
  highlights: { label: string; value: string }[];
  specs: { label: string; value: string }[];
  features: string[];
  useFor: string[];
};

export const categories: Category[] = [
  {
    slug: "extruders",
    name: "Sev & Namkeen Extruders",
    blurb: "Sev, bhujia, gathiya & more",
    icon: "extruder",
  },
  {
    slug: "fryers",
    name: "Fryers",
    blurb: "Batch & continuous frying",
    icon: "fryer",
  },
  {
    slug: "dryers",
    name: "Dryers & De-oilers",
    blurb: "Oil & water extraction",
    icon: "dryer",
  },
  {
    slug: "heating",
    name: "Heating Systems",
    blurb: "Biomass pellet burners",
    icon: "flame",
  },
  {
    slug: "mixers",
    name: "Dough Mixers",
    blurb: "Coming soon",
    icon: "mixer",
  },
  {
    slug: "packing",
    name: "Packing & Tools",
    blurb: "Coming soon",
    icon: "pack",
  },
];

export const products: Product[] = [
  {
    slug: "sev-machine-8-5-inch",
    name: '8.5" Sev Machine',
    subtitle: "Heavy-duty industrial namkeen extruder",
    category: "extruders",
    featured: true,
    badge: "Best Seller",
    images: [
      { src: "/products/sev-1.jpg", alt: '8.5 inch Sev Machine, side view' },
      { src: "/products/sev-catalog.jpg", alt: "Sev Machine export catalogue" },
    ],
    catalog: "/products/sev-catalog.jpg",
    summary:
      "A rugged SS 304 extruder for continuous production of sev, bhujia, gathiya and other namkeen. Comes with 10 interchangeable discs, so one machine covers your full namkeen range.",
    highlights: [
      { label: "Capacity", value: "100–180 kg/hr" },
      { label: "Motor", value: "1.5 HP" },
      { label: "Weight", value: "74 kg" },
    ],
    specs: [
      { label: "Motor", value: "1.5 HP Crompton Greaves, Three Phase, Foot Mounted" },
      { label: "Jali (Discs)", value: "10 Namkeen Disc MS" },
      { label: "Screw Rotor", value: "SS 304" },
      { label: "Pipe Body", value: "SS 304" },
      { label: "Machine Cover", value: "SS 202" },
      { label: "Weight", value: "74 kg" },
      { label: "Production Capacity", value: "100–180 kg/hr" },
    ],
    features: [
      "Food-grade SS 304 screw rotor & pipe body",
      "10 namkeen discs included: switch products in minutes",
      "Branded Crompton Greaves motor for long life",
      "Easy to dismantle and clean",
      "Stable pedestal base: mounts directly over the fryer",
    ],
    useFor: ["Sev", "Bhujia", "Gathiya", "Ratlami Sev", "Papdi", "Chakli"],
  },
  {
    slug: "dryer-machine",
    name: "Dryer Machine",
    subtitle: "Centrifugal oil & water extractor",
    category: "dryers",
    featured: true,
    badge: "Saves Oil",
    images: [
      { src: "/products/dryer-1.jpg", alt: "Dryer machine with lid closed" },
      { src: "/products/dryer-2.jpg", alt: "Dryer machine, perforated bucket" },
      { src: "/products/dryer-catalog.jpg", alt: "Dryer machine export catalogue" },
    ],
    catalog: "/products/dryer-catalog.jpg",
    summary:
      "Removes extra oil from fried namkeen and water from washed vegetables in 3–5 minutes. Crispier snacks, longer shelf life and real savings on oil, batch after batch.",
    highlights: [
      { label: "Capacity", value: "10–15 kg/batch" },
      { label: "Speed", value: "900 RPM" },
      { label: "Cycle", value: "3–5 min" },
    ],
    specs: [
      { label: "Body Material", value: "SS 202" },
      { label: "Bucket", value: "SS 202" },
      { label: "Speed", value: "900 RPM" },
      { label: "Motor", value: "1 HP Three Phase" },
      { label: "Weight", value: "75 kg" },
      { label: "Capacity", value: "10–15 kg per batch" },
      { label: "Oil/Water Extraction Time", value: "3–5 minutes" },
    ],
    features: [
      "High-speed 900 RPM centrifugal action",
      "Perforated SS bucket with outlet spout to collect oil",
      "Heavy cast base: vibration-free operation",
      "Improves taste, crunch and shelf life",
      "Ideal for namkeen, chips, dry fruits & vegetables",
    ],
    useFor: ["Namkeen", "Potato Chips", "Banana Chips", "Dry Fruits", "Vegetables"],
  },
  {
    slug: "biomass-pellet-burner",
    name: "Biomass Pellet Burner",
    subtitle: "Automatic heavy-duty industrial heating system",
    category: "heating",
    badge: "Up to 50% Savings",
    images: [
      { src: "/products/burner-1.jpg", alt: "Biomass pellet burner" },
      { src: "/products/burner-catalog.jpg", alt: "Biomass pellet burner catalogue" },
    ],
    catalog: "/products/burner-catalog.jpg",
    summary:
      "Run your fryers and kadhais on biomass pellets instead of LPG or diesel. Automatic screw feed and temperature control: cost-effective, eco-friendly and highly efficient.",
    highlights: [
      { label: "Savings", value: "Up to 50%" },
      { label: "Feed", value: "Automatic" },
      { label: "Weight", value: "100–110 kg" },
    ],
    specs: [
      { label: "Fire Chamber", value: "SS Seamless Fire Chamber" },
      { label: "Fire Grate", value: "SS Fire Jali" },
      { label: "Blower", value: "0.25 HP High CFM Blower" },
      { label: "Screw Conveyor Motor", value: "0.5 HP Screw Conveyor Motor" },
      { label: "Control Panel", value: "Easy Automatic Temperature Control Panel" },
      { label: "Approx. Weight", value: "100–110 kg" },
    ],
    features: [
      "Up to 50% savings vs LPG & diesel cost",
      "Automatic pellet feed via screw conveyor",
      "Digital temperature controller",
      "Mobile frame on castor wheels",
    ],
    useFor: ["Fryers", "Kadhai", "Boilers", "Roasters"],
  },
  {
    slug: "namkeen-batch-fryer",
    name: "Namkeen Batch Fryer",
    subtitle: "Round fryer with auto-discharge basket",
    category: "fryers",
    badge: "New",
    images: [{ src: "/products/fryer-1.jpg", alt: "Namkeen batch fryer" }],
    summary:
      "Stainless steel round fryer with perforated basket, tilting discharge chute and feed hopper. Pairs perfectly with our Sev Machine and Dryer for a complete namkeen line.",
    highlights: [
      { label: "Build", value: "Stainless Steel" },
      { label: "Discharge", value: "Auto Tilt" },
      { label: "Specs", value: "On Request" },
    ],
    specs: [
      { label: "Body", value: "Stainless Steel" },
      { label: "Basket", value: "SS Perforated" },
      { label: "Discharge", value: "Tilting chute" },
      { label: "Capacity & Size", value: "Custom: share your requirement" },
    ],
    features: [
      "Perforated SS basket for even frying",
      "Tilting discharge chute: less manual handling",
      "Compatible with gas, diesel or biomass burner",
      "Built to your capacity",
    ],
    useFor: ["Sev", "Namkeen", "Chips", "Farsan"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
