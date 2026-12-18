import {
  AuthTokenService,
  ENDPOINTS
} from "./chunk-R45G243B.js";
import {
  BehaviorSubject,
  HttpClient,
  HttpHeaders,
  Observable,
  Router,
  Subject,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/hotel-enrollment-tabview/technical-info/technical-info.service.ts
var TechnicalInfoService = class _TechnicalInfoService {
  authTokenService;
  router;
  http;
  selectedTab = "lock";
  // Default tab
  data = new BehaviorSubject("");
  currentData = this.data.asObservable();
  httpOptions = new HttpHeaders().set("Content-Type", "application/json");
  constructor(authTokenService, router, http) {
    this.authTokenService = authTokenService;
    this.router = router;
    this.http = http;
  }
  addCustomerTechnicalInfo(AddCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.CREATE_TECHNICAL_INFO, AddCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getAllTechnicalInfo(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_ALL_TECHNICAL_INFO, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getToken(tokenObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GETNEWACCESSTOKEN, tokenObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  apiCall(Obj, endpointUrl) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate(["/login"], { skipLocationChange: false });
      return new Observable();
    } else {
      const headers = new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken());
      return this.http.post(endpointUrl, Obj, { headers });
    }
  }
  selectTab(tab) {
    this.selectedTab = tab;
  }
  sendImage(jsonObj, headers) {
    return this.http.post(ENDPOINTS.SEND_IMAGE, jsonObj, { headers });
  }
  // Newly added for payment 
  // For caaling payNow function
  // private payNowSubject = new Subject<void>();
  // payNow$ = this.payNowSubject.asObservable();
  // triggerPayNow() {
  //   this.payNowSubject.next();
  // }
  payNowSubject = new Subject();
  payNow$ = this.payNowSubject.asObservable();
  triggerPayNow(index = null) {
    this.payNowSubject.next(index);
  }
  // For calling payment type modal
  modalTrigger = new Subject();
  modalTrigger$ = this.modalTrigger.asObservable();
  openModal() {
    this.modalTrigger.next();
  }
  // For payment button enable & showing
  payNowButtonSubject = new BehaviorSubject({ show: false, enabled: false, installmentText: "", overdue: false });
  payNowButton$ = this.payNowButtonSubject.asObservable();
  updatePayNowButton(show, enabled, installmentText = "", overdue = false) {
    this.payNowButtonSubject.next({ show, enabled, installmentText, overdue });
  }
  /*   updateTechnicalInfo(UpdateCustomerObj: any): Observable<any> {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    }
    else {
      return this.http.post(ENDPOINTS.UPDATE_TECHNICAL_INFO, UpdateCustomerObj, { headers: new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken()) });
    }
  } */
  updateTechnicalInfo(UpdateCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.ECOMINTEGRATIONSETTINGS_UPDATE, UpdateCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function TechnicalInfoService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TechnicalInfoService)(\u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TechnicalInfoService, factory: _TechnicalInfoService.\u0275fac, providedIn: "root" });
};

export {
  TechnicalInfoService
};
//# sourceMappingURL=chunk-5JLE2NW6.js.map
