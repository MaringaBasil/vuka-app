// All app constants
export const MOCK_TASKS = [
  {
    id: 1,
    title: 'Serve Lunch at Community Kitchen',
    description: 'Help serve meals to those in need at the local community kitchen.',
    category: 'Food',
    location: 'Diepsloot',
    distance: '2.3km',
    coordinates: { lat: -25.932447, lng: 27.989645 },
    impact: 'high',
    label: 'High Impact',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    icon: '🍲',
    tags: ['Cooking', 'Serving', 'Food'],
    duration: '3h',
    time: '2:00 PM',
    date: 'Today, 2pm',
    participants: { joined: 12, total: 20 },
    emoji: '🍲',
    featured: true,
    isNew: true,
    isUrgent: true,
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 6), // 6 hours from now
    skillLevel: 'Beginner',
    organizer: {
      name: 'Hope Foundation',
      avatar: 'https://i.pravatar.cc/150?img=1',
      verified: true,
      rating: 4.8,
      eventsHosted: 42
    },
    impactMetrics: {
      livesHelped: 250,
      points: 150,
      carbonSaved: 45
    },
    friendsAttending: [
      { name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/150?img=10' },
      { name: 'Michael Chen', avatar: 'https://i.pravatar.cc/150?img=11' },
      { name: 'Amara Okonkwo', avatar: 'https://i.pravatar.cc/150?img=12' }
    ]
  },
  {
    id: 2,
    title: 'Teach Kids Coding Basics',
    description: 'Introduce children to programming fundamentals and help them build their first simple programs.',
    category: 'Education',
    location: 'Alexandra',
    distance: '4.1km',
    coordinates: { lat: -26.102220, lng: 28.093890 },
    impact: 'medium',
    label: 'Medium Impact',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    icon: '💻',
    tags: ['Teaching', 'Technology', 'Youth'],
    duration: '2h',
    time: '10:00 AM',
    date: 'Tomorrow, 10am',
    participants: { joined: 8, total: 15 },
    emoji: '💻',
    featured: false,
    isNew: false,
    skillLevel: 'Intermediate',
    organizer: {
      name: 'Tech4Kids',
      avatar: 'https://i.pravatar.cc/150?img=2',
      verified: true,
      rating: 4.7,
      eventsHosted: 28
    },
    impactMetrics: {
      livesHelped: 50,
      points: 100
    },
    friendsAttending: [
      { name: 'John Doe', avatar: 'https://i.pravatar.cc/150?img=13' },
      { name: 'Jane Smith', avatar: 'https://i.pravatar.cc/150?img=14' }
    ]
  },
  {
    id: 3,
    title: 'Park Cleanup & Tree Planting',
    description: 'Join us for a morning of environmental conservation. Help clean up the local park and plant native trees.',
    category: 'Environment',
    location: 'Soweto Park',
    distance: '3.5km',
    coordinates: { lat: -26.247190, lng: 27.858360 },
    impact: 'high',
    label: 'High Impact',
    color: 'text-green-600',
    bg: 'bg-green-50',
    icon: '🌳',
    tags: ['Outdoor', 'Conservation', 'Environment'],
    duration: '4h',
    time: '8:00 AM',
    date: 'Saturday, 8am',
    participants: { joined: 25, total: 30 },
    emoji: '🌳',
    featured: true,
    isNew: true,
    skillLevel: 'Beginner',
    organizer: {
      name: 'Green Earth Initiative',
      avatar: 'https://i.pravatar.cc/150?img=3',
      verified: true,
      rating: 4.9,
      eventsHosted: 35
    },
    impactMetrics: {
      livesHelped: 500,
      points: 200,
      carbonSaved: 120
    },
    friendsAttending: [
      { name: 'Emma Wilson', avatar: 'https://i.pravatar.cc/150?img=15' },
      { name: 'David Brown', avatar: 'https://i.pravatar.cc/150?img=16' },
      { name: 'Lisa Anderson', avatar: 'https://i.pravatar.cc/150?img=17' },
      { name: 'Tom Harris', avatar: 'https://i.pravatar.cc/150?img=18' },
      { name: 'Amy Taylor', avatar: 'https://i.pravatar.cc/150?img=19' }
    ]
  },
  {
    id: 4,
    title: 'Elder Care & Companionship',
    description: 'Spend quality time with elderly residents, play games, and share stories at the community center.',
    category: 'Healthcare',
    location: 'Sandton Care Home',
    distance: '5.2km',
    coordinates: { lat: -26.107820, lng: 28.056280 },
    impact: 'medium',
    label: 'Medium Impact',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    icon: '👴',
    tags: ['Companionship', 'Care', 'Healthcare'],
    duration: '3h',
    time: '2:00 PM',
    date: 'Friday, 2pm',
    participants: { joined: 6, total: 10 },
    emoji: '👴',
    featured: false,
    isNew: false,
    skillLevel: 'Beginner',
    organizer: {
      name: 'Care Community',
      avatar: 'https://i.pravatar.cc/150?img=4',
      verified: true,
      rating: 4.6,
      eventsHosted: 18
    },
    impactMetrics: {
      livesHelped: 30,
      points: 80
    },
    friendsAttending: [
      { name: 'Robert Lee', avatar: 'https://i.pravatar.cc/150?img=20' }
    ]
  },
  {
    id: 5,
    title: 'Youth Soccer Coaching',
    description: 'Coach young kids in basic soccer skills and help organize a friendly tournament.',
    category: 'Sports',
    location: 'Diepsloot Stadium',
    distance: '2.8km',
    coordinates: { lat: -25.927650, lng: 27.995200 },
    impact: 'medium',
    label: 'Medium Impact',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    icon: '⚽',
    tags: ['Sports', 'Youth', 'Coaching'],
    duration: '3h',
    time: '3:00 PM',
    date: 'Sunday, 3pm',
    participants: { joined: 10, total: 12 },
    emoji: '⚽',
    featured: false,
    isNew: false,
    skillLevel: 'Intermediate',
    organizer: {
      name: 'Sports4All',
      avatar: 'https://i.pravatar.cc/150?img=5',
      verified: false,
      rating: 4.5,
      eventsHosted: 12
    },
    impactMetrics: {
      livesHelped: 40,
      points: 90
    }
  },
  {
    id: 6,
    title: 'Food Bank Sorting',
    description: 'Help organize and pack food donations for distribution to families in need.',
    category: 'Food',
    location: 'Central Food Bank',
    distance: '6.0km',
    coordinates: { lat: -26.195246, lng: 28.034088 },
    impact: 'high',
    label: 'High Impact',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    icon: '📦',
    tags: ['Sorting', 'Logistics', 'Food'],
    duration: '2h',
    time: '9:00 AM',
    date: 'Wednesday, 9am',
    participants: { joined: 15, total: 20 },
    emoji: '📦',
    featured: false,
    isNew: false,
    skillLevel: 'Beginner',
    organizer: {
      name: 'Food Relief Network',
      avatar: 'https://i.pravatar.cc/150?img=6',
      verified: true,
      rating: 4.8,
      eventsHosted: 52
    },
    impactMetrics: {
      livesHelped: 300,
      points: 120,
      carbonSaved: 30
    },
    friendsAttending: [
      { name: 'Chris Martin', avatar: 'https://i.pravatar.cc/150?img=21' },
      { name: 'Nina Patel', avatar: 'https://i.pravatar.cc/150?img=22' },
      { name: 'Kevin White', avatar: 'https://i.pravatar.cc/150?img=23' }
    ]
  },
];

