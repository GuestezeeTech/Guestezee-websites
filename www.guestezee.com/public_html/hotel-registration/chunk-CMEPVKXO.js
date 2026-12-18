import {
  SharedDataService
} from "./chunk-JZMI5X6J.js";
import {
  LogoutService
} from "./chunk-47NQA2XZ.js";
import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import {
  TechnicalInfoService
} from "./chunk-5JLE2NW6.js";
import {
  CheckoutApiService
} from "./chunk-SOZZN2I5.js";
import {
  RoleListingService
} from "./chunk-GFA2OBYL.js";
import {
  NotificationService,
  PushService
} from "./chunk-IFAU6ZM2.js";
import {
  StaffService
} from "./chunk-EHD75IIW.js";
import {
  UserAccessService
} from "./chunk-HHE75IAW.js";
import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
import {
  ProfileService
} from "./chunk-YDAI2WXK.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import {
  AlertsService
} from "./chunk-NI37LURC.js";
import {
  TaskManagementService
} from "./chunk-FHF2VVDQ.js";
import {
  HotelListService
} from "./chunk-UOBIZS2T.js";
import {
  DOMAIN_NAME,
  ENDPOINTS,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  BehaviorSubject,
  ChangeDetectorRef,
  CommonModule,
  EventEmitter,
  NavigationEnd,
  NgClass,
  NgForOf,
  NgIf,
  NgStyle,
  NgZone,
  Router,
  RouterLink,
  RouterModule,
  filter,
  firstValueFrom,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-RCNFPG3S.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/notification/notification.component.ts
var _c0 = (a0) => ({ "background-color": a0, "cursor": "pointer" });
function NotificationComponent_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function NotificationComponent_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearAll());
    });
    \u0275\u0275text(1, " Clear All ");
    \u0275\u0275elementEnd();
  }
}
function NotificationComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1, " No notifications yet ");
    \u0275\u0275elementEnd();
  }
}
function NotificationComponent_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 13);
    \u0275\u0275listener("click", function NotificationComponent_ng_container_10_Template_div_click_1_listener() {
      const notify_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.navigateNotification(notify_r4));
    });
    \u0275\u0275elementStart(2, "div", 14)(3, "div", 15)(4, "div", 16);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "div", 17);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 18);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div")(12, "span", 19);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const notify_r4 = ctx.$implicit;
    const i_r5 = ctx.index;
    \u0275\u0275advance();
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(5, _c0, i_r5 === 0 ? "#FBFFF2" : "#ffffff"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", notify_r4.title.charAt(0), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(notify_r4.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(notify_r4.body);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(notify_r4.time);
  }
}
var NotificationComponent = class _NotificationComponent {
  alertService;
  notificationService;
  router;
  taskManagementService;
  ngZone;
  route;
  close = new EventEmitter();
  notifications = [];
  constructor(alertService, notificationService, router, taskManagementService, ngZone, route) {
    this.alertService = alertService;
    this.notificationService = notificationService;
    this.router = router;
    this.taskManagementService = taskManagementService;
    this.ngZone = ngZone;
    this.route = route;
    this.notificationService.notifications$.subscribe((list) => {
      this.notifications = (list || []).filter((n) => n && n.id);
    });
  }
  // ngOnInit() {
  //   if (navigator.serviceWorker) {
  //     navigator.serviceWorker.addEventListener('message', (event) => {
  //       const data = event.data;
  //       console.log('[TaskManagement] Message from SW:', data);
  //       if (data?.action === 'highlightTaskTab') {
  //         const { title, body } = data;
  //         let targetTab = 'ASAP'; // Default tab
  //         if (title === 'Task Created' && body === 'Please assign the staff') {
  //           targetTab = 'ASAP';
  //         } else if (title === 'Escalated' && body === 'Immediate attention needed') {
  //           targetTab = 'Priority';
  //         } else if (title === 'Escalated' && body === 'Your task is escalated') {
  //           targetTab = 'My Escalation';
  //         }
  //         console.log('[TaskManagement] Highlighting tab:', targetTab);
  //         this.taskManagementService.setSelectedTab(targetTab);
  //       }
  //     });
  //   }
  // }
  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const title = params["title"];
      const body = params["body"];
      if (title && body) {
        this.playNotificationSound(), this.highlightTabBasedOnNotification(title, body);
      }
    });
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.addEventListener("message", (event) => {
        const data = event.data;
        if (data?.action === "highlightTab") {
          this.playNotificationSound(), this.highlightTabBasedOnNotification(data.title, data.body);
        }
      });
    }
  }
  playNotificationSound() {
    try {
      const audio = new Audio("assets/images/guestezee/alarm.mp3");
      audio.volume = 1;
      audio.play().then(() => {
      }).catch((err) => {
        console.warn("Could not play sound:", err);
      });
    } catch (e) {
      console.error("Audio play failed:", e);
    }
  }
  highlightTabBasedOnNotification(title, body) {
    let targetTab = "Priority";
    if (title === "Task Created" && body === "Please assign the staff") {
      targetTab = "ASAP";
    } else if (title === "Escalated" && body === "Immediate attention needed") {
      targetTab = "Priority";
    } else if (title === "Escalated" && body === "Desk staff is currently offline") {
      targetTab = "Priority";
    } else if (title === "Escalated" && body === "Your task is escalated") {
      targetTab = "My Escalation";
    } else if (title === "Completed") {
      targetTab = "Staff Delivered";
    } else if (title === "Cancelled") {
      targetTab = "Cancelled";
    } else if (title === "Assigned" && body === "Please accept the task") {
      targetTab = "ASAP";
    } else if (title === "Assigned" && body === "Task assigned to staff") {
      targetTab = "ASAP";
    } else if (title === "Processing") {
      targetTab = "Processing";
    } else if (title === "Delivered") {
      targetTab = "Delivered";
    }
    this.taskManagementService.setSelectedTab(targetTab);
    this.router.navigate(["/task-management"]);
  }
  navigateNotification(notify) {
    this.close.emit();
    let targetTab = "Priority";
    if (notify.redirection_tab) {
      targetTab = notify.redirection_tab;
    } else if (notify.title === "Task Created" && notify.body === "Please assign the staff" || notify.title === "ASAP" && notify.body === "Please assign the staff") {
      targetTab = "ASAP";
    } else if (notify.title === "Escalated" && notify.body === "Immediate attention needed") {
      targetTab = "Priority";
    } else if (notify.title === "Escalated" && notify.body === "Desk staff is currently offline") {
      targetTab = "Priority";
    } else if (notify.title === "Escalated" && notify.body === "Your task is escalated") {
      targetTab = "My Escalation";
    } else if (notify.title === "Completed") {
      targetTab = "Staff Delivered";
    } else if (notify.title === "Cancelled") {
      targetTab = "Cancelled";
    } else if (notify.title === "Assigned" && notify.body === "Please accept the task") {
      targetTab = "ASAP";
    } else if (notify.title === "Assigned" && notify.body === "Task assigned to staff") {
      targetTab = "ASAP";
    } else if (notify.title === "Processing") {
      targetTab = "Processing";
    } else if (notify.title === "Delivered") {
      targetTab = "Delivered";
    }
    this.taskManagementService.setSelectedTab(targetTab);
    this.router.navigate(["/task-management"]);
    this.notificationService.removeNotification(notify);
  }
  clearAll() {
    this.notificationService.clearAll();
    this.notifications = [];
  }
  static \u0275fac = function NotificationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotificationComponent)(\u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(NgZone), \u0275\u0275directiveInject(ActivatedRoute));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotificationComponent, selectors: [["app-notification"]], outputs: { close: "close" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 12, vars: 3, consts: [[1, "position-fixed", "top-2", "end-0", "bg-white", "shadow", "hide-scrollbar", 2, "width", "30%", "height", "87vh", "z-index", "1050", "transition", "transform 0.3s ease-in-out", "overflow-y", "auto"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "px-1", "d-flex", "align-items-center"], [1, "btn", 2, "padding-right", "5px !important", 3, "click"], [1, "fas", "fa-chevron-left", 2, "font-size", "12px !important"], [1, "mb-0", "fw-bold"], ["class", "btn btn-sm btn-outline-black fw-semibold pe-3", "style", "text-decoration: underline;", 3, "click", 4, "ngIf"], [1, "px-3", "pb-2"], ["class", "text-center text-muted mt-3", 4, "ngIf"], [4, "ngFor", "ngForOf"], [1, "position-fixed", "top-0", "start-0", "w-100", "h-100", 2, "background-color", "rgba(0, 0, 0, 0.5)", "z-index", "1040", 3, "click"], [1, "btn", "btn-sm", "btn-outline-black", "fw-semibold", "pe-3", 2, "text-decoration", "underline", 3, "click"], [1, "text-center", "text-muted", "mt-3"], [1, "border", "rounded", "mb-2", "p-2", 3, "click", "ngStyle"], [1, "d-flex", "justify-content-between"], [1, "d-flex", "align-items-center"], [1, "rounded-circle", "fw-semibold", "text-black", "d-flex", "align-items-center", "justify-content-center", "me-2", 2, "width", "30px", "height", "30px", "flex-shrink", "0", "background-color", "#64C0F4", "font-size", "14px"], [1, "fw-semibold", 2, "color", "#000000DE"], [1, "fw-medium", 2, "font-size", "12px", "color", "#8C8C8C"], [1, "fw-semibold", 2, "font-size", "12px", "color", "#212121"]], template: function NotificationComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
      \u0275\u0275listener("click", function NotificationComponent_Template_button_click_3_listener() {
        return ctx.close.emit();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h6", 5);
      \u0275\u0275text(6, "Notification");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(7, NotificationComponent_button_7_Template, 2, 0, "button", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 7);
      \u0275\u0275template(9, NotificationComponent_div_9_Template, 2, 0, "div", 8)(10, NotificationComponent_ng_container_10_Template, 14, 7, "ng-container", 9);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 10);
      \u0275\u0275listener("click", function NotificationComponent_Template_div_click_11_listener() {
        return ctx.close.emit();
      });
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275property("ngIf", ctx.notifications.length > 0);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.notifications.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.notifications);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, NgStyle], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.hide-scrollbar[_ngcontent-%COMP%] {\n  scrollbar-width: none;\n}\n/*# sourceMappingURL=notification.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotificationComponent, { className: "NotificationComponent", filePath: "src\\app\\notification\\notification.component.ts", lineNumber: 114 });
})();

// src/app/shared/header/header.component.ts
var _c02 = ["paymentModal"];
var _c1 = ["accountDropdown"];
var _c2 = ["accountToggle"];
function HeaderComponent_img_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 26);
    \u0275\u0275listener("click", function HeaderComponent_img_6_Template_img_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleNotification());
    });
    \u0275\u0275elementEnd();
  }
}
function HeaderComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27, 2)(2, "button", 28);
    \u0275\u0275listener("click", function HeaderComponent_div_13_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.navigateToProfile());
    });
    \u0275\u0275element(3, "i", 29);
    \u0275\u0275elementStart(4, "span", 30);
    \u0275\u0275text(5, "Profile");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 31);
    \u0275\u0275listener("click", function HeaderComponent_div_13_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.logout());
    });
    \u0275\u0275element(7, "i", 32);
    \u0275\u0275elementStart(8, "span", 30);
    \u0275\u0275text(9, "Logout");
    \u0275\u0275elementEnd()()();
  }
}
function HeaderComponent_app_notification_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-notification", 33);
    \u0275\u0275listener("close", function HeaderComponent_app_notification_14_Template_app_notification_close_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleNotification());
    });
    \u0275\u0275elementEnd();
  }
}
function HeaderComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "input", 35);
    \u0275\u0275listener("change", function HeaderComponent_div_24_Template_input_change_1_listener() {
      const i_r7 = \u0275\u0275restoreView(_r6).index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectOnlyOne(i_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    const i_r7 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r2.selectedIndex === i_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r8, " ");
  }
}
var HeaderComponent = class _HeaderComponent {
  localService;
  route;
  router;
  profileService;
  userAccessService;
  hotelenrollmentservice;
  loaderService;
  alerts;
  paymentEventService;
  notificationService;
  hotellistService;
  taskManagementService;
  pushService;
  logoutService;
  staffService;
  hotelenrollmenttabviewService;
  cd;
  permissionService;
  checkoutApiService;
  currentRoute$ = new BehaviorSubject("");
  selectedMenu = "";
  profile_image = null;
  profile_name = "";
  showAccount = false;
  showNotification = false;
  hotelId = null;
  customerType;
  customerdata;
  status;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  // userName:string='';
  // Receives the list of notifications from AppComponent.
  notifications = [];
  close = new EventEmitter();
  // Newly added for payment
  payNowButtonState = { show: false, enabled: false, installmentText: "", overdue: false };
  orderdata;
  paymentoptions = ["Quarterly Payment", "Half-Yearly Payment", "Full Payment"];
  selectedIndex = 2;
  paymentTypeModal;
  activeSubscription;
  upsertData;
  //  Newly added & commented for Payment modal 
  paymentModal;
  accountDropdown;
  accountToggle;
  modalInstance;
  audioUnlocked = false;
  constructor(localService, route, router, profileService, userAccessService, hotelenrollmentservice, loaderService, alerts, paymentEventService, notificationService, hotellistService, taskManagementService, pushService, logoutService, staffService, hotelenrollmenttabviewService, cd, permissionService, checkoutApiService) {
    this.localService = localService;
    this.route = route;
    this.router = router;
    this.profileService = profileService;
    this.userAccessService = userAccessService;
    this.hotelenrollmentservice = hotelenrollmentservice;
    this.loaderService = loaderService;
    this.alerts = alerts;
    this.paymentEventService = paymentEventService;
    this.notificationService = notificationService;
    this.hotellistService = hotellistService;
    this.taskManagementService = taskManagementService;
    this.pushService = pushService;
    this.logoutService = logoutService;
    this.staffService = staffService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.cd = cd;
    this.permissionService = permissionService;
    this.checkoutApiService = checkoutApiService;
    this.currentRoute$ = new BehaviorSubject(this.router.url);
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.customerType = this.localService.get("CustomerType");
      this.hotelId = Number(this.localService.get("UserId"));
      if (this.customerType && this.hotelId) {
        this.getCustomerById();
      }
      this.route.queryParams.subscribe((params) => {
        const customerIdFromUrl = params["customer_id"];
        if (customerIdFromUrl) {
          this.hotelId = Number(customerIdFromUrl);
          if (this.router.url.includes("cancellation") || this.router.url.includes("confirmation")) {
            this.refreshComponentLogic();
          }
        }
      });
      this.profileService.getAdminProfileDetails(this.hotelId, this.customerType).subscribe((resp) => {
        if (resp.success === 1 && resp.status_code === 200) {
          const data = resp.result.data[0];
          const profileImage = data?.profile_image?.trim() || "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp";
          let profileName;
          if (this.customerType === "Staff") {
            profileName = data?.full_name ? data?.full_name.trim() : data?.phone_number;
          } else {
            profileName = data?.first_name || data?.last_name ? `${data.first_name || ""} ${data.last_name || ""}`.trim() : data?.phone_number;
          }
          this.profileService.updateProfileImage(profileImage);
          this.profileService.updateProfileName(profileName);
        }
      });
      this.profileService.profileImage$.subscribe((imageUrl) => {
        this.profile_image = imageUrl || "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp";
      });
      this.profileService.profileName$.subscribe((name) => {
        this.profile_name = name;
      });
      this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
        this.currentRoute$.next(event.urlAfterRedirects);
      });
      this.activeMenu;
      this.currentRoute$.next(this.router.url);
      this.cd.detectChanges();
      const isPaymentCallback = this.router.url.includes("cancellation") || this.router.url.includes("confirmation");
      const savedState = this.localService.get("payNowButtonState");
      if (savedState && !isPaymentCallback) {
        const state = JSON.parse(savedState);
        this.paymentEventService.updatePayNowButton(state.show, state.enabled, state.installmentText);
      } else {
        if (isPaymentCallback) {
          this.localService.remove("payNowButtonState");
        }
        yield this.updateHeaderPayNowButton();
      }
      this.paymentEventService.payNowButton$.subscribe((state) => {
        this.payNowButtonState = state;
      });
      this.notificationService.notifications$.subscribe((list) => this.notifications = this.groupNotifications(list));
      this.notificationService.showPanel$.subscribe((show) => this.showNotification = show);
      const unlockAudio = () => {
        if (!this.audioUnlocked) {
          try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const buffer = audioCtx.createBuffer(1, 1, 22050);
            const source = audioCtx.createBufferSource();
            source.buffer = buffer;
            source.connect(audioCtx.destination);
            source.start(0);
            this.audioUnlocked = true;
            window.removeEventListener("click", unlockAudio);
            window.removeEventListener("keydown", unlockAudio);
            window.removeEventListener("mousemove", unlockAudio);
          } catch (err) {
            console.warn("[App] Failed to unlock audio:", err);
          }
        }
      };
      window.addEventListener("click", unlockAudio);
      window.addEventListener("keydown", unlockAudio);
      window.addEventListener("mousemove", unlockAudio);
      unlockAudio();
    });
  }
  groupNotifications(flatList) {
    return flatList;
  }
  get activeMenu() {
    const currentRoute = this.currentRoute$.value;
    if (currentRoute.includes("report")) {
      return this.selectedMenu = "report";
    } else if (currentRoute.includes("payment")) {
      return this.selectedMenu = "Payment";
    } else if (currentRoute.includes("hotel") || currentRoute.includes("cancellation") || currentRoute.includes("confirmation")) {
      return this.selectedMenu = "Hotels";
    } else if (currentRoute.includes("role")) {
      return this.selectedMenu = "Roles";
    } else if (currentRoute.includes("user")) {
      return this.selectedMenu = "Users";
    } else if (currentRoute.includes("dashboard")) {
      return this.selectedMenu = "Dashboard";
    } else if (currentRoute.includes("task-management")) {
      return this.selectedMenu = "Task Management";
    } else if (currentRoute.includes("service")) {
      return this.selectedMenu = "Service Settings";
    } else if (currentRoute.includes("guest-reviews")) {
      return this.selectedMenu = "Reviews";
    } else if (currentRoute.includes("form") || currentRoute.includes("view")) {
      return this.selectedMenu = "Hierarchy";
    } else if (currentRoute.includes("technical")) {
      return this.selectedMenu = "Technical Info";
    } else if (currentRoute.includes("profile")) {
      return this.selectedMenu = "Profile";
    } else if (currentRoute.includes("restaurants-list")) {
      return this.selectedMenu = "Features";
    } else if (currentRoute.includes("bookings")) {
      return this.selectedMenu = "Bookings";
    } else if (currentRoute.includes("payment-details")) {
      return this.selectedMenu = "Payment Details";
    } else if (currentRoute.includes("settings")) {
      return this.selectedMenu = "Settings";
    } else if (currentRoute.includes("privacy-policy")) {
      return this.selectedMenu = "Privacy Policy";
    } else if (currentRoute.includes("terms-conditions")) {
      return this.selectedMenu = "Terms and Conditions";
    } else if (currentRoute.includes("department")) {
      return this.selectedMenu = "Department";
    } else if (currentRoute.includes("hierarchy")) {
      return this.selectedMenu = "Hierarchy";
    } else if (currentRoute.includes("features") || currentRoute.includes("feature")) {
      return this.selectedMenu = "Features";
    } else if (currentRoute.includes("task-management")) {
      return this.selectedMenu = "Task Management";
    } else if (currentRoute.includes("outlet")) {
      return this.selectedMenu = "Outlets";
    } else {
      return this.selectedMenu;
    }
  }
  navigateToProfile() {
    this.showAccount = false;
    this.router.navigate(["/profile"]);
  }
  logout() {
    return __async(this, null, function* () {
      try {
        const userId = Number(this.localService.get("UserId"));
        const customerType = this.localService.get("CustomerType");
        if (userId) {
          yield Promise.race([
            this.logoutService.removeFcmToken(userId, customerType),
            new Promise((resolve) => setTimeout(resolve, 4e3))
          ]);
        }
      } catch (err) {
        console.error("Error removing FCM token on logout:", err);
      }
      this.localService.remove("accessToken");
      this.localService.remove("refreshToken");
      this.localService.remove("expireTime");
      this.localService.remove("UserName");
      this.localService.remove("UserEmail");
      this.localService.remove("UserId");
      this.localService.remove("domainName");
      this.localService.remove("rexpireTime");
      this.localService.remove("MemberId");
      this.localService.remove("CustomerType");
      this.localService.remove("guestData");
      this.localService.remove("maxTabReached");
      this.localService.remove("currentTab");
      this.localService.remove("StaffData");
      this.localService.remove("hierarchy");
      this.localService.remove("roleName");
      this.localService.remove("role_id");
      this.localService.remove("Password");
      this.localService.remove("db_schema");
      this.localService.remove("selectedSlots");
      this.localService.remove("baseStaffIds");
      this.localService.remove("allLowerStaffIds");
      this.localService.remove("roomRange");
      this.localService.remove("USERACCESS");
      this.localService.remove("payNowButtonState");
      this.localService.remove("isFirstStaff");
      this.localService.remove("defaultHierarchy");
      this.localService.remove("Role");
      this.localService.remove("roleId");
      this.localService.remove("roleName");
      this.localService.remove("roleModules");
      this.localService.remove("outlet_id");
      this.localService.remove("profile_name");
      this.localService.remove("profile_image");
      this.localService.remove("Name");
      this.localService.remove("paymentDone");
      this.localService.remove("lastValidUrl");
      this.localService.remove("UserFcmTokens");
      this.localService.remove("isFcmUnavailable");
      this.localService.remove("isUserInactive");
      sessionStorage.removeItem("CurrentTabFcmToken");
      sessionStorage.removeItem("dismissedNotificationAlert");
      sessionStorage.removeItem("CurrentSessionId");
      this.localService.set("loggedOut", "true");
      this.router.navigate([""], { skipLocationChange: false, replaceUrl: true });
      this.userAccessService.removeUserAccess();
    });
  }
  toggleLogout(event) {
    if (event) {
      event.stopPropagation();
    }
    this.showAccount = !this.showAccount;
  }
  // Close account dropdown when clicking outside
  onDocumentClick(event) {
    if (this.showAccount) {
      const target = event.target;
      const clickedInsideDropdown = this.accountDropdown?.nativeElement?.contains(target);
      const clickedOnToggle = this.accountToggle?.nativeElement?.contains(target);
      if (!clickedInsideDropdown && !clickedOnToggle) {
        this.showAccount = false;
      }
    }
  }
  toggleNotification() {
    this.showNotification = !this.showNotification;
  }
  getCustomerById() {
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: this.customerType == "Staff" ? { staff_id: this.hotelId } : { id: this.hotelId }
        }
      };
      this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp) {
          this.customerdata = resp.result.data[0];
          this.status = this.customerdata.status;
          resolve();
        }
      }, (err) => {
        this.loaderService.emitComplete();
        if (err.error.statusCode === 403) {
          this.alerts.error("Session Time Out! Please login Again", this.options);
          this.router.navigate([`/login`], { skipLocationChange: false });
        } else if (err.error.message) {
          this.alerts.error(err.error.message, this.options);
        } else {
          this.alerts.error("Something bad happened. Please try again!", this.options);
        }
        reject(err);
      });
    });
  }
  // newly added
  refreshComponentLogic() {
    this.customerType = this.localService.get("CustomerType");
    const hotelId = Number(this.localService.get("UserId"));
    this.hotelId = hotelId;
    if (hotelId) {
      this.getCustomerById().then(() => __async(this, null, function* () {
        this.localService.remove("payNowButtonState");
        yield this.updateHeaderPayNowButton();
        if (this.customerdata) {
          this.customerType = this.customerdata.staff_employee_number == void 0 ? "Customer" : "Staff";
          this.localService.set("CustomerType", this.customerType);
          this.profileService.getAdminProfileDetails(hotelId, this.customerType).subscribe((resp) => {
            if (resp.success === 1 && resp.status_code === 200) {
              const data = resp.result.data[0];
              const profileImage = data?.profile_image?.trim() || "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp";
              let profileName;
              if (this.customerType === "Staff") {
                profileName = data?.full_name ? data?.full_name.trim() : data?.phone_number;
              } else {
                profileName = data?.first_name || data?.last_name ? `${data.first_name || ""} ${data.last_name || ""}`.trim() : data?.phone_number;
              }
              this.profileService.updateProfileImage(profileImage);
              this.profileService.updateProfileName(profileName);
            }
          });
        }
      })).catch((err) => {
        console.error("Error refreshing HeaderComponent details:", err);
      });
    }
  }
  // Newly added for payment
  onPayNowClick() {
    return __async(this, null, function* () {
      yield this.getLastestOrderOfCustomer();
      const allCycles = this.orderdata?.payment_split || [];
      const hasUnpaid = allCycles.some((cycle) => cycle.installments.some((inst) => inst.status === "Not Paid"));
      if (hasUnpaid) {
        yield this.payNow(null);
      } else {
        this.openPaymentModal();
      }
    });
  }
  selectOnlyOne(index) {
    this.selectedIndex = index;
  }
  executePayment() {
    return __async(this, null, function* () {
      yield this.payNow(this.selectedIndex);
      this.closeModal();
    });
  }
  getActiveSubscription() {
    return __async(this, null, function* () {
      return new Promise((resolve, reject) => __async(this, null, function* () {
        try {
          const propertySize = this.customerdata?.property_details?.property_address?.property_size;
          const customerSub = this.customerdata?.subscription_detail;
          if (customerSub) {
            this.activeSubscription = customerSub;
            return resolve();
          }
          const reqBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            extras: {
              find: {},
              pagination: true,
              paginationDetails: { limit: 0, pageSize: 100 },
              sorting: true,
              sortingDetails: { name: 1 }
            }
          };
          const generalResp = yield new Promise((res, rej) => {
            this.hotelenrollmentservice.getAllSubscriptionDetails(reqBody).subscribe((result) => res(result), (error) => rej(error));
          });
          if (generalResp?.result?.data?.length) {
            const allSubs = generalResp.result.data;
            let matched = allSubs.find((sub) => sub.name === propertySize);
            if (!matched) {
              console.warn(`No plan found matching "${propertySize}". Using first plan as default.`);
              matched = allSubs[0];
            }
            this.activeSubscription = matched;
            resolve();
          } else {
            reject("No general subscription plans found.");
          }
        } catch (err) {
          console.error("Error in getActiveSubscription:", err);
          reject(err);
        }
      }));
    });
  }
  payNow(selectedIndex) {
    return __async(this, null, function* () {
      if (selectedIndex !== null && selectedIndex !== void 0) {
        this.selectedIndex = selectedIndex;
      }
      yield this.getCustomerById();
      yield this.getLastestOrderOfCustomer();
      const lastOrder = this.orderdata || null;
      let payment_split = [];
      let paymentType = "";
      if (!lastOrder) {
        payment_split = [];
      } else {
        payment_split = lastOrder.payment_split.map((cycle) => __spreadValues({}, cycle));
      }
      const allPaid = payment_split.length === 0 || payment_split.every((cycle) => cycle.installments.every((inst) => inst.status === "Paid"));
      if (allPaid) {
        yield this.getActiveSubscription();
        const perRoomCost = Number(this.activeSubscription?.perRoomCost || 0);
        const discountType = (this.activeSubscription?.discountType || "").toLowerCase();
        const discountValue = Number(this.activeSubscription?.discountValue || 0);
        const numberOfRooms = Number(this.customerdata?.property_details?.property_address?.number_of_rooms || 0);
        let discountedCost = perRoomCost;
        if (discountType === "percentage") {
          discountedCost = perRoomCost - perRoomCost * discountValue / 100;
        } else if (discountType === "flat") {
          discountedCost = perRoomCost - discountValue;
        }
        discountedCost = Number(discountedCost.toFixed(2));
        const gstPerRoom = Number((discountedCost * 0.18).toFixed(2));
        const yearlyCost = Number((discountedCost * numberOfRooms * 12).toFixed(2));
        const yearlyGst = Number((gstPerRoom * numberOfRooms * 12).toFixed(2));
        const totalYearlyAmount = Number((yearlyCost + yearlyGst).toFixed(2));
        let installments = 1;
        if (this.selectedIndex === 0) {
          paymentType = "quarterly";
          installments = 4;
        }
        if (this.selectedIndex === 1) {
          paymentType = "half-yearly";
          installments = 2;
        }
        if (this.selectedIndex === 2) {
          paymentType = "full";
          installments = 1;
        }
        const subTotalPerInstallment = Number((yearlyCost / installments).toFixed(2));
        const taxPerInstallment = Number((yearlyGst / installments).toFixed(2));
        const totalPerInstallment = Number((subTotalPerInstallment + taxPerInstallment).toFixed(2));
        let baseDate = /* @__PURE__ */ new Date();
        const installmentArr = [];
        for (let i = 0; i < installments; i++) {
          let tempDate = new Date(baseDate);
          if (paymentType === "quarterly")
            tempDate.setMonth(tempDate.getMonth() + 3 * (i + 1));
          if (paymentType === "half-yearly")
            tempDate.setMonth(tempDate.getMonth() + 6 * (i + 1));
          if (paymentType === "full")
            tempDate.setFullYear(tempDate.getFullYear() + 1);
          const subscription_end_date = `${String(tempDate.getDate()).padStart(2, "0")}-${String(tempDate.getMonth() + 1).padStart(2, "0")}-${tempDate.getFullYear()}`;
          installmentArr.push({
            status: "Not Paid",
            sub_total: subTotalPerInstallment,
            tax: taxPerInstallment,
            order_total_amount: totalPerInstallment,
            subscription_end_date
          });
        }
        payment_split.push({
          name: paymentType,
          installments: installmentArr
        });
      } else {
        const nextUnpaidCycleIndex = payment_split.findIndex((cycle) => cycle.installments.some((inst) => inst.status === "Not Paid"));
        if (nextUnpaidCycleIndex === -1) {
          return;
        }
        paymentType = payment_split[nextUnpaidCycleIndex].name;
      }
      let nextUnpaid;
      for (let cycle of payment_split) {
        nextUnpaid = cycle.installments.find((inst) => inst.status === "Not Paid");
        if (nextUnpaid)
          break;
      }
      if (!nextUnpaid) {
        return;
      }
      const order_review = {
        order_summary: {
          sub_total: Number(nextUnpaid.sub_total.toFixed(2)),
          tax: Number(nextUnpaid.tax.toFixed(2)),
          order_total_amount: Number(nextUnpaid.order_total_amount.toFixed(2))
        }
      };
      const isIndia = this.customerdata?.property_details?.property_address?.property_country === "India";
      const taxInfo = isIndia ? { gst_number: this.customerdata?.property_details?.property_address?.property_gst || "" } : { vat_number: this.customerdata?.property_details?.property_address?.property_vat || "" };
      const orderData = {
        customer_id: this.customerdata?.id,
        status: "Awaiting Payment",
        status_id: "1",
        system_label: "Pending",
        orderConfirmDate: /* @__PURE__ */ new Date(),
        subscription_end_date: nextUnpaid.subscription_end_date,
        customer: {
          customer_id: this.customerdata?.id,
          customer_name: this.customerdata?.first_name,
          email: this.customerdata?.email,
          customer_type: "business customer",
          phone_number: this.customerdata?.phone_number,
          address: this.customerdata?.property_details?.property_address?.property_address,
          brand: this.customerdata?.property_details?.contact_details?.brand,
          hotel_name: this.customerdata?.property_details?.contact_details?.hotel_name,
          property_size: this.customerdata?.property_details?.property_address?.property_size,
          number_of_rooms: this.customerdata?.property_details?.property_address?.number_of_rooms,
          is_email_opt_in: false
        },
        "shipping": {
          "shipping_address_count": "",
          "fixed_shippping_price": false,
          "pay_to_logistics": "",
          "free_shipping": false,
          "shipped_date": "",
          "items_total": "",
          "items_shipped": "",
          "items_total_quantity": "",
          "shipping_addresses": [
            __spreadProps(__spreadValues({
              "customer_id": this.customerdata?.id,
              "alias": "",
              "first_name": this.customerdata?.first_name
            }, taxInfo), {
              "last_name": "",
              "company_name": "",
              "entire_location": this.customerdata?.email,
              "address1": this.customerdata?.property_details?.property_address?.property_address,
              "landmark": "",
              "city": "",
              "state": "",
              "country": "",
              "country_code": "104",
              "zipcode": "",
              "email": "",
              "phone_number": "",
              "is_preferred_address": false,
              "address_type": "",
              "latitude": "",
              "longitude": ""
            })
          ],
          "delivery_instructions": "",
          "shipping_method": {
            "name": "",
            "delivery_charge": 0,
            "pay_to_logistics": 0,
            "total_shipping_price": 0
          },
          "shipping_carrier": {
            "shipping_carrier_id": "",
            "shipping_carrier_name": "",
            "api_integration_id": "",
            "api_integration_name": ""
          },
          "deliveries": [],
          "geo_info": {},
          "customer_comment": "",
          "notes": ""
        },
        "payment": {
          "status_flow": {
            "name": "Online Payment",
            "title": "Order - Online Payment",
            "statuses": [
              {
                "name": "",
                "title": "",
                "status_id": 1,
                "status_name": "Pending",
                "status_system_label": "Pending",
                "status_custom_label": "Order Placed",
                "process": "Checkout",
                "sequence": 1,
                "sms_notification": false,
                "email_notification": false,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 2,
                "status_name": "Awaiting Payment",
                "status_system_label": "Awaiting Payment",
                "status_custom_label": "Awaiting Payment",
                "process": "Checkout",
                "sequence": 2,
                "sms_notification": false,
                "email_notification": false,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 3,
                "status_name": "Confirmed",
                "status_system_label": "Confirmed",
                "status_custom_label": "Order Confirmed",
                "process": "Checkout",
                "sequence": 3,
                "sms_notification": true,
                "email_notification": true,
                "push_notification": true
              },
              {
                "name": "",
                "title": "",
                "status_id": 4,
                "status_name": "Processing",
                "status_system_label": "Processing",
                "status_custom_label": "Being Prepared",
                "process": "Manual",
                "sequence": 4,
                "sms_notification": false,
                "email_notification": false,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 5,
                "status_name": "Awaiting Shipment",
                "status_system_label": "Awaiting Shipment",
                "status_custom_label": "Ready for Delivery",
                "process": "Manual",
                "sequence": 5,
                "sms_notification": false,
                "email_notification": false,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 6,
                "status_name": "Shipped",
                "status_system_label": "Shipped",
                "status_custom_label": "Out for Delivery",
                "process": "Manual/API",
                "sequence": 6,
                "sms_notification": false,
                "email_notification": false,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 7,
                "status_name": "Delivered",
                "status_system_label": "Delivered",
                "status_custom_label": "Delivered",
                "process": "Manual/API",
                "sequence": 7,
                "sms_notification": true,
                "email_notification": true,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 8,
                "status_name": "Cancelled",
                "status_system_label": "Cancelled",
                "status_custom_label": "Cancelled",
                "process": "Manual/API",
                "sequence": 8,
                "sms_notification": true,
                "email_notification": true,
                "push_notification": false
              }
            ]
          },
          "payment_date": "",
          "payment_reference_no": "",
          "payment_status": ""
        },
        "delivery": {
          "outlet_id": "1",
          "outlet_name": "guest ezee",
          "email": this.customerdata?.property_details?.contact_details?.email,
          "phone_number": this.customerdata?.property_details?.contact_details?.primary_phone_number,
          "address": this.customerdata?.property_details?.property_address?.property_address,
          "is_email_opt_in": false
        },
        payment_type: paymentType,
        payment_split,
        order_review,
        customer_member_id: this.customerdata?.customer_member_id,
        organization_id: 46,
        store_id: 1,
        created_by: this.localService.get("UserId"),
        is_deleted: false,
        is_active: true,
        modified_by: 16,
        is_registration: true,
        send_sms: true
      };
      const requestData = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: { order_creation: orderData },
        extras: { find: { id: "" } }
      };
      this.hotelenrollmentservice.orderUpsert(requestData).subscribe((resp) => {
        if (!resp.success)
          return console.error("Order creation failed");
        this.upsertData = resp.result.data;
        const hdfcData = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          oid: this.upsertData[0].id,
          customer_id: this.customerdata?.id,
          amount: nextUnpaid.order_total_amount
        };
        this.checkoutApiService.getHDFClink(hdfcData).then((responseData3) => {
          let respData3 = responseData3;
          if (!respData3)
            return console.error("Payment link generation failed");
          const form = document.createElement("form");
          form.method = "POST";
          form.action = respData3.payment_url;
          form.target = "_self";
          const input1 = document.createElement("input");
          input1.name = "encRequest";
          input1.value = respData3.enc_request;
          form.appendChild(input1);
          const input2 = document.createElement("input");
          input2.name = "access_code";
          input2.value = respData3.access_code;
          form.appendChild(input2);
          document.body.appendChild(form);
          form.submit();
        });
      });
    });
  }
  getLastestOrderOfCustomer() {
    return new Promise((resolve, reject) => {
      const req = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // Newly added for getting member id for customer type
            // customer_id: this.hotelId
            "customer_member_id": this.localService.get("MemberId")
          }
        }
      };
      this.hotelenrollmentservice.orderDetailsGetById(req).subscribe({
        next: (res) => {
          const orders = res?.result?.data || [];
          const confirmedOrders = orders.filter((order) => order.status === "Order Confirmed");
          const sortedConfirmed = confirmedOrders.sort((a, b) => {
            const dateA = new Date(a.created_on);
            const dateB = new Date(b.created_on);
            return dateB.getTime() - dateA.getTime();
          });
          this.orderdata = sortedConfirmed.length > 0 ? sortedConfirmed[0] : null;
          resolve(this.orderdata);
        },
        error: (err) => {
          console.error("Error fetching last order:", err);
          reject(err);
        }
      });
    });
  }
  // async updateHeaderPayNowButton() {
  //   await this.getLastestOrderOfCustomer();
  //   if (!this.orderdata || !this.orderdata.payment_split) {
  //     this.paymentEventService.updatePayNowButton(false, false);
  //     return;
  //   }
  //   const allCycles: any[] = this.orderdata.payment_split;
  //   // Find first cycle with unpaid installments
  //   const nextUnpaidCycleIndex = allCycles.findIndex(cycle =>
  //     cycle.installments.some((inst: any) => inst.status === "Not Paid")
  //   );
  //   console.log('nextUnpaidCycleIndex', nextUnpaidCycleIndex);
  //   if (nextUnpaidCycleIndex === -1) {
  //     // All installments are paid
  //     this.paymentEventService.updatePayNowButton(false, false);
  //     this.localService.remove('payNowButtonState');
  //     return;
  //   }
  //   const nextCycle = allCycles[nextUnpaidCycleIndex];
  //   console.log('nextCycle', nextCycle);
  //   const nextUnpaidIndex = nextCycle.installments.findIndex(
  //     (inst: any) => inst.status === "Not Paid"
  //   );
  //   console.log('nextUnpaidIndex', nextUnpaidIndex);
  //   const totalInstallments = nextCycle.installments.length;
  //   console.log('totalInstallments', totalInstallments);
  //   if (nextUnpaidIndex <= 0) {
  //     // First installment not payable yet
  //     this.paymentEventService.updatePayNowButton(false, false);
  //     return;
  //   }
  //   // Enable button only 20 days before prev installment expiry
  //   const prevInstallment = nextCycle.installments[nextUnpaidIndex - 1];
  //   const [day, month, year] = prevInstallment.subscription_end_date.split('-').map(Number);
  //   const subEndDate = new Date(year, month - 1, day);
  //   const today = new Date();
  //   // const enableDate = new Date(subEndDate);
  //   // enableDate.setDate(enableDate.getDate() - 20); // 20 days before due date
  //   const enableDate = new Date(2025, 9, 3);
  //   console.log('enableDate', enableDate);
  //   const showButton = true;
  //   const enabled = today >= enableDate;
  //   // Add cycle name for clarity
  //   const cycleName = nextCycle.name
  //     ? this.capitalizeFirstLetter(nextCycle.name)
  //     : 'Installment';
  //   const installmentText = `${cycleName} - Installment ${nextUnpaidIndex + 1} of ${totalInstallments}`;
  //   console.log('installmentText', installmentText);
  //   // Save to localStorage (optional cache)
  //   const buttonState = { show: showButton, enabled, installmentText };
  //   this.localService.set('payNowButtonState', JSON.stringify(buttonState));
  //   console.log('payNowButtonState', buttonState);
  //   // update service (header binding)
  //   this.paymentEventService.updatePayNowButton(showButton, enabled, installmentText);
  // }
  // async updateHeaderPayNowButton() {
  //   await this.getLastestOrderOfCustomer();
  //   if (!this.orderdata || !this.orderdata.payment_split) {
  //     this.paymentEventService.updatePayNowButton(false, false);
  //     return;
  //   }
  //   const allCycles: any[] = this.orderdata.payment_split;
  //   // Find first unpaid cycle
  //   let nextUnpaidCycleIndex = allCycles.findIndex(cycle =>
  //     cycle.installments.some((inst: any) => inst.status === "Not Paid")
  //   );
  //   console.log('nextUnpaidCycleIndex', nextUnpaidCycleIndex);
  //   // CASE 1: All installments paid — allow new payment cycle creation
  //   if (nextUnpaidCycleIndex === -1) {
  //     const showButton = true;
  //     const enabled = true;
  //     const installmentText = "Start New Payment Cycle";
  //     this.localService.set('payNowButtonState', JSON.stringify({ show: showButton, enabled, installmentText }));
  //     this.paymentEventService.updatePayNowButton(showButton, enabled, installmentText);
  //     console.log("All installments paid. Showing 'Start New Payment Cycle' button.");
  //     return;
  //   }
  //   // CASE 2: Some installments unpaid — continue normal flow
  //   const nextCycle = allCycles[nextUnpaidCycleIndex];
  //   console.log('nextCycle', nextCycle);
  //   const nextUnpaidIndex = nextCycle.installments.findIndex(
  //     (inst: any) => inst.status === "Not Paid"
  //   );
  //   console.log('nextUnpaidIndex', nextUnpaidIndex);
  //   const totalInstallments = nextCycle.installments.length;
  //   console.log('totalInstallments', totalInstallments);
  //   if (nextUnpaidIndex <= 0) {
  //     this.paymentEventService.updatePayNowButton(false, false);
  //     return;
  //   }
  //   // Enable button 20 days before previous installment end date
  //   const prevInstallment = nextCycle.installments[nextUnpaidIndex - 1];
  //   const [day, month, year] = prevInstallment.subscription_end_date.split('-').map(Number);
  //   const subEndDate = new Date(year, month - 1, day);
  //   const today = new Date();
  //   const enableDate = new Date(subEndDate);
  //   enableDate.setDate(enableDate.getDate() - 20); // 20 days before due date
  //   // const enableDate = new Date(2025, 9, 3);
  //   console.log('enableDate', enableDate);
  //   const showButton = true;
  //   const enabled = today >= enableDate;
  //   const cycleName = nextCycle.name
  //     ? this.capitalizeFirstLetter(nextCycle.name)
  //     : 'Installment';
  //   const installmentText = `${cycleName} - Installment ${nextUnpaidIndex + 1} of ${totalInstallments}`;
  //   const buttonState = { show: showButton, enabled, installmentText };
  //   this.localService.set('payNowButtonState', JSON.stringify(buttonState));
  //   this.paymentEventService.updatePayNowButton(showButton, enabled, installmentText);
  //   console.log('Pay Now Button:', buttonState);
  // }
  updateHeaderPayNowButton() {
    return __async(this, null, function* () {
      yield this.getLastestOrderOfCustomer();
      if (!this.orderdata || !this.orderdata.payment_split) {
        this.paymentEventService.updatePayNowButton(false, false);
        return;
      }
      const allCycles = this.orderdata.payment_split;
      let nextUnpaidCycleIndex = allCycles.findIndex((cycle) => cycle.installments.some((inst) => inst.status === "Not Paid"));
      let lastRelevantInstallment;
      if (nextUnpaidCycleIndex === -1) {
        const lastCycle = allCycles[allCycles.length - 1];
        lastRelevantInstallment = lastCycle.installments[lastCycle.installments.length - 1];
      } else {
        const nextCycle = allCycles[nextUnpaidCycleIndex];
        const nextUnpaidIndex = nextCycle.installments.findIndex((inst) => inst.status === "Not Paid");
        lastRelevantInstallment = nextUnpaidIndex > 0 ? nextCycle.installments[nextUnpaidIndex - 1] : null;
      }
      if (!lastRelevantInstallment) {
        this.paymentEventService.updatePayNowButton(false, false);
        return;
      }
      let payNowDays = 0;
      try {
        const userRequest = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: {
            find: {
              id: 1
            }
          }
        };
        const userResp = yield firstValueFrom(this.hotelenrollmenttabviewService.postApiCall(userRequest, ENDPOINTS.GET_USERS_BY_ID));
        if (userResp?.success === 1 && userResp?.result?.data?.[0]) {
          const userData = userResp.result.data[0];
          if (userData.pay_now_days !== void 0 && userData.pay_now_days !== null) {
            payNowDays = Number(userData.pay_now_days);
          }
        } else {
        }
      } catch (err) {
        console.error("Error fetching pay_now_days, falling back to 20:", err);
      }
      const [day, month, year] = lastRelevantInstallment.subscription_end_date.split("-").map(Number);
      const subEndDate = new Date(year, month - 1, day);
      const enableDate = new Date(subEndDate);
      enableDate.setDate(enableDate.getDate() - payNowDays);
      const today = /* @__PURE__ */ new Date();
      const enabled = today >= enableDate;
      let installmentText = "Start New Payment Cycle";
      if (nextUnpaidCycleIndex !== -1) {
        const totalInstallments = allCycles[nextUnpaidCycleIndex].installments.length;
        const nextUnpaidIndex = allCycles[nextUnpaidCycleIndex].installments.findIndex((inst) => inst.status === "Not Paid");
        const cycleName = allCycles[nextUnpaidCycleIndex].name || "Installment";
        installmentText = `${this.capitalizeFirstLetter(cycleName)} - Installment ${nextUnpaidIndex + 1} of ${totalInstallments}`;
      }
      const showButton = true;
      this.localService.set("payNowButtonState", JSON.stringify({ show: showButton, enabled, installmentText }));
      this.paymentEventService.updatePayNowButton(showButton, enabled, installmentText);
    });
  }
  capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  groupNotificationsByDay(flatList) {
    const todayStr = (/* @__PURE__ */ new Date()).toDateString();
    const yesterdayStr = new Date(Date.now() - 864e5).toDateString();
    const todayGroup = { day: "Today", list: [] };
    const yesterdayGroup = { day: "Yesterday", list: [] };
    const olderGroup = { day: "Earlier", list: [] };
    flatList.forEach((n) => {
      const notifDate = new Date(n.time).toDateString();
      if (notifDate === todayStr)
        todayGroup.list.push(n);
      else if (notifDate === yesterdayStr)
        yesterdayGroup.list.push(n);
      else
        olderGroup.list.push(n);
    });
    const grouped = [];
    if (todayGroup.list.length)
      grouped.push(todayGroup);
    if (yesterdayGroup.list.length)
      grouped.push(yesterdayGroup);
    if (olderGroup.list.length)
      grouped.push(olderGroup);
    return grouped;
  }
  // Newly added & commented for Payment modal
  ngAfterViewInit() {
    this.modalInstance = new bootstrap.Modal(this.paymentModal.nativeElement);
  }
  // openPaymentModal() {
  //   console.log('Opening payment type modal...');
  //   this.paymentTypeModal?.show();
  // }
  openPaymentModal() {
    this.modalInstance.show();
  }
  closeModal() {
    this.modalInstance.hide();
  }
  static \u0275fac = function HeaderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeaderComponent)(\u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(UserAccessService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(TechnicalInfoService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(PushService), \u0275\u0275directiveInject(LogoutService), \u0275\u0275directiveInject(StaffService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(CheckoutApiService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeaderComponent, selectors: [["app-header"]], viewQuery: function HeaderComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c02, 5);
      \u0275\u0275viewQuery(_c1, 5);
      \u0275\u0275viewQuery(_c2, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paymentModal = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.accountDropdown = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.accountToggle = _t.first);
    }
  }, hostBindings: function HeaderComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function HeaderComponent_click_HostBindingHandler($event) {
        return ctx.onDocumentClick($event);
      }, false, \u0275\u0275resolveDocument);
    }
  }, inputs: { selectedMenu: "selectedMenu", notifications: "notifications" }, outputs: { close: "close" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 30, vars: 7, consts: [["accountToggle", ""], ["paymentModal", ""], ["accountDropdown", ""], [1, "header"], [1, "menu-name"], [2, "color", "black", "font-size", "20px"], ["src", "assets/images/guestezee/menu.png", "alt", "Menu Icon"], [1, "user-info", "d-flex", "align-items-center"], ["class", "notification-icon", "src", "assets/images/guestezee/notify.png", "alt", "Notification", 3, "click", 4, "ngIf"], [2, "cursor", "pointer", 3, "click"], ["alt", "Profile", 1, "profile-icon", "border", "mr-2", 2, "width", "35px", "height", "35px", "object-fit", "contain", "background-color", "#ffffff", "border-radius", "4px", 3, "src"], [1, "username", "d-none", "d-md-inline"], [1, "bi", "bi-chevron-down", 2, "color", "black", "font-size", "12px", "margin-left", "3px"], ["class", "position-absolute profile-settings border rounded-3 shadow-sm  mt-2", "style", "top: 70%; right: 1.5%; width: 10%; background-color: #fff;    z-index: 1000;", 4, "ngIf"], [3, "close", 4, "ngIf"], ["tabindex", "-1", "aria-hidden", "true", 1, "modal", "fade"], [1, "modal-dialog"], [1, "modal-content", 2, "background-color", "white"], [1, "modal-header"], [1, "modal-title", 2, "color", "#800020"], ["type", "button", 1, "btn-close", 3, "click"], [1, "modal-body"], ["style", "padding:2px;", 4, "ngFor", "ngForOf"], [1, "modal-footer"], ["type", "button", 1, "btn", "btn-danger", 2, "color", "#800020", "background", "white", "border", "2px solid #8b1633", 3, "click"], ["type", "button", 1, "btn", "btn-danger", 2, "color", "white", "background", "#800020", 3, "click"], ["src", "assets/images/guestezee/notify.png", "alt", "Notification", 1, "notification-icon", 3, "click"], [1, "position-absolute", "profile-settings", "border", "rounded-3", "shadow-sm", "mt-2", 2, "top", "70%", "right", "1.5%", "width", "10%", "background-color", "#fff", "z-index", "1000"], [1, "btn", "d-flex", "align-items-center", "shadow-none", "border-0", "pt-2", "ps-2", "pe-3", 3, "click"], [1, "fas", "fa-user-circle", "me-2", 2, "color", "#800020", "font-size", "15px"], [2, "font-size", "15px", "font-weight", "600"], [1, "btn", "d-flex", "align-items-center", "shadow-none", "border-0", "ps-2", "pe-3", 3, "click"], [1, "fas", "fa-power-off", "me-2", 2, "color", "#800020", "font-size", "14px"], [3, "close"], [2, "padding", "2px"], ["type", "radio", 3, "change", "checked"]], template: function HeaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "header", 3)(1, "div", 4)(2, "h1", 5);
      \u0275\u0275element(3, "img", 6);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 7);
      \u0275\u0275template(6, HeaderComponent_img_6_Template, 1, 0, "img", 8);
      \u0275\u0275elementStart(7, "div", 9, 0);
      \u0275\u0275listener("click", function HeaderComponent_Template_div_click_7_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.toggleLogout($event));
      });
      \u0275\u0275element(9, "img", 10);
      \u0275\u0275elementStart(10, "span", 11);
      \u0275\u0275text(11);
      \u0275\u0275elementEnd();
      \u0275\u0275element(12, "i", 12);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(13, HeaderComponent_div_13_Template, 10, 0, "div", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275template(14, HeaderComponent_app_notification_14_Template, 1, 0, "app-notification", 14);
      \u0275\u0275elementStart(15, "div", 15, 1)(17, "div", 16)(18, "div", 17)(19, "div", 18)(20, "h4", 19);
      \u0275\u0275text(21, "Payment Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "button", 20);
      \u0275\u0275listener("click", function HeaderComponent_Template_button_click_22_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeModal());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "div", 21);
      \u0275\u0275template(24, HeaderComponent_div_24_Template, 3, 2, "div", 22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "div", 23)(26, "button", 24);
      \u0275\u0275listener("click", function HeaderComponent_Template_button_click_26_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeModal());
      });
      \u0275\u0275text(27, "Close");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "button", 25);
      \u0275\u0275listener("click", function HeaderComponent_Template_button_click_28_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.executePayment());
      });
      \u0275\u0275text(29, "Pay");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("\xA0\xA0", ctx.activeMenu, " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.customerType == "Staff");
      \u0275\u0275advance(3);
      \u0275\u0275property("src", ctx.profile_image, \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.profile_name);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.showAccount);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showNotification && ctx.customerType === "Staff");
      \u0275\u0275advance(10);
      \u0275\u0275property("ngForOf", ctx.paymentoptions);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, NotificationComponent], styles: ["\n\n.header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background-color: white;\n  color: white;\n  padding: 10px 20px;\n  background-color: #fff;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.4);\n  border-bottom: 1px solid transparent;\n  margin-left: 19%;\n  position: sticky;\n  top: 0;\n  z-index: 99;\n}\n.menu-name[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.5rem;\n}\n.user-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 15px;\n}\n.user-info[_ngcontent-%COMP%]   .username[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: black;\n}\n.user-info[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 35px;\n  cursor: pointer;\n}\n.header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background-color: #fff;\n  padding: 10px 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.4);\n  border-bottom: 1px solid transparent;\n}\n.menu-name[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.5rem;\n}\n.user-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 15px;\n}\n.user-info[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 35px;\n  cursor: pointer;\n}\n@media (max-width: 767px) {\n  .header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .user-info[_ngcontent-%COMP%] {\n    margin-top: 10px;\n    gap: 10px;\n  }\n  .user-info[_ngcontent-%COMP%]   .username[_ngcontent-%COMP%] {\n    font-size: 14px;\n    color: black;\n  }\n}\n@media (min-width: 768px) {\n  .user-info[_ngcontent-%COMP%]   .username[_ngcontent-%COMP%] {\n    font-size: 15px;\n    color: black;\n  }\n}\n.profile-settings[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  color: #800020;\n}\n.pay-button[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  padding: 5px 10px;\n  color: white;\n  background-color: #800020;\n  border: none;\n  border-radius: 10px;\n  cursor: pointer;\n}\n.pay-button.pay-button-overdue[_ngcontent-%COMP%] {\n  background-color: #ff0000;\n  font-weight: 700;\n}\n.pay-button.disabled-btn[_ngcontent-%COMP%], \n.pay-button[_ngcontent-%COMP%]:disabled {\n  background-color: #cccccc;\n  cursor: not-allowed;\n  color: #666666;\n}\n/*# sourceMappingURL=header.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeaderComponent, { className: "HeaderComponent", filePath: "src\\app\\shared\\header\\header.component.ts", lineNumber: 42 });
})();

