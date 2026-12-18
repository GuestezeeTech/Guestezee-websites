import {
  BehaviorSubject,
  ɵɵdefineInjectable
} from "./chunk-RCNFPG3S.js";

// src/app/shared/shared-data.service.ts
var SharedDataService = class _SharedDataService {
  userDataSource = new BehaviorSubject(null);
  userData$ = this.userDataSource.asObservable();
  sharedData = new BehaviorSubject(null);
  // holds your data
  currentData = this.sharedData.asObservable();
  // listen to this in any component
  // Tab navigation
  tabSubject = new BehaviorSubject(0);
  tab$ = this.tabSubject.asObservable();
  hotelLogoSource = new BehaviorSubject(void 0);
  hotelLogo$ = this.hotelLogoSource.asObservable();
  setHotelLogo(logoUrl) {
    this.hotelLogoSource.next(logoUrl);
  }
  setUserData(data) {
    this.userDataSource.next(data);
  }
  shareData(data) {
    this.sharedData.next(data);
    localStorage.setItem("paymentType", JSON.stringify(data));
  }
  getStoredData() {
    const data = localStorage.getItem("paymentType");
    return data ? JSON.parse(data) : null;
  }
  // Tab navigation
  setTab(index) {
    this.tabSubject.next(index);
  }
  static \u0275fac = function SharedDataService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SharedDataService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SharedDataService, factory: _SharedDataService.\u0275fac, providedIn: "root" });
};

export {
  SharedDataService
};
//# sourceMappingURL=chunk-JZMI5X6J.js.map
