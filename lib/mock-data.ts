import { College, Category, UserProfile, Listing, Conversation, Order, Report, NotificationItem } from './types';

export const COLLEGES: College[] = [
  {
    id: 'rgu',
    name: 'Royal Global University',
    shortName: 'RGU Guwahati',
    domain: 'rgu.ac.in',
    location: 'Betkuchi, NH-37, Guwahati, Assam',
    city: 'Guwahati',
    state: 'Assam',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=160&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&auto=format&fit=crop&q=80',
    studentCount: 5400,
    activeListingsCount: 142,
    popularLocations: ['Hostel Block A', 'Hostel Block B', 'Food Court', 'Central Library', 'Block C Parking', 'Auditorium Gate']
  },
  {
    id: 'iitg',
    name: 'Indian Institute of Technology Guwahati',
    shortName: 'IIT Guwahati',
    domain: 'iitg.ac.in',
    location: 'Amingaon, North Guwahati, Assam',
    city: 'Guwahati',
    state: 'Assam',
    logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=160&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1200&auto=format&fit=crop&q=80',
    studentCount: 8200,
    activeListingsCount: 285,
    popularLocations: ['Brahmaputra Hostel', 'Kapili Hostel', 'Core 1 Lobby', 'Old SAC Market', 'New SAC', 'Khokha Market']
  },
  {
    id: 'du',
    name: 'Delhi University',
    shortName: 'Delhi University (North & South)',
    domain: 'du.ac.in',
    location: 'University Enclave, New Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=160&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=1200&auto=format&fit=crop&q=80',
    studentCount: 34000,
    activeListingsCount: 640,
    popularLocations: ['North Campus Patel Chest', 'Hansraj Hostel Gate', 'SRCC Lawns', 'Kamla Nagar Crossing', 'South Campus Metro']
  },
  {
    id: 'bits-pilani',
    name: 'BITS Pilani',
    shortName: 'BITS Pilani',
    domain: 'pilani.bits-pilani.ac.in',
    location: 'Vidya Vihar, Pilani, Rajasthan',
    city: 'Pilani',
    state: 'Rajasthan',
    logo: 'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=160&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80',
    studentCount: 4600,
    activeListingsCount: 198,
    popularLocations: ['Shankar Bhawan', 'Ram Bhawan', 'SAC Lawn', 'ANC (All Night Canteen)', 'Rotunda Square']
  },
  {
    id: 'iitb',
    name: 'Indian Institute of Technology Bombay',
    shortName: 'IIT Bombay',
    domain: 'iitb.ac.in',
    location: 'Powai, Mumbai, Maharashtra',
    city: 'Mumbai',
    state: 'Maharashtra',
    logo: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=160&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=1200&auto=format&fit=crop&q=80',
    studentCount: 11000,
    activeListingsCount: 310,
    popularLocations: ['Hostel 12-13 Quad', 'Hostel 16 Lawn', 'Main Building Porch', 'Gymkhana Grounds', 'Y-Point Gate']
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 'furniture',
    name: 'Furniture',
    slug: 'furniture',
    icon: 'Armchair',
    description: 'Study tables, ergonomic chairs, bed frames, shoe racks, bookshelves',
    color: 'bg-amber-50 text-amber-700 border-amber-200',
    subcategories: ['Study Tables', 'Chairs', 'Mattresses', 'Racks & Shelves', 'Bean Bags', 'Wardrobes'],
    itemCount: 48
  },
  {
    id: 'electronics',
    name: 'Electronics & Tech',
    slug: 'electronics',
    icon: 'Laptop',
    description: 'Monitors, mechanical keyboards, headphones, chargers, adapters, routers',
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    subcategories: ['Monitors', 'Keyboards & Mice', 'Headphones', 'Laptops & Tablets', 'Power Banks & Cables', 'Smartphones', 'Calculators'],
    itemCount: 65
  },
  {
    id: 'books',
    name: 'Books & Academics',
    slug: 'books',
    icon: 'BookOpen',
    description: 'Semester textbooks, GATE/CAT prep books, engineering notes, drafting kits',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    subcategories: ['Engineering Textbooks', 'Management Books', 'Exam Prep (GATE/CAT)', 'Literature & Fiction', 'Handwritten Notes', 'Drafting Tools'],
    itemCount: 82
  },
  {
    id: 'cycles',
    name: 'Cycles & Mobility',
    slug: 'cycles',
    icon: 'Bike',
    description: 'Geared/non-geared bicycles, helmets, locks, skateboards, repair kits',
    color: 'bg-purple-50 text-purple-700 border-purple-200',
    subcategories: ['Geared Cycles', 'Single Speed', 'Cycle Locks & Accessories', 'Helmets & Lights', 'Skateboards'],
    itemCount: 34
  },
  {
    id: 'hostel',
    name: 'Hostel Essentials',
    slug: 'hostel',
    icon: 'BedDouble',
    description: 'Electric kettles, iron boxes, room heaters, table lamps, curtain sets, buckets',
    color: 'bg-rose-50 text-rose-700 border-rose-200',
    subcategories: ['Kettles & Induction', 'Table Lamps', 'Room Coolers & Heaters', 'Hangers & Laundry', 'Extension Boards', 'Mirrors'],
    itemCount: 57
  },
  {
    id: 'fashion',
    name: 'Fashion & Apparel',
    slug: 'fashion',
    icon: 'Shirt',
    description: 'Formal suits for placements, lab coats, college hoodies, sports jerseys',
    color: 'bg-teal-50 text-teal-700 border-teal-200',
    subcategories: ['Placement Formals', 'Lab Coats & Aprons', 'College Hoodies', 'Sneakers & Shoes', 'Backpacks & Duffle Bags'],
    itemCount: 29
  },
  {
    id: 'gaming',
    name: 'Gaming & Hobby',
    slug: 'gaming',
    icon: 'Gamepad2',
    description: 'PlayStation/Xbox consoles, gaming controllers, acoustic guitars, badminton rackets',
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    subcategories: ['Controllers & Accessories', 'Consoles & VR', 'Musical Instruments', 'Sports Gear', 'Board Games'],
    itemCount: 22
  },
  {
    id: 'misc',
    name: 'Other Items',
    slug: 'misc',
    icon: 'Sparkles',
    description: 'Gym dumbbells, plants, posters, luggage bags, stationery combos',
    color: 'bg-stone-50 text-stone-700 border-stone-200',
    subcategories: ['Fitness & Gym', 'Luggage & Trolleys', 'Room Decor & Posters', 'Stationery', 'Miscellaneous'],
    itemCount: 19
  }
];

