export interface Property {
  id: string;
  title: string;
  location: string;
  city: string;
  price: number;
  priceLabel: string;
  type: "buy" | "rent" | "sell";
  category: "residential" | "commercial" | "luxury" | "plots";
  bhk: string;
  sqft: number;
  bedrooms: number;
  bathrooms: number;
  image: string;
  images: string[];
  amenities: string[];
  description: string;
  builder: string;
  possession: string;
  featured: boolean;
  isNew: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface Project {
  id: string;
  name: string;
  location: string;
  status: "ongoing" | "upcoming" | "completed";
  image: string;
  units: string;
  startingPrice: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: "open-house" | "webinar" | "exhibition" | "seminar";
  image: string;
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Grand Villa Residences",
    location: "Palm Hills, Beverly Estate",
    city: "Mumbai",
    price: 45000000,
    priceLabel: "₹4.5 Cr",
    type: "buy",
    category: "luxury",
    bhk: "4 BHK",
    sqft: 3200,
    bedrooms: 4,
    bathrooms: 4,
    image: "",
    images: [],
    amenities: ["Swimming Pool", "Gym", "Garden", "Parking", "Security", "Club House"],
    description: "An exquisite villa featuring contemporary architecture with premium finishes throughout. Expansive living spaces open to landscaped gardens and a private pool.",
    builder: "Prestige Constructions",
    possession: "Ready to Move",
    featured: true,
    isNew: true,
  },
  {
    id: "2",
    title: "Azure Sky Apartments",
    location: "Bandra West, Sea View Road",
    city: "Mumbai",
    price: 18500000,
    priceLabel: "₹1.85 Cr",
    type: "buy",
    category: "residential",
    bhk: "3 BHK",
    sqft: 1850,
    bedrooms: 3,
    bathrooms: 3,
    image: "",
    images: [],
    amenities: ["Gym", "Rooftop Lounge", "Parking", "Security", "Concierge"],
    description: "Luxury high-rise living with panoramic sea views. Modern interiors with Italian marble flooring and modular kitchen.",
    builder: "Lodha Group",
    possession: "Dec 2025",
    featured: true,
    isNew: false,
  },
  {
    id: "3",
    title: "The Penthouse Collection",
    location: "Worli, Skyline Tower",
    city: "Mumbai",
    price: 85000000,
    priceLabel: "₹8.5 Cr",
    type: "buy",
    category: "luxury",
    bhk: "5 BHK",
    sqft: 5200,
    bedrooms: 5,
    bathrooms: 6,
    image: "",
    images: [],
    amenities: ["Private Terrace", "Home Theater", "Wine Cellar", "Infinity Pool", "Helipad Access"],
    description: "Ultra-luxury penthouse with 360-degree city views. Features include a private elevator, smart home automation, and designer interiors.",
    builder: "Oberoi Realty",
    possession: "Ready to Move",
    featured: true,
    isNew: true,
  },
  {
    id: "4",
    title: "Green Valley Townhouses",
    location: "Whitefield, Garden District",
    city: "Bangalore",
    price: 12000000,
    priceLabel: "₹1.2 Cr",
    type: "buy",
    category: "residential",
    bhk: "3 BHK",
    sqft: 2100,
    bedrooms: 3,
    bathrooms: 3,
    image: "",
    images: [],
    amenities: ["Garden", "Parking", "Children's Play Area", "Jogging Track", "Clubhouse"],
    description: "Elegant townhouses nestled in a green, gated community. Perfect for families seeking space, privacy, and a connection with nature.",
    builder: "Brigade Group",
    possession: "Mar 2026",
    featured: false,
    isNew: false,
  },
  {
    id: "5",
    title: "Oceanfront Retreat",
    location: "ECR Road, Beachside",
    city: "Chennai",
    price: 32000000,
    priceLabel: "₹3.2 Cr",
    type: "buy",
    category: "luxury",
    bhk: "4 BHK",
    sqft: 3800,
    bedrooms: 4,
    bathrooms: 5,
    image: "",
    images: [],
    amenities: ["Private Beach Access", "Infinity Pool", "Spa", "Home Automation", "Landscaped Gardens"],
    description: "Wake up to the sound of waves in this stunning beachfront property. Designed for those who seek the ultimate coastal luxury lifestyle.",
    builder: "DLF Ltd",
    possession: "Ready to Move",
    featured: true,
    isNew: true,
  },
  {
    id: "6",
    title: "Metro Business Hub",
    location: "BKC, Financial District",
    city: "Mumbai",
    price: 95000000,
    priceLabel: "₹9.5 Cr",
    type: "buy",
    category: "commercial",
    bhk: "Office Space",
    sqft: 8500,
    bedrooms: 0,
    bathrooms: 4,
    image: "",
    images: [],
    amenities: ["Conference Rooms", "Parking", "24/7 Security", "Cafeteria", "High-Speed Elevators"],
    description: "Premium Grade-A office space in Mumbai's premier business district. State-of-the-art infrastructure with LEED Gold certification.",
    builder: "Godrej Properties",
    possession: "Ready to Move",
    featured: false,
    isNew: false,
  },
  {
    id: "7",
    title: "Sunrise Studio Apartment",
    location: "Koramangala, 5th Block",
    city: "Bangalore",
    price: 35000,
    priceLabel: "₹35K/mo",
    type: "rent",
    category: "residential",
    bhk: "1 BHK",
    sqft: 650,
    bedrooms: 1,
    bathrooms: 1,
    image: "",
    images: [],
    amenities: ["Furnished", "WiFi", "Parking", "Security", "Power Backup"],
    description: "Fully furnished studio apartment in the heart of Koramangala. Walking distance to cafes, restaurants, and tech parks.",
    builder: "Independent",
    possession: "Immediate",
    featured: false,
    isNew: true,
  },
  {
    id: "8",
    title: "Lakeside Premium Flat",
    location: "Powai, Hiranandani Gardens",
    city: "Mumbai",
    price: 85000,
    priceLabel: "₹85K/mo",
    type: "rent",
    category: "luxury",
    bhk: "3 BHK",
    sqft: 1800,
    bedrooms: 3,
    bathrooms: 3,
    image: "",
    images: [],
    amenities: ["Lake View", "Swimming Pool", "Gym", "Clubhouse", "Parking", "Garden"],
    description: "Spacious luxury flat with stunning lake views in Hiranandani Gardens. Semi-furnished with premium fittings and 24/7 concierge.",
    builder: "Hiranandani Group",
    possession: "Immediate",
    featured: true,
    isNew: false,
  },
  {
    id: "9",
    title: "Commercial Office Space",
    location: "Cyber City, DLF Phase 2",
    city: "Gurugram",
    price: 150000,
    priceLabel: "₹1.5L/mo",
    type: "rent",
    category: "commercial",
    bhk: "Office Space",
    sqft: 3500,
    bedrooms: 0,
    bathrooms: 2,
    image: "",
    images: [],
    amenities: ["Furnished", "Conference Room", "Cafeteria", "Parking", "24/7 Access"],
    description: "Plug-and-play office space in Cyber City with modern amenities. Ideal for startups and mid-size teams looking for a premium work environment.",
    builder: "DLF Ltd",
    possession: "Immediate",
    featured: false,
    isNew: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rajesh Malhotra",
    role: "Business Owner",
    content: "Exceptional service from start to finish. They helped us find our dream home in record time. The team's attention to detail and market knowledge is unmatched.",
    rating: 5,
    avatar: "RM",
  },
  {
    id: "2",
    name: "Priya Sharma",
    role: "IT Professional",
    content: "The most professional real estate experience I've ever had. They understood our needs perfectly and found us a property that exceeded our expectations.",
    rating: 5,
    avatar: "PS",
  },
  {
    id: "3",
    name: "Anil Kapoor",
    role: "Investor",
    content: "I've been investing through them for 5 years. Their market insights and portfolio recommendations have consistently delivered excellent returns.",
    rating: 5,
    avatar: "AK",
  },
];