export const MOCK_NEWS = [
  {
    id: 1,
    author: 'Sarah Johnson',
    avatar: '👩',
    action: 'completed',
    task: 'Led an amazing beach cleanup drive! Together we collected over 200kg of plastic waste and helped protect marine life. Every small action counts! 🌊💙',
    org: 'Ocean Warriors',
    location: 'Durban Beach',
    time: '2 hours ago',
    image: '🌊',
    likes: 42,
    comments: 8,
    views: 324,
    verified: true,
    trending: true,
    impactLevel: 'high',
    milestone: '10th Event',
    participants: 45
  },
  {
    id: 2,
    author: 'Michael Chen',
    avatar: '👨',
    action: 'joined',
    task: 'Excited to join the food distribution program! Will be helping serve meals to 500+ families in need. Looking forward to making a difference! 🍱',
    org: 'Hope Foundation',
    location: 'Soweto',
    time: '5 hours ago',
    image: '🍱',
    likes: 28,
    comments: 5,
    views: 156,
    verified: true,
    trending: false,
    impactLevel: 'medium',
    participants: 23
  },
  {
    id: 3,
    author: 'Amara Okonkwo',
    avatar: '👩🏾',
    action: 'organized',
    task: 'Successfully organized a reading workshop for 50+ kids! Seeing their faces light up when they read their first words is priceless. Education changes lives! 📚✨',
    org: 'Literacy Now',
    location: 'Alexandra Library',
    time: '1 day ago',
    image: '📚',
    likes: 65,
    comments: 12,
    views: 482,
    verified: true,
    trending: true,
    impactLevel: 'high',
    milestone: '50 Kids Taught',
    participants: 12
  },
  {
    id: 4,
    author: 'David Martinez',
    avatar: '👨🏽',
    action: 'completed',
    task: 'Just finished a tree planting session in Soweto Park! 🌳 We planted 100 trees today that will help reduce carbon emissions and beautify our community. Nature is healing!',
    org: 'Green Earth Initiative',
    location: 'Soweto Park',
    time: '3 hours ago',
    image: '🌳',
    likes: 53,
    comments: 15,
    views: 398,
    verified: true,
    trending: true,
    impactLevel: 'high',
    milestone: '1000th Tree',
    participants: 67
  },
  {
    id: 5,
    author: 'Emma Williams',
    avatar: '👩🏼',
    action: 'joined',
    task: 'Joining the elder care program this weekend! Can\'t wait to spend time with our community seniors, play games, and hear their wonderful stories. 👵👴💝',
    org: 'Care Community',
    location: 'Sandton Care Home',
    time: '6 hours ago',
    image: '💝',
    likes: 31,
    comments: 7,
    views: 189,
    verified: false,
    trending: false,
    impactLevel: 'medium',
    participants: 8
  },
  {
    id: 6,
    author: 'James Nkosi',
    avatar: '👨🏿',
    action: 'organized',
    task: 'Proud to have organized a youth soccer tournament! ⚽ 120 kids participated and learned teamwork, discipline, and sportsmanship. Sports unite communities!',
    org: 'Sports4All',
    location: 'Diepsloot Stadium',
    time: '2 days ago',
    image: '⚽',
    likes: 78,
    comments: 19,
    views: 521,
    verified: true,
    trending: false,
    impactLevel: 'medium',
    milestone: 'First Tournament',
    participants: 15
  }
];

