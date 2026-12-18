import {
  AuthTokenService,
  ENDPOINTS,
  LocalStorageService
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  BehaviorSubject,
  HttpClient,
  HttpHeaders,
  Router,
  of,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/user-access/staff-listing/staff-listing.service.ts
var StaffListingService = class _StaffListingService {
  http;
  authTokenService;
  router;
  route;
  localStorageService;
  data = new BehaviorSubject("");
  currentData = this.data.asObservable();
  constructor(http, authTokenService, router, route, localStorageService) {
    this.http = http;
    this.authTokenService = authTokenService;
    this.router = router;
    this.route = route;
    this.localStorageService = localStorageService;
  }
  getAllStaves(requestBody) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate(["/login"], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    }
    return this.http.post(ENDPOINTS.GET_All_STAVES, requestBody, {
      headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
    });
  }
  //delete role
  deleteStaff(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.DELETE_STAFF, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function StaffListingService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffListingService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(ActivatedRoute), \u0275\u0275inject(LocalStorageService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StaffListingService, factory: _StaffListingService.\u0275fac, providedIn: "root" });
};

export {
  StaffListingService
};
//# sourceMappingURL=chunk-RNKRYWAI.js.map
