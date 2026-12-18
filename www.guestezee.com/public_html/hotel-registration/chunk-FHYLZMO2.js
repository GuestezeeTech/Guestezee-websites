import {
  AuthTokenService,
  ENDPOINTS
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  BehaviorSubject,
  HttpClient,
  HttpHeaders,
  Observable,
  Router,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/hierarchy/hierarchy.service.ts
var HierarchyService = class _HierarchyService {
  http;
  authTokenService;
  router;
  route;
  hierarchyData = new BehaviorSubject([]);
  hierarchyData$ = this.hierarchyData.asObservable();
  currentId = 0;
  constructor(http, authTokenService, router, route) {
    this.http = http;
    this.authTokenService = authTokenService;
    this.router = router;
    this.route = route;
  }
  // private getNextId(): number {
  //   return ++this.currentId;
  // }
  getNextId() {
    const data = this.hierarchyData.getValue() || [];
    if (!data.length)
      return 1;
    const maxId = Math.max(...data.map((item) => item.id || 0));
    return maxId + 1;
  }
  setHierarchyData(data, isTree = false, parentId) {
    const currentData = this.hierarchyData.value;
    const normalizedParentId = parentId === null || parentId === 0 ? void 0 : parentId;
    const newData = data.map((item) => __spreadProps(__spreadValues({}, item), {
      isTreeItem: isTree,
      id: item.id ?? this.getNextId(),
      parentId: item.parentId ?? normalizedParentId
    }));
    const merged = [...currentData];
    newData.forEach((item) => {
      const idx = merged.findIndex((x) => x.id === item.id);
      if (idx > -1) {
        merged[idx] = __spreadValues(__spreadValues({}, merged[idx]), item);
      } else {
        merged.push(item);
      }
    });
    this.hierarchyData.next(merged);
  }
  clearHierarchyData() {
    this.hierarchyData.next([]);
  }
  getHierarchyData() {
    return this.hierarchyData.value;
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
  // Newly added
  updateHierarchy(UpdateCustomerObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.UPDATE_HIERARCHY, UpdateCustomerObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getAllHierarchy(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_HIERARCHY, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  addNewItem(item) {
    const current = this.hierarchyData.getValue();
    this.hierarchyData.next([...current, item]);
  }
  static \u0275fac = function HierarchyService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HierarchyService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(ActivatedRoute));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HierarchyService, factory: _HierarchyService.\u0275fac, providedIn: "root" });
};

export {
  HierarchyService
};
//# sourceMappingURL=chunk-FHYLZMO2.js.map
