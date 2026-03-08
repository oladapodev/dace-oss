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

  function notify(title: string, body: string): boolean {
    if (!import.meta.client || !('Notification' in window) || permission.value !== 'granted') {
      return false;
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
