import {
  EventEmitter,
  ɵɵdefineInjectable
} from "./chunk-RCNFPG3S.js";

// src/app/shared/loader/loader.service.ts
var LoaderService = class _LoaderService {
  loading = new EventEmitter();
  complete = new EventEmitter();
  constructor() {
  }
  emitLoading() {
    this.loading.emit();
  }
  emitComplete() {
    this.complete.emit();
  }
  static \u0275fac = function LoaderService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoaderService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LoaderService, factory: _LoaderService.\u0275fac, providedIn: "root" });
};

export {
  LoaderService
};
//# sourceMappingURL=chunk-6NCVMJYT.js.map
