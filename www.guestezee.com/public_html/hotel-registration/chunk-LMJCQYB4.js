import {
  AuthTokenService
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  BehaviorSubject,
  HttpClient,
  HttpHeaders,
  Router,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/Outlet/outlet-creation.service.ts
var OutletCreationService = class _OutletCreationService {
  http;
  authTokenService;
  router;
  route;
  data = new BehaviorSubject("");
  currentData = this.data.asObservable();
  constructor(http, authTokenService, router, route) {
    this.http = http;
    this.authTokenService = authTokenService;
    this.router = router;
    this.route = route;
  }
  updateAdminFormEvent(item) {
    this.data.next(item);
  }
  clearAdminFormEvent() {
    this.data.observers.pop();
  }
  clearEvent() {
    this.data = new BehaviorSubject("");
    this.currentData = this.data.asObservable();
  }
  httpOptions = new HttpHeaders().set("Content-Type", "application/json");
  // httpOptions = new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken())
  // MAKE API SERVICE CALLS HERE...
  // API CALLS
  // POST
  postApiCall(dataObj, api_endpoint) {
    return this.http.post(api_endpoint, dataObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
  }
  static \u0275fac = function OutletCreationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OutletCreationService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(ActivatedRoute));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _OutletCreationService, factory: _OutletCreationService.\u0275fac, providedIn: "root" });
};

export {
  OutletCreationService
};
//# sourceMappingURL=chunk-LMJCQYB4.js.map