export const MOCK_ORGS = [
  {
    id: 1,
    name: 'Hope Foundation',
    mission: 'Fighting hunger in local communities through food distribution and education.',
    description: 'We provide meals to over 1,000 families weekly across Johannesburg.',
    category: 'Food Security',
    logo: '🍲',
    icon: '🍲',
    goal: 900000,
    raised: 585000,
    supporters: 245,
    members: 245,
    verified: true,
    sponsor: false,
    impact: 'Fed 50,000+ people this year',
    location: 'Johannesburg',
    rating: 4.8,
    contact: {
      email: 'info@hopefoundation.org',
      phone: '+27 11 123 4567',
      website: 'www.hopefoundation.org'
    },
    stats: {
      volunteers: 245,
      events: 42,
      hoursContributed: 2450
    }
  },
  {
    id: 2,
    name: 'Green Earth Initiative',
    mission: 'Protecting our environment through community-driven conservation projects.',
    description: 'Join us in planting trees, cleaning rivers, and promoting sustainable living.',
    category: 'Environment',
    logo: '🌱',
    icon: '🌱',
    goal: 540000,
    raised: 324000,
    supporters: 156,
    members: 156,
    verified: true,
    sponsor: true,
    impact: 'Planted 10,000 trees',
    location: 'Cape Town',
    rating: 4.9,
    contact: {
      email: 'info@greenearth.org',
      phone: '+27 21 987 6543',
      website: 'www.greenearth.org'
    },
    stats: {
      volunteers: 156,
      events: 35,
      hoursContributed: 1850
    }
  },
  {
    id: 3,
    name: 'Literacy for All',
    mission: 'Empowering children through education and literacy programs.',
    description: 'We provide free tutoring, books, and learning resources to underprivileged children.',
    category: 'Education',
    logo: '📖',
    icon: '📖',
    goal: 450000,
    raised: 396000,
    supporters: 189,
    members: 189,
    verified: true,
    sponsor: false,
    impact: 'Taught 500+ children to read',
    location: 'Pretoria',
    rating: 4.7,
    contact: {
      email: 'learn@literacyforall.org',
      phone: '+27 12 345 6789',
      website: 'www.literacyforall.org'
    },
    stats: {
      volunteers: 189,
      events: 28,
      hoursContributed: 1680
    }
  },
];

export const INITIAL_PROFILE = {
  name: 'Volunteer Hero',
  email: 'volunteer@vuka.com',
  bio: 'Passionate about making a difference in my community. Love helping others and spreading positivity! 🌟',
  level: 5,
  streak: 12,
  points: 450,
  hours: 23,
  avatar: null,
  joinDate: '2024-06-15',
  achievements: [],
};

export const CATEGORIES = [
  { id: 'all', label: 'All Tasks', color: 'teal' },
  { id: 'food', label: 'Food', color: 'teal' },
  { id: 'education', label: 'Education', color: 'gray' },
  { id: 'environment', label: 'Environment', color: 'gray' },
  { id: 'healthcare', label: 'Healthcare', color: 'gray' },
  { id: 'sports', label: 'Sports', color: 'gray' },
];

export const IMPACT_EMOJIS = {
  high: '🔥',
  medium: '⚡',
  low: '✨',
};

export const CATEGORY_EMOJIS = {
  Food: '🍽️',
  Education: '📚',
  Environment: '🌱',
  Healthcare: '🏥',
  Sports: '⚽',
  Other: '🤝',
};

export const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'today', label: 'Today' },
  { id: 'this-week', label: 'This Week' },
  { id: 'nearby', label: 'Nearby' },
  { id: 'featured', label: 'Featured' },
];

export const STYLE_CONSTANTS = {
  cardShadow: 'shadow-lg hover:shadow-xl',
  gradientPrimary: 'bg-gradient-to-r from-emerald-500 to-teal-500',
  gradientSecondary: 'bg-gradient-to-br from-purple-500 to-pink-500',
  transitionAll: 'transition-all duration-300',
};

