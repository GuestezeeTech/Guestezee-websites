import {
  ReportComponent
} from "./chunk-2TTPMOMU.js";
import "./chunk-5IDI5PWY.js";
import "./chunk-NOLYRA5W.js";
import "./chunk-FHF2VVDQ.js";
import "./chunk-UOBIZS2T.js";
import "./chunk-R45G243B.js";
import {
  CommonModule,
  RouterModule,
  ɵɵdefineInjector,
  ɵɵdefineNgModule
} from "./chunk-RCNFPG3S.js";
import "./chunk-QAWDIRWS.js";

// src/app/report/report-routing.module.ts
var routes = [
  { path: "report", component: ReportComponent }
];
var ReportRoutingModule = class _ReportRoutingModule {
  static \u0275fac = function ReportRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReportRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ReportRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/report/report.module.ts
var ReportModule = class _ReportModule {
  static \u0275fac = function ReportModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReportModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ReportModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    ReportRoutingModule
  ] });
};
export {
  ReportModule
};
//# sourceMappingURL=chunk-VWRXCCXO.js.map
