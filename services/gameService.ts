import { backendClient } from '@/services/client';
import { API_ROUTES } from '@/constants/api';
import * as SecureStore from 'expo-secure-store';

export interface BubbleGame {
  highestScore: number;
  level: number;
}

export interface GameStats {
  bubble: BubbleGame;
}

class GameService {
  async getGameStats(): Promise<GameStats> {
    try {
      const response = await backendClient.get<any>(API_ROUTES.games.stats);
      return {
        bubble: response.bubble || { highestScore: 0, level: 1 },
      };
    } catch (error) {
      console.error('Error fetching game stats:', error);
      return {
        bubble: { highestScore: 0, level: 1 },
      };
    }
  }

  async updateBubbleScore(score: number, level: number): Promise<BubbleGame> {
    try {
      const response = await backendClient.put<any>(API_ROUTES.games.bubble, {
        highestScore: score,
        level,
      });
      return response.bubble || { highestScore: score, level };
    } catch (error) {
      console.error('Error updating bubble score:', error);
      throw new Error(error instanceof Error ? error.message : 'Failed to update score');
    }
  }

  async saveLocalScore(score: number, level: number): Promise<void> {
    try {
      const stats = JSON.stringify({ bubble: { highestScore: score, level } });
      await SecureStore.setItemAsync('gameStats', stats);
    } catch (error) {
      console.error('Error saving local score:', error);
    }
  }

  async getLocalScore(): Promise<BubbleGame | null> {
    try {
      const stats = await SecureStore.getItemAsync('gameStats');
      if (stats) {
        const parsed = JSON.parse(stats);
        return parsed.bubble;
      }
      return null;
    } catch (error) {
      console.error('Error reading local score:', error);
      return null;
    }
  }
}

export const gameService = new GameService();