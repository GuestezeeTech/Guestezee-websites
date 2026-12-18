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

// src/app/hotel-enrollment-tabview/service-details/service-details.service.ts
var ServiceDetailService = class _ServiceDetailService {
  authTokenService;
  router;
  http;
  constructor(authTokenService, router, http) {
    this.authTokenService = authTokenService;
    this.router = router;
    this.http = http;
  }
  addCustomerService(AddCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.CREATE_SERVICE, AddCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getAllServices(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_ALL_SERVICES, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  updateService(UpdateCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.UPDATE_SERVICES, UpdateCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function ServiceDetailService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceDetailService)(\u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ServiceDetailService, factory: _ServiceDetailService.\u0275fac, providedIn: "root" });
};

export {
  ServiceDetailService
};
//# sourceMappingURL=chunk-3KD4GMJ2.js.map
