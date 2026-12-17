import { LocalNotifications } from '@capacitor/local-notifications';

// Expose the Capacitor plugin to the existing no-bundler TestoLab interface.
window.CapacitorLocalNotifications = LocalNotifications;
