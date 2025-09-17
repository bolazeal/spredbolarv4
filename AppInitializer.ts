import {
  AnalyticsService,
  ErrorReportingService,
  UpdateService,
  // Import other services as needed
} from './src/services';

interface Service {
  name: string;
  init: () => Promise<any>;
}

/**
 * A list of all services that need to be initialized on app startup.
 */
const servicesToInitialize: Service[] = [
  {
    name: 'ErrorReportingService',
    init: async () => ErrorReportingService.getInstance().setupGlobalErrorHandler(),
  },
  {
    name: 'UpdateService',
    init: async () => UpdateService.getInstance().checkForUpdates(),
  },
  {
    name: 'AnalyticsService',
    init: async () => AnalyticsService.getInstance().initialize(),
  },
  // Add other services here
];

/**
 * Initializes all application services gracefully.
 * Uses Promise.allSettled to prevent a single service failure from crashing the app.
 */
export const initializeAppServices = async (): Promise<void> => {
  console.log('AppInitializer: Starting service initialization...');
  const results = await Promise.allSettled(
    servicesToInitialize.map(service => service.init()),
  );

  results.forEach((result, index) => {
    const serviceName = servicesToInitialize[index].name;
    if (result.status === 'rejected') {
      console.warn(`AppInitializer: Failed to initialize ${serviceName}.`, result.reason);
    } else {
      console.log(`AppInitializer: ${serviceName} initialized successfully.`);
    }
  });

  console.log('AppInitializer: Service initialization complete.');
};