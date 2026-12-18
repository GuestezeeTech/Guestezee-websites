import {
  AuthTokenService,
  ENDPOINTS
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

// src/app/user-access/role-listing/role-listing.service.ts
var RoleListingService = class _RoleListingService {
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
  getAllRoles(requestBody) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate(["/login"], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    }
    return this.http.post(ENDPOINTS.GET_ALL_ROLES, requestBody, {
      headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
    });
  }
  //delete role
  deleteRole(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.DELETE_ROLE, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function RoleListingService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoleListingService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(ActivatedRoute));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _RoleListingService, factory: _RoleListingService.\u0275fac, providedIn: "root" });
};

export {
  RoleListingService
};
//# sourceMappingURL=chunk-GFA2OBYL.js.map
