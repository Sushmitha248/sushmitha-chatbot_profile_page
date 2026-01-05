import { backendClient } from '@/services/client';
import { API_ROUTES } from '@/constants/api';

export interface Team {
  _id: string;
  name: string;
  avatar?: string;
  members?: number;
}

export interface Company {
  _id: string;
  name: string;
  industry: string;
  location: string;
  rating?: number;
}

export interface Certificate {
  _id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

export interface TeamMember {
  _id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

class MCPService {
  async getTeams(): Promise<Team[]> {
    try {
      const response = await backendClient.get<any>(API_ROUTES.teams.list);
      return response.data || response || [];
    } catch (error) {
      console.error('Error fetching teams:', error);
      return [];
    }
  }

  async getTeamById(teamId: string): Promise<Team | null> {
    try {
      const endpoint = API_ROUTES.teams.detail.replace(':id', teamId);
      const response = await backendClient.get<any>(endpoint);
      return response.data || response || null;
    } catch (error) {
      console.error('Error fetching team:', error);
      return null;
    }
  }

  async createTeam(data: { name: string; description?: string }): Promise<Team> {
    try {
      const response = await backendClient.post<any>(API_ROUTES.teams.create, data);
      return response.data || response;
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Failed to create team');
    }
  }

  async updateTeam(teamId: string, data: Partial<Team>): Promise<Team> {
    try {
      const endpoint = API_ROUTES.teams.update.replace(':id', teamId);
      const response = await backendClient.put<any>(endpoint, data);
      return response.data || response;
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Failed to update team');
    }
  }

  async deleteTeam(teamId: string): Promise<void> {
    try {
      const endpoint = API_ROUTES.teams.delete.replace(':id', teamId);
      await backendClient.delete(endpoint);
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Failed to delete team');
    }
  }

  async getTeamMembers(teamId: string): Promise<TeamMember[]> {
    try {
      const response = await backendClient.get<any>(`/teams/${teamId}/members`);
      return response.data || response || [];
    } catch (error) {
      console.error('Error fetching team members:', error);
      return [];
    }
  }

  async addTeamMember(teamId: string, email: string, role: string): Promise<TeamMember> {
    try {
      const response = await backendClient.post<any>(`/teams/${teamId}/members`, {
        email,
        role,
      });
      return response.data || response;
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Failed to add team member');
    }
  }

  async getCompanies(): Promise<Company[]> {
    try {
      const response = await backendClient.get<any>(API_ROUTES.companies.list);
      return response.data || response || [];
    } catch (error) {
      console.error('Error fetching companies:', error);
      return [];
    }
  }

  async getCompanyById(companyId: string): Promise<Company | null> {
    try {
      const endpoint = API_ROUTES.companies.detail.replace(':id', companyId);
      const response = await backendClient.get<any>(endpoint);
      return response.data || response || null;
    } catch (error) {
      console.error('Error fetching company:', error);
      return null;
    }
  }

  async getCompanyReviews(companyId: string): Promise<any[]> {
    try {
      const endpoint = API_ROUTES.companies.reviews.replace(':id', companyId);
      const response = await backendClient.get<any>(endpoint);
      return response.data || response || [];
    } catch (error) {
      console.error('Error fetching company reviews:', error);
      return [];
    }
  }

  async submitCompanyReview(companyId: string, data: {
    rating: number;
    title: string;
    comment: string;
  }): Promise<any> {
    try {
      const endpoint = API_ROUTES.companies.reviews.replace(':id', companyId);
      const response = await backendClient.post<any>(endpoint, data);
      return response.data || response;
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Failed to submit review');
    }
  }

  async getCertificates(): Promise<Certificate[]> {
    try {
      const response = await backendClient.get<any>(API_ROUTES.certificates.list);
      return response.data || response || [];
    } catch (error) {
      console.error('Error fetching certificates:', error);
      return [];
    }
  }

  async verifyCertificate(credentialId: string): Promise<boolean> {
    try {
      const response = await backendClient.post<any>(
        API_ROUTES.certificates.verify,
        { credentialId },
        { includeAuth: false }
      );
      return response.verified || false;
    } catch (error) {
      console.error('Error verifying certificate:', error);
      return false;
    }
  }
}

export const mcpService = new MCPService();
