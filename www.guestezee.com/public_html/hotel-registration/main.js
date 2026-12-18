import {
  getFirestore,
  initializeApp,
  provideFirebaseApp,
  provideFirestore
} from "./chunk-VJ7FPPXV.js";
import "./chunk-SRDLTTSU.js";
import "./chunk-LPPAY7TE.js";
import {
  HeaderComponent,
  MenuBarComponent
} from "./chunk-CMEPVKXO.js";
import "./chunk-JZMI5X6J.js";
import {
  LogoutService
} from "./chunk-47NQA2XZ.js";
import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import "./chunk-MMZIBQRU.js";
import "./chunk-5JLE2NW6.js";
import {
  PaymentHelperService
} from "./chunk-SOZZN2I5.js";
import "./chunk-HAZ6CRN2.js";
import "./chunk-GFA2OBYL.js";
import {
  NotificationService,
  PushService,
  environment
} from "./chunk-IFAU6ZM2.js";
import {
  StaffService
} from "./chunk-EHD75IIW.js";
import "./chunk-HHE75IAW.js";
import "./chunk-FHYLZMO2.js";
import "./chunk-ZSFAFRC2.js";
import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
import "./chunk-YDAI2WXK.js";
import "./chunk-3KD4GMJ2.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import "./chunk-O7D6NJJE.js";
import "./chunk-2HTMAS4Y.js";
import "./chunk-NI37LURC.js";
import {
  TaskManagementService
} from "./chunk-FHF2VVDQ.js";
import "./chunk-UOBIZS2T.js";
import {
  DOMAIN_NAME,
  ENDPOINTS,
  LocalStorageService,
  USER_ID,
  appConfig,
  routes
} from "./chunk-R45G243B.js";
import {
  APP_INITIALIZER,
  ApplicationRef,
  ChangeDetectorRef,
  CommonModule,
  Injectable,
  InjectionToken,
  Injector,
  NEVER,
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  NgIf,
  NgModule,
  NgZone,
  PLATFORM_ID,
  RouteConfigLoadEnd,
  RouteConfigLoadStart,
  Router,
  RouterOutlet,
  Subject,
  bootstrapApplication,
  concat,
  defer,
  delay,
  filter,
  from,
  fromEvent,
  importProvidersFrom,
  isPlatformBrowser,
  makeEnvironmentProviders,
  map,
  merge,
  of,
  provideRouter,
  publish,
  setClassMetadata,
  switchMap,
  take,
  tap,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-RCNFPG3S.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/shared/loader/loader.component.ts
function LoaderComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "div", 2);
    \u0275\u0275elementEnd();
  }
}
var LoaderComponent = class _LoaderComponent {
  loaderService;
  isLoading = false;
  constructor(loaderService) {
    this.loaderService = loaderService;
  }
  ngOnInit() {
    this.loaderService.loading.subscribe(() => {
      this.isLoading = true;
    });
    this.loaderService.complete.subscribe(() => {
      this.isLoading = false;
    });
  }
  static \u0275fac = function LoaderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoaderComponent)(\u0275\u0275directiveInject(LoaderService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoaderComponent, selectors: [["app-loader"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 1, consts: [["id", "pause", "class", "d-flex align-items-center justify-content-center", 4, "ngIf"], ["id", "pause", 1, "d-flex", "align-items-center", "justify-content-center"], ["id", "spinner"]], template: function LoaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, LoaderComponent_div_0_Template, 2, 0, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgIf], styles: ["\n\n#spinner[_ngcontent-%COMP%] {\n  -webkit-animation: _ngcontent-%COMP%_frames 1s infinite linear;\n  animation: _ngcontent-%COMP%_frames 1s infinite linear;\n  background: transparent;\n  border: 5px solid #FFF;\n  border-radius: 100%;\n  border-top-color: #5f5f5f;\n  width: 75px;\n  height: 75px;\n  opacity: 0.6;\n  padding: 0;\n  position: absolute;\n  z-index: 999;\n}\n@keyframes _ngcontent-%COMP%_frames {\n  0% {\n    -webkit-transform: rotate(0deg);\n    transform: rotate(0deg);\n  }\n  100% {\n    -webkit-transform: rotate(359deg);\n    transform: rotate(359deg);\n  }\n}\n#pause[_ngcontent-%COMP%] {\n  display: block;\n  background: rgba(0, 0, 0, 0.3) no-repeat 0 0;\n  width: 100%;\n  height: 100%;\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  z-index: 1000;\n}\n/*# sourceMappingURL=loader.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoaderComponent, { className: "LoaderComponent", filePath: "src\\app\\shared\\loader\\loader.component.ts", lineNumber: 13 });
})();

// node_modules/@angular/service-worker/fesm2022/service-worker.mjs
var ERR_SW_NOT_SUPPORTED = "Service workers are disabled or not supported by this browser";
function errorObservable(message) {
  return defer(() => throwError(new Error(message)));
}
var NgswCommChannel = class {
  constructor(serviceWorker) {
    this.serviceWorker = serviceWorker;
    if (!serviceWorker) {
      this.worker = this.events = this.registration = errorObservable(ERR_SW_NOT_SUPPORTED);
    } else {
      const controllerChangeEvents = fromEvent(serviceWorker, "controllerchange");
      const controllerChanges = controllerChangeEvents.pipe(map(() => serviceWorker.controller));
      const currentController = defer(() => of(serviceWorker.controller));
      const controllerWithChanges = concat(currentController, controllerChanges);
      this.worker = controllerWithChanges.pipe(filter((c) => !!c));
      this.registration = this.worker.pipe(switchMap(() => serviceWorker.getRegistration()));
      const rawEvents = fromEvent(serviceWorker, "message");
      const rawEventPayload = rawEvents.pipe(map((event) => event.data));
      const eventsUnconnected = rawEventPayload.pipe(filter((event) => event && event.type));
      const events = eventsUnconnected.pipe(publish());
      events.connect();
      this.events = events;
    }
  }
  postMessage(action, payload) {
    return this.worker.pipe(take(1), tap((sw) => {
      sw.postMessage(__spreadValues({
        action
      }, payload));
    })).toPromise().then(() => void 0);
  }
  postMessageWithOperation(type, payload, operationNonce) {
    const waitForOperationCompleted = this.waitForOperationCompleted(operationNonce);
    const postMessage = this.postMessage(type, payload);
    return Promise.all([postMessage, waitForOperationCompleted]).then(([, result]) => result);
  }
  generateNonce() {
    return Math.round(Math.random() * 1e7);
  }
  eventsOfType(type) {
    let filterFn;
    if (typeof type === "string") {
      filterFn = (event) => event.type === type;
    } else {
      filterFn = (event) => type.includes(event.type);
    }
    return this.events.pipe(filter(filterFn));
  }
  nextEventOfType(type) {
    return this.eventsOfType(type).pipe(take(1));
  }
  waitForOperationCompleted(nonce) {
    return this.eventsOfType("OPERATION_COMPLETED").pipe(filter((event) => event.nonce === nonce), take(1), map((event) => {
      if (event.result !== void 0) {
        return event.result;
      }
      throw new Error(event.error);
    })).toPromise();
  }
  get isEnabled() {
    return !!this.serviceWorker;
  }
};
var SwPush = class _SwPush {
  /**
   * True if the Service Worker is enabled (supported by the browser and enabled via
   * `ServiceWorkerModule`).
   */
  get isEnabled() {
    return this.sw.isEnabled;
  }
  constructor(sw) {
    this.sw = sw;
    this.pushManager = null;
    this.subscriptionChanges = new Subject();
    if (!sw.isEnabled) {
      this.messages = NEVER;
      this.notificationClicks = NEVER;
      this.subscription = NEVER;
      return;
    }
    this.messages = this.sw.eventsOfType("PUSH").pipe(map((message) => message.data));
    this.notificationClicks = this.sw.eventsOfType("NOTIFICATION_CLICK").pipe(map((message) => message.data));
    this.pushManager = this.sw.registration.pipe(map((registration) => registration.pushManager));
    const workerDrivenSubscriptions = this.pushManager.pipe(switchMap((pm) => pm.getSubscription()));
    this.subscription = merge(workerDrivenSubscriptions, this.subscriptionChanges);
  }
  /**
   * Subscribes to Web Push Notifications,
   * after requesting and receiving user permission.
   *
   * @param options An object containing the `serverPublicKey` string.
   * @returns A Promise that resolves to the new subscription object.
   */
  requestSubscription(options) {
    if (!this.sw.isEnabled || this.pushManager === null) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    const pushOptions = {
      userVisibleOnly: true
    };
    let key = this.decodeBase64(options.serverPublicKey.replace(/_/g, "/").replace(/-/g, "+"));
    let applicationServerKey = new Uint8Array(new ArrayBuffer(key.length));
    for (let i = 0; i < key.length; i++) {
      applicationServerKey[i] = key.charCodeAt(i);
    }
    pushOptions.applicationServerKey = applicationServerKey;
    return this.pushManager.pipe(switchMap((pm) => pm.subscribe(pushOptions)), take(1)).toPromise().then((sub) => {
      this.subscriptionChanges.next(sub);
      return sub;
    });
  }
  /**
   * Unsubscribes from Service Worker push notifications.
   *
   * @returns A Promise that is resolved when the operation succeeds, or is rejected if there is no
   *          active subscription or the unsubscribe operation fails.
   */
  unsubscribe() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    const doUnsubscribe = (sub) => {
      if (sub === null) {
        throw new Error("Not subscribed to push notifications.");
      }
      return sub.unsubscribe().then((success) => {
        if (!success) {
          throw new Error("Unsubscribe failed!");
        }
        this.subscriptionChanges.next(null);
      });
    };
    return this.subscription.pipe(take(1), switchMap(doUnsubscribe)).toPromise();
  }
  decodeBase64(input) {
    return atob(input);
  }
  static {
    this.\u0275fac = function SwPush_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SwPush)(\u0275\u0275inject(NgswCommChannel));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _SwPush,
      factory: _SwPush.\u0275fac
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwPush, [{
    type: Injectable
  }], () => [{
    type: NgswCommChannel
  }], null);
})();
var SwUpdate = class _SwUpdate {
  /**
   * True if the Service Worker is enabled (supported by the browser and enabled via
   * `ServiceWorkerModule`).
   */
  get isEnabled() {
    return this.sw.isEnabled;
  }
  constructor(sw) {
    this.sw = sw;
    if (!sw.isEnabled) {
      this.versionUpdates = NEVER;
      this.unrecoverable = NEVER;
      return;
    }
    this.versionUpdates = this.sw.eventsOfType(["VERSION_DETECTED", "VERSION_INSTALLATION_FAILED", "VERSION_READY", "NO_NEW_VERSION_DETECTED"]);
    this.unrecoverable = this.sw.eventsOfType("UNRECOVERABLE_STATE");
  }
  /**
   * Checks for an update and waits until the new version is downloaded from the server and ready
   * for activation.
   *
   * @returns a promise that
   * - resolves to `true` if a new version was found and is ready to be activated.
   * - resolves to `false` if no new version was found
   * - rejects if any error occurs
   */
  checkForUpdate() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    const nonce = this.sw.generateNonce();
    return this.sw.postMessageWithOperation("CHECK_FOR_UPDATES", {
      nonce
    }, nonce);
  }
  /**
   * Updates the current client (i.e. browser tab) to the latest version that is ready for
   * activation.
   *
   * In most cases, you should not use this method and instead should update a client by reloading
   * the page.
   *
   * <div class="alert is-important">
   *
   * Updating a client without reloading can easily result in a broken application due to a version
   * mismatch between the application shell and other page resources,
   * such as lazy-loaded chunks, whose filenames may change between
   * versions.
   *
   * Only use this method, if you are certain it is safe for your specific use case.
   *
   * </div>
   *
   * @returns a promise that
   *  - resolves to `true` if an update was activated successfully
   *  - resolves to `false` if no update was available (for example, the client was already on the
   *    latest version).
   *  - rejects if any error occurs
   */
  activateUpdate() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    const nonce = this.sw.generateNonce();
    return this.sw.postMessageWithOperation("ACTIVATE_UPDATE", {
      nonce
    }, nonce);
  }
  static {
    this.\u0275fac = function SwUpdate_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SwUpdate)(\u0275\u0275inject(NgswCommChannel));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
      token: _SwUpdate,
      factory: _SwUpdate.\u0275fac
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwUpdate, [{
    type: Injectable
  }], () => [{
    type: NgswCommChannel
  }], null);
})();
var SCRIPT = new InjectionToken(ngDevMode ? "NGSW_REGISTER_SCRIPT" : "");
function ngswAppInitializer(injector, script, options, platformId) {
  return () => {
    if (!(isPlatformBrowser(platformId) && "serviceWorker" in navigator && options.enabled !== false)) {
      return;
    }
    const ngZone = injector.get(NgZone);
    const appRef = injector.get(ApplicationRef);
    ngZone.runOutsideAngular(() => {
      const sw = navigator.serviceWorker;
      const onControllerChange = () => sw.controller?.postMessage({
        action: "INITIALIZE"
      });
      sw.addEventListener("controllerchange", onControllerChange);
      appRef.onDestroy(() => {
        sw.removeEventListener("controllerchange", onControllerChange);
      });
    });
    let readyToRegister$;
    if (typeof options.registrationStrategy === "function") {
      readyToRegister$ = options.registrationStrategy();
    } else {
      const [strategy, ...args] = (options.registrationStrategy || "registerWhenStable:30000").split(":");
      switch (strategy) {
        case "registerImmediately":
          readyToRegister$ = of(null);
          break;
        case "registerWithDelay":
          readyToRegister$ = delayWithTimeout(+args[0] || 0);
          break;
        case "registerWhenStable":
          const whenStable$ = from(injector.get(ApplicationRef).whenStable());
          readyToRegister$ = !args[0] ? whenStable$ : merge(whenStable$, delayWithTimeout(+args[0]));
          break;
        default:
          throw new Error(`Unknown ServiceWorker registration strategy: ${options.registrationStrategy}`);
      }
    }
    ngZone.runOutsideAngular(() => readyToRegister$.pipe(take(1)).subscribe(() => navigator.serviceWorker.register(script, {
      scope: options.scope
    }).catch((err) => console.error("Service worker registration failed with:", err))));
  };
}
function delayWithTimeout(timeout) {
  return of(null).pipe(delay(timeout));
}
function ngswCommChannelFactory(opts, platformId) {
  return new NgswCommChannel(isPlatformBrowser(platformId) && opts.enabled !== false ? navigator.serviceWorker : void 0);
}
var SwRegistrationOptions = class {
};
function provideServiceWorker(script, options = {}) {
  return makeEnvironmentProviders([SwPush, SwUpdate, {
    provide: SCRIPT,
    useValue: script
  }, {
    provide: SwRegistrationOptions,
    useValue: options
  }, {
    provide: NgswCommChannel,
    useFactory: ngswCommChannelFactory,
    deps: [SwRegistrationOptions, PLATFORM_ID]
  }, {
    provide: APP_INITIALIZER,
    useFactory: ngswAppInitializer,
    deps: [Injector, SCRIPT, SwRegistrationOptions, PLATFORM_ID],
    multi: true
  }]);
}
var ServiceWorkerModule = class _ServiceWorkerModule {
  /**
   * Register the given Angular Service Worker script.
   *
   * If `enabled` is set to `false` in the given options, the module will behave as if service
   * workers are not supported by the browser, and the service worker will not be registered.
   */
  static register(script, options = {}) {
    return {
      ngModule: _ServiceWorkerModule,
      providers: [provideServiceWorker(script, options)]
    };
  }
  static {
    this.\u0275fac = function ServiceWorkerModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ServiceWorkerModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
      type: _ServiceWorkerModule
    });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
      providers: [SwPush, SwUpdate]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ServiceWorkerModule, [{
    type: NgModule,
    args: [{
      providers: [SwPush, SwUpdate]
    }]
  }], null, null);
})();

