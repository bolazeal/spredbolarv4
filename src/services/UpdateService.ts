import AsyncStorage from '@react-native-async-storage/async-storage';

interface AppUpdate {
  version: string;
  buildNumber: number;
  releaseNotes: string[];
  mandatory: boolean;
  downloadUrl: string;
}

class UpdateService {
  private static instance: UpdateService;
  private currentVersion = '1.0.0';
  private currentBuild = 1;

  static getInstance(): UpdateService {
    if (!UpdateService.instance) {
      UpdateService.instance = new UpdateService();
    }
    return UpdateService.instance;
  }

  async checkForUpdates(): Promise<AppUpdate | null> {
    // Mock update check
    const mockUpdate: AppUpdate = {
      version: '1.1.0',
      buildNumber: 2,
      releaseNotes: [
        'Improved video quality',
        'Bug fixes and performance improvements',
        'New social features',
      ],
      mandatory: false,
      downloadUrl: 'https://example.com/update',
    };

    // Simulate no update available most of the time
    return Math.random() > 0.7 ? mockUpdate : null;
  }

  async skipUpdate(version: string): Promise<void> {
    await AsyncStorage.setItem('skipped_version', version);
  }

  async isUpdateSkipped(version: string): Promise<boolean> {
    const skipped = await AsyncStorage.getItem('skipped_version');
    return skipped === version;
  }

  getCurrentVersion(): string {
    return this.currentVersion;
  }

  getCurrentBuild(): number {
    return this.currentBuild;
  }

  async installUpdate(downloadUrl: string): Promise<boolean> {
    // Mock installation
    console.log('Installing update from:', downloadUrl);
    return true;
  }
}

export default UpdateService;