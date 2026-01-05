import { mvpBackendClient } from '@/services/client';
import { API_ROUTES } from '@/constants/api';

export interface AmbulanceLocation {
  gps: {
    lat: number;
    lng: number;
  };
}

export interface Ambulance {
  id: string;
  _id?: string;
  status: string;
  location: AmbulanceLocation;
  city: string;
  maxLoad: number;
  preferredHospital: string;
}

export interface BookingRequest {
  name: string;
  phoneNumber: string;
  city: string;
  userLocation?: {
    latitude: number;
    longitude: number;
  };
}

export interface BookingResponse {
  success: boolean;
  ambulance?: Ambulance;
  distance?: number;
  message: string;
}

class AmbulanceService {
  async getAmbulancesByCity(city: string): Promise<Ambulance[]> {
    try {
      const response = await mvpBackendClient.post<any>(
        API_ROUTES.ambulance.getByCity,
        { city: city.toLowerCase() },
        { includeAuth: false }
      );
      return response.data || [];
    } catch (error) {
      console.error('Error fetching ambulances:', error);
      throw new Error(error instanceof Error ? error.message : 'Failed to fetch ambulances');
    }
  }

  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;

    return 2 * R * Math.asin(Math.sqrt(a));
  }

  findNearestAmbulance(
    ambulances: Ambulance[],
    userLat: number,
    userLng: number
  ): { ambulance: Ambulance; distance: number } | null {
    let nearestAmbulance = null;
    let minDistance = Infinity;

    for (const amb of ambulances) {
      const { lat, lng } = amb.location.gps;
      const distance = this.calculateDistance(userLat, userLng, lat, lng);

      if (distance < minDistance) {
        minDistance = distance;
        nearestAmbulance = amb;
      }
    }

    return nearestAmbulance ? { ambulance: nearestAmbulance, distance: minDistance } : null;
  }

  async bookAmbulance(request: BookingRequest): Promise<BookingResponse> {
    try {
      const city = request.city.toLowerCase();

      if (city !== 'hyderabad' && city !== 'bangalore') {
        return {
          success: false,
          message: `Cannot book ambulance in ${request.city}. AmboRapid services are currently operating in Hyderabad and Bangalore only.`,
        };
      }

      const ambulances = await this.getAmbulancesByCity(city);

      if (ambulances.length === 0) {
        return {
          success: false,
          message: 'No ambulances available in your city at the moment.',
        };
      }

      const userLat = request.userLocation?.latitude || 17.4959;
      const userLng = request.userLocation?.longitude || 78.3926;

      const nearest = this.findNearestAmbulance(ambulances, userLat, userLng);

      if (!nearest) {
        return {
          success: false,
          message: 'Unable to find nearest ambulance.',
        };
      }

      return {
        success: true,
        ambulance: nearest.ambulance,
        distance: nearest.distance,
        message: `Ambulance booked successfully! The driver will contact you at ${request.phoneNumber}.`,
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to book ambulance',
      };
    }
  }
}

export const ambulanceService = new AmbulanceService();