// src/app/app.component.ts
function AppComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 4)(2, "span", 5);
    \u0275\u0275text(3, "Loading...");
    \u0275\u0275elementEnd()()();
  }
}
function AppComponent_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-menu-bar", 6);
    \u0275\u0275listener("menuSelected", function AppComponent_Conditional_1_Conditional_0_Template_app_menu_bar_menuSelected_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateMenu($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(1, "app-header", 7);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("selectedMenu", ctx_r1.selectedMenuItem)("notifications", ctx_r1.notifications);
  }
}
function AppComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AppComponent_Conditional_1_Conditional_0_Template, 2, 2);
    \u0275\u0275element(1, "router-outlet");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r1.showSidebar ? 0 : -1);
  }
}
function AppComponent_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-menu-bar", 6);
    \u0275\u0275listener("menuSelected", function AppComponent_Conditional_2_Conditional_0_Template_app_menu_bar_menuSelected_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateMenu($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(1, "app-header", 7);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("selectedMenu", ctx_r1.selectedMenuItem)("notifications", ctx_r1.notifications);
  }
}
function AppComponent_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Your account is pending approval. Please wait for an administrator to approve your account.");
    \u0275\u0275elementEnd();
  }
}
function AppComponent_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "You are not authorised to access this page.");
    \u0275\u0275elementEnd();
  }
}
function AppComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, AppComponent_Conditional_2_Conditional_0_Template, 2, 2);
    \u0275\u0275elementStart(1, "div", 1)(2, "div", 8)(3, "div", 9);
    \u0275\u0275element(4, "i", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2");
    \u0275\u0275text(6, "Access Denied");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, AppComponent_Conditional_2_Conditional_7_Template, 2, 0, "p")(8, AppComponent_Conditional_2_Conditional_8_Template, 2, 0, "p");
    \u0275\u0275elementStart(9, "button", 11);
    \u0275\u0275listener("click", function AppComponent_Conditional_2_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275element(10, "i", 12);
    \u0275\u0275text(11, " Go Back ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r1.showSidebar ? 0 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("bi-shield-lock-fill", !ctx_r1.isPendingApproval)("bi-person-fill-lock", ctx_r1.isPendingApproval);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.isPendingApproval ? 7 : 8);
  }
}
function AppComponent_Conditional_4_Conditional_1_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275listener("click", function AppComponent_Conditional_4_Conditional_1_For_9_Template_div_click_0_listener() {
      const \u0275$index_67_r7 = \u0275\u0275restoreView(_r6).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectedIndex = \u0275$index_67_r7);
    });
    \u0275\u0275element(1, "input", 22);
    \u0275\u0275elementStart(2, "label", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    const \u0275$index_67_r7 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("value", \u0275$index_67_r7)("checked", ctx_r1.selectedIndex === \u0275$index_67_r7);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8);
  }
}
function AppComponent_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14);
    \u0275\u0275element(2, "i", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Select Payment Plan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Choose a billing cycle to reactivate your hotel account.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 16);
    \u0275\u0275repeaterCreate(8, AppComponent_Conditional_4_Conditional_1_For_9_Template, 4, 3, "div", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 18)(11, "button", 19);
    \u0275\u0275listener("click", function AppComponent_Conditional_4_Conditional_1_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showPaymentOptions = false);
    });
    \u0275\u0275text(12, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 20);
    \u0275\u0275listener("click", function AppComponent_Conditional_4_Conditional_1_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.executePaymentPlan());
    });
    \u0275\u0275text(14, "Pay");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r1.paymentOptions);
  }
}
function AppComponent_Conditional_4_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26)(1, "span", 29);
    \u0275\u0275text(2, "Reason: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 30);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.inactiveCustomerData == null ? null : ctx_r1.inactiveCustomerData.inactive_remark);
  }
}
function AppComponent_Conditional_4_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "button", 19);
    \u0275\u0275listener("click", function AppComponent_Conditional_4_Conditional_2_Conditional_8_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.handleInactiveLogout());
    });
    \u0275\u0275text(2, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 20);
    \u0275\u0275listener("click", function AppComponent_Conditional_4_Conditional_2_Conditional_8_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.initiatePaymentFlow());
    });
    \u0275\u0275text(4, "Click to Pay");
    \u0275\u0275elementEnd()();
  }
}
function AppComponent_Conditional_4_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function AppComponent_Conditional_4_Conditional_2_Conditional_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.handleInactiveLogout());
    });
    \u0275\u0275text(1, "OK");
    \u0275\u0275elementEnd();
  }
}
function AppComponent_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 24);
    \u0275\u0275element(2, "i", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Account Deactivated");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Your account has been deactivated by the administrator. Please contact support for assistance.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, AppComponent_Conditional_4_Conditional_2_Conditional_7_Template, 5, 1, "p", 26)(8, AppComponent_Conditional_4_Conditional_2_Conditional_8_Template, 5, 0, "div", 27)(9, AppComponent_Conditional_4_Conditional_2_Conditional_9_Template, 2, 0, "button", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(ctx_r1.localservice.get("CustomerType") === "Customer" && (ctx_r1.inactiveCustomerData == null ? null : ctx_r1.inactiveCustomerData.customer_member_id) && (ctx_r1.inactiveCustomerData == null ? null : ctx_r1.inactiveCustomerData.inactive_type) !== "Subscription Expiry" && (ctx_r1.inactiveCustomerData == null ? null : ctx_r1.inactiveCustomerData.inactive_remark) ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.localservice.get("CustomerType") === "Customer" && (ctx_r1.inactiveCustomerData == null ? null : ctx_r1.inactiveCustomerData.customer_member_id) && (ctx_r1.inactiveCustomerData == null ? null : ctx_r1.inactiveCustomerData.inactive_type) === "Subscription Expiry" ? 8 : 9);
  }
}
function AppComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275template(1, AppComponent_Conditional_4_Conditional_1_Template, 15, 0, "div", 13)(2, AppComponent_Conditional_4_Conditional_2_Template, 10, 2, "div", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.showPaymentOptions ? 1 : 2);
  }
}
function AppComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 13)(2, "div", 14);
    \u0275\u0275element(3, "i", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Access Restricted");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 32);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 20);
    \u0275\u0275listener("click", function AppComponent_Conditional_5_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeInactiveUserModal());
    });
    \u0275\u0275text(9, "OK");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.inactiveUserModalMessage);
  }
}
function AppComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 13)(2, "div", 14);
    \u0275\u0275element(3, "i", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 32);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 20);
    \u0275\u0275listener("click", function AppComponent_Conditional_6_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.handleForceLogoutOk());
    });
    \u0275\u0275text(9, "OK");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.forceLogoutModalTitle);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.forceLogoutModalMessage);
  }
}
function AppComponent_Conditional_7_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, ' Enable real-time notifications to receive immediate task updates and stay active. Click OK and choose "Allow" when prompted. ');
  }
}
function AppComponent_Conditional_7_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " For your status to remain active and to receive real-time task alerts, notification permissions are required. Please enable notifications in your browser settings (usually by clicking the lock, info circle ");
    \u0275\u0275element(1, "i", 44);
    \u0275\u0275text(2, ", or exclamation icon next to the URL). ");
  }
}
function AppComponent_Conditional_7_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " OK ");
  }
}
function AppComponent_Conditional_7_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Got It ");
  }
}
function AppComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 34)(2, "div", 35);
    \u0275\u0275element(3, "i", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 37)(5, "h5", 38);
    \u0275\u0275text(6, " Stay Connected & Available ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 39);
    \u0275\u0275template(8, AppComponent_Conditional_7_Conditional_8_Template, 1, 0)(9, AppComponent_Conditional_7_Conditional_9_Template, 3, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 40)(11, "button", 41);
    \u0275\u0275listener("click", function AppComponent_Conditional_7_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismissNotificationAlert());
    });
    \u0275\u0275text(12, "Later");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 42);
    \u0275\u0275listener("click", function AppComponent_Conditional_7_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.handleInstructionsOk());
    });
    \u0275\u0275template(14, AppComponent_Conditional_7_Conditional_14_Template, 1, 0)(15, AppComponent_Conditional_7_Conditional_15_Template, 1, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "button", 43);
    \u0275\u0275listener("click", function AppComponent_Conditional_7_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dismissNotificationAlert());
    });
    \u0275\u0275text(17, "\xD7");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("prompt-modal", ctx_r1.notificationPermissionState === "default")("blocked-modal", ctx_r1.notificationPermissionState === "denied");
    \u0275\u0275advance();
    \u0275\u0275classProp("text-primary", ctx_r1.notificationPermissionState === "default")("text-warning", ctx_r1.notificationPermissionState === "denied");
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.notificationPermissionState === "default" ? 8 : 9);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.notificationPermissionState === "default" ? 14 : 15);
  }
}
var AppComponent = class _AppComponent {
  router;
  localservice;
  pushService;
  notificationService;
  logoutService;
  permissionService;
  taskManagementService;
  hotelEnrollmentService;
  paymentHelperService;
  staffService;
  cdr;
  swUpdate;
  title = "GUESTEZEE_ADMIN";
  // Checks whether the given input element is an email/mail field
  isEmailInputField(target) {
    const type = (target.getAttribute("type") || "text").toLowerCase();
    const name = (target.getAttribute("name") || "").toLowerCase();
    const id = (target.id || "").toLowerCase();
    const fcn = (target.getAttribute("formcontrolname") || "").toLowerCase();
    const ph = (target.getAttribute("placeholder") || "").toLowerCase();
    return type === "email" || name === "email" || name === "mail" || name.includes("email") || name.includes("mail") && !name.includes("address") || id === "email" || id === "mail" || id.includes("email") || id.includes("mail") && !id.includes("address") || fcn === "email" || fcn === "mail" || fcn.includes("email") || fcn.includes("mail") && !fcn.includes("address") || ph.includes("email") || ph.includes("mail") && !ph.includes("address");
  }
  // Flag to suppress handleGlobalInput for the synthetic event we dispatch ourselves
  _suppressInput = false;
  // Keydown handler: intercepts uppercase characters BEFORE browser inserts them.
  // This avoids Angular's reactive form writeValue() resetting the cursor to end.
  handleGlobalKeydown = (event) => {
    const target = event.target;
    if (!target)
      return;
    const tag = target.tagName;
    const type = (target.getAttribute("type") || "text").toLowerCase();
    const isTextEntry = tag === "TEXTAREA" || tag === "INPUT" && ["text", "email", "search", "url", "tel"].includes(type);
    if (!isTextEntry)
      return;
    if (!this.isEmailInputField(target))
      return;
    const ph = (target.getAttribute("placeholder") || "").toLowerCase();
    const hasEmailOrEmpId = ph.includes("email") || ph.includes("employee id") || ph.includes("employeeid");
    if (hasEmailOrEmpId) {
      const hasAt = target.value.includes("@") || event.key === "@";
      if (!hasAt) {
        return;
      }
    }
    if (event.key && event.key.length === 1 && event.key >= "A" && event.key <= "Z" && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      const start = target.selectionStart ?? target.value.length;
      const end = target.selectionEnd ?? target.value.length;
      const cursorAfter = start + 1;
      const lower = event.key.toLowerCase();
      target.value = target.value.slice(0, start) + lower + target.value.slice(end);
      this._suppressInput = true;
      target.dispatchEvent(new Event("input", { bubbles: true }));
      this._suppressInput = false;
      Promise.resolve().then(() => {
        try {
          target.setSelectionRange(cursorAfter, cursorAfter);
        } catch (e) {
        }
      });
    }
  };
  // Input handler: handles paste / autofill / IME — no cursor issue in those cases
  handleGlobalInput = (event) => {
    if (this._suppressInput)
      return;
    const target = event.target;
    if (!target)
      return;
    const tag = target.tagName;
    const type = (target.getAttribute("type") || "text").toLowerCase();
    const isTextEntry = tag === "TEXTAREA" || tag === "INPUT" && ["text", "email", "search", "url", "tel"].includes(type);
    if (!isTextEntry)
      return;
    if (!this.isEmailInputField(target))
      return;
    const ph = (target.getAttribute("placeholder") || "").toLowerCase();
    const hasEmailOrEmpId = ph.includes("email") || ph.includes("employee id") || ph.includes("employeeid");
    if (hasEmailOrEmpId) {
      const hasAt = target.value && target.value.includes("@");
      if (!hasAt) {
        return;
      }
    }
    if (target.value && target.value !== target.value.toLowerCase()) {
      const start = target.selectionStart;
      const end = target.selectionEnd;
      target.value = target.value.toLowerCase();
      this._suppressInput = true;
      target.dispatchEvent(new Event("input", { bubbles: true }));
      this._suppressInput = false;
      if (start !== null && end !== null) {
        Promise.resolve().then(() => {
          try {
            target.setSelectionRange(start, end);
          } catch (e) {
          }
        });
      }
    }
  };
  showSidebar = true;
  selectedMenuItem = "";
  showNotification = false;
  customerType = null;
  audioUnlocked = false;
  isRouteAuthorized = true;
  isRouteLoading = false;
  isPendingApproval = false;
  // Newly addedfor inactive log out
  isUserInactive = false;
  isStatusChecking = false;
  // End of newly added for inactive log out
  inactiveCustomerData = null;
  showPaymentOptions = false;
  paymentOptions = ["Quarterly Payment", "Half-Yearly Payment", "Full Payment"];
  selectedIndex = 2;
  showInactiveUserModal = false;
  inactiveUserModalMessage = "";
  isSessionInitialized = false;
  showForceLogoutModal = false;
  forceLogoutModalTitle = "Account Updated";
  forceLogoutModalMessage = "Your account data has been updated. Please log in again to apply the changes.";
  sessionInterval;
  isInitialNavigation = true;
  tokenSyncInterval;
  hotelStatusInterval;
  isFcmInitialized = false;
  // Tracks the in-flight FCM-token removal fired when the user blocks permission,
  // so the enable branch can await it and avoid the disable→enable race that
  // otherwise leaves DB stuck at fcm_token=[] / is_available=false.
  removeFcmTokenInFlight = null;
  // Timeout beyond which a sessionStorage 'pending' sentinel is treated as stale
  // (previous FCM registration attempt hung, tab reloaded mid-flight, etc.).
  // Without this, 'pending' persists forever and blocks all future registration
  // (both initFcmHandling IIFE and checkNotificationPermission enable branch
  // short-circuit on any truthy sessionStorage.CurrentTabFcmToken).
  PENDING_TOKEN_TIMEOUT_MS = 1e4;
  // Last token that registerFcmTokenOnLoad successfully claimed for a write pass.
  // Any subsequent registerFcmTokenOnLoad(sameToken) call in this component
  // instance is skipped — defends against a duplicate write when the 'pending'
  // sentinel leaks and two paths both call in with the same token. Cleared
  // on cleanup so a re-enable after a block can re-register the same token.
  lastRegisteredToken = null;
  // Timestamp until which registerFcmTokenOnLoad rate-limit-locks itself. Defends
  // against a DIFFERENT-token race: if the 'pending' sentinel leaks and two paths
  // both get through with different tokens (Firebase getToken can briefly return
  // different token strings right after a fresh SW subscription), the second call
  // within this window is skipped. The reconcile loop at 20s will heal any state
  // that legitimately needed the skipped call. 12s covers a slow DB round-trip
  // plus the 10s pending-stale window, so a re-claim triggered by pending-stale
  // detection can't race the previous call's still-in-flight write.
  registrationLockUntil = 0;
  REGISTRATION_LOCK_MS = 12e3;
  notifications = [];
  showNotificationBlockedAlert = false;
  notificationPermissionState = "default";
  routesWithoutSidebar = ["/login", "/", "/view"];
  constructor(router, localservice, pushService, notificationService, logoutService, permissionService, taskManagementService, hotelEnrollmentService, paymentHelperService, staffService, cdr, swUpdate) {
    this.router = router;
    this.localservice = localservice;
    this.pushService = pushService;
    this.notificationService = notificationService;
    this.logoutService = logoutService;
    this.permissionService = permissionService;
    this.taskManagementService = taskManagementService;
    this.hotelEnrollmentService = hotelEnrollmentService;
    this.paymentHelperService = paymentHelperService;
    this.staffService = staffService;
    this.cdr = cdr;
    this.swUpdate = swUpdate;
    if (this.swUpdate.isEnabled) {
      this.swUpdate.checkForUpdate();
      this.swUpdate.versionUpdates.pipe(filter((evt) => evt.type === "VERSION_READY")).subscribe(() => {
        this.swUpdate.activateUpdate().then(() => {
          document.location.reload();
        });
      });
    }
    this.isUserInactive = this.localservice.get("isUserInactive") === "true";
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart || event instanceof RouteConfigLoadStart) {
        const targetUrl = ("url" in event ? event.url : "").toLowerCase();
        const isBypassLoader = targetUrl.includes("/login") || targetUrl.includes("/profile") || targetUrl === "/" || targetUrl.startsWith("/view") || targetUrl.includes("/confirmation") || targetUrl.includes("/cancellation") || targetUrl.includes("/payment");
        if (!this.isInitialNavigation && !isBypassLoader) {
          this.isRouteLoading = true;
        }
        if (!isBypassLoader) {
          this.checkHotelStatus();
        }
      } else if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError || event instanceof RouteConfigLoadEnd) {
        this.isRouteLoading = false;
        this.isInitialNavigation = false;
      }
      if (event instanceof NavigationEnd) {
        const url = event.urlAfterRedirects || event.url || "";
        const path = (this.router?.url || window.location.pathname || "").toLowerCase().replace(/\/+$/, "");
        const isEnrollmentRoute = path.includes("confirmation") || path.includes("cancellation") || path.includes("payment") || path.includes("edit-new-hotel") || path.includes("add-new-hotel");
        const userId = this.localservice.get("UserId");
        const isLoggedOut = this.localservice.get("loggedOut") === "true";
        const isLoggedIn = !!userId && !isLoggedOut;
        const isBypassRoute = url === "/" || url === "/login" || url.startsWith("/login") || url === "/hotel-registration/login" || url.startsWith("/hotel-registration/login");
        if (!isLoggedIn && !isEnrollmentRoute && !isBypassRoute) {
          this.router.navigate(["/login"], { replaceUrl: true });
          return;
        }
        const isAutoLogout = (url === "/login" || url.startsWith("/login") || url === "/hotel-registration/login" || url.startsWith("/hotel-registration/login")) && this.localservice.get("loggedOut") !== "true" && !!this.localservice.get("UserId");
        if (isAutoLogout) {
          const userIdVal = Number(this.localservice.get("UserId"));
          const customerTypeVal = this.localservice.get("CustomerType");
          this.localservice.remove("accessToken");
          this.localservice.remove("refreshToken");
          this.localservice.remove("expireTime");
          this.localservice.remove("UserName");
          this.localservice.remove("UserEmail");
          this.localservice.remove("domainName");
          this.localservice.remove("rexpireTime");
          this.localservice.remove("MemberId");
          this.localservice.remove("CustomerType");
          this.localservice.remove("StaffData");
          this.localservice.remove("hierarchy");
          this.localservice.remove("roleName");
          this.localservice.remove("roleId");
          this.localservice.remove("roleModules");
          this.localservice.remove("Password");
          this.localservice.remove("db_schema");
          this.localservice.remove("profile_name");
          this.localservice.remove("profile_image");
          this.localservice.remove("Name");
          this.localservice.remove("paymentDone");
          this.localservice.remove("payNowButtonState");
          this.localservice.remove("lastValidUrl");
          this.localservice.remove("isUserInactive");
          this.localservice.set("loggedOut", "true");
          this.logoutService.removeFcmToken(userIdVal, customerTypeVal).then(() => {
          }).catch((err) => {
            console.error("[App] Auto-logout FCM cleanup failed:", err);
          });
          this.localservice.remove("UserId");
        }
        this.showSidebar = this.routesWithoutSidebar.some((route) => route === event.url) || event.url.startsWith("/view-hierarchy") || event.url.startsWith("/view-customer-hierarchy");
        if (url.includes("/hotel-list") || url.includes("/add-new-hotel") || url.includes("/edit-new-hotel") || url.includes("/hotel-registration") || url.includes("/cancellation") || url.includes("/confirmation")) {
          this.selectedMenuItem = "Hotels";
        } else if (url.includes("/privacy-policy")) {
          this.selectedMenuItem = "Privacy Policy";
        } else if (url.includes("/terms-conditions")) {
          this.selectedMenuItem = "Terms & Conditions";
        } else if (url.includes("/department-list")) {
          this.selectedMenuItem = "Department";
        } else if (url.includes("/service-tab-list")) {
          this.selectedMenuItem = "Service Tab";
        } else if (url.includes("/service-list") || url.includes("/service") || url.includes("/add-new-service") || url.includes("/edit-service") || url.includes("/view-service")) {
          this.selectedMenuItem = "Service";
        } else if (url.includes("/role-list") || url.includes("/role")) {
          this.selectedMenuItem = "Roles";
        } else if (url.includes("/user-list") || url.includes("/user")) {
          this.selectedMenuItem = "Users";
        } else if (url.includes("/staff-list") || url.includes("/staff")) {
          this.selectedMenuItem = "Staff";
        } else if (url.includes("/bookings-management")) {
          this.selectedMenuItem = "Bookings & Guest Management";
        } else if (url.includes("/bookings")) {
          this.selectedMenuItem = "Bookings";
        } else if (url.includes("/late-checkout")) {
          this.selectedMenuItem = "Late Checkout";
        } else if (url.includes("/settings")) {
          this.selectedMenuItem = "Settings";
        } else if (url.includes("/member-hierarchy") || url.includes("/create-new-hierarchy") || url.includes("/edit-hierarchy") || url.includes("/view-hierarchy")) {
          this.selectedMenuItem = "Hierarchy";
        } else if (url.includes("/features") || url.includes("/restaurants-list") || url.includes("/features-list") || url.includes("/feature-creation")) {
          this.selectedMenuItem = "Features";
        } else if (url.includes("/payment-details") || url.includes("/payment-subscription")) {
          this.selectedMenuItem = "Payment";
        } else if (url.includes("/outlet-list") || url.includes("/outlet-creation") || url.includes("/create-outlet") || url.includes("/product") || url.includes("/add-product")) {
          this.selectedMenuItem = "Outlets";
        } else if (url.includes("/guest-reviews")) {
          this.selectedMenuItem = "Reviews";
        } else if (url.includes("/fb/dashboard")) {
          this.selectedMenuItem = "F&B Dashboard";
        } else if (url.includes("/fo/dashboard")) {
          this.selectedMenuItem = "Front Office Dashboard";
        } else if (url.includes("/hk/dashboard")) {
          this.selectedMenuItem = "Housekeeping Dashboard";
        } else if (url.includes("/overview-dashboard") || url.includes("/kot-dashboard")) {
          this.selectedMenuItem = "Hotel Overview";
        } else if (url.includes("/dashboard")) {
          this.selectedMenuItem = "Dashboard";
        } else if (url.includes("report")) {
          this.selectedMenuItem = "Report";
        } else if (url.includes("/profile")) {
          this.selectedMenuItem = "Profile";
        } else if (url.includes("/task-management") || url.includes("/create-task")) {
          this.selectedMenuItem = "Task Management";
        } else if (url.includes("/timeline")) {
          this.selectedMenuItem = "Timeline";
        }
        let activeRoute = this.router.routerState.root;
        while (activeRoute.firstChild) {
          activeRoute = activeRoute.firstChild;
        }
        const isWildcard = activeRoute.routeConfig?.path === "**";
        this.checkRouteAuthorization(url);
        if (!isWildcard && isLoggedIn && !isBypassRoute && this.isRouteAuthorized) {
          this.localservice.set("lastValidUrl", url);
        }
        this.initFcmHandling();
        this.checkNotificationPermission();
      }
    });
  }
  ngOnInit() {
    document.addEventListener("keydown", this.handleGlobalKeydown, true);
    document.addEventListener("input", this.handleGlobalInput, true);
    const stalePending = sessionStorage.getItem("CurrentTabFcmToken") === "pending";
    const stamp = Number(sessionStorage.getItem("__CurrentTabFcmTokenPendingAt") || "0");
    if (stalePending && (stamp === 0 || Date.now() - stamp > this.PENDING_TOKEN_TIMEOUT_MS)) {
      sessionStorage.removeItem("CurrentTabFcmToken");
      sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
    }
    this.customerType = this.localservice.get("CustomerType");
    const queryParams = new URLSearchParams(window.location.search);
    const customerIdFromUrl = queryParams.get("customer_id");
    if (customerIdFromUrl) {
      localStorage.setItem("customer_id", customerIdFromUrl);
      this.localservice.set("UserId", customerIdFromUrl);
      this.localservice.remove("loggedOut");
    }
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
    this.pushService.onMessageListener().subscribe((payload) => {
      if (this.audioUnlocked) {
        const audio = new Audio("assets/images/guestezee/alarm.mp3");
        audio.play().then(() => {
        }).catch((err) => {
          console.warn("[App] Foreground sound blocked:", err);
        });
      }
      const structuredData = this.extractNotificationData(payload);
      this.notificationService.addNotification(structuredData);
    });
    navigator.serviceWorker.addEventListener("message", (event) => {
      if (event.data?.action === "playSound") {
        if (this.audioUnlocked) {
          const audio = new Audio("assets/images/guestezee/alarm.mp3");
          audio.play().then(() => {
          }).catch((err) => {
            console.warn("[App] Background sound blocked:", err);
          });
        }
      }
    });
    this.initFcmHandling();
    this.checkNotificationPermission();
    if ("permissions" in navigator) {
      navigator.permissions.query({ name: "notifications" }).then((permissionStatus) => {
        permissionStatus.onchange = () => {
          this.checkNotificationPermission();
        };
      }).catch((e) => console.warn("Permissions API query failed:", e));
    }
    setInterval(() => {
      this.checkNotificationPermission();
    }, 2e3);
  }
  // Returns true when the current route is one of the app's unauthenticated
  // landing pages, where no FCM token or is_available write should ever run —
  // even if localStorage still carries a stale CustomerType/UserId from a
  // previous session (browser closed without logging out, multi-tab, etc.).
  // Covers exactly the URL families the app already treats as unauthenticated
  // elsewhere (see the NavigationEnd auto-logout bypass at line ~250 and
  // doesPathRequireApproval), plus the bare /hotel-registration entry point.
  // Deliberately does NOT catch authenticated /hotel-registration sub-paths
  // (add-new-hotel, edit-new-hotel, confirmation, cancellation) where a
  // Customer legitimately needs FCM sync during their enrollment flow.
  isOnUnauthenticatedRoute() {
    const raw = (this.router?.url || window.location.pathname || "").toLowerCase();
    const path = raw.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
    return path === "/" || path === "/login" || path.startsWith("/login/") || path === "/hotel-registration" || path === "/hotel-registration/login" || path.startsWith("/hotel-registration/login/");
  }
  initFcmHandling() {
    if (this.isOnUnauthenticatedRoute()) {
      this.isFcmInitialized = false;
      this.isSessionInitialized = false;
      if (this.sessionInterval) {
        clearInterval(this.sessionInterval);
        this.sessionInterval = null;
      }
      return;
    }
    const currentCustomerType = this.localservice.get("CustomerType");
    if (!currentCustomerType) {
      if (this.isFcmInitialized) {
        this.isFcmInitialized = false;
        window.removeEventListener("focus", this.handleWindowFocus);
        if (this.tokenSyncInterval) {
          clearInterval(this.tokenSyncInterval);
          this.tokenSyncInterval = null;
        }
        if (this.hotelStatusInterval) {
          clearInterval(this.hotelStatusInterval);
          this.hotelStatusInterval = null;
        }
      }
      this.isSessionInitialized = false;
      if (this.sessionInterval) {
        clearInterval(this.sessionInterval);
        this.sessionInterval = null;
      }
      return;
    }
    if (this.isFcmInitialized)
      return;
    this.customerType = currentCustomerType;
    if (this.customerType === "Staff" || this.customerType === "Customer") {
      this.isFcmInitialized = true;
      if (this.customerType === "Staff") {
        this.notificationService.showPanel$.subscribe((show) => this.showNotification = show);
        this.initStaffSessionHandling();
      }
      window.removeEventListener("focus", this.handleWindowFocus);
      window.addEventListener("focus", this.handleWindowFocus);
      if (this.tokenSyncInterval) {
        clearInterval(this.tokenSyncInterval);
        this.tokenSyncInterval = null;
      }
      this.tokenSyncInterval = setInterval(() => {
        this.syncFcmTokensFromDb();
      }, 2e4);
      if (this.hotelStatusInterval) {
        clearInterval(this.hotelStatusInterval);
        this.hotelStatusInterval = null;
      }
      this.hotelStatusInterval = setInterval(() => {
        this.checkHotelStatus();
      }, 6e4);
      this.checkHotelStatus();
      (() => __async(this, null, function* () {
        try {
          const activeToken = sessionStorage.getItem("CurrentTabFcmToken");
          const pendingStamp = Number(sessionStorage.getItem("__CurrentTabFcmTokenPendingAt") || "0");
          const isStalePending = activeToken === "pending" && (pendingStamp === 0 || Date.now() - pendingStamp > this.PENDING_TOKEN_TIMEOUT_MS);
          if (!activeToken || isStalePending) {
            sessionStorage.setItem("CurrentTabFcmToken", "pending");
            sessionStorage.setItem("__CurrentTabFcmTokenPendingAt", String(Date.now()));
            const currentToken = yield this.pushService.getCurrentToken();
            if (currentToken) {
              sessionStorage.setItem("CurrentTabFcmToken", currentToken);
              sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
              this.localservice.set("isFcmUnavailable", "false");
              this.registerFcmTokenOnLoad(currentToken);
            } else {
              sessionStorage.removeItem("CurrentTabFcmToken");
              sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
              this.localservice.set("isFcmUnavailable", "true");
            }
          } else if (activeToken !== "pending") {
            this.localservice.set("isFcmUnavailable", "false");
            this.registerFcmTokenOnLoad(activeToken);
          }
          this.syncFcmTokensFromDb();
        } catch (err) {
          console.error("[App] Failed to hydrate FCM tokens:", err);
          sessionStorage.removeItem("CurrentTabFcmToken");
          sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
          this.localservice.set("isFcmUnavailable", "true");
        }
      }))();
    }
  }
  ngOnDestroy() {
    document.removeEventListener("keydown", this.handleGlobalKeydown, true);
    document.removeEventListener("input", this.handleGlobalInput, true);
    window.removeEventListener("focus", this.handleWindowFocus);
    if (this.tokenSyncInterval) {
      clearInterval(this.tokenSyncInterval);
    }
    if (this.hotelStatusInterval) {
      clearInterval(this.hotelStatusInterval);
    }
  }
  handleWindowFocus = () => {
    if (!this.isOnUnauthenticatedRoute()) {
      this.syncFcmTokensFromDb();
    }
    this.checkHotelStatus();
  };
  syncFcmTokensFromDb() {
    if (this.isOnUnauthenticatedRoute())
      return;
    const customerType = this.localservice.get("CustomerType");
    const userId = this.localservice.get("UserId");
    const isLoggedOut = this.localservice.get("loggedOut") === "true";
    if (!userId || isLoggedOut || customerType !== "Staff" && customerType !== "Customer")
      return;
    const fetchBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { id: Number(userId) } }
    };
    if (customerType === "Staff") {
      this.taskManagementService.getAllStaves(fetchBody).subscribe((resp) => {
        if (resp?.success === 1 && resp.result?.data?.length > 0) {
          const staff = resp.result.data[0];
          if (Array.isArray(staff.fcm_token)) {
            localStorage.setItem("UserFcmTokens", JSON.stringify(staff.fcm_token));
          }
          this.reconcileFcmWithDb(Array.isArray(staff.fcm_token) ? staff.fcm_token : [], staff.is_available);
        }
      });
      const customerId = this.localservice.get("CustomerId");
      const customerFetchBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: customerId ? { id: Number(customerId) } : { staff_id: Number(userId) }
        }
      };
      this.hotelEnrollmentService.getLoginCustomerById(customerFetchBody).subscribe((custResp) => {
        if (custResp?.success === 1 && custResp.result?.data?.length > 0) {
          const customer = custResp.result.data[0];
          if (!customerId && customer.id) {
            this.localservice.set("CustomerId", String(customer.id));
          }
          if (Array.isArray(customer.fcm_token)) {
            localStorage.setItem("CustomerFcmTokens", JSON.stringify(customer.fcm_token));
          }
        }
      });
    } else if (customerType === "Customer") {
      this.hotelEnrollmentService.getLoginCustomerById(fetchBody).subscribe((resp) => {
        if (resp?.success === 1 && resp.result?.data?.length > 0) {
          const customer = resp.result.data[0];
          if (Array.isArray(customer.fcm_token)) {
            localStorage.setItem("UserFcmTokens", JSON.stringify(customer.fcm_token));
          }
          this.reconcileFcmWithDb(Array.isArray(customer.fcm_token) ? customer.fcm_token : []);
        }
      });
    }
  }
  // Self-heal: if permission is granted but the DB is missing this tab's token
  // (or Staff.is_available drifted to false), fire registerFcmTokenOnLoad so the
  // DB catches up. If permission is blocked but the DB still contains this tab's
  // token, fire the cleanup. Runs every 20s via syncFcmTokensFromDb's interval
  // and on window focus. Idempotent — registerFcmTokenOnLoad and removeFcmToken
  // both no-op when the DB is already in the right state.
  reconcileFcmWithDb(dbTokens, staffIsAvailable) {
    if (!("Notification" in window))
      return;
    if (this.isOnUnauthenticatedRoute())
      return;
    const cachedToken = sessionStorage.getItem("CurrentTabFcmToken");
    if (!cachedToken || cachedToken === "pending")
      return;
    const isStaff = this.customerType === "Staff";
    const userId = this.localservice.get("UserId");
    if (!userId)
      return;
    if (Notification.permission === "granted") {
      const tokenMissing = !dbTokens.includes(cachedToken);
      const availabilityDrifted = isStaff && staffIsAvailable !== true;
      if (tokenMissing || availabilityDrifted) {
        this.lastRegisteredToken = null;
        this.registrationLockUntil = 0;
        this.registerFcmTokenOnLoad(cachedToken);
      }
    } else {
      if (dbTokens.includes(cachedToken)) {
        const customerType = this.localservice.get("CustomerType");
        sessionStorage.removeItem("CurrentTabFcmToken");
        sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
        this.lastRegisteredToken = null;
        this.registrationLockUntil = 0;
        const cleanup = this.logoutService.removeFcmToken(Number(userId), customerType, cachedToken).catch((err) => {
          console.error("[App] Reconcile cleanup failed:", err);
        }).then(() => {
          if (this.removeFcmTokenInFlight === cleanup) {
            this.removeFcmTokenInFlight = null;
          }
        });
        this.removeFcmTokenInFlight = cleanup;
      } else {
        sessionStorage.removeItem("CurrentTabFcmToken");
        sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
      }
    }
  }
  registerFcmTokenOnLoad(token) {
    if (this.isOnUnauthenticatedRoute())
      return;
    const userId = this.localservice.get("UserId");
    if (!userId)
      return;
    if (token && token === this.lastRegisteredToken) {
      return;
    }
    const now = Date.now();
    if (now < this.registrationLockUntil) {
      return;
    }
    this.registrationLockUntil = now + this.REGISTRATION_LOCK_MS;
    if (token) {
      this.lastRegisteredToken = token;
    }
    if (this.customerType === "Staff") {
      const staffFetchBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find: { id: Number(userId) } }
      };
      this.taskManagementService.getAllStaves(staffFetchBody).subscribe((staffResp) => {
        if (staffResp?.success === 1 && staffResp.result?.data?.length > 0) {
          const staff = staffResp.result.data[0];
          let tokens = staff.fcm_token || [];
          if (!Array.isArray(tokens)) {
            tokens = [];
          }
          const hasToken = tokens.includes(token);
          if (!hasToken || staff.is_available !== true) {
            if (!hasToken) {
              tokens.push(token);
            }
            const updateBody = {
              domain_name: DOMAIN_NAME,
              user_id: USER_ID,
              payload: {
                staff_updation: {
                  fcm_token: tokens,
                  is_available: true
                }
              },
              extras: { find: { id: Number(userId) } }
            };
            this.staffService.updateStaff(updateBody).subscribe((updateResp) => {
              if (updateResp?.success === 1) {
                localStorage.setItem("UserFcmTokens", JSON.stringify(tokens));
              }
            }, (err) => {
              console.error("[App] Failed to update staff FCM token on load:", err);
            });
          }
          const customerId = this.localservice.get("CustomerId");
          const customerFetchBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            extras: {
              find: customerId ? { id: Number(customerId) } : { staff_id: Number(userId) }
            }
          };
          this.hotelEnrollmentService.getLoginCustomerById(customerFetchBody).subscribe((customerResp) => {
            if (customerResp?.success === 1 && customerResp.result?.data?.length > 0) {
              const customer = customerResp.result.data[0];
              if (!customerId && customer.id) {
                this.localservice.set("CustomerId", String(customer.id));
              }
              const resolvedCustomerId = customerId ? Number(customerId) : Number(customer.id);
              let customerTokens = customer.fcm_token || [];
              if (!Array.isArray(customerTokens)) {
                customerTokens = [];
              }
              const hasCustToken = customerTokens.includes(token);
              localStorage.setItem("CustomerFcmTokens", JSON.stringify(hasCustToken ? customerTokens : [...customerTokens, token]));
              if (!hasCustToken || customer.is_available !== true) {
                if (!hasCustToken) {
                  customerTokens.push(token);
                }
                const customerUpdateBody = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  payload: {
                    customer_update: {
                      fcm_token: customerTokens,
                      is_available: true
                    }
                  },
                  extras: { find: { id: resolvedCustomerId } }
                };
                this.hotelEnrollmentService.updateCustomerFcm(customerUpdateBody).subscribe(() => {
                }, (err) => console.error("[App] Failed to mirror FCM token to customer for staff:", err));
              }
            }
          }, (err) => console.error("[App] Failed to fetch customer record for staff FCM mirror:", err));
        }
      }, (err) => {
        console.error("[App] Failed to fetch staff for FCM token registration on load:", err);
      });
    } else if (this.customerType === "Customer") {
      const customerFetchBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find: { id: Number(userId) } }
      };
      this.hotelEnrollmentService.getLoginCustomerById(customerFetchBody).subscribe((customerResp) => {
        if (customerResp?.success === 1 && customerResp.result?.data?.length > 0) {
          const customer = customerResp.result.data[0];
          let tokens = customer.fcm_token || [];
          if (!Array.isArray(tokens)) {
            tokens = [];
          }
          if (!tokens.includes(token)) {
            tokens.push(token);
            const updateBody = {
              domain_name: DOMAIN_NAME,
              user_id: USER_ID,
              payload: {
                customer_update: {
                  fcm_token: tokens
                }
              },
              extras: { find: { id: Number(userId) } }
            };
            this.hotelEnrollmentService.updateCustomerFcm(updateBody).subscribe((updateResp) => {
              if (updateResp?.success === 1) {
                localStorage.setItem("UserFcmTokens", JSON.stringify(tokens));
              }
            }, (err) => {
              console.error("[App] Failed to update customer FCM token on load:", err);
            });
          }
        }
      }, (err) => {
        console.error("[App] Failed to fetch customer for FCM token registration on load:", err);
      });
    }
  }
  checkNotificationPermission() {
    if (!("Notification" in window)) {
      return;
    }
    if (this.isOnUnauthenticatedRoute()) {
      this.showNotificationBlockedAlert = false;
      this.cdr.detectChanges();
      return;
    }
    const customerType = this.localservice.get("CustomerType");
    const userId = this.localservice.get("UserId");
    const isLoggedOut = this.localservice.get("loggedOut") === "true";
    if (!userId || isLoggedOut || customerType !== "Staff" && customerType !== "Customer") {
      this.showNotificationBlockedAlert = false;
      this.cdr.detectChanges();
      return;
    }
    const showModalAlert = customerType === "Staff";
    if (Notification.permission !== "granted") {
      if (showModalAlert) {
        const isDismissed = sessionStorage.getItem("dismissedNotificationAlert") === "true";
        this.showNotificationBlockedAlert = !isDismissed;
        this.notificationPermissionState = Notification.permission;
      } else {
        this.showNotificationBlockedAlert = false;
      }
      this.localservice.set("isFcmUnavailable", "true");
      if (Notification.permission === "default" && sessionStorage.getItem("CurrentTabFcmToken") === "pending") {
        sessionStorage.setItem("__CurrentTabFcmTokenPendingAt", String(Date.now()));
      }
      const cachedToken = sessionStorage.getItem("CurrentTabFcmToken");
      if (cachedToken && cachedToken !== "pending") {
        sessionStorage.removeItem("CurrentTabFcmToken");
        sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
        this.lastRegisteredToken = null;
        this.registrationLockUntil = 0;
        const cleanup = this.logoutService.removeFcmToken(Number(userId), customerType, cachedToken).then(() => {
        }).catch((err) => {
          console.error("[App] Failed to remove FCM token after user blocked permission:", err);
        }).then(() => {
          if (this.removeFcmTokenInFlight === cleanup) {
            this.removeFcmTokenInFlight = null;
          }
        });
        this.removeFcmTokenInFlight = cleanup;
      }
    } else {
      this.showNotificationBlockedAlert = false;
      this.localservice.set("isFcmUnavailable", "false");
      sessionStorage.removeItem("dismissedNotificationAlert");
      const activeToken = sessionStorage.getItem("CurrentTabFcmToken");
      const pendingStamp = Number(sessionStorage.getItem("__CurrentTabFcmTokenPendingAt") || "0");
      const isStalePending = activeToken === "pending" && (pendingStamp === 0 || Date.now() - pendingStamp > this.PENDING_TOKEN_TIMEOUT_MS);
      if (!activeToken || isStalePending) {
        sessionStorage.setItem("CurrentTabFcmToken", "pending");
        sessionStorage.setItem("__CurrentTabFcmTokenPendingAt", String(Date.now()));
        const inFlightCleanup = this.removeFcmTokenInFlight;
        (() => __async(this, null, function* () {
          if (inFlightCleanup) {
            try {
              yield inFlightCleanup;
            } catch {
            }
          }
          if (!("Notification" in window) || Notification.permission !== "granted") {
            sessionStorage.removeItem("CurrentTabFcmToken");
            sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
            return;
          }
          try {
            const token = yield this.pushService.requestPermissionAndGetToken(userId.toString());
            if (!("Notification" in window) || Notification.permission !== "granted") {
              sessionStorage.removeItem("CurrentTabFcmToken");
              sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
              return;
            }
            if (token) {
              sessionStorage.setItem("CurrentTabFcmToken", token);
              sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
              this.registerFcmTokenOnLoad(token);
            } else {
              sessionStorage.removeItem("CurrentTabFcmToken");
              sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
            }
          } catch (err) {
            console.error("Failed auto-registering FCM token:", err);
            sessionStorage.removeItem("CurrentTabFcmToken");
            sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
          }
        }))();
      }
    }
    this.cdr.detectChanges();
  }
  handleInstructionsOk() {
    if (this.isOnUnauthenticatedRoute()) {
      this.dismissNotificationAlert();
      return;
    }
    const userId = this.localservice.get("UserId");
    if ("Notification" in window && userId) {
      Notification.requestPermission().then((status) => {
        if (status === "granted") {
          this.localservice.set("isFcmUnavailable", "false");
          const activeToken = sessionStorage.getItem("CurrentTabFcmToken");
          const pendingStamp = Number(sessionStorage.getItem("__CurrentTabFcmTokenPendingAt") || "0");
          const isStalePending = activeToken === "pending" && (pendingStamp === 0 || Date.now() - pendingStamp > this.PENDING_TOKEN_TIMEOUT_MS);
          if (!activeToken || isStalePending) {
            sessionStorage.setItem("CurrentTabFcmToken", "pending");
            sessionStorage.setItem("__CurrentTabFcmTokenPendingAt", String(Date.now()));
            this.pushService.getCurrentToken().then((token) => {
              if (token) {
                sessionStorage.setItem("CurrentTabFcmToken", token);
                sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                this.registerFcmTokenOnLoad(token);
              } else {
                this.pushService.requestPermissionAndGetToken(userId.toString()).then((t) => {
                  if (t) {
                    sessionStorage.setItem("CurrentTabFcmToken", t);
                    sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                    this.registerFcmTokenOnLoad(t);
                  } else {
                    sessionStorage.removeItem("CurrentTabFcmToken");
                    sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                  }
                });
              }
            }).catch((err) => {
              console.error("[App Notifications] Error getting current FCM token:", err);
              sessionStorage.removeItem("CurrentTabFcmToken");
              sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
            });
          }
        } else {
          this.localservice.set("isFcmUnavailable", "true");
        }
      }).catch((err) => {
        console.error("[App Notifications] Error requesting permission:", err);
        this.localservice.set("isFcmUnavailable", "true");
      });
    } else {
      this.localservice.set("isFcmUnavailable", "true");
    }
    setTimeout(() => {
      this.dismissNotificationAlert();
    }, 250);
  }
  dismissNotificationAlert() {
    this.showNotificationBlockedAlert = false;
    sessionStorage.setItem("dismissedNotificationAlert", "true");
    this.cdr.detectChanges();
  }
  // Newly added for inactive log out
  checkHotelStatus() {
    if (window.location.href.includes("confirmation")) {
      this.isUserInactive = false;
      this.localservice.remove("isUserInactive");
      this.isStatusChecking = false;
      return;
    }
    const customerType = this.localservice.get("CustomerType");
    const targetCustomerId = customerType === "Staff" ? this.localservice.get("CustomerId") : this.localservice.get("UserId");
    const isLoggedOut = this.localservice.get("loggedOut") === "true";
    if (isLoggedOut || !targetCustomerId) {
      this.isUserInactive = false;
      this.localservice.remove("isUserInactive");
      this.isStatusChecking = false;
      return;
    }
    const currentUrl = (this.router?.url || window.location.pathname || "").toLowerCase();
    const isBypass = currentUrl.includes("/login") || currentUrl === "/" || currentUrl.includes("/confirmation") || currentUrl.includes("/cancellation");
    if (!isBypass) {
      if (this.isStatusChecking) {
        return;
      }
      this.isStatusChecking = true;
    }
    const fetchBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { id: Number(targetCustomerId) } }
    };
    this.hotelEnrollmentService.getLoginCustomerById(fetchBody).subscribe({
      next: (resp) => {
        this.isStatusChecking = false;
        const currentUserId = this.localservice.get("UserId");
        const currentLoggedOut = this.localservice.get("loggedOut") === "true";
        if (!currentUserId || currentLoggedOut) {
          this.isUserInactive = false;
          this.localservice.remove("isUserInactive");
          return;
        }
        if (resp?.success === 1 && resp.result?.data?.length > 0) {
          const customer = resp.result.data[0];
          this.inactiveCustomerData = customer;
          const isStaff = customer.staff_employee_number != void 0;
          const isHotelDisabled = customer.hotel_enabled === false || customer.hotel_enabled === "false";
          const isStatusApproved = (customer.status || "").toLowerCase() === "approved";
          if (isHotelDisabled && (isStaff || isStatusApproved)) {
            this.isUserInactive = true;
            this.localservice.set("isUserInactive", "true");
            this.showInactiveUserModal = false;
            const memberId = this.localservice.get("MemberId");
            if (!memberId) {
              const restoredMemberId = customer.customer_member_id || customer.member_id;
              if (restoredMemberId) {
                this.localservice.set("MemberId", restoredMemberId);
              }
            }
          } else {
            const isInactive = isStaff ? customer.is_staff_active === false || customer.is_staff_active === "false" : customer.is_active === false || customer.is_active === "false";
            if (isInactive) {
              const accountType = isStaff ? "staff profile" : "user account";
              this.inactiveUserModalMessage = `Your ${accountType} is currently inactive. Please contact the administrator for assistance.`;
              this.showInactiveUserModal = true;
              this.isUserInactive = false;
              this.localservice.remove("isUserInactive");
            } else {
              this.showInactiveUserModal = false;
              this.isUserInactive = false;
              this.localservice.remove("isUserInactive");
            }
          }
        }
      },
      error: (err) => {
        this.isStatusChecking = false;
        console.error("Error checking hotel/user status:", err);
      }
    });
  }
  initStaffSessionHandling() {
    if (this.isOnUnauthenticatedRoute())
      return;
    const currentCustomerType = this.localservice.get("CustomerType");
    const userId = this.localservice.get("UserId");
    if (!currentCustomerType || !userId || currentCustomerType !== "Staff") {
      if (this.sessionInterval) {
        clearInterval(this.sessionInterval);
        this.sessionInterval = null;
      }
      return;
    }
    if (this.isSessionInitialized)
      return;
    this.isSessionInitialized = true;
    this.executeStaffSessionHandling(userId);
  }
  executeStaffSessionHandling(userId) {
    let currentSessionId = sessionStorage.getItem("CurrentSessionId");
    if (!currentSessionId) {
      currentSessionId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      sessionStorage.setItem("CurrentSessionId", currentSessionId);
    }
    const createBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        staff_id: Number(userId),
        session_id: currentSessionId,
        is_logged_out: false
      }
    };
    this.staffService.createStaffSession(createBody).subscribe({
      next: (resp) => {
      },
      error: (err) => {
        console.error("[App] Failed to create session in staffchecker:", err);
      }
    });
    if (this.sessionInterval) {
      clearInterval(this.sessionInterval);
    }
    this.sessionInterval = setInterval(() => {
      this.checkStaffSession();
    }, 15e3);
  }
  checkStaffSession() {
    const currentCustomerType = this.localservice.get("CustomerType");
    const userId = this.localservice.get("UserId");
    const isLoggedOut = this.localservice.get("loggedOut") === "true";
    if (!currentCustomerType || !userId || currentCustomerType !== "Staff" || isLoggedOut) {
      if (this.sessionInterval) {
        clearInterval(this.sessionInterval);
        this.sessionInterval = null;
      }
      return;
    }
    const currentSessionId = sessionStorage.getItem("CurrentSessionId");
    if (!currentSessionId)
      return;
    const checkBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          staff_id: Number(userId),
          session_id: currentSessionId
        }
      }
    };
    this.staffService.checkStaffSession(checkBody).subscribe({
      next: (resp) => {
        if (resp?.success === 1) {
          const forceLogoutFromBoolean = resp.result?.force_logout === true;
          const forceLogoutFromData = resp.result?.data?.length > 0 && (resp.result.data[0].is_logged_out === true || resp.result.data[0].logout === true);
          if (forceLogoutFromBoolean || forceLogoutFromData) {
            this.showForceLogout();
          } else {
          }
        } else {
        }
      },
      error: (err) => {
        console.error("[App] Error during periodic session check:", err);
      }
    });
  }
  showForceLogout() {
    this.showForceLogoutModal = true;
    if (this.sessionInterval) {
      clearInterval(this.sessionInterval);
      this.sessionInterval = null;
    }
  }
  handleForceLogoutOk() {
    return __async(this, null, function* () {
      this.showForceLogoutModal = false;
      this.isUserInactive = false;
      if (this.tokenSyncInterval) {
        clearInterval(this.tokenSyncInterval);
        this.tokenSyncInterval = null;
      }
      if (this.hotelStatusInterval) {
        clearInterval(this.hotelStatusInterval);
        this.hotelStatusInterval = null;
      }
      this.isFcmInitialized = false;
      window.removeEventListener("focus", this.handleWindowFocus);
      const userId = Number(this.localservice.get("UserId"));
      const customerType = this.localservice.get("CustomerType");
      if (userId) {
        try {
          yield this.logoutService.removeFcmToken(userId, customerType);
        } catch (err) {
          console.error("[App] Force logout FCM cleanup failed:", err);
        }
      }
      this.localservice.remove("accessToken");
      this.localservice.remove("refreshToken");
      this.localservice.remove("expireTime");
      this.localservice.remove("UserName");
      this.localservice.remove("UserEmail");
      this.localservice.remove("UserId");
      this.localservice.remove("domainName");
      this.localservice.remove("rexpireTime");
      this.localservice.remove("MemberId");
      this.localservice.remove("CustomerType");
      this.localservice.remove("guestData");
      this.localservice.remove("maxTabReached");
      this.localservice.remove("currentTab");
      this.localservice.remove("StaffData");
      this.localservice.remove("hierarchy");
      this.localservice.remove("roleName");
      this.localservice.remove("role_id");
      this.localservice.remove("Password");
      this.localservice.remove("db_schema");
      this.localservice.remove("selectedSlots");
      this.localservice.remove("baseStaffIds");
      this.localservice.remove("allLowerStaffIds");
      this.localservice.remove("roomRange");
      this.localservice.remove("USERACCESS");
      this.localservice.remove("payNowButtonState");
      this.localservice.remove("isFirstStaff");
      this.localservice.remove("defaultHierarchy");
      this.localservice.remove("Role");
      this.localservice.remove("roleId");
      this.localservice.remove("roleModules");
      this.localservice.remove("outlet_id");
      this.localservice.remove("profile_name");
      this.localservice.remove("profile_image");
      this.localservice.remove("Name");
      this.localservice.remove("paymentDone");
      this.localservice.remove("lastValidUrl");
      this.localservice.remove("UserFcmTokens");
      this.localservice.remove("isFcmUnavailable");
      this.localservice.remove("isUserInactive");
      sessionStorage.removeItem("CurrentTabFcmToken");
      sessionStorage.removeItem("dismissedNotificationAlert");
      sessionStorage.removeItem("CurrentSessionId");
      this.localservice.set("loggedOut", "true");
      this.isSessionInitialized = false;
      this.router.navigate([""], { skipLocationChange: false, replaceUrl: true });
    });
  }
  initiatePaymentFlow() {
    return __async(this, null, function* () {
      if (!this.inactiveCustomerData)
        return;
      let memberId = this.localservice.get("MemberId");
      if (!memberId && this.inactiveCustomerData) {
        memberId = this.inactiveCustomerData.customer_member_id || this.inactiveCustomerData.member_id;
        if (memberId) {
          this.localservice.set("MemberId", memberId);
        }
      }
      if (!memberId)
        return;
      try {
        const orderdata = yield this.paymentHelperService.getLastestOrderOfCustomer(memberId);
        let payment_split = [];
        if (orderdata && orderdata.payment_split) {
          payment_split = orderdata.payment_split;
        }
        const hasUnpaid = payment_split.some((cycle) => cycle.installments.some((inst) => inst.status === "Not Paid"));
        if (hasUnpaid) {
          yield this.paymentHelperService.payNow(this.inactiveCustomerData, orderdata, null);
        } else {
          this.showPaymentOptions = true;
        }
      } catch (err) {
        console.error("Error in deactivated payment flow:", err);
      }
    });
  }
  executePaymentPlan() {
    return __async(this, null, function* () {
      if (!this.inactiveCustomerData)
        return;
      try {
        yield this.paymentHelperService.payNow(this.inactiveCustomerData, null, this.selectedIndex);
      } catch (err) {
        console.error("Error executing payment plan:", err);
      }
    });
  }
  handleInactiveLogout() {
    return __async(this, null, function* () {
      this.isUserInactive = false;
      if (this.tokenSyncInterval) {
        clearInterval(this.tokenSyncInterval);
        this.tokenSyncInterval = null;
      }
      if (this.hotelStatusInterval) {
        clearInterval(this.hotelStatusInterval);
        this.hotelStatusInterval = null;
      }
      this.isFcmInitialized = false;
      window.removeEventListener("focus", this.handleWindowFocus);
      const userId = Number(this.localservice.get("UserId"));
      const customerType = this.localservice.get("CustomerType");
      if (userId) {
        this.logoutService.removeFcmToken(userId, customerType).catch((err) => {
          console.error("[App] Inactive logout FCM cleanup failed:", err);
        });
      }
      this.localservice.remove("accessToken");
      this.localservice.remove("refreshToken");
      this.localservice.remove("expireTime");
      this.localservice.remove("UserName");
      this.localservice.remove("UserEmail");
      this.localservice.remove("UserId");
      this.localservice.remove("domainName");
      this.localservice.remove("rexpireTime");
      this.localservice.remove("MemberId");
      this.localservice.remove("CustomerType");
      this.localservice.remove("guestData");
      this.localservice.remove("maxTabReached");
      this.localservice.remove("currentTab");
      this.localservice.remove("StaffData");
      this.localservice.remove("hierarchy");
      this.localservice.remove("roleName");
      this.localservice.remove("role_id");
      this.localservice.remove("Password");
      this.localservice.remove("db_schema");
      this.localservice.remove("selectedSlots");
      this.localservice.remove("baseStaffIds");
      this.localservice.remove("allLowerStaffIds");
      this.localservice.remove("roomRange");
      this.localservice.remove("USERACCESS");
      this.localservice.remove("payNowButtonState");
      this.localservice.remove("isFirstStaff");
      this.localservice.remove("defaultHierarchy");
      this.localservice.remove("Role");
      this.localservice.remove("roleId");
      this.localservice.remove("roleModules");
      this.localservice.remove("outlet_id");
      this.localservice.remove("profile_name");
      this.localservice.remove("profile_image");
      this.localservice.remove("Name");
      this.localservice.remove("paymentDone");
      this.localservice.remove("lastValidUrl");
      this.localservice.remove("UserFcmTokens");
      this.localservice.remove("isFcmUnavailable");
      this.localservice.remove("isUserInactive");
      sessionStorage.removeItem("CurrentTabFcmToken");
      sessionStorage.removeItem("dismissedNotificationAlert");
      this.localservice.set("loggedOut", "true");
      this.router.navigate([""], { skipLocationChange: false, replaceUrl: true });
    });
  }
  // End of newly added for inactive log out
  closeInactiveUserModal() {
    this.showInactiveUserModal = false;
    this.handleInactiveLogout();
  }
  beforeUnloadHandler(event) {
    this.runUnloadCleanup();
  }
  // 'pagehide' fires more reliably than 'beforeunload' for the same "tab/window is
  // going away" intent — notably on mobile Safari backgrounding/app-switching, where
  // 'beforeunload' is frequently not fired at all, and for bfcache-eligible
  // navigations. Runs the exact same cleanup as beforeUnloadHandler. Safe if both end
  // up firing for the same teardown: the cleanup below updates the UserFcmTokens
  // localStorage cache synchronously before sending the request, so a second run just
  // re-sends the same already-filtered state (idempotent, only wastes one request).
  pageHideHandler() {
    this.runUnloadCleanup();
  }
  runUnloadCleanup() {
    const customerType = this.localservice.get("CustomerType");
    if (customerType === "Staff" || customerType === "Customer") {
      const userId = this.localservice.get("UserId");
      if (!userId)
        return;
      const currentSessionId = sessionStorage.getItem("CurrentSessionId");
      const currentToken = sessionStorage.getItem("CurrentTabFcmToken");
      const rawTokens = localStorage.getItem("UserFcmTokens");
      try {
        const tokenHeaders = new Headers({
          "Content-Type": "application/json",
          "authorization": "Bearer " + this.localservice.get("accessToken")
        });
        let didExecuteFetch = false;
        if (customerType === "Staff") {
          let filteredTokens = [];
          let hasAvailabilityInfo = false;
          if (rawTokens) {
            try {
              const tokens = JSON.parse(rawTokens);
              filteredTokens = currentToken ? tokens.filter((t) => t !== currentToken) : tokens;
              hasAvailabilityInfo = true;
              if (currentToken) {
                localStorage.setItem("UserFcmTokens", JSON.stringify(filteredTokens));
              }
            } catch (e) {
            }
          }
          const remainingCount = filteredTokens.length;
          const isAvailableValue = remainingCount >= 1;
          const staffUpdatePayload = {};
          if (hasAvailabilityInfo) {
            staffUpdatePayload.is_available = isAvailableValue;
          }
          if (rawTokens && currentToken) {
            staffUpdatePayload.fcm_token = filteredTokens;
          }
          const memberId = this.localservice.get("MemberId");
          const staffUpdateBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: {
              staff_updation: staffUpdatePayload
            },
            extras: {
              find: __spreadValues({
                id: Number(userId)
              }, memberId ? { member_id: memberId } : {})
            }
          };
          fetch(ENDPOINTS.UPDATE_STAFF, {
            method: "POST",
            headers: tokenHeaders,
            body: JSON.stringify(staffUpdateBody),
            keepalive: true
          });
          didExecuteFetch = true;
          if (currentSessionId) {
            const checkUpdateBody = {
              domain_name: DOMAIN_NAME,
              user_id: USER_ID,
              payload: {
                staff_session_update: {
                  is_logged_out: true
                }
              },
              extras: {
                find: {
                  staff_id: Number(userId),
                  session_id: currentSessionId
                }
              }
            };
            fetch(ENDPOINTS.UPDATE_STAFF_SESSION, {
              method: "POST",
              headers: tokenHeaders,
              body: JSON.stringify(checkUpdateBody),
              keepalive: true
            });
            didExecuteFetch = true;
          }
        } else {
          const customerUpdatePayload = {};
          if (rawTokens && currentToken) {
            try {
              const tokens = JSON.parse(rawTokens);
              const filteredTokens = tokens.filter((t) => t !== currentToken);
              customerUpdatePayload.fcm_token = filteredTokens;
              localStorage.setItem("UserFcmTokens", JSON.stringify(filteredTokens));
            } catch (e) {
            }
          }
          if (Object.keys(customerUpdatePayload).length > 0) {
            const customerUpdateBody = {
              domain_name: DOMAIN_NAME,
              user_id: USER_ID,
              payload: {
                customer_update: customerUpdatePayload
              },
              extras: { find: { id: Number(userId) } }
            };
            fetch(ENDPOINTS.UPDATE_LOGIN_CUSTOMER_FCM, {
              method: "POST",
              headers: tokenHeaders,
              body: JSON.stringify(customerUpdateBody),
              keepalive: true
            });
            didExecuteFetch = true;
          }
        }
        if (didExecuteFetch) {
          const connection = navigator.connection;
          const effectiveType = connection?.effectiveType;
          const waitMs = effectiveType === "slow-2g" || effectiveType === "2g" ? 600 : effectiveType === "3g" ? 350 : 150;
          const start = Date.now();
          while (Date.now() - start < waitMs) {
          }
        }
      } catch (e) {
        console.error("[App] Error in beforeunload handler:", e);
      }
    }
  }
  updateMenu(value) {
    this.selectedMenuItem = value;
  }
  toggleNotification() {
    this.showNotification = !this.showNotification;
    if (!this.showNotification)
      this.notificationService.closePanel();
  }
  // --- Extract Notification Data (Structured) ---
  extractNotificationData(payload) {
    let parsedMessage = {};
    try {
      if (payload?.data?.message) {
        let rawMessage = payload.data.message;
        try {
          parsedMessage = JSON.parse(rawMessage);
          if (typeof parsedMessage === "string")
            parsedMessage = JSON.parse(parsedMessage);
        } catch {
          console.warn("[App] Failed nested JSON parse:", rawMessage);
        }
      }
    } catch (err) {
      console.warn("[App] Failed to parse payload.data.message:", err);
    }
    const structured = {
      // id and time are required by the notification panel, which only shows
      // entries that have an id and displays the time; id is also used to
      // de-duplicate notifications in the notification service.
      id: payload?.messageId || null,
      // Fall back to payload.data for data-only messages (same as the service
      // worker and the previous push service); without this, data-only messages
      // produce an empty body and get dropped by addNotification's guard.
      title: payload?.notification?.title || payload?.data?.["title"] || "No Title",
      body: payload?.notification?.body || payload?.data?.["body"] || "",
      time: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
      task_id: parsedMessage?.task_id || null,
      redirection_tab: parsedMessage?.redirection_tab || null
    };
    return structured;
  }
  checkRouteAuthorization(url) {
    this.isPendingApproval = false;
    let activeRoute = this.router.routerState.root;
    while (activeRoute.firstChild) {
      activeRoute = activeRoute.firstChild;
    }
    if (activeRoute.routeConfig?.path === "**") {
      this.isRouteAuthorized = true;
      return;
    }
    const userId = this.localservice.get("UserId");
    if (!userId) {
      this.isRouteAuthorized = true;
      return;
    }
    const customerType = this.localservice.get("CustomerType");
    const cleanUrl = url.split("?")[0].toLowerCase().replace(/\/+$/, "");
    const bypassRoutes = ["/login", "/", ""];
    if (bypassRoutes.some((r) => cleanUrl === r || r !== "" && cleanUrl.startsWith(r + "/"))) {
      this.isRouteAuthorized = true;
      return;
    }
    if (customerType === "Staff") {
      if (cleanUrl.includes("/profile")) {
        this.isRouteAuthorized = true;
        return;
      }
      const moduleName = this.getModuleForPath(cleanUrl);
      if (!moduleName) {
        this.isRouteAuthorized = true;
        return;
      }
      const permission = this.permissionService.getModulePermission(moduleName);
      if (!permission) {
        this.isRouteAuthorized = false;
        return;
      }
      this.isRouteAuthorized = !!(permission.has_read_permission || permission.has_add_permission || permission.has_edit_permission || permission.has_delete_permission);
      return;
    }
    if (customerType === "Customer") {
      if (this.doesPathRequireApproval(cleanUrl)) {
        const status = (this.localservice.get("Status") || "").toLowerCase();
        if (status !== "approved") {
          this.isRouteAuthorized = false;
          this.isPendingApproval = true;
          return;
        }
      } else {
        this.isRouteAuthorized = true;
        return;
      }
      const moduleName = this.getModuleForPath(cleanUrl);
      if (!moduleName) {
        this.isRouteAuthorized = true;
        return;
      }
      const permission = this.permissionService.getModulePermission(moduleName);
      if (!permission) {
        this.isRouteAuthorized = false;
        return;
      }
      const hasAnyPermission = permission.has_read_permission || permission.has_add_permission || permission.has_edit_permission || permission.has_delete_permission;
      this.isRouteAuthorized = hasAnyPermission;
      return;
    }
    this.isRouteAuthorized = true;
  }
  doesPathRequireApproval(path) {
    const cleanPath = path.toLowerCase();
    if (cleanPath === "/login" || cleanPath === "/" || cleanPath === "") {
      return false;
    }
    if (cleanPath.includes("/edit-new-hotel") || cleanPath.includes("/hotel-registration") || cleanPath.includes("/cancellation") || cleanPath.includes("/confirmation")) {
      return false;
    }
    if (cleanPath.includes("/settings") || cleanPath.includes("/privacy-policy") || cleanPath.includes("/terms-conditions")) {
      return false;
    }
    if (cleanPath.includes("/profile")) {
      return false;
    }
    return true;
  }
  getModuleForPath(path) {
    if (path.includes("/fb/dashboard"))
      return "F&B DASHBOARD";
    if (path.includes("/fo/dashboard"))
      return "FO DASHBOARD";
    if (path.includes("/hk/dashboard"))
      return "HOUSEKEEPING DASHBOARD";
    if (path.includes("/overview-dashboard") || path.includes("/kot-dashboard"))
      return "OVERVIEW";
    if (path.includes("/dashboard") || path.includes("report") || path.includes("/guest-reviews"))
      return "DASHBOARD";
    if (path.includes("/task-management") || path.includes("/create-task") || path.includes("/timeline"))
      return "TASK MANAGEMENT";
    if (path.includes("/hotel-list") || path.includes("/add-new-hotel") || path.includes("/edit-new-hotel") || path.includes("/hotel-registration") || path.includes("/cancellation") || path.includes("/confirmation"))
      return "HOTELS";
    if (path.includes("/bookings") || path.includes("/bookings-management") || path.includes("/late-checkout"))
      return "BOOKINGS";
    if (path.includes("/guests") || path.includes("/guests-management"))
      return "GUESTS";
    if (path.includes("/role") || path.includes("/user-list") || path.includes("/user") || path.includes("/staff"))
      return "USER ACCESS";
    if (path.includes("/settings") || path.includes("/privacy-policy") || path.includes("/terms-conditions") || path.includes("/department") || path.includes("/service") || path.includes("/service-tab") || path.includes("/member-hierarchy") || path.includes("/create-new-hierarchy") || path.includes("/edit-hierarchy") || path.includes("/view-hierarchy"))
      return "SYSTEM SETTINGS";
    if (path.includes("/features") || path.includes("/features-list") || path.includes("/feature-creation"))
      return "FEATURES";
    if (path.includes("/payment-details") || path.includes("/payment-subscription"))
      return "PAYMENT";
    if (path.includes("/outlet-list") || path.includes("/outlet-creation") || path.includes("/create-outlet") || path.includes("/product") || path.includes("/add-product"))
      return "OUTLETS";
    return null;
  }
  goBack() {
    const lastValidUrl = localStorage.getItem("lastValidUrl");
    if (lastValidUrl) {
      this.router.navigateByUrl(lastValidUrl);
    } else {
      const customerType = localStorage.getItem("CustomerType");
      if (customerType === "Staff") {
        if (this.permissionService.hasAnyPermission("DASHBOARD")) {
          this.router.navigate(["/dashboard"]);
        } else if (this.permissionService.hasAnyPermission("HOTELS")) {
          this.router.navigate(["/hotel-list"]);
        } else if (this.permissionService.hasAnyPermission("TASK MANAGEMENT")) {
          this.router.navigate(["/task-management"]);
        } else {
          this.router.navigate(["/profile"]);
        }
      } else if (customerType === "Customer") {
        const status = (localStorage.getItem("Status") || "").toLowerCase();
        if (status === "approved") {
          this.router.navigate(["/dashboard"]);
        } else {
          this.router.navigate(["/profile"]);
        }
      } else {
        this.router.navigate(["/login"]);
      }
    }
  }
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(PushService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(LogoutService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(PaymentHelperService), \u0275\u0275directiveInject(StaffService), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(SwUpdate));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], hostBindings: function AppComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("beforeunload", function AppComponent_beforeunload_HostBindingHandler($event) {
        return ctx.beforeUnloadHandler($event);
      }, false, \u0275\u0275resolveWindow)("pagehide", function AppComponent_pagehide_HostBindingHandler() {
        return ctx.pageHideHandler();
      }, false, \u0275\u0275resolveWindow);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 8, vars: 6, consts: [[1, "route-loading-overlay"], [1, "unauthorized-page-container"], [1, "deactivated-modal-backdrop"], [1, "notification-modal-backdrop"], ["role", "status", 1, "spinner-border", "text-light", 2, "width", "3rem", "height", "3rem"], [1, "visually-hidden"], [3, "menuSelected"], [3, "selectedMenu", "notifications"], [1, "unauthorized-card"], [1, "unauthorized-icon-wrapper"], [1, "bi"], [1, "btn-back", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "deactivated-modal-card"], [1, "modal-icon-container", 2, "color", "#800020"], [1, "bi", "bi-credit-card-2-front-fill"], [1, "payment-options-list", 2, "margin-bottom", "2rem", "text-align", "left", "padding", "0 1rem"], [1, "payment-option-item", 2, "padding", "8px 0", "display", "flex", "align-items", "center", "gap", "10px", "cursor", "pointer"], [2, "display", "flex", "gap", "10px"], [1, "btn-modal-ok", 2, "background", "white", "color", "#800020", "border", "2px solid #800020", 3, "click"], [1, "btn-modal-ok", 3, "click"], [1, "payment-option-item", 2, "padding", "8px 0", "display", "flex", "align-items", "center", "gap", "10px", "cursor", "pointer", 3, "click"], ["type", "radio", "name", "paymentOption", 2, "accent-color", "#800020", "cursor", "pointer", 3, "value", "checked"], [2, "margin", "0", "cursor", "pointer", "font-weight", "500", "color", "#333"], [1, "modal-icon-container"], [1, "bi", "bi-exclamation-triangle-fill"], [2, "margin-top", "0.5rem", "font-weight", "bold"], [2, "display", "flex", "gap", "10px", "width", "100%"], [1, "btn-modal-ok"], [2, "color", "brown"], [2, "color", "#000000"], [1, "bi", "bi-lock-fill", "fa", "fa-lock"], [2, "margin-bottom", "2rem"], [1, "bi", "bi-box-arrow-right"], [1, "notification-alert-modal"], [1, "modal-icon-box"], [1, "bi", "bi-bell-fill"], [1, "modal-content-box"], [1, "modal-heading"], [1, "modal-description"], [1, "modal-button-row"], [1, "btn-modal-secondary", 3, "click"], [1, "btn-modal-primary", 3, "click"], [1, "modal-close", 3, "click"], [1, "bi", "bi-info-circle"]], template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, AppComponent_Conditional_0_Template, 4, 0, "div", 0)(1, AppComponent_Conditional_1_Template, 2, 1, "router-outlet")(2, AppComponent_Conditional_2_Template, 12, 6, "div", 1);
      \u0275\u0275element(3, "app-loader");
      \u0275\u0275template(4, AppComponent_Conditional_4_Template, 3, 1, "div", 2)(5, AppComponent_Conditional_5_Template, 10, 1, "div", 2)(6, AppComponent_Conditional_6_Template, 10, 2, "div", 2)(7, AppComponent_Conditional_7_Template, 18, 10, "div", 3);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.isRouteLoading || ctx.isStatusChecking ? 0 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isRouteAuthorized ? 1 : 2);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.isUserInactive ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showInactiveUserModal ? 5 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showForceLogoutModal ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showNotificationBlockedAlert ? 7 : -1);
    }
  }, dependencies: [RouterOutlet, MenuBarComponent, HeaderComponent, LoaderComponent], styles: ['\n\n.unauthorized-page-container[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.45);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 99999;\n  font-family: "Urbanist", sans-serif;\n  padding: 2rem;\n}\n.unauthorized-page-container[_ngcontent-%COMP%]   .unauthorized-card[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      to bottom,\n      #ffffff,\n      #fbfafb);\n  border: 1px solid rgba(0, 0, 0, 0.05);\n  border-radius: 12px;\n  padding: 3rem 2.5rem;\n  max-width: 440px;\n  width: 100%;\n  text-align: center;\n  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.15);\n  animation: _ngcontent-%COMP%_scaleUp 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.unauthorized-page-container[_ngcontent-%COMP%]   .unauthorized-card[_ngcontent-%COMP%]   .unauthorized-icon-wrapper[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  margin: 0 auto 1.5rem;\n  background: rgba(128, 0, 32, 0.05);\n  border-radius: 50%;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.unauthorized-page-container[_ngcontent-%COMP%]   .unauthorized-card[_ngcontent-%COMP%]   .unauthorized-icon-wrapper[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  color: #800020;\n}\n.unauthorized-page-container[_ngcontent-%COMP%]   .unauthorized-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.65rem;\n  font-weight: 700;\n  color: #333333;\n  margin-bottom: 0.5rem;\n  letter-spacing: -0.2px;\n}\n.unauthorized-page-container[_ngcontent-%COMP%]   .unauthorized-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #6D575C;\n  font-size: 0.95rem;\n  line-height: 1.5;\n  margin-bottom: 2rem;\n}\n.unauthorized-page-container[_ngcontent-%COMP%]   .unauthorized-card[_ngcontent-%COMP%]   .btn-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  background: #800020;\n  color: #ffffff;\n  border: none;\n  padding: 0.75rem 1.75rem;\n  font-size: 0.9rem;\n  font-weight: 600;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 4px 8px rgba(128, 0, 32, 0.15);\n}\n.unauthorized-page-container[_ngcontent-%COMP%]   .unauthorized-card[_ngcontent-%COMP%]   .btn-back[_ngcontent-%COMP%]:hover {\n  background: #6a001a;\n  transform: translateY(-1px);\n  box-shadow: 0 6px 12px rgba(128, 0, 32, 0.25);\n}\n.unauthorized-page-container[_ngcontent-%COMP%]   .unauthorized-card[_ngcontent-%COMP%]   .btn-back[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n  box-shadow: 0 3px 6px rgba(128, 0, 32, 0.15);\n}\n@keyframes _ngcontent-%COMP%_scaleUp {\n  from {\n    transform: scale(0.92);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.route-loading-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.4);\n  -webkit-backdrop-filter: blur(1.5px);\n  backdrop-filter: blur(1.5px);\n  z-index: 999998;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  pointer-events: auto;\n  opacity: 0;\n  animation: _ngcontent-%COMP%_routeOverlayFadeIn 0.2s forwards;\n}\n@keyframes _ngcontent-%COMP%_routeOverlayFadeIn {\n  to {\n    opacity: 1;\n  }\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.6);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 99999;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  padding: 3rem 2.5rem;\n  border-radius: 12px;\n  width: 90%;\n  max-width: 420px;\n  text-align: center;\n  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.25);\n  animation: _ngcontent-%COMP%_modalScaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n  font-family: "Urbanist", sans-serif;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   .modal-icon-container[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  color: #dc3545;\n  margin-bottom: 1.5rem;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.65rem;\n  font-weight: 700;\n  color: #333333;\n  margin-bottom: 0.75rem;\n  letter-spacing: -0.2px;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #6D575C;\n  font-size: 0.95rem;\n  line-height: 1.5;\n  margin-bottom: 2rem;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   .btn-modal-ok[_ngcontent-%COMP%] {\n  background: #800020;\n  color: #ffffff;\n  border: none;\n  padding: 0.75rem 1.75rem;\n  font-size: 0.95rem;\n  font-weight: 600;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 4px 8px rgba(128, 0, 32, 0.15);\n  width: 100%;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   .btn-modal-ok[_ngcontent-%COMP%]:hover {\n  background: #6a001a;\n  transform: translateY(-1px);\n  box-shadow: 0 6px 12px rgba(128, 0, 32, 0.25);\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   .btn-modal-ok[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n  box-shadow: 0 3px 6px rgba(128, 0, 32, 0.15);\n}\n@keyframes _ngcontent-%COMP%_modalScaleIn {\n  from {\n    transform: scale(0.9);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.notification-modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.45);\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 100000;\n}\n.notification-alert-modal[_ngcontent-%COMP%] {\n  position: relative;\n  width: 480px;\n  max-width: 90%;\n  background: #ffffff;\n  border-radius: 12px;\n  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.2);\n  border: 1px solid rgba(0, 0, 0, 0.05);\n  padding: 24px;\n  display: flex;\n  gap: 16px;\n  font-family: "Urbanist", sans-serif;\n  animation: _ngcontent-%COMP%_modalScaleIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.notification-alert-modal.blocked-modal[_ngcontent-%COMP%] {\n  border-top: 5px solid #800020;\n}\n.notification-alert-modal.prompt-modal[_ngcontent-%COMP%] {\n  border-top: 5px solid #800020;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-icon-box[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  display: flex;\n  align-items: flex-start;\n  padding-top: 2px;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-icon-box.text-warning[_ngcontent-%COMP%] {\n  color: #800020 !important;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-icon-box.text-primary[_ngcontent-%COMP%] {\n  color: #800020 !important;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-content-box[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-content-box[_ngcontent-%COMP%]   .modal-heading[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #333333;\n  margin: 0 0 8px 0;\n  text-align: start;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-content-box[_ngcontent-%COMP%]   .modal-description[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  color: #666;\n  line-height: 1.5;\n  margin: 0 0 20px 0;\n  text-align: start;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-content-box[_ngcontent-%COMP%]   .modal-button-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: flex-end;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-content-box[_ngcontent-%COMP%]   .modal-button-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 8px 18px;\n  font-size: 0.88rem;\n  font-weight: 600;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-content-box[_ngcontent-%COMP%]   .modal-button-row[_ngcontent-%COMP%]   .btn-modal-secondary[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid #e0e0e0;\n  color: #666;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-content-box[_ngcontent-%COMP%]   .modal-button-row[_ngcontent-%COMP%]   .btn-modal-secondary[_ngcontent-%COMP%]:hover {\n  background: #f5f5f5;\n  color: #333;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-content-box[_ngcontent-%COMP%]   .modal-button-row[_ngcontent-%COMP%]   .btn-modal-primary[_ngcontent-%COMP%] {\n  background: #800020;\n  border: 1px solid #800020;\n  color: #fff;\n  box-shadow: 0 2px 4px rgba(128, 0, 32, 0.15);\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-content-box[_ngcontent-%COMP%]   .modal-button-row[_ngcontent-%COMP%]   .btn-modal-primary[_ngcontent-%COMP%]:hover {\n  background: #6a001a;\n  border-color: #6a001a;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 15px;\n  right: 18px;\n  background: none;\n  border: none;\n  font-size: 1.5rem;\n  font-weight: bold;\n  color: #999;\n  cursor: pointer;\n  line-height: 1;\n  padding: 0;\n}\n.notification-alert-modal[_ngcontent-%COMP%]   .modal-close[_ngcontent-%COMP%]:hover {\n  color: #333;\n}\n/*# sourceMappingURL=app.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src\\app\\app.component.ts", lineNumber: 28 });
})();

// src/main.ts
bootstrapApplication(AppComponent, __spreadProps(__spreadValues({}, appConfig), {
  providers: [
    ...appConfig.providers || [],
    provideRouter(routes),
    importProvidersFrom(provideFirebaseApp(() => initializeApp(environment.firebaseConfig)), provideFirestore(() => getFirestore())),
    provideServiceWorker("ngsw-worker.js", { enabled: environment.production })
  ]
})).catch((err) => console.error(err));
/*! Bundled license information:

@angular/service-worker/fesm2022/service-worker.mjs:
  (**
   * @license Angular v18.2.14
   * (c) 2010-2024 Google LLC. https://angular.io/
   * License: MIT
   *)
  (*!
   * @license
   * Copyright Google LLC All Rights Reserved.
   *
   * Use of this source code is governed by an MIT-style license that can be
   * found in the LICENSE file at https://angular.dev/license
   *)
*/
//# sourceMappingURL=main.js.map