// src/app/shared/menu-bar/menu-bar.component.ts
var _c03 = () => ["/task-management"];
var _c12 = (a0) => ({ "rotate": a0 });
var _c22 = () => ["/bookings"];
var _c3 = () => ["/guests-list"];
var _c4 = () => ["/features"];
var _c5 = () => ["/payment-details"];
var _c6 = () => ["/outlet-list"];
function MenuBarComponent_li_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 13);
    \u0275\u0275listener("click", function MenuBarComponent_li_5_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("dashboard");
      return \u0275\u0275resetView(ctx_r1.sendValue("Dashboard"));
    });
    \u0275\u0275element(1, "img", 14);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Dashboard");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("dashboard"));
  }
}
function MenuBarComponent_li_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 15);
    \u0275\u0275listener("click", function MenuBarComponent_li_6_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("overview-dashboard");
      return \u0275\u0275resetView(ctx_r1.sendValue("Hotel Overview"));
    });
    \u0275\u0275element(1, "img", 16);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Hotel Overview");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("overview-dashboard"));
  }
}
function MenuBarComponent_li_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 17);
    \u0275\u0275listener("click", function MenuBarComponent_li_7_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("fb-dashboard");
      return \u0275\u0275resetView(ctx_r1.sendValue("F&B Dashboard"));
    });
    \u0275\u0275element(1, "img", 18);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "F&B Dashboard");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("fb-dashboard"));
  }
}
function MenuBarComponent_li_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 19);
    \u0275\u0275listener("click", function MenuBarComponent_li_8_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("fo-dashboard");
      return \u0275\u0275resetView(ctx_r1.sendValue("Front Office Dashboard"));
    });
    \u0275\u0275element(1, "img", 20);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Front Office Dashboard");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("fo-dashboard"));
  }
}
function MenuBarComponent_li_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 21);
    \u0275\u0275listener("click", function MenuBarComponent_li_9_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("hk-dashboard");
      return \u0275\u0275resetView(ctx_r1.sendValue("Housekeeping Dashboard"));
    });
    \u0275\u0275element(1, "img", 22);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Housekeeping Dashboard");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("hk-dashboard"));
  }
}
function MenuBarComponent_li_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 23);
    \u0275\u0275listener("click", function MenuBarComponent_li_10_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("task");
      return \u0275\u0275resetView(ctx_r1.sendValue("Task Management"));
    });
    \u0275\u0275element(1, "img", 24);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Task Management");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("task"));
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(3, _c03));
  }
}
function MenuBarComponent_li_11_i_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 30);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(1, _c12, ctx_r1.isHotelSubmenuOpen));
  }
}
function MenuBarComponent_li_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 25);
    \u0275\u0275listener("click", function MenuBarComponent_li_11_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSubmenu("Hotels"));
    });
    \u0275\u0275elementStart(1, "div", 26)(2, "div", 27);
    \u0275\u0275element(3, "img", 28);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Hotels");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, MenuBarComponent_li_11_i_6_Template, 1, 3, "i", 29);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("hotel"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r1.canShowMenu("HOTELS") && (ctx_r1.customerType === "Staff" || ctx_r1.isApproved()));
  }
}
function MenuBarComponent_li_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 31)(1, "div", 32)(2, "span", 33);
    \u0275\u0275listener("click", function MenuBarComponent_li_12_Template_span_click_2_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("hotel-0");
      return \u0275\u0275resetView(ctx_r1.navigateToHotelTab(0));
    });
    \u0275\u0275text(3, "Office Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 33);
    \u0275\u0275listener("click", function MenuBarComponent_li_12_Template_span_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("hotel-1");
      return \u0275\u0275resetView(ctx_r1.navigateToHotelTab(1));
    });
    \u0275\u0275text(5, "Property Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 33);
    \u0275\u0275listener("click", function MenuBarComponent_li_12_Template_span_click_6_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("hotel-4");
      return \u0275\u0275resetView(ctx_r1.navigateToHotelTab(2));
    });
    \u0275\u0275text(7, "Technical Info");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.isActive("hotel-0"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.isActive("hotel-1"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.isActive("hotel-4"));
  }
}
function MenuBarComponent_li_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 23);
    \u0275\u0275listener("click", function MenuBarComponent_li_13_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("bookings");
      return \u0275\u0275resetView(ctx_r1.sendValue("Bookings"));
    });
    \u0275\u0275element(1, "img", 34);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Bookings");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("bookings"));
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(3, _c22));
  }
}
function MenuBarComponent_li_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 23);
    \u0275\u0275listener("click", function MenuBarComponent_li_14_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("guests");
      return \u0275\u0275resetView(ctx_r1.sendValue("Guests"));
    });
    \u0275\u0275elementStart(1, "div", 26)(2, "div", 27);
    \u0275\u0275element(3, "i", 35);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Guests");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("guests"));
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(3, _c3));
  }
}
function MenuBarComponent_li_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 25);
    \u0275\u0275listener("click", function MenuBarComponent_li_15_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSubmenu("User Access"));
    });
    \u0275\u0275elementStart(1, "div", 26)(2, "div", 27);
    \u0275\u0275element(3, "img", 36);
    \u0275\u0275elementStart(4, "a");
    \u0275\u0275text(5, "User Access");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "i", 30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("user-access"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(3, _c12, ctx_r1.isUserAccessSubmenuOpen));
  }
}
function MenuBarComponent_li_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 31)(1, "div", 32)(2, "a", 37);
    \u0275\u0275listener("click", function MenuBarComponent_li_16_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("role");
      return \u0275\u0275resetView(ctx_r1.sendValue("Roles"));
    });
    \u0275\u0275text(3, "Roles");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 38);
    \u0275\u0275listener("click", function MenuBarComponent_li_16_Template_a_click_4_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("user");
      return \u0275\u0275resetView(ctx_r1.sendValue("Users"));
    });
    \u0275\u0275text(5, "Users");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 39);
    \u0275\u0275listener("click", function MenuBarComponent_li_16_Template_a_click_6_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("staff");
      return \u0275\u0275resetView(ctx_r1.sendValue("Staff"));
    });
    \u0275\u0275text(7, "Staff");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.isActive("role"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.isActive("user"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.isActive("staff"));
  }
}
function MenuBarComponent_li_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 25);
    \u0275\u0275listener("click", function MenuBarComponent_li_17_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSubmenu("Settings"));
    });
    \u0275\u0275elementStart(1, "div", 26)(2, "div", 27);
    \u0275\u0275element(3, "img", 40);
    \u0275\u0275elementStart(4, "a");
    \u0275\u0275text(5, "System Settings");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "i", 30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("settings-main"));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(3, _c12, ctx_r1.isSettingsSubmenuOpen));
  }
}
function MenuBarComponent_li_18_a_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 46);
    \u0275\u0275listener("click", function MenuBarComponent_li_18_a_4_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.setActiveMenu("department");
      return \u0275\u0275resetView(ctx_r1.sendValue("Department"));
    });
    \u0275\u0275text(1, "Department");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.isActive("department"));
  }
}
function MenuBarComponent_li_18_a_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 47);
    \u0275\u0275listener("click", function MenuBarComponent_li_18_a_5_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.setActiveMenu("service-tab");
      return \u0275\u0275resetView(ctx_r1.sendValue("Service Tab"));
    });
    \u0275\u0275text(1, "Service Tab");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.isActive("service-tab"));
  }
}
function MenuBarComponent_li_18_a_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 48);
    \u0275\u0275listener("click", function MenuBarComponent_li_18_a_6_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.setActiveMenu("service");
      return \u0275\u0275resetView(ctx_r1.sendValue("Service"));
    });
    \u0275\u0275text(1, "Service");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.isActive("service"));
  }
}
function MenuBarComponent_li_18_a_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 49);
    \u0275\u0275listener("click", function MenuBarComponent_li_18_a_7_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.setActiveMenu("hierarchy");
      return \u0275\u0275resetView(ctx_r1.sendValue("Hierarchy"));
    });
    \u0275\u0275text(1, "Hierarchy");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", ctx_r1.isActive("hierarchy"));
  }
}
function MenuBarComponent_li_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 31)(1, "div", 32)(2, "a", 41);
    \u0275\u0275listener("click", function MenuBarComponent_li_18_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("settings-page");
      return \u0275\u0275resetView(ctx_r1.sendValue("Settings"));
    });
    \u0275\u0275text(3, "Settings");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, MenuBarComponent_li_18_a_4_Template, 2, 2, "a", 42)(5, MenuBarComponent_li_18_a_5_Template, 2, 2, "a", 43)(6, MenuBarComponent_li_18_a_6_Template, 2, 2, "a", 44)(7, MenuBarComponent_li_18_a_7_Template, 2, 2, "a", 45);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.isActive("settings-page"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.customerType === "Customer" && ctx_r1.isApproved());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.customerType === "Customer" && ctx_r1.isApproved());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.customerType === "Customer" && ctx_r1.isApproved());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.customerType === "Customer" && ctx_r1.isApproved());
  }
}
function MenuBarComponent_li_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 23);
    \u0275\u0275listener("click", function MenuBarComponent_li_19_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("features");
      return \u0275\u0275resetView(ctx_r1.sendValue("Features"));
    });
    \u0275\u0275element(1, "img", 50);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Features (Upselling)");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("features"));
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(3, _c4));
  }
}
function MenuBarComponent_li_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 23);
    \u0275\u0275listener("click", function MenuBarComponent_li_20_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("payment");
      return \u0275\u0275resetView(ctx_r1.sendValue("Payment"));
    });
    \u0275\u0275element(1, "img", 51);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Payment");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("payment"));
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(3, _c5));
  }
}
function MenuBarComponent_li_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 23);
    \u0275\u0275listener("click", function MenuBarComponent_li_21_Template_li_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.setActiveMenu("outlet");
      return \u0275\u0275resetView(ctx_r1.sendValue("Outlet"));
    });
    \u0275\u0275elementStart(1, "div", 26)(2, "div", 27);
    \u0275\u0275element(3, "i", 52);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Outlets");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r1.isActive("outlet"));
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(3, _c6));
  }
}
var MenuBarComponent = class _MenuBarComponent {
  router;
  route;
  localService;
  hotelenrollmentservice;
  loaderService;
  alerts;
  userAccessService;
  sharedDataService;
  roleListingService;
  hotelListService;
  permissionService;
  cdr;
  menuSelected = new EventEmitter();
  continue = new EventEmitter();
  customerdata;
  hotelLogoUrl = null;
  customerType;
  hotelId = null;
  navigationHotelId = null;
  // ID to use for Hotels menu navigation
  // activeMenu stores the precise active key (e.g. 'role', 'user', 'staff', 'hotel-0', 'hotel', 'settings-page', 'dashboard', ...)
  activeMenu = "";
  // which parent submenus are open
  isHotelSubmenuOpen = false;
  isUserAccessSubmenuOpen = false;
  isSettingsSubmenuOpen = false;
  roleModules = [];
  // Newlya dded for submenu active
  currentHotelTab = 0;
  // End for submenu active
  constructor(router, route, localService, hotelenrollmentservice, loaderService, alerts, userAccessService, sharedDataService, roleListingService, hotelListService, permissionService, cdr) {
    this.router = router;
    this.route = route;
    this.localService = localService;
    this.hotelenrollmentservice = hotelenrollmentservice;
    this.loaderService = loaderService;
    this.alerts = alerts;
    this.userAccessService = userAccessService;
    this.sharedDataService = sharedDataService;
    this.roleListingService = roleListingService;
    this.hotelListService = hotelListService;
    this.permissionService = permissionService;
    this.cdr = cdr;
  }
  ngOnInit() {
    this.customerType = this.localService.get("CustomerType");
    this.hotelId = Number(this.localService.get("UserId"));
    this.loadRoleModulesFromStorage();
    this.fetchHotelLogo();
    this.sharedDataService.hotelLogo$.subscribe((logoUrl) => {
      if (logoUrl !== void 0) {
        this.hotelLogoUrl = logoUrl;
      }
    });
    this.sharedDataService.tab$.subscribe((tabIndex) => {
      this.currentHotelTab = tabIndex;
      const currentUrl = this.router.url;
      if (currentUrl.includes("/edit-new-hotel") || currentUrl.includes("/hotel") || currentUrl.includes("cancellation") || currentUrl.includes("confirmation")) {
        if (this.isApproved()) {
          if (tabIndex === 0) {
            this.activeMenu = "hotel-0";
          } else if (tabIndex === 1) {
            this.activeMenu = "hotel-1";
          } else if (tabIndex === 2) {
            this.activeMenu = "hotel-4";
          } else {
            this.activeMenu = "hotel";
          }
        } else {
          this.activeMenu = "hotel";
        }
      }
    });
    this.getCustomerType().then(() => {
      if (this.customerType && this.hotelId) {
        this.getCustomerById().then(() => {
          if (this.customerType === "Customer" && !this.customerdata?.customer_member_id) {
            this.findCustomerByMemberId();
          } else if (this.customerType === "Customer" && this.customerdata?.customer_member_id) {
            this.navigationHotelId = this.hotelId;
          } else if (this.customerType === "Staff") {
            this.findCustomerByMemberId();
          }
          this.resolveAndLoadRoleModules();
          this.updateActiveMenu(this.router.url);
        });
      }
    });
    this.route.queryParams.subscribe((params) => {
      const customerIdFromUrl = params["customer_id"];
      if (customerIdFromUrl) {
        this.hotelId = Number(customerIdFromUrl);
        if (this.router.url.includes("cancellation") || this.router.url.includes("confirmation")) {
          this.refreshComponentLogic();
        }
      }
      this.updateActiveMenu(this.router.url);
    });
    const initialUrl = this.router.url;
    this.updateActiveMenu(initialUrl);
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
      this.updateActiveMenu(event.urlAfterRedirects);
      this.customerType = this.localService.get("CustomerType") || this.customerType;
      this.resolveAndLoadRoleModules();
    });
    this.resolveAndLoadRoleModules();
  }
  loadRoleModulesFromStorage() {
    try {
      const stored = this.localService.get("roleModules");
      if (!stored) {
        this.roleModules = [];
        return;
      }
      const parsed = typeof stored === "string" ? JSON.parse(stored) : stored;
      this.roleModules = Array.isArray(parsed) ? parsed : [];
      this.permissionService.refreshModules();
    } catch {
      this.roleModules = [];
    }
  }
  getStoredRoleId() {
    const fromStorage = this.localService.get("roleId");
    if (fromStorage !== null && fromStorage !== void 0 && fromStorage !== "" && fromStorage !== "null" && fromStorage !== "undefined") {
      return fromStorage;
    }
    return this.customerdata?.role_id || null;
  }
  resolveAndLoadRoleModules() {
    const roleId = this.getStoredRoleId();
    if (roleId !== null && roleId !== void 0 && roleId !== "" && roleId !== "null" && roleId !== "undefined") {
      this.localService.set("roleId", roleId);
      this.getRoleById(roleId);
    } else {
      this.loadRoleModulesFromStorage();
      this.cdr.detectChanges();
    }
  }
  updateActiveMenu(url) {
    this.activeMenu = "";
    this.resetAllSubmenus();
    if (url.includes("/role")) {
      this.activeMenu = "role";
      this.isUserAccessSubmenuOpen = true;
    } else if (url.includes("/user")) {
      this.activeMenu = "user";
      this.isUserAccessSubmenuOpen = true;
    } else if (url.includes("/staff")) {
      this.activeMenu = "staff";
      this.isUserAccessSubmenuOpen = true;
    } else if (url.includes("/edit-new-hotel") || url.includes("/hotel") || url.includes("cancellation") || url.includes("confirmation")) {
      if (this.isApproved()) {
        if (this.currentHotelTab === 0) {
          this.activeMenu = "hotel-0";
        } else if (this.currentHotelTab === 1) {
          this.activeMenu = "hotel-1";
        } else if (this.currentHotelTab === 2) {
          this.activeMenu = "hotel-4";
        } else {
          this.activeMenu = "hotel";
        }
      } else {
        this.activeMenu = "hotel";
      }
      this.isHotelSubmenuOpen = true;
    } else if (url.includes("/settings") || url.includes("/privacy-policy") || url.includes("/terms-conditions")) {
      this.activeMenu = "settings-page";
      this.isSettingsSubmenuOpen = true;
    } else if (url.includes("/bookings")) {
      this.activeMenu = "bookings";
    } else if (url.includes("/guests-list")) {
      this.activeMenu = "guests";
    } else if (url.includes("/payment-details")) {
      this.activeMenu = "payment";
    } else if (url.includes("/fb/dashboard")) {
      this.activeMenu = "fb-dashboard";
    } else if (url.includes("/fo/dashboard")) {
      this.activeMenu = "fo-dashboard";
    } else if (url.includes("/hk/dashboard")) {
      this.activeMenu = "hk-dashboard";
    } else if (url.includes("/overview-dashboard") || url.includes("/kot-dashboard")) {
      this.activeMenu = "overview-dashboard";
    } else if (url.includes("/dashboard") || url.includes("report") || url.includes("/guest-reviews")) {
      this.activeMenu = "dashboard";
    } else if (url.includes("/task-management")) {
      this.activeMenu = "task";
    } else if (url.includes("/outlet-list") || url.includes("/outlet-creation") || url.includes("/create-outlet") || url.includes("/product") || url.includes("/add-product")) {
      this.activeMenu = "outlet";
    } else if (url.includes("/department")) {
      this.activeMenu = "department";
      this.isSettingsSubmenuOpen = true;
    } else if (url.includes("/service-tab")) {
      this.activeMenu = "service-tab";
      this.isSettingsSubmenuOpen = true;
    } else if (url.includes("/service") || url.includes("/add-new-service") || url.includes("/edit-service") || url.includes("/view-service")) {
      this.activeMenu = "service";
      this.isSettingsSubmenuOpen = true;
    } else if (url.includes("/member-hierarchy") || url.includes("/create-new-hierarchy") || url.includes("/edit-hierarchy") || url.includes("/view-hierarchy")) {
      this.activeMenu = "hierarchy";
      this.isSettingsSubmenuOpen = true;
    } else if (url.includes("/features") || url.includes("/restaurants-list") || url.includes("/features-list") || url.includes("/feature-creation")) {
      this.activeMenu = "features";
    } else if (url.includes("/profile")) {
      this.activeMenu = "";
    }
  }
  // Newly added for getting customer id for customer type
  // Old code (commented out)
  // async getCustomerById(): Promise<void> {
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: {
  //       find: this.customerType === 'Staff'
  //         ? { staff_id: this.hotelId }
  //         : { id: this.hotelId }
  //     }
  //   };
  //   this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe({
  //     next: (resp: any) => {
  //       this.loaderService.emitComplete();
  //       if (resp) this.customerdata = resp.result.data[0];
  //     },
  //     error: err => this.handleError(err)
  //   });
  // }
  getCustomerById() {
    return __async(this, null, function* () {
      return new Promise((resolve, reject) => {
        const isPayment = this.isPaymentRoute();
        const requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: {
            find: isPayment ? { id: this.hotelId } : this.customerType === "Staff" ? { staff_id: this.hotelId } : { id: this.hotelId }
          }
        };
        this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe({
          next: (resp) => {
            this.loaderService.emitComplete();
            if (resp) {
              this.customerdata = resp.result.data[0];
              this.localService.set("Status", this.customerdata?.status);
              resolve();
            } else {
              reject("No customer data found");
            }
          },
          error: (err) => {
            this.handleError(err);
            reject(err);
          }
        });
      });
    });
  }
  // Find hotel customer where customer_member_id matches the logged-in member_id
  findCustomerByMemberId(onFound) {
    const memberId = this.localService.get("MemberId");
    if (!memberId) {
      return;
    }
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: memberId
        }
      }
    };
    this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
      next: (resp) => {
        if (resp && resp.success === 1 && resp.status_code === 200 && resp.result?.data?.length > 0) {
          const foundCustomer = resp.result.data[0];
          this.navigationHotelId = foundCustomer.id;
          this.cdr.detectChanges();
          if (onFound && foundCustomer.id != null) {
            onFound(Number(foundCustomer.id));
          }
        }
      },
      error: (err) => {
        console.error("Error finding customer by customer_member_id:", err);
      }
    });
  }
  resolveHotelAndNavigate(tabIndex) {
    this.findCustomerByMemberId((id) => {
      if (tabIndex != null) {
        this.router.navigate(["/edit-new-hotel", id], { queryParams: { tab: tabIndex } });
      } else {
        this.router.navigate(["/edit-new-hotel", id]);
      }
    });
  }
  /** Hotel customer id for Hotels menu — never use Staff UserId (staff_id). */
  getHotelsNavigationId() {
    if (this.navigationHotelId != null && !isNaN(Number(this.navigationHotelId))) {
      return Number(this.navigationHotelId);
    }
    const type = this.customerType || this.localService.get("CustomerType");
    if (type === "Staff") {
      return null;
    }
    if (this.hotelId != null && !isNaN(Number(this.hotelId)) && Number(this.hotelId) !== 0) {
      return Number(this.hotelId);
    }
    return null;
  }
  // Ended for getting customer id for customer type
  getCustomerType() {
    return __async(this, null, function* () {
      return new Promise((resolve, reject) => {
        const isPayment = this.isPaymentRoute();
        const requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: {
            find: isPayment ? { id: this.hotelId } : this.customerType === "Staff" ? { staff_id: this.hotelId } : { id: this.hotelId }
          }
        };
        this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe({
          next: (resp) => {
            this.loaderService.emitComplete();
            if (resp && resp.result && resp.result.data && resp.result.data.length > 0) {
              this.customerdata = resp.result.data[0];
              this.customerType = this.customerdata.staff_employee_number == void 0 ? "Customer" : "Staff";
              this.localService.set("CustomerType", this.customerType);
              this.localService.set("Status", this.customerdata?.status);
              resolve();
            } else {
              resolve();
            }
          },
          error: (err) => {
            this.handleError(err);
            reject(err);
          }
        });
      });
    });
  }
  isPaymentRoute() {
    const url = this.router.url.toLowerCase();
    return url.includes("confirmation") || url.includes("cancellation");
  }
  isApproved() {
    const status = (this.customerdata?.status || this.localService.get("Status") || "").toString().toLowerCase();
    return status === "approved";
  }
  /**
   * Show a sidebar item when the role has any permission for that module.
   * Staff: permission alone is enough.
   * Customer: must be approved (except HOTELS, which stays available during enrollment).
   * If customer type is not yet resolved, still show when permission exists.
   */
  canShowMenu(moduleName) {
    if (!this.roleModules?.length) {
      this.loadRoleModulesFromStorage();
    }
    if (!this.hasAnyPermission(moduleName)) {
      return false;
    }
    const type = this.customerType || this.localService.get("CustomerType");
    if (type === "Staff" || !type) {
      return true;
    }
    if (type === "Customer") {
      if ((moduleName || "").toUpperCase() === "HOTELS") {
        return true;
      }
      return this.isApproved();
    }
    return true;
  }
  handleError(err) {
    this.loaderService.emitComplete();
    if (err.error?.statusCode === 403) {
      this.alerts.error("Session Time Out! Please login Again");
      this.router.navigate(["/login"]);
    } else if (err.error?.message) {
      this.alerts.error(err.error.message);
    } else {
      this.alerts.error("Something bad happened. Please try again!");
    }
  }
  sendValue(value) {
    this.menuSelected.emit(value);
  }
  /** Old approach: submenu used to call goToTab('Registered Office Details') etc. - only worked when already on hotel page. */
  goToTab(tabName) {
    const nextTab = document.getElementById(tabName);
    if (nextTab)
      nextTab.click();
  }
  /**
   * Navigate to the Hotels (edit-new-hotel) page and open the given tab by index.
   * Uses route + query param so the correct tab opens even when coming from another page.
   */
  navigateToHotelTab(tabIndex) {
    const id = this.getHotelsNavigationId();
    if (id == null) {
      this.resolveHotelAndNavigate(tabIndex);
      return;
    }
    this.router.navigate(["/edit-new-hotel", id], { queryParams: { tab: tabIndex } });
  }
  setActiveMenu(menu) {
    this.activeMenu = menu;
    if (menu.startsWith("hotel")) {
      this.isHotelSubmenuOpen = true;
      this.isUserAccessSubmenuOpen = false;
      this.isSettingsSubmenuOpen = false;
    } else if (["role", "user", "staff"].includes(menu)) {
      this.isUserAccessSubmenuOpen = true;
      this.isHotelSubmenuOpen = false;
      this.isSettingsSubmenuOpen = false;
    } else if (menu.startsWith("settings") || menu.startsWith("department") || menu.startsWith("service") || menu.startsWith("hierarchy") || menu.startsWith("service-tab")) {
      this.isSettingsSubmenuOpen = true;
      this.isHotelSubmenuOpen = false;
      this.isUserAccessSubmenuOpen = false;
    } else {
      this.resetAllSubmenus();
    }
  }
  toggleSubmenu(menu) {
    if (menu === "Hotels") {
      this.isHotelSubmenuOpen = !this.isHotelSubmenuOpen;
      this.isUserAccessSubmenuOpen = false;
      this.isSettingsSubmenuOpen = false;
      this.activeMenu = "hotel";
      const id = this.getHotelsNavigationId();
      if (id != null) {
        this.router.navigate(["/edit-new-hotel", id]);
      } else {
        this.resolveHotelAndNavigate();
      }
    } else if (menu === "User Access") {
      this.isUserAccessSubmenuOpen = !this.isUserAccessSubmenuOpen;
      this.isHotelSubmenuOpen = false;
      this.isSettingsSubmenuOpen = false;
      this.activeMenu = "user-access";
    } else if (menu === "Settings") {
      this.isSettingsSubmenuOpen = !this.isSettingsSubmenuOpen;
      this.isHotelSubmenuOpen = false;
      this.isUserAccessSubmenuOpen = false;
      this.activeMenu = "settings-main";
    }
  }
  resetAllSubmenus() {
    this.isHotelSubmenuOpen = false;
    this.isUserAccessSubmenuOpen = false;
    this.isSettingsSubmenuOpen = false;
  }
  isActive(menu) {
    return this.activeMenu === menu;
  }
  isAdminRole() {
    const role = (this.localService.get("roleName") || "").trim().toLowerCase();
    return role === "admin";
  }
  // Newly added for role access — uses www.guestezee.com:1306/roles/getall
  getRoleById(id) {
    const memberId = this.localService.get("MemberId") || this.customerdata?.customer_member_id || this.customerdata?.member_id;
    const findWithMember = { id: Number(id) };
    if (memberId && memberId !== "null" && memberId !== "undefined") {
      findWithMember.member_id = memberId;
    }
    const requestWithMember = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: findWithMember }
    };
    this.roleListingService.getAllRoles(requestWithMember).subscribe({
      next: (response) => {
        if (response?.success === 1 && response?.result?.data?.length > 0) {
          this.applyRoleModules(response.result.data[0]);
          return;
        }
        if (findWithMember.member_id) {
          this.fetchRoleByIdOnly(id);
        } else {
          this.loadRoleModulesFromStorage();
          this.cdr.detectChanges();
        }
      },
      error: () => {
        if (findWithMember.member_id) {
          this.fetchRoleByIdOnly(id);
        } else {
          this.loadRoleModulesFromStorage();
          this.cdr.detectChanges();
        }
      }
    });
  }
  fetchRoleByIdOnly(id) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { id: Number(id) } }
    };
    this.roleListingService.getAllRoles(requestBody).subscribe({
      next: (response) => {
        if (response?.success === 1 && response?.result?.data?.length > 0) {
          this.applyRoleModules(response.result.data[0]);
        } else {
          this.loadRoleModulesFromStorage();
          this.cdr.detectChanges();
        }
      },
      error: () => {
        this.loadRoleModulesFromStorage();
        this.cdr.detectChanges();
      }
    });
  }
  applyRoleModules(role) {
    const modules = Array.isArray(role?.modules) ? role.modules : [];
    this.localService.set("roleModules", JSON.stringify(modules));
    if (role?.id !== void 0 && role?.id !== null) {
      this.localService.set("roleId", role.id);
    }
    if (role?.name) {
      this.localService.set("roleName", role.name);
    }
    this.roleModules = modules;
    this.permissionService.refreshModules();
    this.cdr.detectChanges();
  }
  findRoleModule(moduleName) {
    if (!this.roleModules || !Array.isArray(this.roleModules) || this.roleModules.length === 0) {
      this.loadRoleModulesFromStorage();
    }
    if (!this.roleModules || !Array.isArray(this.roleModules)) {
      return null;
    }
    return this.roleModules.find((m) => (m.module_name || "").toUpperCase() === (moduleName || "").toUpperCase());
  }
  hasReadPermission(moduleName) {
    return this.findRoleModule(moduleName)?.permission?.has_read_permission === true;
  }
  hasAddPermission(moduleName) {
    return this.findRoleModule(moduleName)?.permission?.has_add_permission === true;
  }
  hasEditPermission(moduleName) {
    return this.findRoleModule(moduleName)?.permission?.has_edit_permission === true;
  }
  hasDeletePermission(moduleName) {
    return this.findRoleModule(moduleName)?.permission?.has_delete_permission === true;
  }
  // Newly added for refreshing after payment
  refreshComponentLogic() {
    this.fetchHotelLogo();
    this.getCustomerType().then(() => {
      if (this.customerType && this.hotelId) {
        this.getCustomerById().then(() => {
          if (this.customerType === "Customer" && !this.customerdata?.customer_member_id) {
            this.findCustomerByMemberId();
          } else if (this.customerType === "Customer" && this.customerdata?.customer_member_id) {
            this.navigationHotelId = this.hotelId;
          }
          this.resolveAndLoadRoleModules();
          this.updateActiveMenu(this.router.url);
        });
      }
    });
  }
  fetchHotelLogo() {
    const memberId = this.localService.get("MemberId");
    if (!memberId) {
      this.hotelLogoUrl = null;
      return;
    }
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: memberId
        },
        pagination: false,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe({
      next: (response) => {
        if (response?.success && response.result?.data?.length > 0) {
          const customerData = response.result.data[0];
          this.hotelLogoUrl = customerData.property_details?.hotel_logo || null;
        } else {
          this.hotelLogoUrl = null;
        }
      },
      error: (err) => {
        console.error("Error fetching customer logo in menu bar:", err);
        this.hotelLogoUrl = null;
      }
    });
  }
  // Newly added for checking any permission
  hasAnyPermission(moduleName) {
    const moduleObj = this.findRoleModule(moduleName);
    if (!moduleObj?.permission) {
      return false;
    }
    const p = moduleObj.permission;
    return p.has_read_permission === true || p.has_add_permission === true || p.has_edit_permission === true || p.has_delete_permission === true;
  }
  static \u0275fac = function MenuBarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MenuBarComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(UserAccessService), \u0275\u0275directiveInject(SharedDataService), \u0275\u0275directiveInject(RoleListingService), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MenuBarComponent, selectors: [["app-menu-bar"]], outputs: { menuSelected: "menuSelected", continue: "continue" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 22, vars: 18, consts: [[1, "sidenav"], [1, "logo-container"], ["alt", "Hotel Logo", 1, "sidebar-logo", 3, "src"], [1, "center-hr", 2, "width", "80%"], [1, "sidenav-menu"], ["class", "list_container", "routerLink", "/dashboard", 3, "active", "click", 4, "ngIf"], ["class", "list_container", "routerLink", "/overview-dashboard", 3, "active", "click", 4, "ngIf"], ["class", "list_container", "routerLink", "/fb/dashboard", 3, "active", "click", 4, "ngIf"], ["class", "list_container", "routerLink", "/fo/dashboard", 3, "active", "click", 4, "ngIf"], ["class", "list_container", "routerLink", "/hk/dashboard", 3, "active", "click", 4, "ngIf"], ["class", "list_container", 3, "active", "routerLink", "click", 4, "ngIf"], ["class", "list_container", 3, "active", "click", 4, "ngIf"], ["class", "sub-menu", 4, "ngIf"], ["routerLink", "/dashboard", 1, "list_container", 3, "click"], ["src", "assets/images/guestezee/layout.png", "alt", "Dashboard"], ["routerLink", "/overview-dashboard", 1, "list_container", 3, "click"], ["src", "assets/images/guestezee/layout.png", "alt", "Hotel Overview"], ["routerLink", "/fb/dashboard", 1, "list_container", 3, "click"], ["src", "assets/images/guestezee/services.png", "alt", "F&B Dashboard"], ["routerLink", "/fo/dashboard", 1, "list_container", 3, "click"], ["src", "assets/images/guestezee/bookings.png", "alt", "Front Office Dashboard"], ["routerLink", "/hk/dashboard", 1, "list_container", 3, "click"], ["src", "assets/images/guestezee/settings.png", "alt", "Housekeeping Dashboard"], [1, "list_container", 3, "click", "routerLink"], ["src", "assets/images/guestezee/taskManagement.png", "alt", "Task Management"], [1, "list_container", 3, "click"], [1, "list-content"], [1, "left-content"], ["src", "assets/images/guestezee/hotel (2).png", "alt", "Hotels"], ["class", "fas fa-chevron-down dropdown-icon", 3, "ngClass", 4, "ngIf"], [1, "fas", "fa-chevron-down", "dropdown-icon", 3, "ngClass"], [1, "sub-menu"], [1, "submenu"], [1, "submenu-item", 3, "click"], ["src", "assets/images/guestezee/bookings.png", "alt", "Bookings"], [1, "fas", "fa-users", 2, "color", "white", "font-size", "16px", "margin-right", "2px"], ["src", "assets/images/guestezee/secure-access (1).png", "alt", "User Access"], ["routerLink", "/role-list", 1, "submenu-item", 3, "click"], ["routerLink", "/user-list", 1, "submenu-item", 3, "click"], ["routerLink", "/staff-list", 1, "submenu-item", 3, "click"], ["src", "assets/images/guestezee/setting.png", "alt", "Settings"], ["routerLink", "/settings", 1, "submenu-item", 3, "click"], ["class", "submenu-item", "routerLink", "/department-list", 3, "active", "click", 4, "ngIf"], ["class", "submenu-item", "routerLink", "/service-tab-list", 3, "active", "click", 4, "ngIf"], ["class", "submenu-item", "routerLink", "/service-list", 3, "active", "click", 4, "ngIf"], ["class", "submenu-item", "routerLink", "/member-hierarchy", 3, "active", "click", 4, "ngIf"], ["routerLink", "/department-list", 1, "submenu-item", 3, "click"], ["routerLink", "/service-tab-list", 1, "submenu-item", 3, "click"], ["routerLink", "/service-list", 1, "submenu-item", 3, "click"], ["routerLink", "/member-hierarchy", 1, "submenu-item", 3, "click"], ["src", "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/undefined/feature1.png", "alt", "Features"], ["src", "assets/images/guestezee/check.png", "alt", "Payment"], [1, "fas", "fa-store", 2, "color", "white"]], template: function MenuBarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275element(2, "img", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275element(3, "hr", 3);
      \u0275\u0275elementStart(4, "ul", 4);
      \u0275\u0275template(5, MenuBarComponent_li_5_Template, 4, 2, "li", 5)(6, MenuBarComponent_li_6_Template, 4, 2, "li", 6)(7, MenuBarComponent_li_7_Template, 4, 2, "li", 7)(8, MenuBarComponent_li_8_Template, 4, 2, "li", 8)(9, MenuBarComponent_li_9_Template, 4, 2, "li", 9)(10, MenuBarComponent_li_10_Template, 4, 4, "li", 10)(11, MenuBarComponent_li_11_Template, 7, 3, "li", 11)(12, MenuBarComponent_li_12_Template, 8, 6, "li", 12)(13, MenuBarComponent_li_13_Template, 4, 4, "li", 10)(14, MenuBarComponent_li_14_Template, 6, 4, "li", 10)(15, MenuBarComponent_li_15_Template, 7, 5, "li", 11)(16, MenuBarComponent_li_16_Template, 8, 6, "li", 12)(17, MenuBarComponent_li_17_Template, 7, 5, "li", 11)(18, MenuBarComponent_li_18_Template, 8, 6, "li", 12)(19, MenuBarComponent_li_19_Template, 4, 4, "li", 10)(20, MenuBarComponent_li_20_Template, 4, 4, "li", 10)(21, MenuBarComponent_li_21_Template, 6, 4, "li", 10);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("src", ctx.hotelLogoUrl || "https://guestezee.s3.ap-south-2.amazonaws.com/Guestezee/Brand/no+logo.png", \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.canShowMenu("DASHBOARD"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("OVERVIEW"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("F&B DASHBOARD"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("FO DASHBOARD"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("HOUSEKEEPING DASHBOARD"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("TASK MANAGEMENT"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("HOTELS"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isHotelSubmenuOpen && ctx.canShowMenu("HOTELS") && (ctx.customerType === "Staff" || ctx.isApproved()));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("BOOKINGS"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("GUESTS"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("USER ACCESS"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isUserAccessSubmenuOpen && ctx.canShowMenu("USER ACCESS"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("SYSTEM SETTINGS"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isSettingsSubmenuOpen && ctx.canShowMenu("SYSTEM SETTINGS"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("FEATURES"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("PAYMENT"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.canShowMenu("OUTLETS"));
    }
  }, dependencies: [RouterModule, RouterLink, CommonModule, NgClass, NgIf], styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: "Urbanist", sans-serif !important;\n}\n.sidenav[_ngcontent-%COMP%] {\n  height: 100%;\n  width: 19%;\n  position: fixed;\n  z-index: 1;\n  top: 0;\n  left: 0;\n  background-color: #6D575C;\n  padding: 20px 10px 24px 12px;\n  overflow-x: hidden;\n  overflow-y: auto;\n  scrollbar-width: none;\n  -ms-overflow-style: none;\n  box-sizing: border-box;\n}\n.logo-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin: 0 8px 6px 8px;\n}\n.sidebar-logo[_ngcontent-%COMP%] {\n  max-width: 100%;\n  max-height: 80px;\n  width: auto;\n  height: auto;\n  object-fit: contain;\n}\n.no-logo-placeholder[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  justify-content: center;\n  width: 100%;\n}\n.logo-icon-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(232, 195, 167, 0.12);\n  padding: 6px;\n  border-radius: 8px;\n  border: 1px solid rgba(232, 195, 167, 0.25);\n  flex-shrink: 0;\n}\n.hotel-icon[_ngcontent-%COMP%] {\n  color: #E8C3A7;\n  display: block;\n}\n.placeholder-text[_ngcontent-%COMP%] {\n  font-family:\n    "Urbanist",\n    "Segoe UI",\n    Roboto,\n    sans-serif !important;\n  font-size: 19px;\n  font-weight: 700;\n  color: #FFFFFF;\n  letter-spacing: 0.5px;\n  white-space: nowrap;\n}\n.placeholder-text[_ngcontent-%COMP%]   .highlight[_ngcontent-%COMP%] {\n  color: #E8C3A7;\n}\n@media screen and (max-height: 450px) {\n  .sidenav[_ngcontent-%COMP%] {\n    padding-top: 15px;\n  }\n  .sidenav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n   .sidenav[_ngcontent-%COMP%]   list[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n}\nhr[_ngcontent-%COMP%] {\n  border: 0;\n  height: 1px;\n  background-color: #fff;\n  margin: 10px 0;\n}\n.center-hr[_ngcontent-%COMP%] {\n  width: 80%;\n  margin: 20px auto;\n  border: 1px solid #fff;\n}\nul[_ngcontent-%COMP%] {\n  list-style-type: none;\n  padding: 0;\n}\n.sidenav-menu[_ngcontent-%COMP%] {\n  padding: 4px 0 12px;\n  margin: 0;\n}\n.list_container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 14px 12px;\n  margin: 0 6px 10px;\n  transition: background-color 0.3s ease, color 0.3s ease;\n  font-family: "Urbanist", sans-serif !important;\n  border-radius: 7px;\n  box-sizing: border-box;\n}\n.list_container[_ngcontent-%COMP%]:hover, \n.list_container[_ngcontent-%COMP%]:active {\n  color: #f1f1f1;\n  background: #800020;\n  border-radius: 5px;\n}\n.active[_ngcontent-%COMP%] {\n  color: #f1f1f1;\n  background: #800020;\n  border-radius: 5px;\n}\n.list_container[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 20px;\n}\n.rotate[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.sub-menu[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-family: "Urbanist", sans-serif !important;\n}\n.sidebar[_ngcontent-%COMP%] {\n  width: 250px;\n  background-color: #4E3D3D;\n  padding: 20px;\n  border-radius: 10px;\n  color: white;\n}\n.menu-item[_ngcontent-%COMP%] {\n  padding: 10px 0;\n}\n.icon[_ngcontent-%COMP%] {\n  margin-right: 10px;\n}\n.menu-title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: bold;\n}\n.submenu[_ngcontent-%COMP%] {\n  margin-left: 40px;\n  border-left: 1px solid #bbb;\n  padding-left: 8px;\n  margin-top: -20px;\n  position: relative;\n}\n.submenu-item[_ngcontent-%COMP%] {\n  display: block;\n  text-decoration: none;\n  color: #ccc;\n  padding: 5px 0;\n  transition: color 0.3s ease-in-out;\n  text-align: left;\n  font-size: 13px;\n  cursor: pointer;\n}\n.submenu-item[_ngcontent-%COMP%]:hover {\n  color: white;\n}\n.dropdown-icon[_ngcontent-%COMP%] {\n  color: white;\n}\n.list-content[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  width: 100%;\n}\n.left-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.dropdown-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: white;\n  cursor: pointer;\n  transition: transform 0.3s ease-in-out;\n}\n.rotate[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.sidenav[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 0;\n  height: 0;\n}\n.list_container[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.sidenav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.sidenav[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  text-decoration: none;\n  font-size: 14px;\n  color: #FFFFFF;\n  display: block;\n  cursor: pointer;\n}\n.list_container[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.list_container[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #fff;\n  text-decoration: none;\n  font-size: 15px;\n  font-family: "Urbanist", sans-serif !important;\n}\n.sidenav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.sidenav[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  text-decoration: none;\n  font-size: 14px;\n  color: #FFFFFF;\n  display: block;\n  cursor: pointer;\n}\n/*# sourceMappingURL=menu-bar.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MenuBarComponent, { className: "MenuBarComponent", filePath: "src\\app\\shared\\menu-bar\\menu-bar.component.ts", lineNumber: 24 });
})();

export {
  HeaderComponent,
  MenuBarComponent
};
//# sourceMappingURL=chunk-CMEPVKXO.js.map
