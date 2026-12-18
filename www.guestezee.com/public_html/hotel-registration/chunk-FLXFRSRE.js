import {
  LocalStorageService
} from "./chunk-R45G243B.js";
import {
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/services/permission.service.ts
var PermissionService = class _PermissionService {
  localStorageService;
  modules = [];
  constructor(localStorageService) {
    this.localStorageService = localStorageService;
    this.loadModulesFromStorage();
  }
  /*Load role modules from local storage.Expects `roleModules` key to contain an array of RoleModule objects. */
  loadModulesFromStorage() {
    try {
      const stored = this.localStorageService.get("roleModules");
      if (stored) {
        const parsed = typeof stored === "string" ? JSON.parse(stored) : stored;
        if (Array.isArray(parsed)) {
          this.modules = parsed;
        }
      }
    } catch (e) {
      console.error("Failed to parse roleModules from storage", e);
      this.modules = [];
    }
  }
  /*Public method to manually refresh modules from storage if needed.*/
  refreshModules() {
    this.loadModulesFromStorage();
  }
  /*Get permission object for a given module name. Example module names: "SYSTEM SETTINGS", "DASHBOARD", "BOOKINGS", etc.*/
  getModulePermission(moduleName) {
    this.loadModulesFromStorage();
    const mod = this.modules.find((m) => m.module_name?.toUpperCase() === moduleName.toUpperCase());
    return mod?.permission ?? null;
  }
  hasReadPermission(moduleName) {
    const perm = this.getModulePermission(moduleName);
    return perm?.has_read_permission ?? false;
  }
  hasAddPermission(moduleName) {
    const perm = this.getModulePermission(moduleName);
    return perm?.has_add_permission ?? false;
  }
  hasEditPermission(moduleName) {
    const perm = this.getModulePermission(moduleName);
    return perm?.has_edit_permission ?? false;
  }
  hasDeletePermission(moduleName) {
    const perm = this.getModulePermission(moduleName);
    return perm?.has_delete_permission ?? false;
  }
  // Newly added for checking any permission
  hasAnyPermission(moduleName) {
    const perm = this.getModulePermission(moduleName);
    return perm ? perm.has_read_permission === true || perm.has_add_permission === true || perm.has_edit_permission === true || perm.has_delete_permission === true : false;
  }
  static \u0275fac = function PermissionService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PermissionService)(\u0275\u0275inject(LocalStorageService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PermissionService, factory: _PermissionService.\u0275fac, providedIn: "root" });
};

export {
  PermissionService
};
//# sourceMappingURL=chunk-FLXFRSRE.js.map
