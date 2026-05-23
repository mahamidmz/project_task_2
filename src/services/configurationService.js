const defaultSettings = {
  semester: 'Semester 6 · Fullstack Web',
  passingGrade: 60,
  duration: '60 minutes',
  notificationsEnabled: true,
};

export function createConfigurationService(storageService) {
  return {
    getSettings() {
      return storageService.get('settings', defaultSettings);
    },
    saveSettings(settings) {
      storageService.set('settings', settings);
      return settings;
    },
    reset() {
      storageService.set('settings', defaultSettings);
      return defaultSettings;
    },
  };
}
