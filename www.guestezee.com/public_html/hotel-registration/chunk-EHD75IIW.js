import {
  HierarchyService
} from "./chunk-FHYLZMO2.js";
import {
  AuthTokenService,
  DOMAIN_NAME,
  ENDPOINTS,
  LocalStorageService,
  USER_ID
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
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/app/user-access/staff/staff.service.ts
var StaffService = class _StaffService {
  http;
  authTokenService;
  router;
  route;
  hierarchyService;
  localStorageService;
  data = new BehaviorSubject("");
  currentData = this.data.asObservable();
  // First time staff creation(top level hierarchy)
  defaultHierarchy = null;
  isFirstStaff = false;
  constructor(http, authTokenService, router, route, hierarchyService, localStorageService) {
    this.http = http;
    this.authTokenService = authTokenService;
    this.router = router;
    this.route = route;
    this.hierarchyService = hierarchyService;
    this.localStorageService = localStorageService;
  }
  clearAdminFormEvent() {
    this.data = new BehaviorSubject("");
    this.currentData = this.data.asObservable();
  }
  //add user
  addStaff(userObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.CREATE_STAFF, userObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getStaffById(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.GET_STAFF_BYID, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  updateStaff(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.UPDATE_STAFF, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getAllRoles(memberId) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    }
    return this.http.post(ENDPOINTS.GET_ALL_ROLES, {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: memberId
        },
        pagination: false,
        paginationDetails: {
          limit: 0,
          pageSize: 10
        },
        sorting: true,
        sortingDetails: {
          id: -1
        }
      }
    }, {
      headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
    });
  }
  // First time staff creation(top level hierarchy)
  getDefaultHierarchyForFirstStaff() {
    return __async(this, null, function* () {
      return new Promise((resolve) => {
        const requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: { find: { member_id: this.localStorageService.get("MemberId") } }
        };
        this.hierarchyService.apiCall(requestBody, ENDPOINTS.GET_HIERARCHY).subscribe({
          next: (resp) => {
            if (resp?.success && Array.isArray(resp.result?.data) && resp.result.data.length) {
              const withoutParent = resp.result.data[0].hierarchy.filter((h) => !h.parentId && h.parentId !== 0);
              const lowest = withoutParent.length ? withoutParent.reduce((min, h) => h.id < min.id ? h : min, withoutParent[0]) : null;
              this.defaultHierarchy = lowest;
              this.isFirstStaff = !!lowest;
              this.localStorageService.set("defaultHierarchy", JSON.stringify(this.defaultHierarchy));
              if (lowest) {
                this.isFirstStaff = true;
                this.localStorageService.set("isFirstStaff", "true");
              } else {
                this.isFirstStaff = false;
                this.localStorageService.set("isFirstStaff", "false");
              }
              resolve(lowest);
            } else {
              this.defaultHierarchy = null;
              this.isFirstStaff = false;
              this.localStorageService.set("defaultHierarchy", JSON.stringify(this.defaultHierarchy));
              this.localStorageService.set("isFirstStaff", this.isFirstStaff);
              resolve(null);
            }
          },
          error: () => {
            this.defaultHierarchy = null;
            this.isFirstStaff = false;
            resolve(null);
          }
        });
      });
    });
  }
  // Newly added for session check
  checkStaffSession(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.CHECK_STAFF_SESSION, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  createStaffSession(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: {}, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.CREATE_STAFF_SESSION, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  updateStaffSession(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: {}, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.UPDATE_STAFF_SESSION, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function StaffService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(ActivatedRoute), \u0275\u0275inject(HierarchyService), \u0275\u0275inject(LocalStorageService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StaffService, factory: _StaffService.\u0275fac, providedIn: "root" });
};

export {
  StaffService
};
//# sourceMappingURL=chunk-EHD75IIW.js.map
