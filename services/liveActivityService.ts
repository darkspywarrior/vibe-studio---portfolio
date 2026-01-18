
import { GitHubEvent, BlockchainEvent, TranscriptEvent, BlogPost, LiveActivity, ActivityType } from '../types';
import { githubService } from './githubService';
import { BLOG_POSTS, STORY_POSTS } from '../constants';

export const liveActivityService = {
  async getCombinedStream(): Promise<LiveActivity[]> {
    const [ghEvents] = await Promise.all([
      githubService.getEvents()
    ]);

    const activities: LiveActivity[] = [];

    // Map GitHub
    ghEvents.slice(0, 10).forEach(ev => activities.push({
      id: ev.id,
      type: 'code',
      timestamp: ev.created_at,
      title: `${ev.type.replace('Event', '')} in ${ev.repo.name}`,
      metadata: ev.payload
    }));

    // Mock Blockchain (for "live" feel)
    const now = new Date();
    activities.push({
      id: 'bc1',
      type: 'blockchain',
      timestamp: new Date(now.getTime() - 1000 * 60 * 45).toISOString(),
      title: 'Contract Deployment on Arbitrum',
      metadata: { network: 'Arbitrum', hash: '0x3f...e12' }
    });

    // Map Blogs/Stories
    [...BLOG_POSTS, ...STORY_POSTS].slice(0, 5).forEach(p => activities.push({
      id: p.id,
      type: 'writing',
      timestamp: new Date(p.date).toISOString(),
      title: `Published: ${p.title}`,
      metadata: { category: p.category }
    }));

    // Mock Language
    activities.push({
      id: 'lang1',
      type: 'language',
      timestamp: new Date(now.getTime() - 1000 * 60 * 120).toISOString(),
      title: 'Technical Review Transcription (ES -> EN)',
      metadata: { confidence: 0.98, duration: 450 }
    });

    return activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  },

  getStats() {
    return {
      commitsToday: 12,
      wordsToday: 1450,
      contractsDeployed: 2,
      translationsToday: 5
    };
  }
};
