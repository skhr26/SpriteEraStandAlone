import { contentStore } from '../data/contentStore.data.js';

export function getNotificationsList() {
  return contentStore.notifications;
}
