export const CITIES_WITH_SERVICE = ['hyderabad', 'bangalore'] as const;

export const SERVICE_TYPES = {
  AMBULANCE: 'ambulance',
  PHARMACY: 'pharmacy',
  DOCTOR: 'doctor',
} as const;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  AUTH_FAILED: 'Authentication failed. Please try again.',
  INVALID_CITY: 'Service not available in your city.',
  NO_AMBULANCE: 'No ambulances available at the moment.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
} as const;

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  SIGNUP_SUCCESS: 'Account created successfully!',
  AMBULANCE_BOOKED: 'Ambulance booked successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
  GAME_STATS: 'gameStats',
} as const;
