import {
  LoginComponent
} from "./chunk-SRDLTTSU.js";
import "./chunk-LPPAY7TE.js";
import "./chunk-MMZIBQRU.js";
import "./chunk-5JLE2NW6.js";
import "./chunk-SOZZN2I5.js";
import "./chunk-HAZ6CRN2.js";
import "./chunk-GFA2OBYL.js";
import "./chunk-IFAU6ZM2.js";
import "./chunk-EHD75IIW.js";
import "./chunk-HHE75IAW.js";
import "./chunk-FHYLZMO2.js";
import "./chunk-ZSFAFRC2.js";
import "./chunk-VIKVXB47.js";
import "./chunk-YDAI2WXK.js";
import "./chunk-3KD4GMJ2.js";
import "./chunk-6NCVMJYT.js";
import {
  ReactiveFormsModule
} from "./chunk-O7D6NJJE.js";
import "./chunk-2HTMAS4Y.js";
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

// src/app/login/login-routing.module.ts
var routes = [
  { path: "", component: LoginComponent },
  { path: "login", component: LoginComponent },
  // Define the route for the LoginComponent
  { path: "hotel-registration/login", component: LoginComponent }
  // Define the route for the LoginComponent
];
var LoginRoutingModule = class _LoginRoutingModule {
  static \u0275fac = function LoginRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LoginRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/login/login.module.ts
var LoginModule = class _LoginModule {
  static \u0275fac = function LoginModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LoginModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    LoginRoutingModule,
    ReactiveFormsModule
  ] });
};
export {
  LoginModule
};
//# sourceMappingURL=chunk-XNAXZKSB.js.map