export const projects: Project[] = [
  {
    id: "1",
    name: "The Emerald Gardens",
    location: "Pune, Maharashtra",
    status: "ongoing",
    image: "",
    units: "200+ Units",
    startingPrice: "₹85 Lakhs",
  },
  {
    id: "2",
    name: "Skyline Towers",
    location: "Gurugram, Haryana",
    status: "upcoming",
    image: "",
    units: "350+ Units",
    startingPrice: "₹1.2 Cr",
  },
  {
    id: "3",
    name: "Royal Palms",
    location: "Hyderabad, Telangana",
    status: "completed",
    image: "",
    units: "150+ Units",
    startingPrice: "₹65 Lakhs",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Top 10 Emerging Real Estate Markets in India for 2026",
    excerpt: "Discover the fastest-growing property markets across India and what makes them attractive for investors and homebuyers alike.",
    category: "Market Insights",
    author: "Arjun Mehta",
    date: "Feb 10, 2026",
    readTime: "5 min read",
    image: "",
  },
  {
    id: "2",
    title: "A Complete Guide to Home Loans in 2026",
    excerpt: "Everything you need to know about securing the best home loan rates, eligibility criteria, and documentation requirements.",
    category: "Guides",
    author: "Priya Kapoor",
    date: "Feb 5, 2026",
    readTime: "8 min read",
    image: "",
  },
  {
    id: "3",
    title: "Smart Home Features That Increase Property Value",
    excerpt: "Learn which smart home upgrades offer the best return on investment and appeal to modern buyers.",
    category: "Tips",
    author: "Rahul Singh",
    date: "Jan 28, 2026",
    readTime: "4 min read",
    image: "",
  },
  {
    id: "4",
    title: "Understanding RERA: A Buyer's Protection Guide",
    excerpt: "How the Real Estate Regulatory Authority protects your interests and what to check before buying property.",
    category: "Legal",
    author: "Neha Sharma",
    date: "Jan 20, 2026",
    readTime: "6 min read",
    image: "",
  },
  {
    id: "5",
    title: "Rental Yield vs Capital Appreciation: Investment Strategy",
    excerpt: "Comparing two key real estate investment strategies to help you decide what works best for your portfolio.",
    category: "Market Insights",
    author: "Arjun Mehta",
    date: "Jan 15, 2026",
    readTime: "7 min read",
    image: "",
  },
];