export const DEMO_USERS: UserProfile[] = [
  {
    id: 'user_kaustab',
    name: 'Kaustab Borah',
    email: 'kaustab.borah44@gmail.com',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&auto=format&fit=crop&q=80',
    college_id: 'rgu',
    college_name: 'Royal Global University',
    department: 'Computer Science & Engineering',
    year_of_study: '3rd Year (Batch 2023-27)',
    hostel_block: 'Hostel Block A, Room 204',
    student_id_number: 'RGU/CSE/23/048',
    verification_status: 'verified',
    role: 'admin',
    rating: 4.9,
    rating_count: 18,
    joined_date: 'August 2024',
    bio: 'CS Student at RGU & CampusMart Administrator. Selling study gear, electronics and hostel furniture before semester exchange. Always open to reasonable offers!',
    verified_at: '2024-08-15'
  },
  {
    id: 'user_ananya',
    name: 'Ananya Sharma',
    email: 'ananya.s@rgu.ac.in',
    phone: '+91 91234 56789',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&auto=format&fit=crop&q=80',
    college_id: 'rgu',
    college_name: 'Royal Global University',
    department: 'Business Administration (BBA)',
    year_of_study: 'Final Year (Batch 2022-25)',
    hostel_block: 'Girls Hostel Block C, Room 112',
    student_id_number: 'RGU/BBA/22/105',
    verification_status: 'verified',
    role: 'student',
    rating: 5.0,
    rating_count: 24,
    joined_date: 'July 2023',
    bio: 'Graduating this May! Selling my well-maintained room essentials, mini-fridge, and management books.',
    verified_at: '2023-08-01'
  },
  {
    id: 'user_rohit',
    name: 'Rohit Verma',
    email: 'rohit.v@iitg.ac.in',
    phone: '+91 98111 22334',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=160&auto=format&fit=crop&q=80',
    college_id: 'iitg',
    college_name: 'Indian Institute of Technology Guwahati',
    department: 'Mechanical Engineering',
    year_of_study: '4th Year',
    hostel_block: 'Brahmaputra Hostel, Room B-314',
    student_id_number: '2021ME1028',
    verification_status: 'verified',
    role: 'student',
    rating: 4.8,
    rating_count: 15,
    joined_date: 'January 2024',
    bio: 'Mechanical branch senior. Selling my geared cycle and drafting tools.',
    verified_at: '2024-01-12'
  },
  {
    id: 'user_admin',
    name: 'CampusMart Admin Team',
    email: 'admin@campusmart.in',
    phone: '+91 80000 00000',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&auto=format&fit=crop&q=80',
    college_id: 'rgu',
    college_name: 'CampusMart Security & Governance',
    department: 'Campus Trust & Safety',
    verification_status: 'verified',
    role: 'admin',
    rating: 5.0,
    rating_count: 350,
    joined_date: 'January 2023',
    bio: 'Official CampusMart moderator and safety officer for verified student trades.',
    verified_at: '2023-01-01'
  }
];

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: 'listing_table_01',
    seller_id: 'user_kaustab',
    seller: {
      id: 'user_kaustab',
      name: 'Kaustab Borah',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&auto=format&fit=crop&q=80',
      rating: 4.9,
      rating_count: 18,
      verification_status: 'verified',
      college_id: 'rgu',
      college_name: 'Royal Global University',
      hostel_block: 'Hostel Block A, Room 204'
    },
    college_id: 'rgu',
    category_id: 'furniture',
    category_name: 'Furniture',
    title: 'Solid Engineered Wood Study Table with Bookshelf Rack',
    slug: 'solid-wood-study-table-bookshelf',
    description: 'Selling my sturdy study table with attached 3-tier side storage shelf. Fits 24" monitor, laptop, and notebooks easily. Cable grommet hole built in. Scratch-resistant matte finish. In very good condition without any wobbling.',
    price: 1500,
    original_price: 3499,
    condition: 'Good',
    location: 'Hostel Block A, 2nd Floor',
    negotiable: true,
    status: 'active',
    views: 184,
    favorites_count: 14,
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&auto=format&fit=crop&q=80'
    ],
    tags: ['study table', 'wooden desk', 'hostel room', 'furniture', 'shelf'],
    created_at: '2026-08-16T14:30:00Z',
    updated_at: '2026-08-16T14:30:00Z',
    brand: 'Wakefit / Custom Urban',
    age_months: 8,
    urgency: 'flexible'
  },
  {
    id: 'listing_books_02',
    seller_id: 'user_kaustab',
    seller: {
      id: 'user_kaustab',
      name: 'Kaustab Borah',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&auto=format&fit=crop&q=80',
      rating: 4.9,
      rating_count: 18,
      verification_status: 'verified',
      college_id: 'rgu',
      college_name: 'Royal Global University',
      hostel_block: 'Hostel Block A'
    },
    college_id: 'rgu',
    category_id: 'books',
    category_name: 'Books & Academics',
    title: 'Complete Engineering Mathematics + Data Structures Bundle (BS Grewal + Cormen CLRS)',
    slug: 'engg-maths-dsa-books-combo',
    description: 'Essential semester 1 to 4 textbooks bundle! Includes Higher Engineering Mathematics by B.S. Grewal (latest edition) and Introduction to Algorithms (CLRS 3rd Ed). Free handwritten algorithmic summary notes included.',
    price: 800,
    original_price: 2400,
    condition: 'Like New',
    location: 'Central Library Fountain Area',
    negotiable: false,
    status: 'active',
    views: 295,
    favorites_count: 26,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=900&auto=format&fit=crop&q=80'
    ],
    tags: ['books', 'computer science', 'mathematics', 'clrs', 'grewal', 'notes'],
    created_at: '2026-08-15T09:15:00Z',
    updated_at: '2026-08-15T09:15:00Z',
    age_months: 6,
    urgency: 'immediate'
  },
  {
    id: 'listing_monitor_03',
    seller_id: 'user_ananya',
    seller: {
      id: 'user_ananya',
      name: 'Ananya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&auto=format&fit=crop&q=80',
      rating: 5.0,
      rating_count: 24,
      verification_status: 'verified',
      college_id: 'rgu',
      college_name: 'Royal Global University',
      hostel_block: 'Girls Hostel Block C'
    },
    college_id: 'rgu',
    category_id: 'electronics',
    category_name: 'Electronics & Tech',
    title: 'LG 24-inch Full HD IPS Borderless Monitor (75Hz, FreeSync, HDMI+VGA)',
    slug: 'lg-24-inch-fhd-ips-monitor',
    description: 'Crisp IPS display with true color reproduction. Great for coding, video editing, and binge-watching in hostel. Comes with power adapter, high-speed HDMI cable, and original stand. Zero dead pixels or backlight bleed.',
    price: 6800,
    original_price: 11999,
    condition: 'Like New',
    location: 'Girls Hostel Block C / Main Gate',
    negotiable: true,
    status: 'active',
    views: 412,
    favorites_count: 38,
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=900&auto=format&fit=crop&q=80'
    ],
    tags: ['monitor', 'lg', 'gaming', 'coding', 'display', 'screen'],
    created_at: '2026-08-16T18:00:00Z',
    updated_at: '2026-08-16T18:00:00Z',
    brand: 'LG Electronics',
    age_months: 10,
    urgency: 'leaving_campus'
  },
  {
    id: 'listing_cycle_04',
    seller_id: 'user_rohit',
    seller: {
      id: 'user_rohit',
      name: 'Rohit Verma',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=160&auto=format&fit=crop&q=80',
      rating: 4.8,
      rating_count: 15,
      verification_status: 'verified',
      college_id: 'iitg',
      college_name: 'Indian Institute of Technology Guwahati',
      hostel_block: 'Brahmaputra Hostel'
    },
    college_id: 'iitg',
    category_id: 'cycles',
    category_name: 'Cycles & Mobility',
    title: 'Hero Sprint 21-Speed Mountain Gear Cycle with Number Lock + Mudguards',
    slug: 'hero-sprint-21-speed-gear-cycle',
    description: 'Smooth 21-speed Shimano shifting, dual disc brakes, and front suspension. Serviced last month with new brake pads and lubricated chain. Saves 20 mins every morning getting to lecture halls across the campus. Free heavy-duty steel lock included.',
    price: 3900,
    original_price: 8500,
    condition: 'Good',
    location: 'Brahmaputra Hostel Cycle Stand',
    negotiable: true,
    status: 'active',
    views: 340,
    favorites_count: 29,
    images: [
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=900&auto=format&fit=crop&q=80'
    ],
    tags: ['bicycle', 'cycle', 'shimano', 'hero', 'commute', 'campus bike'],
    created_at: '2026-08-14T11:20:00Z',
    updated_at: '2026-08-14T11:20:00Z',
    brand: 'Hero Sprint',
    age_months: 12,
    urgency: 'leaving_campus'
  },
  {
    id: 'listing_chair_05',
    seller_id: 'user_kaustab',
    seller: {
      id: 'user_kaustab',
      name: 'Kaustab Borah',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&auto=format&fit=crop&q=80',
      rating: 4.9,
      rating_count: 18,
      verification_status: 'verified',
      college_id: 'rgu',
      college_name: 'Royal Global University',
      hostel_block: 'Hostel Block A'
    },
    college_id: 'rgu',
    category_id: 'furniture',
    category_name: 'Furniture',
    title: 'High-Back Breathable Mesh Ergonomic Office Chair with Lumbar Support',
    slug: 'ergonomic-mesh-office-chair',
    description: 'Pneumatic gas lift height adjustment, 360-degree smooth nylon casters, tilt lock mechanism and comfortable breathable mesh. Perfect for late-night study sessions without back pain. Very clean condition.',
    price: 1900,
    original_price: 4999,
    condition: 'Good',
    location: 'Hostel Block A Lobby',
    negotiable: true,
    status: 'active',
    views: 220,
    favorites_count: 19,
    images: [
      'https://images.unsplash.com/photo-1580481077197-2a54316d2f3a?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=900&auto=format&fit=crop&q=80'
    ],
    tags: ['chair', 'office chair', 'study chair', 'ergonomic', 'furniture'],
    created_at: '2026-08-16T12:00:00Z',
    updated_at: '2026-08-16T12:00:00Z',
    brand: 'Green Soul / Featherlite clone',
    age_months: 9,
    urgency: 'flexible'
  },
  {
    id: 'listing_keyboard_06',
    seller_id: 'user_ananya',
    seller: {
      id: 'user_ananya',
      name: 'Ananya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&auto=format&fit=crop&q=80',
      rating: 5.0,
      rating_count: 24,
      verification_status: 'verified',
      college_id: 'rgu',
      college_name: 'Royal Global University',
      hostel_block: 'Girls Hostel Block C'
    },
    college_id: 'rgu',
    category_id: 'electronics',
    category_name: 'Electronics & Tech',
    title: 'Redragon K552 RGB Mechanical Gaming Keyboard (Custom Blue Switches)',
    slug: 'redragon-k552-rgb-mechanical-keyboard',
    description: 'Compact 87-key Tenkeyless (TKL) mechanical keyboard with rainbow RGB backlighting, dustproof tactile clicky switches, and gold-plated braided USB cable. Comes with keycap puller tool.',
    price: 1800,
    original_price: 3200,
    condition: 'Like New',
    location: 'Block C Food Court',
    negotiable: false,
    status: 'active',
    views: 160,
    favorites_count: 11,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=900&auto=format&fit=crop&q=80'
    ],
    tags: ['keyboard', 'mechanical', 'gaming', 'rgb', 'tech', 'redragon'],
    created_at: '2026-08-15T16:40:00Z',
    updated_at: '2026-08-15T16:40:00Z',
    brand: 'Redragon',
    age_months: 5,
    urgency: 'flexible'
  },
  {
    id: 'listing_kettle_07',
    seller_id: 'user_kaustab',
    seller: {
      id: 'user_kaustab',
      name: 'Kaustab Borah',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&auto=format&fit=crop&q=80',
      rating: 4.9,
      rating_count: 18,
      verification_status: 'verified',
      college_id: 'rgu',
      college_name: 'Royal Global University',
      hostel_block: 'Hostel Block A'
    },
    college_id: 'rgu',
    category_id: 'hostel',
    category_name: 'Hostel Essentials',
    title: 'Prestige 1.5L Stainless Steel Electric Kettle + 4-Socket Extension Spike Guard',
    slug: 'prestige-electric-kettle-extension-board',
    description: 'Hostel lifesaver! 1500W rapid boiling kettle for midnight Maggi, coffee, tea, and oats. Clean interior with auto shut-off. Selling along with a 2-meter heavy duty surge protector extension board.',
    price: 750,
    original_price: 1650,
    condition: 'Good',
    location: 'Hostel Block A Common Room',
    negotiable: false,
    status: 'active',
    views: 310,
    favorites_count: 32,
    images: [
      'https://images.unsplash.com/photo-1594818379496-da1e345b0ded?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=900&auto=format&fit=crop&q=80'
    ],
    tags: ['kettle', 'maggi', 'hostel essentials', 'prestige', 'appliances'],
    created_at: '2026-08-16T08:00:00Z',
    updated_at: '2026-08-16T08:00:00Z',
    brand: 'Prestige',
    age_months: 7,
    urgency: 'immediate'
  },
  {
    id: 'listing_guitar_08',
    seller_id: 'user_ananya',
    seller: {
      id: 'user_ananya',
      name: 'Ananya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&auto=format&fit=crop&q=80',
      rating: 5.0,
      rating_count: 24,
      verification_status: 'verified',
      college_id: 'rgu',
      college_name: 'Royal Global University',
      hostel_block: 'Girls Hostel Block C'
    },
    college_id: 'rgu',
    category_id: 'gaming',
    category_name: 'Gaming & Hobby',
    title: 'Yamaha F310 41-inch Acoustic Guitar with Padded Gig Bag + Tuner + Capo',
    slug: 'yamaha-f310-acoustic-guitar-kit',
    description: 'The golden standard acoustic guitar with warm resonant spruce top. Low action set up, zero buzz, fresh D’Addario bronze strings. Included: heavy waterproof carry bag, clip-on digital tuner, metal capo, and picks.',
    price: 5200,
    original_price: 9800,
    condition: 'Like New',
    location: 'Auditorium Music Room / Main Gate',
    negotiable: true,
    status: 'active',
    views: 275,
    favorites_count: 24,
    images: [
      'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=900&auto=format&fit=crop&q=80'
    ],
    tags: ['guitar', 'music', 'yamaha', 'instrument', 'acoustic', 'hobby'],
    created_at: '2026-08-14T20:15:00Z',
    updated_at: '2026-08-14T20:15:00Z',
    brand: 'Yamaha',
    age_months: 11,
    urgency: 'flexible'
  },
  {
    id: 'listing_du_suit_09',
    seller_id: 'user_rohit',
    seller: {
      id: 'user_rohit',
      name: 'Rohit Verma',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=160&auto=format&fit=crop&q=80',
      rating: 4.8,
      rating_count: 15,
      verification_status: 'verified',
      college_id: 'du',
      college_name: 'Delhi University',
      hostel_block: 'North Campus Hostel'
    },
    college_id: 'du',
    category_id: 'fashion',
    category_name: 'Fashion & Apparel',
    title: 'Raymond Charcoal Grey 2-Piece Slim Fit Placement Suit (Size 38/32)',
    slug: 'raymond-charcoal-grey-placement-suit',
    description: 'Worn only twice during campus placement interviews and convocation. Premium poly-wool blend, sharp tailoring, dry-cleaned and kept in dust suit cover. Ideal for placement season!',
    price: 2400,
    original_price: 6500,
    condition: 'Like New',
    location: 'North Campus Patel Chest Crossing',
    negotiable: true,
    status: 'active',
    views: 198,
    favorites_count: 17,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?w=900&auto=format&fit=crop&q=80'
    ],
    tags: ['placement suit', 'formals', 'raymond', 'blazer', 'interview'],
    created_at: '2026-08-15T12:00:00Z',
    updated_at: '2026-08-15T12:00:00Z',
    brand: 'Raymond',
    age_months: 4,
    urgency: 'flexible'
  },
  {
    id: 'listing_casio_10',
    seller_id: 'user_kaustab',
    seller: {
      id: 'user_kaustab',
      name: 'Kaustab Borah',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&auto=format&fit=crop&q=80',
      rating: 4.9,
      rating_count: 18,
      verification_status: 'verified',
      college_id: 'rgu',
      college_name: 'Royal Global University',
      hostel_block: 'Hostel Block A'
    },
    college_id: 'rgu',
    category_id: 'electronics',
    category_name: 'Electronics & Tech',
    title: 'Casio fx-991EX ClassWiz Non-Programmable Scientific Calculator (552 Functions)',
    slug: 'casio-fx-991ex-classwiz-calculator',
    description: 'The standard approved calculator for all university exams and engineering derivations. High resolution LCD matrix, matrix/vector calculations, equation solver, solar + battery backup. Perfect condition with hard protective slide case.',
    price: 750,
    original_price: 1495,
    condition: 'Like New',
    location: 'Hostel Block A / Food Court',
    negotiable: false,
    status: 'active',
    views: 280,
    favorites_count: 22,
    images: [
      'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=900&auto=format&fit=crop&q=80'
    ],
    tags: ['calculator', 'casio', 'classwiz', 'engineering', 'scientific'],
    created_at: '2026-08-16T10:00:00Z',
    updated_at: '2026-08-16T10:00:00Z',
    brand: 'Casio',
    age_months: 6,
    urgency: 'immediate'
  }
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv_01',
    buyer_id: 'user_kaustab',
    seller_id: 'user_ananya',
    listing_id: 'listing_monitor_03',
    listing: {
      id: 'listing_monitor_03',
      title: 'LG 24-inch Full HD IPS Borderless Monitor',
      price: 6800,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=900&auto=format&fit=crop&q=80',
      status: 'active',
      location: 'Girls Hostel Block C / Main Gate'
    },
    buyer: {
      id: 'user_kaustab',
      name: 'Kaustab Borah',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&auto=format&fit=crop&q=80',
      college_name: 'Royal Global University',
      verification_status: 'verified'
    },
    seller: {
      id: 'user_ananya',
      name: 'Ananya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&auto=format&fit=crop&q=80',
      college_name: 'Royal Global University',
      verification_status: 'verified'
    },
    last_message: 'Yes! You can test it and pick it up tomorrow 5 PM near Food Court.',
    last_message_time: '2026-08-17T09:20:00Z',
    unread_count_buyer: 1,
    unread_count_seller: 0,
    status: 'active'
  },
  {
    id: 'conv_02',
    buyer_id: 'user_ananya',
    seller_id: 'user_kaustab',
    listing_id: 'listing_table_01',
    listing: {
      id: 'listing_table_01',
      title: 'Solid Engineered Wood Study Table with Bookshelf Rack',
      price: 1500,
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=900&auto=format&fit=crop&q=80',
      status: 'active',
      location: 'Hostel Block A, 2nd Floor'
    },
    buyer: {
      id: 'user_ananya',
      name: 'Ananya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&auto=format&fit=crop&q=80',
      college_name: 'Royal Global University',
      verification_status: 'verified'
    },
    seller: {
      id: 'user_kaustab',
      name: 'Kaustab Borah',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&auto=format&fit=crop&q=80',
      college_name: 'Royal Global University',
      verification_status: 'verified'
    },
    last_message: 'Hey, is this table still available? Can you do ₹1,300?',
    last_message_time: '2026-08-17T08:45:00Z',
    unread_count_buyer: 0,
    unread_count_seller: 1,
    status: 'active'
  }
];

