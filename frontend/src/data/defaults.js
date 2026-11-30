export const DEFAULT_BUSINESS_SETTINGS = {
  business_name: "Annapurna Hall",
  business_name_hindi: "अन्नपूर्णा हॉल",
  proprietor_name: "Ajay Kumar",
  phone: "7631282611",
  whatsapp_number: "7631282611",
  address: "Patna–Daniyawan–Samsera Road, Bihar, India",
  address_hindi: "पटना–दनियावां–समसेरा रोड, बिहार, भारत",
  email: "",
  google_maps_url:
    "https://www.google.com/maps/search/?api=1&query=Patna+Daniyawan+Samsera+Road+Bihar+India",
  hero_heading_hindi: "आपके हर खास पल को बनाएं यादगार!",
  hero_heading_english: "Celebrate Your Special Moments at Annapurna Hall",
  hero_description:
    "A warm, traditional, and thoughtfully arranged banquet venue for weddings, birthday celebrations, family gatherings, and corporate events on Patna–Daniyawan–Samsera Road, Bihar.",
  hero_description_hindi:
    "पटना–दनियावां–समसेरा रोड पर शादी, विवाह, जन्मदिन, सालगिरह और पारिवारिक व कॉर्पोरेट आयोजनों के लिए एक भव्य एवं सुसज्जित बैंक्वेट हॉल।",
  about_intro:
    "Annapurna Hall (अन्नपूर्णा हॉल), led by proprietor Ajay Kumar, welcomes families and organizations across the Patna–Daniyawan–Samsera corridor with warm hospitality, traditional Indian elegance, and customizable event arrangements."
};

export const DEFAULT_SERVICES = [
  {
    id: 1,
    category: "Wedding & Marriage Functions",
    title: "Wedding & Marriage Functions",
    description:
      "Proposed venue arrangements for auspicious wedding ceremonies, engagements, receptions, pre-wedding rituals, and family celebrations.",
    items: [
      "Wedding ceremony",
      "Engagement",
      "Reception",
      "Pre-wedding functions",
      "Family wedding celebrations"
    ],
    is_active: true
  },
  {
    id: 2,
    category: "Birthday & Anniversary",
    title: "Birthday & Anniversary Celebrations",
    description:
      "Warm, joyful setups tailored for milestone birthdays, wedding anniversaries, baby showers, naming ceremonies, and family get-togethers.",
    items: [
      "Birthday parties",
      "Anniversary celebrations",
      "Baby shower",
      "Naming ceremony",
      "Other family celebrations"
    ],
    is_active: true
  },
  {
    id: 3,
    category: "Catering Services",
    title: "Catering Services",
    description:
      "Pure vegetarian dining, customized regional & festive menus, hygienic buffet layouts, and snacks & refreshments.",
    items: [
      "Vegetarian food arrangements",
      "Customized menus",
      "Buffet arrangements",
      "Snacks and refreshments",
      "Enquire for outdoor catering availability"
    ],
    is_active: true
  },
  {
    id: 4,
    category: "Decoration Services",
    title: "Decoration Services",
    description:
      "Traditional floral mandaps, wedding stage backdrops, themed birthday balloon setups, and warm festive lighting.",
    items: [
      "Wedding stage decoration",
      "Floral decoration",
      "Balloon decoration",
      "Birthday theme decoration",
      "Lighting arrangements",
      "Customized event decoration"
    ],
    is_active: true
  },
  {
    id: 5,
    category: "Corporate & Meeting Facilities",
    title: "Corporate & Meeting Facilities",
    description:
      "Organized indoor seating and hospitality support for business meetings, seminars, training workshops, and local conferences.",
    items: [
      "Business meetings",
      "Conferences",
      "Training sessions",
      "Small corporate events",
      "Seminar arrangements"
    ],
    is_active: true
  },
  {
    id: 6,
    category: "Additional Event Facilities",
    title: "Additional Event Facilities",
    description:
      "Supporting coordination for sound systems, DJ setup, photography/videography, seating layouts, and event planning.",
    items: [
      "Sound system",
      "DJ arrangements",
      "Photography and videography coordination",
      "Seating arrangements",
      "Event planning assistance"
    ],
    is_active: true
  }
];

