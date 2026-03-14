import { ref } from 'vue';

export type NotificationState = NotificationPermission | 'unsupported';

export function useNotifications() {
  const permission = ref<NotificationState>(
    import.meta.client && 'Notification' in window ? Notification.permission : 'unsupported'
  );

  async function requestPermission(): Promise<NotificationState> {
    if (!import.meta.client || !('Notification' in window)) {
      permission.value = 'unsupported';
      return permission.value;
    }

    permission.value = await Notification.requestPermission();
    return permission.value;
  }

  async function notify(title: string, body: string): Promise<boolean> {
    if (!import.meta.client || !('Notification' in window) || permission.value !== 'granted') {
      return false;
    }

    // Use service worker notifications when available so they work in the background (PWA)
    if ('serviceWorker' in navigator) {
      try {
        const reg = await navigator.serviceWorker.ready;
        await reg.showNotification(title, { body, icon: '/favicon-192.webp' });
        return true;
      } catch {
        // Fall through to regular Notification
      }
    }

    const notification = new Notification(title, { body });
    window.setTimeout(() => notification.close(), 6000);
    return true;
  }

  return {
    notify,
    permission,
    requestPermission,
  };
}