export const INITIAL_MESSAGES: Record<string, { id: string; conversation_id: string; sender_id: string; text: string; created_at: string; is_offer?: boolean; offer_amount?: number }[]> = {
  'conv_01': [
    {
      id: 'msg_01_1',
      conversation_id: 'conv_01',
      sender_id: 'user_kaustab',
      text: 'Hey Ananya! Is the LG 24" monitor still available? Does it come with the HDMI cable?',
      created_at: '2026-08-17T09:00:00Z'
    },
    {
      id: 'msg_01_2',
      conversation_id: 'conv_01',
      sender_id: 'user_ananya',
      text: 'Hi Kaustab! Yes, it includes both the original power adapter and the braided HDMI cable. It works flawlessly.',
      created_at: '2026-08-17T09:08:00Z'
    },
    {
      id: 'msg_01_3',
      conversation_id: 'conv_01',
      sender_id: 'user_kaustab',
      text: 'Awesome! Can we meet on campus so I can inspect it?',
      created_at: '2026-08-17T09:12:00Z'
    },
    {
      id: 'msg_01_4',
      conversation_id: 'conv_01',
      sender_id: 'user_ananya',
      text: 'Yes! You can test it and pick it up tomorrow 5 PM near Food Court.',
      created_at: '2026-08-17T09:20:00Z'
    }
  ],
  'conv_02': [
    {
      id: 'msg_02_1',
      conversation_id: 'conv_02',
      sender_id: 'user_ananya',
      text: 'Hey Kaustab! Loving this study desk.',
      created_at: '2026-08-17T08:40:00Z'
    },
    {
      id: 'msg_02_2',
      conversation_id: 'conv_02',
      sender_id: 'user_ananya',
      text: 'Hey, is this table still available? Can you do ₹1,300?',
      created_at: '2026-08-17T08:45:00Z',
      is_offer: true,
      offer_amount: 1300
    }
  ]
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord_10842',
    order_number: 'CM-RGU-2026-8891',
    buyer_id: 'user_kaustab',
    seller_id: 'user_ananya',
    listing_id: 'listing_keyboard_06',
    listing_title: 'Redragon K552 RGB Mechanical Gaming Keyboard',
    listing_image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900&auto=format&fit=crop&q=80',
    amount: 1800,
    platform_fee: 0,
    total_amount: 1800,
    payment_method: 'upi',
    payment_status: 'paid',
    order_status: 'confirmed',
    pickup_location: 'Central Library Fountain / Food Court Area',
    pickup_code: '4928',
    transaction_id: 'pay_rzp_mock_9918237',
    created_at: '2026-08-16T15:20:00Z'
  }
];

