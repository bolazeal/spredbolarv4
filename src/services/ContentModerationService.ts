import AsyncStorage from '@react-native-async-storage/async-storage';

interface ModerationRule {
  id: string;
  type: 'keyword' | 'pattern' | 'user';
  value: string;
  action: 'block' | 'flag' | 'warn';
  createdAt: Date;
}

interface ModerationReport {
  id: string;
  contentId: string;
  userId: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  timestamp: Date;
}

class ContentModerationService {
  private static instance: ContentModerationService;
  private rules: ModerationRule[] = [];
  private reports: ModerationReport[] = [];

  static getInstance(): ContentModerationService {
    if (!ContentModerationService.instance) {
      ContentModerationService.instance = new ContentModerationService();
    }
    return ContentModerationService.instance;
  }

  async initialize(): Promise<void> {
    await this.loadRules();
    await this.loadReports();
  }

  async addRule(type: ModerationRule['type'], value: string, action: ModerationRule['action']): Promise<void> {
    const rule: ModerationRule = {
      id: Date.now().toString(),
      type,
      value,
      action,
      createdAt: new Date(),
    };

    this.rules.push(rule);
    await this.saveRules();
  }

  async moderateContent(content: string, userId: string): Promise<{ allowed: boolean; reason?: string }> {
    for (const rule of this.rules) {
      if (rule.type === 'keyword' && content.toLowerCase().includes(rule.value.toLowerCase())) {
        return { allowed: rule.action !== 'block', reason: `Contains blocked keyword: ${rule.value}` };
      }
      
      if (rule.type === 'pattern') {
        const regex = new RegExp(rule.value, 'i');
        if (regex.test(content)) {
          return { allowed: rule.action !== 'block', reason: `Matches blocked pattern: ${rule.value}` };
        }
      }
    }

    return { allowed: true };
  }

  async reportContent(contentId: string, userId: string, reason: string): Promise<void> {
    const report: ModerationReport = {
      id: Date.now().toString(),
      contentId,
      userId,
      reason,
      status: 'pending',
      timestamp: new Date(),
    };

    this.reports.push(report);
    await this.saveReports();
  }

  async getReports(): Promise<ModerationReport[]> {
    return this.reports;
  }

  async updateReportStatus(reportId: string, status: ModerationReport['status']): Promise<void> {
    const report = this.reports.find(r => r.id === reportId);
    if (report) {
      report.status = status;
      await this.saveReports();
    }
  }

  private async loadRules(): Promise<void> {
    try {
      const stored = await AsyncStorage.getItem('moderation_rules');
      this.rules = stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load moderation rules:', error);
    }
  }

  private async saveRules(): Promise<void> {
    try {
      await AsyncStorage.setItem('moderation_rules', JSON.stringify(this.rules));
    } catch (error) {
      console.error('Failed to save moderation rules:', error);
    }
  }

  private async loadReports(): Promise<void> {
    try {
      const stored = await AsyncStorage.getItem('moderation_reports');
      this.reports = stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load moderation reports:', error);
    }
  }

  private async saveReports(): Promise<void> {
    try {
      await AsyncStorage.setItem('moderation_reports', JSON.stringify(this.reports));
    } catch (error) {
      console.error('Failed to save moderation reports:', error);
    }
  }
}

export default ContentModerationService;