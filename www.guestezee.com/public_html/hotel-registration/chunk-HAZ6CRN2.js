import {
  AuthTokenService,
  ENDPOINTS
} from "./chunk-R45G243B.js";
import {
  HttpClient,
  HttpHeaders,
  Observable,
  Router,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/hotel-enrollment-tabview/hierarchy-details/hierarchy-details.service.ts
var HierarchyDetailService = class _HierarchyDetailService {
  authTokenService;
  router;
  http;
  constructor(authTokenService, router, http) {
    this.authTokenService = authTokenService;
    this.router = router;
    this.http = http;
  }
  getAllHierarchy(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_HIERARCHY, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  addCustomerHierarchy(AddCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.CREATE_HIERARCHY, AddCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  updateCustomerHierarchy(AddCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.UPDATE_HIERARCHY, AddCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function HierarchyDetailService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HierarchyDetailService)(\u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HierarchyDetailService, factory: _HierarchyDetailService.\u0275fac, providedIn: "root" });
};

export {
  HierarchyDetailService
};
//# sourceMappingURL=chunk-HAZ6CRN2.js.map
