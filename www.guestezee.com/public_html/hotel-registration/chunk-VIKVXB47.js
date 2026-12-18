import {
  AuthTokenService,
  ENDPOINTS,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  BehaviorSubject,
  HttpClient,
  HttpHeaders,
  Observable,
  Router,
  throwError,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/hotel-enrollment-tabview/hotel-enrollment-tabview.service.ts
var HotelEnrollmentTabviewService = class _HotelEnrollmentTabviewService {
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
  /** Payment gateway returns to confirmation/cancellation — never bounce those URLs to login. */
  isEnrollmentCallbackRoute() {
    const path = (this.router?.url || (typeof window !== "undefined" ? window.location.pathname : "") || "").toLowerCase().replace(/\/+$/, "");
    return path.includes("confirmation") || path.includes("cancellation") || path.includes("hotel-registration") || path.includes("/payment");
  }
  authHeaders() {
    return new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken());
  }
  /** On enrollment callbacks, still call the API even if the access token expired. */
  blockIfTokenExpired() {
    if (!this.authTokenService.isTokenExpired()) {
      return false;
    }
    if (this.isEnrollmentCallbackRoute()) {
      return false;
    }
    this.router.navigate([`/login`], { skipLocationChange: false });
    return true;
  }
  // MAKE API SERVICE CALLS HERE...
  // API CALLS
  // POST
  postApiCall(dataObj, api_endpoint) {
    return this.http.post(api_endpoint, dataObj, { headers: this.authHeaders() });
  }
  postApiCall1(dataObj, api_endpoint) {
    if (typeof api_endpoint !== "string") {
      return throwError(() => new Error("API endpoint must be a string"));
    }
    return this.http.post(api_endpoint, dataObj, {
      headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
    });
  }
  getToken(tokenObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GETNEWACCESSTOKEN, tokenObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  addCustomer(AddCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.ADD_CUSTOMER, AddCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  addCustomerSignup(AddCustomerObj) {
    return this.http.post(ENDPOINTS.ADD_CUSTOMER_SIGNUP, AddCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
  }
  getCustomerById(getCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_LOGIN_CUSTOMER, getCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  // Update Customer Details
  // updateCustomer(UpdateCustomerObj: any): Observable<any> {
  //   if(this.authTokenService.isTokenExpired()){
  //     this.router.navigate([`/login`], {skipLocationChange: false});
  //     return new Observable(); 
  //   }
  //   else{
  //   return this.http.post(ENDPOINTS.UPDATE_LOGIN_CUSTOMER, UpdateCustomerObj, { headers: new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken())});
  //   }
  // }
  updateCustomer(UpdateCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.UPDATE_LOGIN_CUSTOMER_FCM, UpdateCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  updateCustomerSettings(UpdateCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.UPDATE_LOGIN_CUSTOMER, UpdateCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  orderUpsert(UpdateCustomerObj) {
    if (this.blockIfTokenExpired()) {
      return new Observable();
    }
    return this.http.post(ENDPOINTS.ORDER_UPDATION, UpdateCustomerObj, { headers: this.authHeaders() });
  }
  // getCountries(): Observable<any> {
  //   if (this.authTokenService.isTokenExpired()) {
  //     this.router.navigate([`/login`], { skipLocationChange: false });
  //     return new Observable();
  //   }
  //   else {
  //     return this.http.post("https://www.guestezee.com:5300/es-countries/all", {
  //       "domain_name": "https://www.beaubelle.in",
  //       "user_id": USER_ID,
  //       "extras": {
  //         "find": {
  //         },
  //         "pagination": true,
  //         "paginationDetails": {
  //           "limit": 0,
  //           "pageSize": 10
  //         },
  //       }
  //     }, { headers: new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken()) });
  //   }
  // }
  getCountries() {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post("http://40.192.104.15:5300/es-countries/all", {
        "domain_name": "https://www.beaubelle.in",
        "user_id": USER_ID,
        "extras": {
          "find": {},
          "pagination": true,
          "paginationDetails": {
            "limit": 0,
            "pageSize": 10
          },
          "sorting": true,
          "sortingDetails": {
            "email": -1
          }
        }
      }, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getStatesById(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post("http://40.192.104.15:5300/es-states/all", jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  orderDetailsGetById(jsonObj) {
    if (this.blockIfTokenExpired()) {
      return new Observable();
    }
    return this.http.post(ENDPOINTS.ORDERDETAILSGETBYID, jsonObj, { headers: this.authHeaders() });
  }
  // Newly added
  getLoginCustomerById(getCustomerObj) {
    if (this.blockIfTokenExpired()) {
      return new Observable();
    }
    return this.http.post(ENDPOINTS.GET_LOGIN_CUSTOMER, getCustomerObj, { headers: this.authHeaders() });
  }
  // techinfo service
  addCustomerTechnicalInfo(AddCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.CREATE_TECHNICAL_INFO, AddCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  // getAllTechnicalInfo(jsonObj: any): Observable<any> {
  //     if (this.authTokenService.isTokenExpired()) {
  //         this.router.navigate([`/login`], { skipLocationChange: false });
  //         return new Observable();
  //     }
  //     else {
  //       //console.log(this.authTokenService.getAccessAPIToken(),"test")
  //         return this.http.post(ENDPOINTS.GET_ALL_TECHNICAL_INFO, jsonObj, { headers: new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken()) });
  //     }
  // }
  getAllTechnicalInfo(getCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_ALL_TECHNICAL_INFO, getCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  updateTechnicalInfo(UpdateCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.UPDATE_TECHNICAL_INFO, UpdateCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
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
  sendImage(jsonObj, headers) {
    return this.http.post(ENDPOINTS.SEND_IMAGE, jsonObj, { headers });
  }
  updateCustomerFcm(UpdateCustomerObj) {
    if (this.blockIfTokenExpired()) {
      return new Observable();
    }
    return this.http.post(ENDPOINTS.UPDATE_LOGIN_CUSTOMER_FCM, UpdateCustomerObj, { headers: this.authHeaders() });
  }
  updateCustomercFcmToken(UpdateCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.UPDATE_LOGIN_CUSTOMER, UpdateCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getOrderById(tokenObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_ORDER_BY_ID, tokenObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getAllSubscriptionDetails(orderData) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_ALL_SUBSCRIPTION, orderData, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  sendSMS(tokenObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GENERRATE_NAME_PASSWORD, tokenObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  sendPendingSMS(tokenObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GENERRATE_NAME_PASSWORD, tokenObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  // Newly added for user creation & updation
  addUserCustomer(AddCustomerObj) {
    return this.http.post(ENDPOINTS.CREATE_USERS, AddCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
  }
  updateUserCustomer(UpdateCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.UPDATE_USERS, UpdateCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  // Newly added for tech info check
  checkIsTechnicalInfoExist(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.CHECK_IS_TECHNICAL_INFO_EXIST, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  // Newly added for invoice generator
  invoiceGenerator(jsonObj) {
    if (this.blockIfTokenExpired()) {
      return new Observable();
    }
    return this.http.post(ENDPOINTS.INVOICE_GENERATOR, jsonObj, { headers: this.authHeaders() });
  }
  // Newly added for 
  enableHotel(jsonObj) {
    if (this.blockIfTokenExpired()) {
      return new Observable();
    }
    return this.http.post(ENDPOINTS.ENABLE_HOTEL, jsonObj, { headers: this.authHeaders() });
  }
  static \u0275fac = function HotelEnrollmentTabviewService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HotelEnrollmentTabviewService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(ActivatedRoute));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HotelEnrollmentTabviewService, factory: _HotelEnrollmentTabviewService.\u0275fac, providedIn: "root" });
};

export {
  HotelEnrollmentTabviewService
};
//# sourceMappingURL=chunk-VIKVXB47.js.map
