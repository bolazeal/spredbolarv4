// Production auth utilities - dev mode removed
export const DevAuth = {
  isDev: () => false,
  performDevLogin: async () => false,
  createDevUser: () => null,
  clearDevAuth: async () => false,
  getDevHeaders: () => ({})
};