import {
  AuthTokenService,
  ENDPOINTS
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  BehaviorSubject,
  EMPTY,
  HttpClient,
  HttpHeaders,
  Observable,
  Router,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/payment-details/payment-details.service.ts
var PaymentDetailsService = class _PaymentDetailsService {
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
  getAllOrderDetails(orderData) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GETALL_ORDERS, orderData, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  // ORDER-DETAILS-GETBYID
  // orderDetailsGetById(jsonObj: any): Observable<any> {
  //   if(this.authTokenService.isTokenExpired()){
  //     this.router.navigate([`/login`], {skipLocationChange: false});
  //     return new Observable(); 
  //   }
  //   else{
  //     return this.http.post(ENDPOINTS.ORDERDETAILSGETBYID, jsonObj, { headers: new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken())});
  //   }
  // }
  orderDetailsGetById(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      const path = (this.router?.url || window.location.pathname || "").toLowerCase().replace(/\/+$/, "");
      const isEnrollmentRoute = path.includes("hotel-registration") || path.includes("confirmation") || path.includes("cancellation") || path.includes("payment");
      if (isEnrollmentRoute) {
        return EMPTY;
      } else {
        this.router.navigate([`/login`], { skipLocationChange: false });
        return EMPTY;
      }
    } else {
      const headers = new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken());
      return this.http.post(ENDPOINTS.ORDERDETAILSGETBYID, jsonObj, { headers });
    }
  }
  getCustomerById(getCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_CUSTOMER, getCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function PaymentDetailsService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentDetailsService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(ActivatedRoute));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PaymentDetailsService, factory: _PaymentDetailsService.\u0275fac, providedIn: "root" });
};

export {
  PaymentDetailsService
};
//# sourceMappingURL=chunk-ZFCR5HGX.js.map