export const DEFAULT_PACKAGES = [
  {
    id: 1,
    name: "Wedding Celebration Package",
    description:
      "Comprehensive banquet hall booking with customizable stage decoration, seating, lighting, and vegetarian catering options for wedding ceremonies and receptions.",
    starting_price: "Contact us for customized pricing",
    included_services:
      "Main banquet hall, stage & floral decor options, guest seating, lighting, catering coordination",
    guest_capacity: "Customizable based on your guest list",
    is_active: true
  },
  {
    id: 2,
    name: "Birthday Party Package",
    description:
      "Cheerful indoor celebration setup with themed balloon decor, music support, and snack or dinner buffet arrangements.",
    starting_price: "Contact us for customized pricing",
    included_services:
      "Event space, balloon & theme decor, seating, snacks & refreshments",
    guest_capacity: "Small to medium family gatherings",
    is_active: true
  },
  {
    id: 3,
    name: "Anniversary Package",
    description:
      "Elegant evening setup with warm floral accents, stage backdrop, and customized family dining.",
    starting_price: "Contact us for customized pricing",
    included_services:
      "Hall booking, floral stage backdrop, lighting, customized dinner menu",
    guest_capacity: "Intimate to mid-sized gatherings",
    is_active: true
  },
  {
    id: 4,
    name: "Corporate Meeting Package",
    description:
      "Clean theatre or cluster seating for seminars, dealer meets, and training sessions with tea, snacks, and lunch options.",
    starting_price: "Contact us for customized pricing",
    included_services:
      "Meeting hall setup, sound & mic support, tea/snacks & buffet lunch",
    guest_capacity: "Flexible seating layouts",
    is_active: true
  },
  {
    id: 5,
    name: "Catering Package",
    description:
      "Customizable pure vegetarian festive menus prepared for events hosted at Annapurna Hall (enquire for outdoor options).",
    starting_price: "Contact us for customized pricing",
    included_services:
      "Menu planning, buffet counters, serving staff, snacks & sweets",
    guest_capacity: "Tailored to guest count",
    is_active: true
  },
  {
    id: 6,
    name: "Decoration Package",
    description:
      "Traditional marigold & rose floral arrangements, burgundy-gold drapes, lighting, and custom stage styling.",
    starting_price: "Contact us for customized pricing",
    included_services:
      "Entrance gate, mandap/stage backdrop, lighting & seating accents",
    guest_capacity: "All event sizes",
    is_active: true
  }
];

export const DEFAULT_GALLERY_IMAGES = [
  {
    id: 1,
    title: "Grand Banquet Hall Interior (Sample Preview)",
    category: "Wedding",
    image_url:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    caption: "Sample banquet hall interior — replaceable with real venue photos from Admin Dashboard"
  },
  {
    id: 2,
    title: "Traditional Wedding Stage Decor (Sample Preview)",
    category: "Decoration",
    image_url:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    caption: "Sample floral wedding stage arrangement"
  },
  {
    id: 3,
    title: "Festive Vegetarian Buffet (Sample Preview)",
    category: "Catering",
    image_url:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
    caption: "Sample hygienic buffet & catering presentation"
  },
  {
    id: 4,
    title: "Birthday & Family Celebration Setup (Sample Preview)",
    category: "Birthday",
    image_url:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    caption: "Sample birthday & celebration lighting and decor"
  },
  {
    id: 5,
    title: "Anniversary Evening Dining (Sample Preview)",
    category: "Anniversary",
    image_url:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    caption: "Sample anniversary banquet seating"
  },
  {
    id: 6,
    title: "Corporate Seminar & Conference Hall (Sample Preview)",
    category: "Corporate Events",
    image_url:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
    caption: "Sample corporate event & seminar arrangement"
  }
];

export const EVENT_TYPES = [
  "Wedding / Marriage",
  "Engagement / Ring Ceremony",
  "Reception",
  "Birthday Party",
  "Anniversary Celebration",
  "Corporate Event / Meeting",
  "Catering Enquiry",
  "Decoration Enquiry",
  "Other Family Function"
];
