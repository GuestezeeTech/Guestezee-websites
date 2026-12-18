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
  of,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/task-management/task-management.service.ts
var TaskManagementService = class _TaskManagementService {
  authTokenService;
  router;
  http;
  constructor(authTokenService, router, http) {
    this.authTokenService = authTokenService;
    this.router = router;
    this.http = http;
  }
  apiUrl = "https://guestezee.com:1249/pms/orderpush";
  // addCustomerService(AddCustomerObj: any): Observable<any> {
  //     if (this.authTokenService.isTokenExpired()) {
  //         this.router.navigate([`/login`], { skipLocationChange: false });
  //         return new Observable();
  //     }
  //     else {
  //         return this.http.post(ENDPOINTS.CREATE_SERVICE, AddCustomerObj, { headers: new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken()) });
  //     }
  // }
  getAllTask(requestBody) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate(["/login"], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    }
    return this.http.post(ENDPOINTS.GET_ALL_TASK, requestBody, {
      headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
    });
  }
  updateTaskStatus(UpdateCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.UPDATE_TASK, UpdateCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  // getAllTask2(): Observable<any> {
  //     if (this.authTokenService.isTokenExpired()) {
  //         this.router.navigate(['/login'], { skipLocationChange: false });
  //         return of({ success: 0, result: { data: [] }, message: "Session Expired" }); // Return empty response
  //     }
  //     return this.http.post(ENDPOINTS.GET_ALL_TASK, {
  //         "domain_name": DOMAIN_NAME,
  //         "user_id": USER_ID,
  //         "extras": {
  //             "find": {
  //                 "status": "Escalated"
  //             },
  //             "pagination": true,
  //             "paginationDetails": {
  //                 "limit": 0,
  //                 "pageSize": 1
  //             },
  //             "sorting": true,
  //             "sortingDetails": {
  //                 "id": -1
  //             }
  //         }
  //     }, {
  //         headers: new HttpHeaders()
  //             .set('Content-Type', 'application/json')
  //             .set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken())
  //     });
  // }
  getAllStaves(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_All_STAVES, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  pushOrder(payload) {
    const headers = new HttpHeaders({
      "Content-Type": "application/json",
      "x-api-key": "4trkedwin243lide342tst"
    });
    return this.http.post(this.apiUrl, payload, { headers });
  }
  getAllRatings(requestBody) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate(["/login"], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    }
    return this.http.post(ENDPOINTS.GET_TASK_RATINGS, requestBody, {
      headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
    });
  }
  getCheckOut(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_CHECKOUT_BY_ID, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  selectedTabSubject = new BehaviorSubject(null);
  selectedTab$ = this.selectedTabSubject.asObservable();
  setSelectedTab(tab) {
    this.selectedTabSubject.next(tab);
  }
  // Task creation endpoint
  createTask(requestBody) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.CREATE_TASK, requestBody, {
        headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
      });
    }
  }
  // Get guest details
  getGuestDetails(requestBody) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_GUEST_DETAILS, requestBody, {
        headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
      });
    }
  }
  // Get all outlets
  getAllOutlets(requestBody) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_ALL_OUTLETS, requestBody, {
        headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
      });
    }
  }
  getProductByOutlet(requestBody) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_PRODUCT_BY_OUTLET, requestBody, {
        headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
      });
    }
  }
  orderUpsert(requestBody) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.ORDER_UPSERT, requestBody, {
        headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
      });
    }
  }
  static \u0275fac = function TaskManagementService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TaskManagementService)(\u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TaskManagementService, factory: _TaskManagementService.\u0275fac, providedIn: "root" });
};

export {
  TaskManagementService
};
//# sourceMappingURL=chunk-FHF2VVDQ.js.map
