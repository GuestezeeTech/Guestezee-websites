import {
  HierarchyService
} from "./chunk-FHYLZMO2.js";
import {
  LocalStorageService
} from "./chunk-R45G243B.js";
import {
  BehaviorSubject,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/user-access/user-access.service.ts
var UserAccessService = class _UserAccessService {
  localStorageService;
  hierarchyService;
  userAccessSubject = new BehaviorSubject(null);
  userAccess$ = this.userAccessSubject.asObservable();
  userAccessList = {
    DASHBOARD: {
      has_add_permission: false,
      has_edit_permission: false,
      has_read_permission: false,
      has_delete_permission: false
    },
    CUSTOMERS: {
      has_add_permission: false,
      has_edit_permission: false,
      has_read_permission: false,
      has_delete_permission: false
    },
    PAYMENT: {
      has_add_permission: false,
      has_edit_permission: false,
      has_read_permission: false,
      has_delete_permission: false
    },
    SYSTEMSETTINGS: {
      has_add_permission: false,
      has_edit_permission: false,
      has_read_permission: false,
      has_delete_permission: false
    },
    MARKETING: {
      has_add_permission: false,
      has_edit_permission: false,
      has_read_permission: false,
      has_delete_permission: false
    },
    USERACCESS: {
      has_add_permission: false,
      has_edit_permission: false,
      has_read_permission: false,
      has_delete_permission: false
    },
    DUEPAYMENTS: {
      has_add_permission: false,
      has_edit_permission: false,
      has_read_permission: false,
      has_delete_permission: false
    }
  };
  constructor(localStorageService, hierarchyService) {
    this.localStorageService = localStorageService;
    this.hierarchyService = hierarchyService;
  }
  setUserAccess(userAccessObj) {
    this.localStorageService.set("USERACCESS", JSON.stringify(userAccessObj));
    this.userAccessSubject.next(userAccessObj);
  }
  getUserAccess() {
    const userAccess = this.localStorageService.get("USERACCESS");
    if (userAccess) {
      return JSON.parse(userAccess);
    } else {
      return null;
    }
  }
  removeUserAccess() {
    if (this.localStorageService.get("USERACCESS")) {
      this.localStorageService.remove("USERACCESS");
    }
  }
  static \u0275fac = function UserAccessService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserAccessService)(\u0275\u0275inject(LocalStorageService), \u0275\u0275inject(HierarchyService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserAccessService, factory: _UserAccessService.\u0275fac, providedIn: "root" });
};

export {
  UserAccessService
};
//# sourceMappingURL=chunk-HHE75IAW.js.map