export const INITIAL_REPORTS: Report[] = [
  {
    id: 'rep_01',
    reporter_id: 'user_kaustab',
    reporter_name: 'Kaustab Borah',
    listing_id: 'listing_casio_10',
    listing_title: 'Casio fx-991EX ClassWiz Calculator',
    reason: 'other',
    description: 'User inquiry checking price validity, verified as genuine.',
    status: 'reviewed',
    created_at: '2026-08-16T11:00:00Z',
    action_taken: 'Listing verified clean'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_01',
    user_id: 'user_kaustab',
    type: 'verification',
    title: 'Student ID Verified!',
    message: 'Welcome to CampusMart RGU! You can now create unlimited listings and chat with verified buyers.',
    link: '/profile',
    read: true,
    created_at: '2026-08-15T08:00:00Z'
  },
  {
    id: 'notif_02',
    user_id: 'user_kaustab',
    type: 'favorite',
    title: 'Someone saved your Study Table',
    message: 'Ananya Sharma and 13 other students saved "Solid Engineered Wood Study Table".',
    link: '/listing/solid-wood-study-table-bookshelf',
    read: false,
    created_at: '2026-08-17T07:15:00Z'
  },
  {
    id: 'notif_03',
    user_id: 'user_kaustab',
    type: 'message',
    title: 'New Offer received!',
    message: 'Ananya made an offer of ₹1,300 on your Study Table.',
    link: '/messages',
    read: false,
    created_at: '2026-08-17T08:45:00Z'
  }
];
