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

// src/app/service-settings/service-settings.service.ts
var ServiceSettingsService = class _ServiceSettingsService {
  authTokenService;
  router;
  http;
  constructor(authTokenService, router, http) {
    this.authTokenService = authTokenService;
    this.router = router;
    this.http = http;
  }
  sendImage(jsonObj, headers) {
    return this.http.post(ENDPOINTS.SEND_IMAGE, jsonObj, { headers });
  }
  createService(AddServiceObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.CREATE_SERVICE, AddServiceObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  updateService(updateServiceObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.UPDATE_SERVICE, updateServiceObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getAllService(Obj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GETALL_SERVICE, Obj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getServiceByid(Obj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GETBYID_SERVICE, Obj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  deleteService(Obj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.DELETE_SERVICE, Obj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function ServiceSettingsService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceSettingsService)(\u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ServiceSettingsService, factory: _ServiceSettingsService.\u0275fac, providedIn: "root" });
};

export {
  ServiceSettingsService
};
//# sourceMappingURL=chunk-BBBZIEFH.js.map