export const events: Event[] = [
  {
    id: "1",
    title: "Luxury Property Expo 2026",
    description: "Explore premium properties from top builders across India. Exclusive launch prices and on-spot booking benefits.",
    date: "Mar 15, 2026",
    time: "10:00 AM - 6:00 PM",
    location: "Jio Convention Centre, Mumbai",
    type: "exhibition",
    image: "",
  },
  {
    id: "2",
    title: "First-Time Home Buyer Webinar",
    description: "Free online session covering everything from budgeting to documentation for first-time buyers.",
    date: "Mar 22, 2026",
    time: "3:00 PM - 4:30 PM",
    location: "Online (Zoom)",
    type: "webinar",
    image: "",
  },
  {
    id: "3",
    title: "Open House: Grand Villa Residences",
    description: "Visit our flagship luxury villa project. Experience the lifestyle with guided tours and refreshments.",
    date: "Mar 29, 2026",
    time: "11:00 AM - 5:00 PM",
    location: "Palm Hills, Beverly Estate, Mumbai",
    type: "open-house",
    image: "",
  },
  {
    id: "4",
    title: "Real Estate Investment Seminar",
    description: "Expert panel discussion on market trends, NRI investment opportunities, and tax benefits in real estate.",
    date: "Apr 5, 2026",
    time: "2:00 PM - 5:00 PM",
    location: "The Oberoi, Gurugram",
    type: "seminar",
    image: "",
  },
];
