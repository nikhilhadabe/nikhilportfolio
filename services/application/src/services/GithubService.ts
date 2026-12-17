import axios from 'axios';

export class GithubService {
  private githubToken: string;

  constructor() {
    this.githubToken = process.env.GITHUB_TOKEN || '';
  }

  async getContributionStats(username: string) {
    if (!this.githubToken) {
      console.warn("GITHUB_TOKEN missing, returning mock stats.");
      return {
        totalContributions: 842,
        weeks: Array.from({ length: 52 }, () => Math.floor(Math.random() * 10))
      };
    }

    try {
      const query = `
        query($username: String!) {
          user(login: $username) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    contributionCount
                  }
                }
              }
            }
          }
        }
      `;

      const response = await axios.post(
        'https://api.github.com/graphql',
        { query, variables: { username } },
        { headers: { Authorization: `Bearer ${this.githubToken}` } }
      );

      if (!response.data?.data?.user) {
        console.warn(`GitHub User "${username}" not found or token lacks permissions.`);
        return { totalContributions: 0, weeks: Array(52).fill(0) };
      }

      const calendar = response.data.data.user.contributionsCollection.contributionCalendar;
      const weeks = calendar.weeks.map((w: any) => 
        w.contributionDays.reduce((acc: number, d: any) => acc + d.contributionCount, 0)
      );

      return {
        totalContributions: calendar.totalContributions,
        weeks: weeks
      };
    } catch (error) {
      console.error("GitHub API Error:", error);
      return { totalContributions: 0, weeks: Array(52).fill(0) };
    }
  }

  async syncProjects(username: string) {
    try {
      const response = await axios.get(`https://api.github.com/users/${username}/repos`);
      return response.data.map((repo: any) => ({
        title: repo.name,
        description: repo.description,
        techStack: [repo.language].filter(Boolean),
        githubUrl: repo.html_url,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        category: "work"
      }));
    } catch (error) {
      console.error("GitHub Sync Error:", error);
      return [];
    }
  }
}
