import {
  deleteToken,
  getMessagingInWindow,
  getToken,
  initializeApp,
  onMessage
} from "./chunk-ZSFAFRC2.js";
import {
  LocalStorageService
} from "./chunk-R45G243B.js";
import {
  BehaviorSubject,
  HttpClient,
  Observable,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/environments/environment.ts
var environment = {
  production: false,
  devURL: "https://www.guestezee.com",
  firebaseConfig: {
    apiKey: "AIzaSyC7Kc8dcd-Q9hrS18bViBreDGzbtlRCTQ0",
    authDomain: "hospitalitynewsapp-f7968.firebaseapp.com",
    projectId: "hospitalitynewsapp-f7968",
    storageBucket: "hospitalitynewsapp-f7968.firebasestorage.app",
    messagingSenderId: "945771911357",
    appId: "1:945771911357:web:ce9a1527c47aed31773fd4",
    measurementId: "G-CP4QFZ4903"
  },
  fcmVapidKey: "BCHuWoTPe_Q3S8ilwbQe3ps8vkU1TuOsYkuxIPwslOiD5IwWoDhe7lo10mYRKbtW_YawJ5aq2_NbKvp-uC5bw0Y"
};

// src/app/notification/notification.service.ts
var NotificationService = class _NotificationService {
  localStorageService;
  storageKey = "appNotifications";
  notificationsSubject;
  notifications$;
  showPanelSubject = new BehaviorSubject(false);
  showPanel$ = this.showPanelSubject.asObservable();
  constructor(localStorageService) {
    this.localStorageService = localStorageService;
    const storedNotifications = this.loadFromStorage();
    this.notificationsSubject = new BehaviorSubject(storedNotifications);
    this.notifications$ = this.notificationsSubject.asObservable();
  }
  // addNotification(notification: any) {
  //   if (!notification || !notification.title || !notification.body) {
  //     console.warn('⚠️ Ignored invalid notification:', notification);
  //     return;
  //   }
  //   const current = this.notificationsSubject.value || [];
  //   const updated = [notification, ...current.filter(n => n && n.title)];
  //   this.notificationsSubject.next(updated);
  //   this.saveToStorage(updated);
  //   this.showPanelSubject.next(true);
  // }
  addNotification(notification) {
    if (!notification || !notification.title || !notification.body) {
      console.warn("Ignored invalid notification:", notification);
      return;
    }
    const current = this.notificationsSubject.value || [];
    const isDuplicate = current.some((n) => n.id === notification.id);
    if (isDuplicate) {
      return;
    }
    if (isDuplicate) {
      return;
    }
    const updated = [notification, ...current];
    this.notificationsSubject.next(updated);
    this.saveToStorage(updated);
    this.showPanelSubject.next(true);
  }
  removeNotification(notification) {
    const current = this.notificationsSubject.value || [];
    const updated = current.filter((n) => n !== notification);
    this.notificationsSubject.next(updated);
    this.saveToStorage(updated);
  }
  clearAll() {
    this.notificationsSubject.next([]);
    this.saveToStorage([]);
    this.showPanelSubject.next(false);
  }
  closePanel() {
    this.showPanelSubject.next(false);
  }
  saveToStorage(notifications) {
    this.localStorageService.set(this.storageKey, JSON.stringify(notifications));
  }
  loadFromStorage() {
    const data = this.localStorageService.get(this.storageKey);
    try {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return parsed.filter((n) => n && n.title && n.body);
      }
    } catch (e) {
      console.warn("Invalid stored notification data, resetting storage");
      this.localStorageService.remove(this.storageKey);
    }
    return [];
  }
  static \u0275fac = function NotificationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotificationService)(\u0275\u0275inject(LocalStorageService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificationService, factory: _NotificationService.\u0275fac, providedIn: "root" });
};

// src/app/services/push.service.ts
var PushService = class _PushService {
  http;
  notificationService;
  app = initializeApp(environment.firebaseConfig);
  messaging = getMessagingInWindow(this.app);
  notifications$ = new BehaviorSubject(null);
  lastHandledId = null;
  constructor(http, notificationService) {
    this.http = http;
    this.notificationService = notificationService;
  }
  // Request permission and get token
  // Asks user for permission and generates FCM token to receive notifications.
  requestPermissionAndGetToken(userId) {
    return __async(this, null, function* () {
      try {
        const status = yield Notification.requestPermission();
        if (status !== "granted")
          throw new Error("Notification permission not granted");
        const token = yield getToken(this.messaging, {
          vapidKey: environment.fcmVapidKey
        });
        if (!token)
          throw new Error("No registration token available.");
        return token;
      } catch (err) {
        console.error("FCM token error:", err);
        return null;
      }
    });
  }
  // Listen for messages when app in foreground
  // Listens for foreground messages (when the user is actively using the app) and triggers a callback.
  // onMessageListener(cb: (payload: MessagePayload) => void) {
  //   console.log('Listening for foreground messages...');
  //   onMessage(this.messaging, (payload) => {
  //     console.log('Foreground message:', payload);
  //     // If payload already has notification, no need for SW
  //     if (payload.notification) {
  //       this.notificationService.addNotification({
  //         id: payload.messageId,
  //         title: payload.notification.title,
  //         body: payload.notification.body,
  //         time: new Date().toLocaleTimeString()
  //       });
  //       this.playNotificationSound();
  //     }
  //     if (cb) cb(payload);
  //   });
  // }
  onMessageListener() {
    return new Observable((observer) => {
      onMessage(this.messaging, (payload) => {
        const messageId = payload?.messageId;
        if (!messageId)
          return;
        if (this.lastHandledId === messageId) {
          return;
        }
        this.lastHandledId = messageId;
        observer.next(payload);
      });
    });
  }
  // New method to delete current FCM token
  deleteCurrentToken() {
    return __async(this, null, function* () {
      try {
        const currentToken = yield getToken(this.messaging, { vapidKey: environment.fcmVapidKey });
        if (!currentToken)
          return false;
        yield deleteToken(this.messaging);
        return true;
      } catch (err) {
        console.error("Error deleting FCM token:", err);
        return false;
      }
    });
  }
  // Optional helper to just get the current token without requesting permission
  getCurrentToken() {
    return __async(this, null, function* () {
      try {
        const token = yield getToken(this.messaging, { vapidKey: environment.fcmVapidKey });
        return token || null;
      } catch (err) {
        console.error("Error getting current FCM token:", err);
        return null;
      }
    });
  }
  playNotificationSound() {
    try {
      const audio = new Audio("assets/images/guestezee/alarm.mp3");
      audio.volume = 1;
      audio.play().catch((err) => console.warn("Audio play failed:", err));
    } catch (e) {
      console.warn("Audio playback error:", e);
    }
  }
  static \u0275fac = function PushService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PushService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(NotificationService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PushService, factory: _PushService.\u0275fac, providedIn: "root" });
};

export {
  NotificationService,
  environment,
  PushService
};
//# sourceMappingURL=chunk-IFAU6ZM2.js.map
