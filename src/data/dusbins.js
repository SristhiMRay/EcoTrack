/**
 * Sample Dustbin Dataset
 * Each dustbin has latitude, longitude, and metadata
 * You can replace these coordinates with real bin locations on your campus
 */

export const DUSTBINS = [
  {
    id: 1,
    name: 'Library Hub',
    latitude: 40.7128,
    longitude: -74.0060,
    type: 'recyclable',
    capacity: 75,
  },
  {
    id: 2,
    name: 'Campus Main Gate',
    latitude: 40.7150,
    longitude: -74.0065,
    type: 'general',
    capacity: 90,
  },
  {
    id: 3,
    name: 'Cafeteria Area',
    latitude: 40.7140,
    longitude: -74.0055,
    type: 'organic',
    capacity: 60,
  },
  {
    id: 4,
    name: 'Gym & Sports Complex',
    latitude: 40.7120,
    longitude: -74.0045,
    type: 'general',
    capacity: 85,
  },
  {
    id: 5,
    name: 'Tech Building',
    latitude: 40.7130,
    longitude: -74.0070,
    type: 'recyclable',
    capacity: 70,
  },
  {
    id: 6,
    name: 'Parking Area',
    latitude: 40.7135,
    longitude: -74.0040,
    type: 'general',
    capacity: 100,
  },
  {
    id: 7,
    name: 'Garden & Park',
    latitude: 40.7115,
    longitude: -74.0060,
    type: 'organic',
    capacity: 50,
  },
  {
    id: 8,
    name: 'Student Hostel',
    latitude: 40.7145,
    longitude: -74.0075,
    type: 'general',
    capacity: 80,
  },
];

/**
 * You can also create a function to add more bins dynamically:
 */
export const getDustbinById = (id) => {
  return DUSTBINS.find(bin => bin.id === id);
};

export const getDustbinsByType = (type) => {
  return DUSTBINS.filter(bin => bin.type === type);
};
