const serviceRoutes = {
  'buy a home': '/services/buy-a-home',
  'rent a home': '/services/rent-a-home',
  'sell a home': '/services/sell-a-home',
  'property management': '/services/property-management',
  'home valuation': '/services/home-valuation',
  consultation: '/contact',
};

export function getServicePath(title) {
  return serviceRoutes[title.trim().toLowerCase()] || '/contact';
}

export const servicePages = {
  'buy-a-home': {
    title: 'Buy a Home',
    description: 'Find a home that fits your needs, budget, and plans for the future. Our team will guide you from your first search through closing.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&h=900&fit=crop',
    action: 'Browse properties',
    actionPath: '/properties',
    offerings: [
      { title: 'Understand your needs', description: 'We help you define your preferred location, budget, home type, and must-have features.' },
      { title: 'Explore suitable homes', description: 'Review relevant listings and arrange property viewings with support from our team.' },
      { title: 'Move toward closing', description: 'Get guidance as you compare options, prepare an offer, and work through the purchase process.' },
    ],
    benefits: [
      { title: 'A search shaped around you', description: 'Focus on homes that match your priorities, preferred areas, and budget.' },
      { title: 'Informed comparisons', description: 'Review property details and ask questions before deciding which homes to view.' },
      { title: 'Guidance through the process', description: 'Know what to expect as you move from viewings to an offer and closing.' },
    ],
  },
  'rent-a-home': {
    title: 'Rent a Home',
    description: 'Explore rental homes and apartments with help at every step, from finding the right location to preparing for move-in.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&h=900&fit=crop',
    action: 'Browse properties',
    actionPath: '/properties',
    offerings: [
      { title: 'Set your rental priorities', description: 'Choose a budget, location, move-in date, and the features that matter most.' },
      { title: 'Compare available homes', description: 'Review suitable options and get help arranging viewings and comparing properties.' },
      { title: 'Prepare to move in', description: 'Get clear next steps for applications, required documents, and coordinating your move.' },
    ],
    benefits: [
      { title: 'Options that fit your plans', description: 'Narrow your search based on location, budget, timing, and home features.' },
      { title: 'Simpler property viewings', description: 'Compare homes and organize viewings with support from our team.' },
      { title: 'Clear move-in steps', description: 'Understand the application and preparation tasks before your move.' },
    ],
  },
  'sell-a-home': {
    title: 'Sell a Home',
    description: 'Prepare your property for the market, reach prospective buyers, and get guidance through offers and closing.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&h=900&fit=crop',
    action: 'Talk to our team',
    actionPath: '/contact',
    offerings: [
      { title: 'Plan your sale', description: 'Discuss your goals, timing, and the details buyers will want to know about your property.' },
      { title: 'Present your property', description: 'Get practical suggestions to prepare your home and showcase its strongest features.' },
      { title: 'Manage offers', description: 'Compare offers and receive guidance as you work through negotiations and closing.' },
    ],
    benefits: [
      { title: 'A plan built around your goals', description: 'Set a sale timeline and strategy that reflects your priorities.' },
      { title: 'A stronger first impression', description: 'Highlight the features that help prospective buyers understand your property.' },
      { title: 'Support with decisions', description: 'Get help reviewing offers and considering the next steps toward closing.' },
    ],
  },
  'property-management': {
    title: 'Property Management',
    description: 'Get support with the day-to-day responsibilities of owning a rental property and keeping it ready for tenants.',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&h=900&fit=crop',
    action: 'Discuss management options',
    actionPath: '/contact',
    offerings: [
      { title: 'Tenant coordination', description: 'Get help coordinating tenant communication, screening, and lease-related tasks.' },
      { title: 'Rent and records', description: 'Keep rent collection, property information, and routine records organized.' },
      { title: 'Maintenance support', description: 'Coordinate maintenance requests and regular property care with a clear process.' },
    ],
    benefits: [
      { title: 'A more organized routine', description: 'Keep recurring rental tasks and important property information in order.' },
      { title: 'Responsive tenant support', description: 'Use a consistent process to manage questions, requests, and follow-ups.' },
      { title: 'Care for your property', description: 'Plan maintenance and address property needs before they become bigger issues.' },
    ],
  },
  'home-valuation': {
    title: 'Home Valuation',
    description: 'Understand the factors that shape your property’s market value and make informed plans for selling or investing.',
    image: 'https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    action: 'Request a valuation',
    actionPath: '/contact',
    offerings: [
      { title: 'Review property details', description: 'Consider the property’s location, size, condition, layout, and distinctive features.' },
      { title: 'Compare local market data', description: 'Use relevant nearby listings and recent comparable sales to understand the market.' },
      { title: 'Discuss your next steps', description: 'Review the estimate with our team and decide what to do next for your property.' },
    ],
    benefits: [
      { title: 'Understand the value factors', description: 'See how location, size, condition, and features can affect an estimate.' },
      { title: 'Use local context', description: 'Compare your property with relevant homes and activity in the surrounding market.' },
      { title: 'Plan with more clarity', description: 'Use the valuation discussion to inform a sale, purchase, or investment decision.' },
    ],
  },
};
