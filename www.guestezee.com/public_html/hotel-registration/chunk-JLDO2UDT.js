import {
  AuthTokenService,
  ENDPOINTS
} from "./chunk-R45G243B.js";
import {
  HttpClient,
  HttpHeaders,
  Router,
  of,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/features/upsell.service.ts
var UpsellService = class _UpsellService {
  http;
  authTokenService;
  router;
  constructor(http, authTokenService, router) {
    this.http = http;
    this.authTokenService = authTokenService;
    this.router = router;
  }
  getHeaders() {
    return new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken());
  }
  checkToken() {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate(["/login"], { skipLocationChange: false });
      return false;
    }
    return true;
  }
  createUpsell(payload) {
    if (!this.checkToken())
      return of(null);
    return this.http.post(ENDPOINTS.UPSELL_CREATE, payload, { headers: this.getHeaders() });
  }
  updateUpsell(payload) {
    if (!this.checkToken())
      return of(null);
    return this.http.post(ENDPOINTS.UPSELL_UPDATE, payload, { headers: this.getHeaders() });
  }
  getAllUpsells(payload) {
    if (!this.checkToken())
      return of(null);
    return this.http.post(ENDPOINTS.UPSELL_GETALL, payload, { headers: this.getHeaders() });
  }
  deleteUpsell(payload) {
    if (!this.checkToken())
      return of(null);
    return this.http.post(ENDPOINTS.UPSELL_DELETE, payload, { headers: this.getHeaders() });
  }
  static \u0275fac = function UpsellService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpsellService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UpsellService, factory: _UpsellService.\u0275fac, providedIn: "root" });
};

export {
  UpsellService
};
//# sourceMappingURL=chunk-JLDO2UDT.js.map
