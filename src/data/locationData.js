/**
 * Campus Location Dustbin Data
 * Structured format with areas, descriptions, steps, and categories
 */

export const LOCATION_DATA = [
  {
    id: 1,
    areaName: '4th Seminar Hall',
    description: 'Opposite area',
    steps: 10,
    meters: 7.5,
    category: 'seminar-hall',
    floor: 4,
    icon: '🏛️',
    nearestBin: 'Seminar Hall Bin',
    direction: 'Turn right at corridor end',
    tag: 'Nearest',
  },
  {
    id: 2,
    areaName: '4th Staff Room',
    description: 'Opposite corridor',
    steps: 5,
    meters: 3.75,
    category: 'office',
    floor: 4,
    icon: '👔',
    nearestBin: 'Staff Room Bin',
    direction: 'Second door on left',
    tag: 'Closest',
  },
  {
    id: 3,
    areaName: '3rd Floor Lift Area',
    description: 'Beside lift',
    steps: 7,
    meters: 5.25,
    category: 'lift',
    floor: 3,
    icon: '🛗',
    nearestBin: 'Lift Lobby Bin',
    direction: 'Adjacent to lift',
    tag: 'Very Close',
  },
  {
    id: 4,
    areaName: '3rd Floor Classroom',
    description: '11 steps and 5 steps opposite 320',
    steps: 11,
    meters: 8.25,
    category: 'classroom',
    floor: 3,
    icon: '📚',
    nearestBin: 'Classroom Corridor Bin',
    direction: 'Outside room 320',
    tag: null,
  },
  {
    id: 5,
    areaName: '2nd Floor Landing',
    description: 'Beside lift, 5 steps and 3 steps',
    steps: 8,
    meters: 6,
    category: 'stairs',
    floor: 2,
    icon: '⬇️',
    nearestBin: '2nd Floor Bin',
    direction: 'Near staircase',
    tag: null,
  },
  {
    id: 6,
    areaName: '1st Floor Entrance',
    description: 'Beside entrance, 8 steps and 5 steps',
    steps: 13,
    meters: 9.75,
    category: 'entrance',
    floor: 1,
    icon: '🚪',
    nearestBin: 'Lobby Bin',
    direction: 'Near main entrance',
    tag: null,
  },
  {
    id: 7,
    areaName: '1st Floor Opposite Class',
    description: 'Opposite 119 class room, 5 steps and 12 steps',
    steps: 17,
    meters: 12.75,
    category: 'classroom',
    floor: 1,
    icon: '📖',
    nearestBin: 'Main Corridor Bin',
    direction: 'Opposite room 119',
    tag: null,
  },
  {
    id: 8,
    areaName: 'Main Gate to Canteen',
    description: 'From main gate to canteen dustbin',
    steps: 80,
    meters: 60,
    category: 'outdoor',
    floor: 0,
    icon: '🍽️',
    nearestBin: 'Canteen Area Bin',
    direction: 'Straight path',
    tag: null,
  },
  {
    id: 9,
    areaName: 'Stairs to Canteen',
    description: 'Down stairs to canteen',
    steps: 11,
    meters: 8.25,
    category: 'stairs',
    floor: 'G',
    icon: '⬆️',
    nearestBin: 'Staircase Bin',
    direction: 'Ground floor stairs',
    tag: null,
  },
  {
    id: 10,
    areaName: 'Stairs to 2nd Dustbin',
    description: 'Secondary dustbin location',
    steps: 35,
    meters: 26.25,
    category: 'stairs',
    floor: 'G',
    icon: '🔄',
    nearestBin: 'Secondary Bin',
    direction: 'Alternative route',
    tag: null,
  },
];

/**
 * Helper function to get locations by floor
 */
export const getLocationsByFloor = (floor) => {
  return LOCATION_DATA.filter(loc => loc.floor === floor);
};

/**
 * Helper function to get locations by category
 */
export const getLocationsByCategory = (category) => {
  return LOCATION_DATA.filter(loc => loc.category === category);
};

/**
 * Helper function to get closest locations
 */
export const getClosestLocations = (limit = 5) => {
  return [...LOCATION_DATA].sort((a, b) => a.steps - b.steps).slice(0, limit);
};

/**
 * Available categories for filtering
 */
export const CATEGORIES = [
  { id: 'seminar-hall', name: 'Seminar Halls', icon: '🏛️' },
  { id: 'office', name: 'Office', icon: '👔' },
  { id: 'classroom', name: 'Classrooms', icon: '📚' },
  { id: 'lift', name: 'Lifts', icon: '🛗' },
  { id: 'stairs', name: 'Stairs', icon: '⬇️' },
  { id: 'entrance', name: 'Entrance', icon: '🚪' },
  { id: 'outdoor', name: 'Outdoor', icon: '🌳' },
];

/**
 * Get all unique floors
 */
export const FLOORS = [4, 3, 2, 1, 0, 'G'];
