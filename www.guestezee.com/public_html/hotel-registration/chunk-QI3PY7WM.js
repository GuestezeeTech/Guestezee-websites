import {
  TimelineComponent
} from "./chunk-NOTNOB54.js";
import "./chunk-VIKVXB47.js";
import "./chunk-3KD4GMJ2.js";
import "./chunk-6NCVMJYT.js";
import "./chunk-NI37LURC.js";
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

// src/app/task-management/timeline/timeline-routing.module.ts
var routes = [
  { path: "timeline", component: TimelineComponent },
  { path: "timeline/:id", component: TimelineComponent }
];
var TimelineRoutingModule = class _TimelineRoutingModule {
  static \u0275fac = function TimelineRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TimelineRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _TimelineRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/task-management/timeline/timeline.module.ts
var TimelineModule = class _TimelineModule {
  static \u0275fac = function TimelineModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TimelineModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _TimelineModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    TimelineRoutingModule
  ] });
};
export {
  TimelineModule
};
//# sourceMappingURL=chunk-QI3PY7WM.js.map
