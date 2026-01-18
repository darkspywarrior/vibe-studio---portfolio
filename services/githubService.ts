
import { GitHubEvent } from '../types';

const GITHUB_USERNAME = 'octocat'; // Placeholder, typically this would be configurable

export const githubService = {
  async getEvents(): Promise<GitHubEvent[]> {
    try {
      const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/events/public`);
      if (!response.ok) throw new Error('Failed to fetch GitHub events');
      return await response.json();
    } catch (error) {
      console.error(error);
      return [];
    }
  },

  async getRepos(): Promise<any[]> {
    try {
      const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
      if (!response.ok) throw new Error('Failed to fetch GitHub repos');
      return await response.json();
    } catch (error) {
      console.error(error);
      return [];
    }
  }
};
